import React from 'react';
import { SITE } from '../config/site';

interface LogoProps {
  className?: string;
  variant?: 'default' | 'footer';
}

const Logo: React.FC<LogoProps> = ({ className = '', variant = 'default' }) => {
  const height = variant === 'footer' ? 'h-10 md:h-11' : 'h-9 sm:h-10 md:h-11';

  return (
    <span
      className={`inline-flex max-w-[200px] items-center rounded-xl bg-white px-3 py-2 shadow-sm sm:max-w-[240px] ${className}`}
    >
      <img
        src={SITE.logo}
        alt={SITE.name}
        className={`${height} w-auto max-w-full object-contain`}
      />
    </span>
  );
};

export default Logo;
