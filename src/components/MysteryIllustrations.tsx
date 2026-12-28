import React from 'react';

export const GoldenKeySVG: React.FC<{ className?: string }> = ({ className = 'w-44 h-20' }) => (
  <svg viewBox="0 0 220 90" fill="none" aria-hidden="true" className={className}>
    <defs>
      <linearGradient id="goldKeyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F8E7BF" />
        <stop offset="35%" stopColor="#D8B372" />
        <stop offset="68%" stopColor="#B88E49" />
        <stop offset="100%" stopColor="#F2DCB0" />
      </linearGradient>
    </defs>
    {/* Ornate fairytale bow handle */}
    <circle cx="44" cy="45" r="28" stroke="url(#goldKeyGrad)" strokeWidth="6.5" />
    <circle cx="44" cy="45" r="19" stroke="#651F35" strokeOpacity="0.35" strokeWidth="1.2" />
    <path
      d="M44 24C52 34 52 56 44 66C36 56 36 34 44 24Z"
      stroke="url(#goldKeyGrad)"
      strokeWidth="3.2"
      fill="none"
    />
    <path
      d="M23 45C33 37 55 37 65 45C55 53 33 53 23 45Z"
      stroke="url(#goldKeyGrad)"
      strokeWidth="3.2"
      fill="none"
    />
    <circle cx="44" cy="45" r="5" fill="#A52A45" stroke="#F8E7BF" strokeWidth="1.5" />
    {/* Crown accents around bow */}
    <circle cx="14" cy="45" r="4" fill="url(#goldKeyGrad)" />
    <circle cx="44" cy="14" r="3.5" fill="url(#goldKeyGrad)" />
    <circle cx="44" cy="76" r="3.5" fill="url(#goldKeyGrad)" />
    {/* Shaft & collar */}
    <rect x="70" y="39" width="124" height="12" rx="6" fill="url(#goldKeyGrad)" />
    <rect x="78" y="34" width="6" height="22" rx="3" fill="#E8CA8C" />
    <rect x="88" y="36" width="4" height="18" rx="2" fill="#B88E49" />
    {/* Engraved shaft highlight */}
    <line x1="98" y1="43" x2="184" y2="43" stroke="#FFF9E8" strokeOpacity="0.65" strokeWidth="1.4" strokeLinecap="round" />
    {/* Key teeth (heart/royal silhouette) */}
    <path
      d="M154 51V70H163V61H170V74H180V51Z"
      fill="url(#goldKeyGrad)"
      stroke="#8D692F"
      strokeWidth="0.9"
    />
    <circle cx="194" cy="45" r="6" fill="url(#goldKeyGrad)" />
  </svg>
);

export const EnchantedRoseSVG: React.FC<{
  petalColor: string;
  innerColor: string;
  letter: string;
  selected?: boolean;
  bloomed?: boolean;
}> = ({ petalColor, innerColor, letter, selected = false, bloomed = false }) => {
  const scale = bloomed ? 1.15 : selected ? 1.07 : 1;
  return (
    <svg viewBox="0 0 120 146" fill="none" className="h-36 w-28 overflow-visible" aria-hidden="true">
      {/* Stem & leaves */}
      <path d="M60 66 Q56 96 60 128" stroke="#536850" strokeWidth="3" strokeLinecap="round" />
      <path d="M59 88 C38 78 30 96 58 98Z" fill="#6F856B" />
      <path d="M61 98 C82 88 90 106 62 108Z" fill="#5D7259" />
      {/* Wax seal / tag bearing the clue letter */}
      <circle
        cx="60"
        cy="128"
        r="15"
        fill={selected || bloomed ? '#C7A46A' : '#FFFDF9'}
        stroke="#C7A46A"
        strokeWidth="1.6"
      />
      <text
        x="60"
        y="134"
        textAnchor="middle"
        fill={selected || bloomed ? '#2C0D18' : '#651F35'}
        fontFamily="Playfair Display, Georgia, serif"
        fontSize="16"
        fontWeight="600"
      >
        {letter}
      </text>
      {/* Rose head */}
      <g
        style={{
          transform: `scale(${scale})`,
          transformOrigin: '60px 44px',
          transition: 'transform 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <ellipse
            key={deg}
            cx="60"
            cy="28"
            rx="16"
            ry="20"
            transform={`rotate(${deg} 60 44)`}
            fill={petalColor}
            fillOpacity={bloomed ? 0.96 : 0.85}
            stroke="#FFF9F2"
            strokeOpacity="0.4"
            strokeWidth="0.8"
          />
        ))}
        <circle cx="60" cy="44" r="14" fill={petalColor} stroke={innerColor} strokeWidth="1.4" />
        <circle cx="60" cy="44" r="7" fill={innerColor} />
        <circle cx="60" cy="44" r="3" fill="#FFF9F2" fillOpacity="0.6" />
      </g>
    </svg>
  );
};

