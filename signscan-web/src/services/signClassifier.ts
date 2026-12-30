import * as tf from '@tensorflow/tfjs-core';
import '@tensorflow/tfjs-backend-cpu';
import * as tflite from '@tensorflow/tfjs-tflite';
import { SignCategory } from '../types';

export interface SignMeta {
  displayName: string;
  category: SignCategory;
  meaning: string;
}

export interface TopPrediction {
  rawLabel: string;
  signName: string;
  category: SignCategory;
  confidence: number; // 0 - 100
  meaning: string;
}

export interface ClassificationResult extends TopPrediction {
  topPredictions: TopPrediction[];
}

const INPUT_SIZE = 224;
const MODEL_URL = '/model/traffic_sign_classifier.tflite';
const CLASS_NAMES_URL = '/model/class_names.json';
const METADATA_URL = '/model/sign_metadata.json';
const WASM_PATH = '/tflite-wasm/';

let loadPromise: Promise<{
  model: tflite.TFLiteModel;
  classNames: string[];
  metadata: Record<string, SignMeta>;
}> | null = null;

function titleCase(label: string): string {
  return label
    .split(/[\s_-]+/)
    .filter(Boolean)
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(' ');
}

export async function loadSignClassifier() {
  if (!loadPromise) {
    loadPromise = (async () => {
      await tf.setBackend('cpu');
      await tf.ready();
      tflite.setWasmPath(WASM_PATH);
      const [model, classNamesRes, metadataRes] = await Promise.all([
        tflite.loadTFLiteModel(MODEL_URL),
        fetch(CLASS_NAMES_URL),
        fetch(METADATA_URL),
      ]);

      if (!classNamesRes.ok) {
        throw new Error(`Failed to load class names (${classNamesRes.status})`);
      }
      if (!metadataRes.ok) {
        throw new Error(`Failed to load sign metadata (${metadataRes.status})`);
      }

      const classNames = (await classNamesRes.json()) as string[];
      const metadata = (await metadataRes.json()) as Record<string, SignMeta>;
      return { model, classNames, metadata };
    })().catch((err) => {
      loadPromise = null;
      throw err;
    });
  }
  return loadPromise;
}

async function imageUrlToTensor(imageSource: string | File | Blob): Promise<tf.Tensor4D> {
  const canvas = document.createElement('canvas');
  canvas.width = INPUT_SIZE;
  canvas.height = INPUT_SIZE;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    throw new Error('Could not initialize canvas context for image preprocessing.');
  }
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = 'high';

  let blob: Blob;
  if (typeof imageSource === 'string') {
    const res = await fetch(imageSource);
    blob = await res.blob();
  } else {
    blob = imageSource;
  }

  if (typeof createImageBitmap === 'function') {
    const bitmap = await createImageBitmap(blob, { imageOrientation: 'from-image' });
    ctx.drawImage(bitmap, 0, 0, INPUT_SIZE, INPUT_SIZE);
    bitmap.close();
  } else {
    const objectUrl = URL.createObjectURL(blob);
    try {
      const img = await new Promise<HTMLImageElement>((resolve, reject) => {
        const el = new Image();
        el.onload = () => resolve(el);
        el.onerror = () => reject(new Error('Failed to decode uploaded image.'));
        el.src = objectUrl;
      });
      ctx.drawImage(img, 0, 0, INPUT_SIZE, INPUT_SIZE);
    } finally {
      URL.revokeObjectURL(objectUrl);
    }
  }

  const imageData = ctx.getImageData(0, 0, INPUT_SIZE, INPUT_SIZE).data;
  const floatData = new Float32Array(INPUT_SIZE * INPUT_SIZE * 3);

  // Match MobileNetV2 preprocessing exactly: RGB [0, 255] -> [-1, 1]
  for (let i = 0, j = 0; i < imageData.length; i += 4, j += 3) {
    floatData[j] = imageData[i] / 127.5 - 1.0;
    floatData[j + 1] = imageData[i + 1] / 127.5 - 1.0;
    floatData[j + 2] = imageData[i + 2] / 127.5 - 1.0;
  }

  return tf.tensor4d(floatData, [1, INPUT_SIZE, INPUT_SIZE, 3], 'float32');
}

export async function classifyTrafficSign(
  imageSource: string | File | Blob,
  topK = 3
): Promise<ClassificationResult> {
  const { model, classNames, metadata } = await loadSignClassifier();
  const inputTensor = await imageUrlToTensor(imageSource);

  let probs: Float32Array;
  try {
    const output = model.predict(
      inputTensor as unknown as Parameters<typeof model.predict>[0]
    );
    const outObj = output as unknown;
    const outTensor = Array.isArray(outObj)
      ? (outObj[0] as tf.Tensor)
      : outObj && typeof (outObj as tf.Tensor).data === 'function'
        ? (outObj as tf.Tensor)
        : (Object.values(outObj as Record<string, tf.Tensor>)[0]);

    const data = await outTensor.data();
    probs = new Float32Array(data);

    if (Array.isArray(outObj)) {
      (outObj as tf.Tensor[]).forEach((t) => t.dispose());
    } else if (outObj && typeof (outObj as tf.Tensor).dispose === 'function') {
      (outObj as tf.Tensor).dispose();
    } else if (outObj && typeof outObj === 'object') {
      Object.values(outObj as Record<string, tf.Tensor>).forEach((t) => t.dispose());
    }
  } finally {
    inputTensor.dispose();
  }

  const indices = Array.from({ length: probs.length }, (_, i) => i)
    .sort((a, b) => probs[b] - probs[a])
    .slice(0, Math.min(topK, probs.length));

  const topPredictions: TopPrediction[] = indices.map((idx) => {
    const rawLabel = classNames[idx] ?? `class_${idx}`;
    const meta = metadata[rawLabel];
    const conf = Math.round(probs[idx] * 1000) / 10; // 1 decimal place
    return {
      rawLabel,
      signName: meta?.displayName ?? titleCase(rawLabel),
      category: meta?.category ?? 'Warning',
      confidence: conf,
      meaning: meta?.meaning ?? 'Detected Indian traffic sign.',
    };
  });

  return {
    ...topPredictions[0],
    topPredictions,
  };
}

/**
 * Create a compact JPEG data URL so detection history persists across refreshes
 * without relying on short-lived blob: URLs.
 */
export async function fileToThumbnailDataUrl(file: Blob, maxSize = 480): Promise<string> {
  const bitmap = await createImageBitmap(file, { imageOrientation: 'from-image' });
  const scale = Math.min(1, maxSize / Math.max(bitmap.width, bitmap.height));
  const w = Math.max(1, Math.round(bitmap.width * scale));
  const h = Math.max(1, Math.round(bitmap.height * scale));
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');
  if (!ctx) {
    bitmap.close();
    throw new Error('Canvas unavailable');
  }
  ctx.drawImage(bitmap, 0, 0, w, h);
  bitmap.close();
  return canvas.toDataURL('image/jpeg', 0.85);
}
