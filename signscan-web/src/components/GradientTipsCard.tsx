import React from 'react';

interface GradientTipsCardProps {
  title?: string;
  bullets?: string[];
  description?: string;
}

const DEFAULT_BULLETS = [
  'Use clear, well-lit images of traffic signs',
  'Ensure the sign is the main focus of the image',
  'Avoid blurry or distorted images',
  'Images from your gallery work best when taken directly',
];

export const GradientTipsCard: React.FC<GradientTipsCardProps> = ({
  title = 'Tips for Best Results',
  bullets = DEFAULT_BULLETS,
  description,
}) => {
  return (
    <div className="gradient-tips-bg w-full rounded-[16px] p-6 text-white">
      <h3 className="text-[18px] font-bold">{title}</h3>
      {description ? (
        <p className="mt-3 text-[14px] leading-relaxed text-[#F3E5F5]">{description}</p>
      ) : (
        <ul className="mt-3 space-y-2 text-[14px] leading-snug text-white">
          {bullets.map((b, i) => (
            <li key={i} className="flex items-start gap-2.5">
              <span className="mt-[2px] text-[14px]">•</span>
              <span>{b}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
