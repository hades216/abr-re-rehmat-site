import React from 'react';

interface BrandLogoProps {
  variant?: 'mark' | 'crest';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'mark',
  className = '',
}) => {
  if (variant === 'crest') {
    return (
      <div
        className={`inline-flex items-center gap-5 select-none ${className}`}
        aria-hidden="true"
      >
        <span className="h-px w-12 sm:w-20 bg-gradient-to-r from-transparent to-[#C9A227]/80" />
        <div className="relative flex items-center justify-center w-16 h-16 sm:w-[74px] sm:h-[74px] rounded-full bg-[#06241B]/75 border border-[#C9A227]/55 shadow-[0_8px_30px_rgba(0,0,0,0.35)] backdrop-blur-xs">
          <svg
            viewBox="0 0 64 64"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-11 h-11 sm:w-12 sm:h-12"
          >
            {/* Outer Islamic eight-pointed star geometry */}
            <rect
              x="16"
              y="16"
              width="32"
              height="32"
              stroke="#C9A227"
              strokeWidth="1.25"
              strokeOpacity="0.85"
            />
            <rect
              x="16"
              y="16"
              width="32"
              height="32"
              transform="rotate(45 32 32)"
              stroke="#DFC36B"
              strokeWidth="1.25"
              strokeOpacity="0.85"
            />
            {/* Inner sanctuary Mihrab arch */}
            <path
              d="M24 41V29.5C24 24.5 27.5 21 32 18.5C36.5 21 40 24.5 40 29.5V41"
              stroke="#FFFFFF"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Minimalist Kaaba & crescent motif inside arch */}
            <rect
              x="28"
              y="31"
              width="8"
              height="9"
              fill="#0B3D2E"
              stroke="#C9A227"
              strokeWidth="1.3"
            />
            <line x1="28" y1="34" x2="36" y2="34" stroke="#DFC36B" strokeWidth="1.1" />
            <circle cx="32" cy="25.5" r="1.4" fill="#DFC36B" />
          </svg>
        </div>
        <span className="h-px w-12 sm:w-20 bg-gradient-to-l from-transparent to-[#C9A227]/80" />
      </div>
    );
  }

  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      className={`w-8 h-8 shrink-0 ${className}`}
    >
      <circle
        cx="20"
        cy="20"
        r="18.5"
        fill="#082E22"
        stroke="#C9A227"
        strokeWidth="1.2"
      />
      <rect
        x="10.5"
        y="10.5"
        width="19"
        height="19"
        stroke="#C9A227"
        strokeWidth="1"
        strokeOpacity="0.8"
      />
      <rect
        x="10.5"
        y="10.5"
        width="19"
        height="19"
        transform="rotate(45 20 20)"
        stroke="#DFC36B"
        strokeWidth="1"
        strokeOpacity="0.8"
      />
      <path
        d="M15.5 26V18.5C15.5 15.5 17.5 13.5 20 12C22.5 13.5 24.5 15.5 24.5 18.5V26"
        stroke="#FFFFFF"
        strokeWidth="1.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect
        x="17.5"
        y="20"
        width="5"
        height="5.5"
        fill="#0B3D2E"
        stroke="#C9A227"
        strokeWidth="1.1"
      />
    </svg>
  );
};
