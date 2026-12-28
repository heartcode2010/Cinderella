import React from 'react';

export const GoldFlourish: React.FC<{ className?: string }> = ({ className = 'w-40 h-6' }) => (
  <svg
    viewBox="0 0 220 28"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <path
      d="M8 14H86M134 14H212"
      stroke="currentColor"
      strokeWidth="0.9"
      strokeOpacity="0.6"
    />
    <path
      d="M96 14C102 7 107 7 110 14C113 7 118 7 124 14C118 21 113 21 110 14C107 21 102 21 96 14Z"
      stroke="currentColor"
      strokeWidth="0.95"
      fill="none"
    />
    <circle cx="110" cy="14" r="2.2" fill="currentColor" />
    <circle cx="88" cy="14" r="1.4" fill="currentColor" fillOpacity="0.7" />
    <circle cx="132" cy="14" r="1.4" fill="currentColor" fillOpacity="0.7" />
  </svg>
);

export const CornerBotanical: React.FC<{ className?: string }> = ({ className = 'w-28 h-28' }) => (
  <svg viewBox="0 0 120 120" fill="none" aria-hidden="true" className={className}>
    <path
      d="M6 112C14 78 36 48 106 14"
      stroke="#C7A46A"
      strokeWidth="1"
      strokeOpacity="0.6"
      strokeLinecap="round"
    />
    <path
      d="M28 74C22 60 28 48 40 48C38 62 34 70 28 74Z"
      stroke="#D99AAA"
      strokeWidth="0.9"
      fill="#F6DCE4"
      fillOpacity="0.45"
    />
    <path
      d="M52 52C50 38 60 28 72 30C68 42 60 50 52 52Z"
      stroke="#D99AAA"
      strokeWidth="0.9"
      fill="#F6DCE4"
      fillOpacity="0.38"
    />
    <path
      d="M44 68C58 68 68 60 72 48C58 50 48 58 44 68Z"
      stroke="#C7A46A"
      strokeWidth="0.85"
      fill="#F8EBDD"
      fillOpacity="0.55"
    />
    <circle cx="106" cy="14" r="3" fill="#C7A46A" fillOpacity="0.5" />
    <circle cx="94" cy="21" r="2" fill="#D99AAA" fillOpacity="0.55" />
    <circle cx="17" cy="92" r="2.2" fill="#D99AAA" fillOpacity="0.45" />
  </svg>
);

export const WaxSeal: React.FC<{
  color?: string;
  monogram?: string;
  size?: number;
  className?: string;
}> = ({ color = '#651F35', monogram = 'U', size = 64, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 80 80"
    fill="none"
    aria-hidden="true"
    className={className}
  >
    <defs>
      <radialGradient id={`wax-${color.replace('#', '')}`} cx="35%" cy="32%" r="70%">
        <stop offset="0%" stopColor="#D66D81" stopOpacity="0.35" />
        <stop offset="45%" stopColor={color} />
        <stop offset="100%" stopColor="#3B0E1D" />
      </radialGradient>
    </defs>
    {/* Organic hand-pressed wax perimeter */}
    <path
      d="M40 5C48 4 56 8 62 13C69 18 75 26 75 36C76 46 72 56 65 63C58 70 49 75 39 75C28 75 18 71 12 62C5 54 4 44 6 34C8 24 14 14 23 9C29 6 34 5 40 5Z"
      fill={`url(#wax-${color.replace('#', '')})`}
    />
    <circle cx="40" cy="40" r="26" stroke="#C7A46A" strokeOpacity="0.55" strokeWidth="1" />
    <circle cx="40" cy="40" r="22" stroke="#FFF9F2" strokeOpacity="0.18" strokeWidth="0.7" />
    <text
      x="40"
      y="47"
      textAnchor="middle"
      fill="#FFF5E6"
      fontFamily="Cormorant Garamond, Georgia, serif"
      fontSize="26"
      fontStyle="italic"
      fontWeight="500"
    >
      {monogram}
    </text>
  </svg>
);

export const RoseSprigDivider: React.FC<{ className?: string }> = ({ className = 'w-56 h-10' }) => (
  <svg viewBox="0 0 260 40" fill="none" aria-hidden="true" className={className}>
    <line x1="8" y1="20" x2="104" y2="20" stroke="#C7A46A" strokeOpacity="0.5" strokeWidth="0.8" />
    <line x1="156" y1="20" x2="252" y2="20" stroke="#C7A46A" strokeOpacity="0.5" strokeWidth="0.8" />
    <path d="M112 20C118 14 123 14 126 20C123 26 118 26 112 20Z" fill="#D99AAA" fillOpacity="0.45" stroke="#A52A45" strokeWidth="0.6" />
    <path d="M148 20C142 14 137 14 134 20C137 26 142 26 148 20Z" fill="#D99AAA" fillOpacity="0.45" stroke="#A52A45" strokeWidth="0.6" />
    <circle cx="130" cy="20" r="5" fill="#A52A45" fillOpacity="0.78" />
    <circle cx="130" cy="20" r="2" fill="#FFF9F2" fillOpacity="0.85" />
  </svg>
);
