import React, { useState } from 'react';

interface BrandLogoProps {
  variant?: 'mark' | 'crest';
  className?: string;
}

const OFFICIAL_LOGO_SRC = '/assets/aistudio/image_93b48dba.png';

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'mark',
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);

  if (variant === 'crest') {
    return (
      <div className={`inline-flex items-center gap-5 select-none ${className}`}>
        <span
          aria-hidden="true"
          className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#C9A227]/80"
        />
        <div className="relative flex items-center justify-center w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-white p-2 border-2 border-[#C9A227]/85 shadow-[0_12px_36px_rgba(0,0,0,0.38)] overflow-hidden shrink-0">
          {!imgError ? (
            <img
              src={OFFICIAL_LOGO_SRC}
              alt="ABR E KARAM INTERNATIONAL TRAVELS official emblem"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-contain"
            />
          ) : (
            <span className="font-display text-xl font-bold text-[#0B3D2E]">AK</span>
          )}
        </div>
        <span
          aria-hidden="true"
          className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#C9A227]/80"
        />
      </div>
    );
  }

  return (
    <span className={`inline-flex items-center justify-center w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white p-0.5 border border-[#C9A227]/75 overflow-hidden shrink-0 ${className}`}>
      {!imgError ? (
        <img
          src={OFFICIAL_LOGO_SRC}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-contain"
        />
      ) : (
        <span className="font-display text-xs font-bold text-[#0B3D2E]">AK</span>
      )}
    </span>
  );
};
