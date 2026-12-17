import React from 'react';

interface LogoProps {
  className?: string;
  monochrome?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export const Logo: React.FC<LogoProps> = ({ className = '', monochrome = false, size = 'md' }) => {
  const dimensions = {
    sm: { height: '28px', width: '90px' },
    md: { height: '36px', width: '120px' },
    lg: { height: '48px', width: '160px' },
  }[size];

  const goldColor = monochrome ? '#FFFFFF' : '#C9A24B';

  return (
    <div className={`flex items-center gap-1.5 sm:gap-2 select-none ${className}`} style={{ height: dimensions.height }}>
      <svg
        viewBox="0 0 200 60"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-auto shrink-0"
      >
        {/* F */}
        <path
          d="M15 10H38V18H24V26H35V34H24V50H15V10Z"
          fill="#FFFFFF"
        />
        {/* I */}
        <path
          d="M47 10H56V50H47V10Z"
          fill="#FFFFFF"
        />
        {/* T */}
        <path
          d="M65 10H92V18H82V50H73V18H65V10Z"
          fill="#FFFFFF"
        />

        {/* Space */}
        {/* IN */}
        {/* I with Gold Lightning Bolt */}
        <path
          d="M115 10H124V32H115V10Z"
          fill="#FFFFFF"
        />
        {/* Golden Lightning Bolt replacing dot or piercing the I */}
        <path
          d="M128 5L113 28H122L116 55L135 26H123L128 5Z"
          fill={goldColor}
        />

        {/* N */}
        <path
          d="M142 10H151L167 38V10H176V50H167L151 22V50H142V10Z"
          fill="#FFFFFF"
        />
      </svg>
      <div className="hidden xs:flex sm:flex flex-col">
        <span className="text-[9px] sm:text-[10px] tracking-[0.18em] sm:tracking-[0.25em] text-[#B0B0B0] font-montserrat font-semibold uppercase">
          International
        </span>
      </div>
    </div>
  );
};
