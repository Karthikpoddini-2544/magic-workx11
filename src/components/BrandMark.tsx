import React from 'react';
import magicWorkxLogo from '../assets/magic-workx-logo.png';

interface BrandMarkProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

/**
 * Renders the official Magic Workx logo image (preserving exact original proportions).
 * On light backgrounds, sits inside a subtle Deep Aubergine badge so the ivory lettering
 * and warm emblem remain crisply legible.
 */
export const BrandMark: React.FC<BrandMarkProps> = ({
  variant = 'light',
  size = 'md',
}) => {
  const heightClass =
    size === 'sm'
      ? 'h-8 sm:h-9'
      : size === 'lg'
      ? 'h-12 sm:h-14'
      : 'h-9 sm:h-10';

  const img = (
    <img
      src={magicWorkxLogo}
      alt="Magic Workx"
      className={`${heightClass} w-auto object-contain block select-none`}
      draggable={false}
    />
  );

  if (variant === 'dark') {
    return (
      <span className="inline-flex items-center rounded-lg bg-[#241629] px-3 py-1.5">
        {img}
      </span>
    );
  }

  return <span className="inline-flex items-center">{img}</span>;
};