export const TreasureChestSVG: React.FC<{ open: boolean }> = ({ open }) => (
  <svg viewBox="0 0 280 210" fill="none" className="w-full max-w-[270px] overflow-visible" aria-hidden="true">
    <defs>
      <linearGradient id="chestWood" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#7A243F" />
        <stop offset="55%" stopColor="#58162C" />
        <stop offset="100%" stopColor="#3B0D1D" />
      </linearGradient>
      <linearGradient id="chestGold" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor="#F8E7BF" />
        <stop offset="48%" stopColor="#C7A46A" />
        <stop offset="100%" stopColor="#9A7338" />
      </linearGradient>
      <radialGradient id="chestGlow" cx="50%" cy="55%" r="50%">
        <stop offset="0%" stopColor="#FFF0C4" stopOpacity="0.95" />
        <stop offset="50%" stopColor="#E4B86C" stopOpacity="0.45" />
        <stop offset="100%" stopColor="#C7A46A" stopOpacity="0" />
      </radialGradient>
    </defs>

    {/* Ambient golden glow pouring out when opened */}
    {open && <ellipse cx="140" cy="108" rx="115" ry="72" fill="url(#chestGlow)" />}

    {/* Ground shadow */}
    <ellipse cx="140" cy="190" rx="112" ry="11" fill="#2C0D18" fillOpacity="0.22" />

    {/* Open Lid rotated behind base */}
    <g
      style={{
        transform: open ? 'translateY(-30px) scaleY(0.76)' : 'translateY(0px) scaleY(1)',
        transformOrigin: '140px 104px',
        transition: 'transform 0.85s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      <path
        d="M44 104 C44 54 80 34 140 34 C200 34 236 54 236 104 Z"
        fill="url(#chestWood)"
        stroke="url(#chestGold)"
        strokeWidth="5"
      />
      {/* Gold straps over lid */}
      <rect x="78" y="39" width="12" height="65" fill="url(#chestGold)" />
      <rect x="190" y="39" width="12" height="65" fill="url(#chestGold)" />
      <path d="M44 96 H236" stroke="url(#chestGold)" strokeWidth="6" />
    </g>

    {/* Radiant treasure inside */}
    {open && (
      <g>
        <ellipse cx="140" cy="104" rx="84" ry="18" fill="#FFE7A8" fillOpacity="0.9" />
        <circle cx="114" cy="96" r="6" fill="#FFF9E8" />
        <circle cx="142" cy="88" r="8" fill="#FFF5D1" />
        <circle cx="170" cy="97" r="5" fill="#FFF9E8" />
      </g>
    )}

    {/* Chest Base */}
    <rect
      x="42"
      y="104"
      width="196"
      height="82"
      rx="8"
      fill="url(#chestWood)"
      stroke="url(#chestGold)"
      strokeWidth="5"
    />
    {/* Decorative vertical gold bands */}
    <rect x="78" y="106" width="12" height="78" fill="url(#chestGold)" />
    <rect x="190" y="106" width="12" height="78" fill="url(#chestGold)" />
    {/* Bottom trim */}
    <rect x="44" y="172" width="192" height="10" rx="2" fill="url(#chestGold)" />

    {/* Center ornate keyhole plate */}
    <rect
      x="120"
      y="92"
      width="40"
      height="44"
      rx="10"
      fill="url(#chestGold)"
      stroke="#705121"
      strokeWidth="1.5"
    />
    <circle cx="140" cy="110" r="6.5" fill="#2C0D18" />
    <path d="M136.5 112 L134.5 127 H145.5 L143.5 112 Z" fill="#2C0D18" />
  </svg>
);
