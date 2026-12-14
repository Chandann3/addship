import React from 'react';

interface LogoProps {
  className?: string;
  showTagline?: boolean;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

export const Logo: React.FC<LogoProps> = ({ className = '', showTagline = false, size = 'md' }) => {
  const iconSizes = {
    sm: 'h-7 w-7',
    md: 'h-9 w-9',
    lg: 'h-12 w-12',
    xl: 'h-16 w-16'
  };

  const titleSizes = {
    sm: 'text-lg',
    md: 'text-2xl',
    lg: 'text-3xl',
    xl: 'text-4xl'
  };

  const subSizes = {
    sm: 'text-[9px] tracking-[0.2em]',
    md: 'text-[11px] tracking-[0.25em]',
    lg: 'text-[13px] tracking-[0.3em]',
    xl: 'text-[15px] tracking-[0.35em]'
  };

  return (
    <div className={`flex flex-col ${className}`}>
      <div className="flex items-center gap-3">
        {/* Stylized ADSHIP "A" Logo Mark with Red Slash & Upward Growth Arrow */}
        <div className={`relative flex items-center justify-center ${iconSizes[size]} flex-shrink-0`}>
          <svg
            viewBox="0 0 100 100"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            className="w-full h-full drop-shadow-[0_0_12px_rgba(255,0,43,0.6)]"
          >
            {/* Left Leg of A */}
            <path
              d="M 50 10 L 15 88 L 32 88 L 50 42 Z"
              fill="url(#redGradLeft)"
            />
            {/* Right Leg of A */}
            <path
              d="M 50 10 L 85 88 L 68 88 L 50 42 Z"
              fill="url(#redGradRight)"
            />
            {/* Inner Bar Graphic Pillars */}
            <path d="M 45 60 L 45 88 L 51 88 L 51 60 Z" fill="#B3001E" />
            <path d="M 53 60 L 53 88 L 59 88 L 59 60 Z" fill="#FF002B" />
            
            {/* Sharp Dynamic Slash Crossbar cutting through center with Upward Growth Arrow Tip */}
            <path
              d="M 10 75 L 82 28 L 88 18 L 94 36 L 85 30 L 18 80 Z"
              fill="#FF002B"
            />

            <defs>
              <linearGradient id="redGradLeft" x1="15" y1="10" x2="50" y2="88" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FF002B" />
                <stop offset="1" stopColor="#800015" />
              </linearGradient>
              <linearGradient id="redGradRight" x1="85" y1="10" x2="50" y2="88" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FF002B" />
                <stop offset="1" stopColor="#B3001E" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        {/* Brand Name Typography */}
        <div className="flex flex-col">
          <div className="flex items-center gap-1 font-black uppercase tracking-wider leading-none">
            <span className={`${titleSizes[size]} text-[#FF002B] drop-shadow-[0_0_10px_rgba(255,0,43,0.4)]`}>AD</span>
            <span className={`${titleSizes[size]} text-white`}>SHIP</span>
          </div>
          <div className="flex items-center gap-2 mt-1">
            <div className="h-[1px] w-3 bg-[#FF002B]" />
            <span className={`${subSizes[size]} text-white font-semibold uppercase font-sans whitespace-nowrap`}>
              DIGITAL AGENCY
            </span>
            <div className="h-[1px] w-3 bg-[#FF002B]" />
          </div>
        </div>
      </div>

      {showTagline && (
        <p className="mt-2 text-xs text-neutral-300 font-medium tracking-wide">
          We Build Brands. We Run Ads. We Deliver <span className="text-[#FF002B] font-bold">Results.</span>
        </p>
      )}
    </div>
  );
};
