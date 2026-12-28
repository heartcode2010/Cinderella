import React from 'react';

interface FloatingPetalsProps {
  variant?: 'light' | 'dark';
  count?: number;
}

const PETAL_PRESETS = [
  { left: 6, size: 12, duration: 19, delay: 0, sway: 46, spin: 240, opacity: 0.45 },
  { left: 16, size: 10, duration: 23, delay: -6, sway: -38, spin: 310, opacity: 0.35 },
  { left: 28, size: 14, duration: 21, delay: -12, sway: 54, spin: 210, opacity: 0.4 },
  { left: 41, size: 9, duration: 18, delay: -4, sway: -44, spin: 280, opacity: 0.35 },
  { left: 53, size: 13, duration: 25, delay: -9, sway: 32, spin: 260, opacity: 0.42 },
  { left: 64, size: 11, duration: 20, delay: -15, sway: -52, spin: 320, opacity: 0.36 },
  { left: 76, size: 13, duration: 22, delay: -2, sway: 40, spin: 230, opacity: 0.44 },
  { left: 88, size: 10, duration: 24, delay: -11, sway: -34, spin: 295, opacity: 0.38 },
  { left: 93, size: 12, duration: 19, delay: -7, sway: -28, spin: 250, opacity: 0.42 },
  { left: 34, size: 8, duration: 26, delay: -17, sway: 26, spin: 200, opacity: 0.3 },
];

export const FloatingPetals: React.FC<FloatingPetalsProps> = ({ variant = 'light', count = 10 }) => {
  const petals = PETAL_PRESETS.slice(0, count);
  return (
    <div className="pointer-events-none fixed inset-0 z-10 overflow-hidden" aria-hidden="true">
      {petals.map((p, idx) => (
        <span
          key={idx}
          className="animate-petal absolute -top-6 rounded-tl-full rounded-br-full"
          style={
            {
              left: `${p.left}%`,
              width: `${p.size}px`,
              height: `${p.size * 0.72}px`,
              background:
                variant === 'dark'
                  ? idx % 3 === 0
                    ? 'linear-gradient(135deg, rgba(199,164,106,0.75), rgba(165,42,69,0.55))'
                    : 'linear-gradient(135deg, rgba(246,220,228,0.65), rgba(217,154,170,0.45))'
                  : idx % 3 === 0
                  ? 'linear-gradient(135deg, rgba(199,164,106,0.42), rgba(217,154,170,0.32))'
                  : 'linear-gradient(135deg, rgba(246,220,228,0.85), rgba(217,154,170,0.52))',
              '--petal-duration': `${p.duration}s`,
              '--petal-delay': `${p.delay}s`,
              '--petal-sway': `${p.sway}px`,
              '--petal-spin': `${p.spin}deg`,
              '--petal-opacity': `${p.opacity}`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
};
