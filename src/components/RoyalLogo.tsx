import React from 'react';

interface RoyalLogoProps {
  className?: string;
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  showSubtext?: boolean;
}

export const RoyalLogo: React.FC<RoyalLogoProps> = ({
  className = '',
  variant = 'light',
  size = 'md',
  showText = true,
  showSubtext = false,
}) => {
  const isLight = variant === 'light';
  const primaryPetal = isLight ? '#ECCEA8' : '#494848';
  const sidePetal = isLight ? '#A98585' : '#7A5656';
  const accentColor = '#FF9808';
  const ringColor = isLight ? '#ECCEA8' : '#A98585';
  const textColor = isLight ? '#FAF4EC' : '#343333';
  const subtextColor = isLight ? '#ECCEA8' : '#7A5656';

  const iconSizes = {
    sm: 'w-7 h-7',
    md: 'w-10 h-10',
    lg: 'w-12 h-12',
  };

  const textSizes = {
    sm: 'text-sm tracking-[0.06em]',
    md: 'text-base sm:text-lg tracking-[0.05em]',
    lg: 'text-xl sm:text-2xl tracking-[0.06em]',
  };

  return (
    <div className={`inline-flex items-center gap-3 select-none whitespace-nowrap shrink-0 ${className}`}>
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${iconSizes[size]} shrink-0 transition-transform duration-300 hover:scale-105`}
        aria-hidden="true"
      >
        <rect
          x="5"
          y="5"
          width="90"
          height="90"
          rx="26"
          fill={isLight ? 'rgba(73, 72, 72, 0.55)' : 'rgba(236, 206, 168, 0.35)'}
          stroke={ringColor}
          strokeWidth="2"
          strokeOpacity="0.65"
        />
        {/* Royal Crown */}
        <path
          d="M31 40L35 24L44 32L50 19L56 32L65 24L69 40H31Z"
          stroke={accentColor}
          strokeWidth="2.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="35" cy="21" r="2.2" fill={accentColor} />
        <circle cx="50" cy="15.5" r="2.6" fill={accentColor} />
        <circle cx="65" cy="21" r="2.2" fill={accentColor} />

        {/* Arena Lotus */}
        <path
          d="M50 45C56 52 57 62 50 71C43 62 44 52 50 45Z"
          stroke={primaryPetal}
          strokeWidth="2.3"
          strokeLinejoin="round"
        />
        <path
          d="M47 69C37 66 30 57 31 48C39 50 45 57 47 69Z"
          stroke={sidePetal}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />
        <path
          d="M53 69C63 66 70 57 69 48C61 50 55 57 53 69Z"
          stroke={sidePetal}
          strokeWidth="2.1"
          strokeLinejoin="round"
        />

        {/* Horizon Curve */}
        <path
          d="M27 77C35 74 42 76 50 76C58 76 65 74 73 77"
          stroke={accentColor}
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>

      {showText && (
        <span className="flex flex-col text-left leading-none">
          <span
            className={`font-display font-semibold ${textSizes[size]}`}
            style={{ color: textColor }}
          >
            Royal Arena Massage Center
          </span>
          {showSubtext && (
            <span
              className="text-[10px] font-sans font-medium tracking-[0.18em] uppercase mt-1"
              style={{ color: subtextColor }}
            >
              DHA Phase 5 · Karachi
            </span>
          )}
        </span>
      )}
    </div>
  );
};
