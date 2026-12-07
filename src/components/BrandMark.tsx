import React, { useState } from 'react';

interface BrandMarkProps {
  size?: number;
  className?: string;
}

export const BrandMark: React.FC<BrandMarkProps> = ({ size = 40, className = '' }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (imgFailed) {
    return (
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
      >
        <rect width="64" height="64" rx="14" className="fill-charcoal-900 dark:fill-charcoal-850" />
        <path
          d="M13 20H29L14 44H30"
          className="stroke-white"
          strokeWidth="3.3"
          strokeLinecap="square"
        />
        <path
          d="M34 44V20L42.5 34L51 20V44"
          className="stroke-bronze-400"
          strokeWidth="3.3"
          strokeLinecap="square"
        />
      </svg>
    );
  }

  return (
    <div
      style={{ width: size, height: size }}
      className={`relative shrink-0 overflow-hidden rounded-lg ${className}`}
    >
      <img
        src="/media/zm-logo-watermark.png"
        alt="Zacc Munuhe ZM Logo"
        onError={() => setImgFailed(true)}
        className="h-full w-full object-contain dark:hidden"
      />
      <img
        src="/media/zm-logo.jpg"
        alt="Zacc Munuhe ZM Logo"
        onError={() => setImgFailed(true)}
        className="hidden h-full w-full object-cover dark:block"
      />
    </div>
  );
};
