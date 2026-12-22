import React, { useState } from 'react';

interface BrandLogoProps {
  variant?: 'mark' | 'crest' | 'footer';
  className?: string;
}

const OFFICIAL_LOGO_SRC =
  '/assets/aistudio/WhatsApp_Image_2026-12-22_at_5.40.31_PM_4af2e96f.jpeg';

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'mark',
  className = '',
}) => {
  const [imgError, setImgError] = useState(false);

  if (variant === 'crest') {
    return (
      <div className={`inline-flex items-center gap-4 sm:gap-6 select-none ${className}`}>
        <span
          aria-hidden="true"
          className="h-px w-10 sm:w-20 bg-gradient-to-r from-transparent to-[#DFC36B]/80"
        />
        <div className="relative flex items-center justify-center w-36 h-36 sm:w-44 sm:h-44 rounded-full bg-[#101418] p-2 border border-[#DFC36B]/80 ring-4 ring-[#06241B]/45 shadow-[0_18px_48px_rgba(0,0,0,0.52)] overflow-hidden shrink-0">
          {!imgError ? (
            <img
              src={OFFICIAL_LOGO_SRC}
              alt="Abr E Karam Aviation Travel and Tours official logo"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="w-full h-full object-contain scale-[0.96]"
            />
          ) : (
            <span className="font-display text-2xl font-bold text-[#DFC36B]">AK</span>
          )}
        </div>
        <span
          aria-hidden="true"
          className="h-px w-10 sm:w-20 bg-gradient-to-l from-transparent to-[#DFC36B]/80"
        />
      </div>
    );
  }

  if (variant === 'footer') {
    return (
      <div
        className={`relative inline-flex items-center justify-center w-20 h-20 rounded-xl bg-[#101418] border border-[#C9A227]/65 shadow-[0_10px_28px_rgba(0,0,0,0.35)] overflow-hidden shrink-0 ${className}`}
      >
        {!imgError ? (
          <img
            src={OFFICIAL_LOGO_SRC}
            alt="Abr E Karam Aviation Travel and Tours emblem"
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover scale-[1.06]"
          />
        ) : (
          <span className="font-display text-lg font-bold text-[#DFC36B]">AK</span>
        )}
      </div>
    );
  }

  return (
    <span
      className={`inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-[#101418] border border-[#DFC36B]/75 shadow-[0_4px_14px_rgba(0,0,0,0.3)] overflow-hidden shrink-0 ${className}`}
    >
      {!imgError ? (
        <img
          src={OFFICIAL_LOGO_SRC}
          alt=""
          aria-hidden="true"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover scale-[1.04]"
        />
      ) : (
        <span className="font-display text-xs font-bold text-[#DFC36B]">AK</span>
      )}
    </span>
  );
};
