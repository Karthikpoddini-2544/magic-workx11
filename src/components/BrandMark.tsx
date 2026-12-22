import React from 'react';

interface BrandMarkProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md';
}

export const BrandMark: React.FC<BrandMarkProps> = ({
  variant = 'light',
  size = 'md',
}) => {
  const isLight = variant === 'light';
  const mainFill = isLight ? '#F5F0E6' : '#183B32';
  const sageFill = isLight ? '#A9B7A5' : '#202421';
  const dimClass = size === 'sm' ? 'h-5 w-5' : 'h-6 w-6';
  const textClass =
    size === 'sm'
      ? 'text-[1.05rem] tracking-[-0.03em]'
      : 'text-[1.18rem] tracking-[-0.035em]';

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`${dimClass} shrink-0`}
        aria-hidden="true"
      >
        <rect x="2" y="2" width="10" height="10" fill="#B87550" />
        <rect x="16" y="2" width="10" height="24" fill={mainFill} />
        <rect x="2" y="16" width="10" height="10" fill={sageFill} />
      </svg>
      <span
        className={`font-display font-semibold leading-none ${textClass} ${
          isLight ? 'text-[#F5F0E6]' : 'text-[#183B32]'
        }`}
      >
        Magic<span className="font-normal opacity-80">Workx</span>
      </span>
    </span>
  );
};
