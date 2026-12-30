"""
Clean SignScan traffic sign classifier trainer & TFLite exporter.
- READ-ONLY on dataset folder (zero changes to Android/Django/old model).
- All outputs saved strictly inside signscan-web/.
- Fixes:
  1. Removes horizontal_flip (prevents left <-> right confusion).
  2. Uses proper MobileNetV2 preprocessing ([-1, 1]).
  3. Merges known typo folder aliases in valid/test into canonical 55 classes.
  4. Deduplicates identical Roboflow images across train/valid/test.
  5. Performs leak-free group split by base image ID (80% train / 20% val).
  6. Two-phase training: fast head warmup + fine-tuning top MobileNetV2 layers.
  7. Exports float16-quantized TFLite model + class_names.json + metrics.json.
"""

import json
import os
import random
import re
from collections import defaultdict

import numpy as np
import tensorflow as tf
from PIL import Image, ImageOps

SEED = 42
random.seed(SEED)
np.random.seed(SEED)
tf.random.set_seed(SEED)

IMG_SIZE = (224, 224)
NUM_WORKERS = tf.data.AUTOTUNE

DATASET_BASE = r"C:\Users\YASWANTH\OneDrive\Desktop\signscan_backend\sign__scan\myproject\datasets\classification"
SCRIPT_DIR = os.path.dirname(os.path.abspath(__file__))
WEB_ROOT = os.path.dirname(SCRIPT_DIR)
MODEL_OUT_DIR = os.path.join(WEB_ROOT, "public", "model")
KERAS_OUT_PATH = os.path.join(SCRIPT_DIR, "signscan_mobilenetv2.keras")
TFLITE_OUT_PATH = os.path.join(MODEL_OUT_DIR, "traffic_sign_classifier.tflite")
CLASS_NAMES_PATH = os.path.join(MODEL_OUT_DIR, "class_names.json")
METRICS_PATH = os.path.join(MODEL_OUT_DIR, "metrics.json")

ALIASES = {
    "all motor vehicle prohibited": "all moto vehicle prohibited",
    "guarded level": "guarded level crossing",
    "hosiptal ahead": "hospital ahead",
    "narrow bridge ahead": "narrow bridge",
    "petrol pump ahead": "petrol pump",
    "left turn prohibted": "left turn prohibited",
    "no stopping": "no stopping or standing",
    "round about": "roundabout",
    "t-intersection": "t intersection",
}

EXTS = (".jpg", ".jpeg", ".png", ".bmp", ".webp")


def get_base_id(filename: str) -> str:
    """Strip Roboflow augmentation hash so augmented copies stay in same split."""
    s = re.split(r"_(?:jpg|jpeg|png|bmp|webp)\.rf\.|\.rf\.", filename, maxsplit=1)[0]
    return s


def load_unique_samples():
    train_root = os.path.join(DATASET_BASE, "train")
    canonical_classes = sorted(
        d for d in os.listdir(train_root) if os.path.isdir(os.path.join(train_root, d))
    )
    class_to_idx = {c: i for i, c in enumerate(canonical_classes)}

    seen = set()
    samples = []  # (path, class_idx, base_key)
    for split in ("train", "valid", "test"):
        split_dir = os.path.join(DATASET_BASE, split)
        if not os.path.isdir(split_dir):
            continue
        for folder in sorted(os.listdir(split_dir)):
            folder_path = os.path.join(split_dir, folder)
            if not os.path.isdir(folder_path):
                continue
            canon = ALIASES.get(folder, folder)
            if canon not in class_to_idx:
                continue
            idx = class_to_idx[canon]
            for fname in sorted(os.listdir(folder_path)):
                if not fname.lower().endswith(EXTS):
                    continue
                dedup_key = (canon, fname)
                if dedup_key in seen:
                    continue
                seen.add(dedup_key)
                base_key = (canon, get_base_id(fname))
                samples.append((os.path.join(folder_path, fname), idx, base_key))

    return canonical_classes, samples


