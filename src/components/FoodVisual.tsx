import React, { useState } from 'react';
import { Utensils } from 'lucide-react';

interface FoodVisualProps {
  imageUrl: string;
  alt: string;
  className?: string;
}

export const FoodVisual: React.FC<FoodVisualProps> = ({
  imageUrl,
  alt,
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);

  if (!imgError && imageUrl) {
    return (
      <div className={`relative w-full h-full bg-[#FAFAFA] overflow-hidden ${className}`}>
        <img
          src={imageUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative w-full h-full bg-[#F5F5F5] flex flex-col items-center justify-center gap-2 text-[#525252] p-4 text-center ${className}`}
      role="img"
      aria-label={alt}
    >
      <Utensils className="w-9 h-9 text-[#DA291C]" />
      <span className="text-xs font-semibold text-[#111111]">{alt}</span>
    </div>
  );
};
