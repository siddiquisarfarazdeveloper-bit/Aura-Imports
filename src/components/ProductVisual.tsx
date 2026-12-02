import React, { useState, useEffect } from 'react';

interface ProductVisualProps {
  src: string;
  alt: string;
  className?: string;
  category?: string;
  title?: string;
}

export default function ProductVisual({
  src,
  alt,
  className = '',
  category = 'Edition',
  title = '',
}: ProductVisualProps) {
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    setImgFailed(false);
  }, [src]);

  if (!src || imgFailed) {
    return (
      <div
        className={`w-full h-full flex flex-col items-center justify-center p-4 bg-[#EAE6DF] text-[#2C2C2C] text-center select-none ${className}`}
        role="img"
        aria-label={alt}
      >
        <span className="font-serif text-sm font-semibold uppercase tracking-[0.14em] text-[#0A0A0A]">
          AURA IMPORTS
        </span>
        <span className="mt-1 text-[11px] text-[#2C2C2C]/75 line-clamp-2">
          {title || category}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className={`w-full h-full object-cover ${className}`}
    />
  );
}