def group_stratified_split(samples, val_ratio=0.2):
    """Split by (class, base_id) so no augmented variant leaks across train/val."""
    by_class = defaultdict(lambda: defaultdict(list))
    for path, idx, base_key in samples:
        by_class[idx][base_key].append((path, idx))

    train_items, val_items = [], []
    rng = random.Random(SEED)
    for idx in sorted(by_class.keys()):
        groups = list(by_class[idx].values())
        rng.shuffle(groups)
        n_val = max(1, int(round(len(groups) * val_ratio)))
        for g in groups[:n_val]:
            val_items.extend(g)
        for g in groups[n_val:]:
            train_items.extend(g)

    rng.shuffle(train_items)
    rng.shuffle(val_items)
    return train_items, val_items


def decode_and_preprocess(path: str) -> np.ndarray:
    with Image.open(path) as im:
        im = ImageOps.exif_transpose(im).convert("RGB").resize(IMG_SIZE, Image.BILINEAR)
        arr = np.asarray(im, dtype=np.float32)
    # MobileNetV2 preprocess_input: [0, 255] -> [-1, 1]
    return (arr / 127.5) - 1.0


def load_all_images(items, label=""):
    n = len(items)
    X = np.empty((n, IMG_SIZE[0], IMG_SIZE[1], 3), dtype=np.float32)
    y = np.empty((n,), dtype=np.int32)
    for i, (path, idx) in enumerate(items):
        X[i] = decode_and_preprocess(path)
        y[i] = idx
        if (i + 1) % 1000 == 0 or (i + 1) == n:
            print(f"  Loaded {label}: {i + 1}/{n}", flush=True)
    return X, y


def build_head(num_classes: int, feat_dim: int):
    inp = tf.keras.Input(shape=(feat_dim,), name="features")
    x = tf.keras.layers.Dense(
        256, activation="relu", kernel_regularizer=tf.keras.regularizers.l2(1e-4), name="head_dense"
    )(inp)
    x = tf.keras.layers.BatchNormalization(name="head_bn")(x)
    x = tf.keras.layers.Dropout(0.4, name="head_dropout")(x)
    out = tf.keras.layers.Dense(num_classes, activation="softmax", name="predictions")(x)
    return tf.keras.Model(inp, out, name="classifier_head")


def build_full_model(num_classes: int):
    inp = tf.keras.Input(shape=(IMG_SIZE[0], IMG_SIZE[1], 3), name="image")
    backbone = tf.keras.applications.MobileNetV2(
        weights="imagenet", include_top=False, input_shape=(IMG_SIZE[0], IMG_SIZE[1], 3), pooling="avg"
    )
    backbone.trainable = False
    x = backbone(inp, training=False)
    x = tf.keras.layers.Dense(
        256, activation="relu", kernel_regularizer=tf.keras.regularizers.l2(1e-4), name="head_dense"
    )(x)
    x = tf.keras.layers.BatchNormalization(name="head_bn")(x)
    x = tf.keras.layers.Dropout(0.4, name="head_dropout")(x)
    out = tf.keras.layers.Dense(num_classes, activation="softmax", name="predictions")(x)
    return tf.keras.Model(inp, out, name="signscan_mobilenetv2"), backbone


def report_errors(y_true, probs, class_names, tag=""):
    preds = np.argmax(probs, axis=1)
    acc = float((preds == y_true).mean())
    confs = probs[np.arange(len(y_true)), preds]
    ok_mask = preds == y_true
    wrong_idx = np.where(~ok_mask)[0]
    lr_pairs = 0
    for i in wrong_idx:
        t_name = class_names[y_true[i]]
        p_name = class_names[preds[i]]
        if ("left" in t_name and "right" in p_name) or ("right" in t_name and "left" in p_name):
            lr_pairs += 1
    print(f"\n[{tag}] Val Accuracy: {acc * 100:.2f}% ({ok_mask.sum()}/{len(y_true)})", flush=True)
    print(
        f"[{tag}] Mean conf correct: {confs[ok_mask].mean() * 100:.2f}% | "
        f"wrong: {confs[~ok_mask].mean() * 100 if len(wrong_idx) else 0:.2f}%",
        flush=True,
    )
    print(f"[{tag}] Left<->Right confusion errors: {lr_pairs}/{len(wrong_idx)}", flush=True)
    print(f"[{tag}] Sample errors:", flush=True)
    for i in wrong_idx[:15]:
        print(f"  TRUE: {class_names[y_true[i]]}  -->  PRED: {class_names[preds[i]]} ({confs[i] * 100:.1f}%)", flush=True)
    return acc, int(lr_pairs), len(wrong_idx)


