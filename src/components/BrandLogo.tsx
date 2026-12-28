import React from 'react';

interface BrandLogoProps {
  size?: number;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({ size = 36 }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 64 64"
    width={size}
    height={size}
    role="img"
    aria-label="Logo N1tyHalal"
    className="shrink-0"
  >
    <rect x="2" y="2" width="60" height="60" rx="16" fill="#0F766E" />
    <rect
      x="7"
      y="7"
      width="50"
      height="50"
      rx="12"
      fill="none"
      stroke="#5EEAD4"
      strokeWidth="1.5"
      strokeOpacity="0.55"
    />
    <rect x="29" y="25" width="6" height="25" rx="3" fill="#FAF7F2" />
    <path
      d="M26 20c0-3 2.5-5 6-5 2 0 3.5 1 4.2 2.4h-2.9c-.4-.4-.9-.6-1.5-.6-1.6 0-2.6.9-2.6 2.2 0 1.3.9 2.1 2.6 2.1h5.1v2.8H26.4v-1.2c0-1 .5-1.9 1.4-2.4-.9-.3-1.8-.9-1.8-2.3z"
      fill="#FBBF24"
    />
  </svg>
);
