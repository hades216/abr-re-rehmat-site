import React from 'react';

interface IslamicAccentProps {
  tone?: 'gold' | 'emerald';
  className?: string;
}

export const IslamicAccent: React.FC<IslamicAccentProps> = ({
  tone = 'gold',
  className = '',
}) => {
  const strokeColor = tone === 'gold' ? '#C9A227' : '#0B3D2E';
  const lineBg = tone === 'gold' ? 'bg-[#C9A227]/60' : 'bg-[#0B3D2E]/30';

  return (
    <div
      className={`inline-flex items-center gap-4 select-none ${className}`}
      aria-hidden="true"
    >
      <span className={`h-px w-10 sm:w-14 ${lineBg}`} />
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0"
      >
        <path
          d="M12 2L14.6 9.4L22 12L14.6 14.6L12 22L9.4 14.6L2 12L9.4 9.4L12 2Z"
          stroke={strokeColor}
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <rect
          x="7.5"
          y="7.5"
          width="9"
          height="9"
          transform="rotate(45 12 12)"
          stroke={strokeColor}
          strokeWidth="1"
          strokeOpacity="0.7"
        />
        <circle cx="12" cy="12" r="1.5" fill={strokeColor} />
      </svg>
      <span className={`h-px w-10 sm:w-14 ${lineBg}`} />
    </div>
  );
};