def main():
    os.makedirs(MODEL_OUT_DIR, exist_ok=True)
    print("1) Loading deduplicated dataset metadata (read-only)...", flush=True)
    class_names, samples = load_unique_samples()
    num_classes = len(class_names)
    train_items, val_items = group_stratified_split(samples, val_ratio=0.2)
    print(f"   Classes: {num_classes} | Train: {len(train_items)} | Val (leak-free): {len(val_items)}", flush=True)

    print("2) Decoding images with EXIF fix + MobileNetV2 [-1, 1] preprocessing...", flush=True)
    X_train, y_train = load_all_images(train_items, "train")
    X_val, y_val = load_all_images(val_items, "val")

    print("3) Stage 1: Extracting MobileNetV2 features & training head...", flush=True)
    base_extractor = tf.keras.applications.MobileNetV2(
        weights="imagenet", include_top=False, input_shape=(IMG_SIZE[0], IMG_SIZE[1], 3), pooling="avg"
    )
    F_train = base_extractor.predict(X_train, batch_size=64, verbose=0)
    F_val = base_extractor.predict(X_val, batch_size=64, verbose=0)
    print(f"   Extracted features: train={F_train.shape}, val={F_val.shape}", flush=True)

    head = build_head(num_classes, F_train.shape[1])
    y_train_oh = tf.keras.utils.to_categorical(y_train, num_classes)
    y_val_oh = tf.keras.utils.to_categorical(y_val, num_classes)
    head.compile(
        optimizer=tf.keras.optimizers.Adam(1e-3),
        loss=tf.keras.losses.CategoricalCrossentropy(label_smoothing=0.05),
        metrics=["accuracy"],
    )
    head.fit(
        F_train,
        y_train_oh,
        validation_data=(F_val, y_val_oh),
        epochs=35,
        batch_size=64,
        verbose=2,
        callbacks=[
            tf.keras.callbacks.ReduceLROnPlateau(monitor="val_accuracy", factor=0.5, patience=3, min_lr=1e-5, verbose=1),
            tf.keras.callbacks.EarlyStopping(monitor="val_accuracy", patience=5, restore_best_weights=True, verbose=1),
        ],
    )

    stage1_probs = head.predict(F_val, batch_size=64, verbose=0)
    s1_acc, s1_lr, s1_wrong = report_errors(y_val, stage1_probs, class_names, tag="Stage 1 Head")

    print("\n4) Assembling full end-to-end MobileNetV2 model & copying Stage 1 weights...", flush=True)
    full_model, backbone = build_full_model(num_classes)
    for lname in ("head_dense", "head_bn", "predictions"):
        full_model.get_layer(lname).set_weights(head.get_layer(lname).get_weights())

    # Stage 2: Fine-tune top 30 layers of MobileNetV2 (BatchNorm kept frozen for stability)
    if s1_acc < 0.96:
        print("5) Stage 2: Fine-tuning top 30 MobileNetV2 layers (no horizontal flip!)...", flush=True)
        backbone.trainable = True
        for layer in backbone.layers[:-30]:
            layer.trainable = False
        for layer in backbone.layers[-30:]:
            if isinstance(layer, tf.keras.layers.BatchNormalization):
                layer.trainable = False

        full_model.compile(
            optimizer=tf.keras.optimizers.Adam(1e-4),
            loss=tf.keras.losses.CategoricalCrossentropy(label_smoothing=0.05),
            metrics=["accuracy"],
        )

        # Light mild CPU-friendly train augmentation (NO horizontal_flip!)
        def aug_fn(x, y):
            x = tf.image.random_brightness(x, max_delta=0.12)
            x = tf.image.random_contrast(x, lower=0.88, upper=1.12)
            return tf.clip_by_value(x, -1.0, 1.0), y

        train_ds = (
            tf.data.Dataset.from_tensor_slices((X_train, y_train_oh))
            .shuffle(len(X_train), seed=SEED)
            .batch(32)
            .map(aug_fn, num_parallel_calls=NUM_WORKERS)
            .prefetch(NUM_WORKERS)
        )
        val_ds = tf.data.Dataset.from_tensor_slices((X_val, y_val_oh)).batch(64).prefetch(NUM_WORKERS)

        full_model.fit(
            train_ds,
            validation_data=val_ds,
            epochs=5,
            verbose=2,
            callbacks=[
                tf.keras.callbacks.ModelCheckpoint(
                    KERAS_OUT_PATH, monitor="val_accuracy", save_best_only=True, verbose=1
                ),
                tf.keras.callbacks.ReduceLROnPlateau(
                    monitor="val_accuracy", factor=0.5, patience=1, min_lr=1e-5, verbose=1
                ),
                tf.keras.callbacks.EarlyStopping(
                    monitor="val_accuracy", patience=2, restore_best_weights=True, verbose=1
                ),
            ],
        )

    final_probs = full_model.predict(X_val, batch_size=64, verbose=0)
    final_acc, final_lr, final_wrong = report_errors(y_val, final_probs, class_names, tag="Final Keras")

    # If Stage 2 somehow regressed, restore Stage 1 weights
    if final_acc < s1_acc:
        print("Restoring Stage 1 head weights (higher val acc).", flush=True)
        full_model, _ = build_full_model(num_classes)
        for lname in ("head_dense", "head_bn", "predictions"):
            full_model.get_layer(lname).set_weights(head.get_layer(lname).get_weights())
        final_acc, final_lr, final_wrong = s1_acc, s1_lr, s1_wrong

    print(f"\n6) Saving Keras model to {KERAS_OUT_PATH}...", flush=True)
    full_model.save(KERAS_OUT_PATH)

    print(f"7) Converting to float16 TFLite -> {TFLITE_OUT_PATH}...", flush=True)
    converter = tf.lite.TFLiteConverter.from_keras_model(full_model)
    converter.optimizations = [tf.lite.Optimize.DEFAULT]
    converter.target_spec.supported_types = [tf.float16]
    tflite_model = converter.convert()
    with open(TFLITE_OUT_PATH, "wb") as f:
        f.write(tflite_model)
    size_mb = os.path.getsize(TFLITE_OUT_PATH) / (1024 * 1024)
    print(f"   Saved TFLite: {size_mb:.2f} MB", flush=True)

    print("8) Verifying TFLite accuracy on validation subset (220 imgs)...", flush=True)
    interp = tf.lite.Interpreter(model_path=TFLITE_OUT_PATH)
    interp.allocate_tensors()
    in_det = interp.get_input_details()[0]
    out_det = interp.get_output_details()[0]
    print(f"   TFLite input: {in_det['shape']} {in_det['dtype']} | output: {out_det['shape']} {out_det['dtype']}", flush=True)

    sample_idx = np.linspace(0, len(X_val) - 1, min(220, len(X_val)), dtype=int)
    correct = 0
    for idx in sample_idx:
        interp.set_tensor(in_det["index"], X_val[idx : idx + 1])
        interp.invoke()
        p = interp.get_tensor(out_det["index"])[0]
        if int(np.argmax(p)) == int(y_val[idx]):
            correct += 1
    tflite_acc = correct / len(sample_idx)
    print(f"   TFLite sample accuracy: {tflite_acc * 100:.2f}% ({correct}/{len(sample_idx)})", flush=True)

    with open(CLASS_NAMES_PATH, "w", encoding="utf-8") as f:
        json.dump(class_names, f, indent=2)

    metrics = {
        "num_classes": num_classes,
        "train_images": len(train_items),
        "val_images": len(val_items),
        "stage1_val_accuracy": round(s1_acc * 100, 2),
        "final_val_accuracy": round(final_acc * 100, 2),
        "tflite_sample_accuracy": round(tflite_acc * 100, 2),
        "left_right_errors": final_lr,
        "total_val_errors": final_wrong,
        "tflite_size_mb": round(size_mb, 2),
        "input_size": [IMG_SIZE[0], IMG_SIZE[1], 3],
        "preprocessing": "mobilenet_v2_minus1_to_1",
        "horizontal_flip": False,
    }
    with open(METRICS_PATH, "w", encoding="utf-8") as f:
        json.dump(metrics, f, indent=2)
    print("DONE! Metrics:", json.dumps(metrics, indent=2), flush=True)


if __name__ == "__main__":
    main()
