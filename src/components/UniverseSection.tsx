import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CONSTELLATION_STARS, ConstellationStar } from '../data/content';
import { GoldFlourish } from './BotanicalSVG';

// Deterministic ambient star dust so sky feels celestial without flicker on re-render
const AMBIENT_STARS = [
  { x: 6, y: 14, r: 1.2, d: 3.4, delay: 0.2 },
  { x: 12, y: 58, r: 1.5, d: 4.8, delay: 1.1 },
  { x: 24, y: 10, r: 1.1, d: 5.2, delay: 0.6 },
  { x: 27, y: 84, r: 1.3, d: 3.9, delay: 2.0 },
  { x: 46, y: 12, r: 1.6, d: 4.4, delay: 0.9 },
  { x: 49, y: 78, r: 1.0, d: 5.6, delay: 1.4 },
  { x: 62, y: 16, r: 1.4, d: 3.7, delay: 0.4 },
  { x: 67, y: 82, r: 1.2, d: 4.9, delay: 1.7 },
  { x: 79, y: 11, r: 1.5, d: 5.0, delay: 0.8 },
  { x: 89, y: 38, r: 1.1, d: 3.6, delay: 2.2 },
  { x: 92, y: 79, r: 1.4, d: 4.2, delay: 0.3 },
  { x: 10, y: 82, r: 1.0, d: 5.4, delay: 1.6 },
  { x: 42, y: 56, r: 1.2, d: 4.1, delay: 0.7 },
  { x: 75, y: 46, r: 1.1, d: 4.6, delay: 1.3 },
  { x: 60, y: 70, r: 1.3, d: 3.8, delay: 0.5 },
  { x: 85, y: 20, r: 1.0, d: 5.1, delay: 1.9 },
];

export const UniverseSection: React.FC = () => {
  const [selectedStar, setSelectedStar] = useState<ConstellationStar>(CONSTELLATION_STARS[0]);
  const [visitedIds, setVisitedIds] = useState<string[]>([CONSTELLATION_STARS[0].id]);

  const handleSelect = (star: ConstellationStar) => {
    setSelectedStar(star);
    setVisitedIds((prev) => (prev.includes(star.id) ? prev : [...prev, star.id]));
  };

  const starById = Object.fromEntries(CONSTELLATION_STARS.map((s) => [s.id, s]));

  return (
    <section
      id="universe"
      className="relative overflow-hidden night-sky-bg py-24 sm:py-32 text-[#FFF9F2]"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="font-sans text-[12px] tracking-[0.22em] text-[#C7A46A]">
            Chapter One · Under the Stars
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium leading-tight text-[#FFF9F2] text-balance">
            Little Things I Appreciate About You
          </h2>
          <GoldFlourish className="mx-auto my-4 w-36 h-5 text-[#C7A46A]" />
          <p className="font-sans text-[15px] leading-relaxed text-[#F6DCE4]/82">
            Tap any glowing star below to open a quiet note I left up here for you.
          </p>
        </motion.div>

        {/* Constellation Stage */}
        <div className="mt-14 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Interactive Night Sky Canvas */}
          <div className="relative lg:col-span-7 min-h-[340px] sm:min-h-[420px] rounded-2xl border border-[#C7A46A]/28 bg-[#160811]/55 overflow-hidden shadow-[0_24px_60px_-24px_rgba(0,0,0,0.65)]">
            {/* Ambient background starfield SVG */}
            <svg
              viewBox="0 0 100 100"
              preserveAspectRatio="none"
              className="pointer-events-none absolute inset-0 h-full w-full"
              aria-hidden="true"
            >
              {AMBIENT_STARS.map((st, idx) => (
                <circle
                  key={idx}
                  cx={st.x}
                  cy={st.y}
                  r={st.r * 0.26}
                  fill="#FFF9F2"
                  className="animate-twinkle"
                  style={
                    {
                      '--twinkle-duration': `${st.d}s`,
                      '--twinkle-delay': `${st.delay}s`,
                    } as React.CSSProperties
                  }
                />
              ))}

              {/* Constellation connecting lines */}
              {CONSTELLATION_STARS.map((star) =>
                star.connections.map((targetId) => {
                  const target = starById[targetId];
                  if (!target) return null;
                  const isActive =
                    selectedStar.id === star.id || selectedStar.id === target.id;
                  return (
                    <line
                      key={`${star.id}-${targetId}`}
                      x1={star.x}
                      y1={star.y}
                      x2={target.x}
                      y2={target.y}
                      stroke={isActive ? '#C7A46A' : '#F6DCE4'}
                      strokeOpacity={isActive ? 0.72 : 0.2}
                      strokeWidth={isActive ? 0.35 : 0.18}
                      strokeDasharray={isActive ? 'none' : '1 1.4'}
                      className="transition-all duration-500"
                    />
                  );
                })
              )}
            </svg>

            {/* Interactive clickable stars */}
            {CONSTELLATION_STARS.map((star) => {
              const isSelected = selectedStar.id === star.id;
              const isVisited = visitedIds.includes(star.id);
              return (
                <button
                  key={star.id}
                  type="button"
                  onClick={() => handleSelect(star)}
                  style={{ left: `${star.x}%`, top: `${star.y}%` }}
                  aria-label={`Reveal celebration for ${star.label}`}
                  aria-pressed={isSelected}
                  className="group absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center cursor-pointer focus-visible:outline-[#C7A46A] rounded-full p-2"
                >
                  <span
                    className={`relative flex items-center justify-center rounded-full transition-all duration-300 ${
                      isSelected ? 'scale-125' : 'group-hover:scale-115'
                    }`}
                  >
                    {/* Soft glow halo */}
                    <span
                      className={`absolute rounded-full transition-opacity duration-500 ${
                        isSelected
                          ? 'h-12 w-12 bg-[#C7A46A]/28 blur-md opacity-100'
                          : 'h-8 w-8 bg-[#F6DCE4]/18 blur-sm opacity-60 group-hover:opacity-100'
                      }`}
                    />
                    {/* Four-point star SVG */}
                    <svg
                      width={star.size + (isSelected ? 10 : 4)}
                      height={star.size + (isSelected ? 10 : 4)}
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                      className="relative z-10"
                    >
                      <path
                        d="M12 1L14.3 9.7L23 12L14.3 14.3L12 23L9.7 14.3L1 12L9.7 9.7L12 1Z"
                        fill={isSelected ? '#FFE9C2' : isVisited ? '#F6DCE4' : '#FFF9F2'}
                      />
                    </svg>
                  </span>
                  <span
                    className={`mt-1.5 whitespace-nowrap font-sans text-[11px] tracking-wide transition-colors ${
                      isSelected
                        ? 'text-[#FFE9C2] font-medium'
                        : 'text-[#F6DCE4]/75 group-hover:text-[#FFF9F2]'
                    }`}
                  >
                    {star.shortTitle}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Selected Star Reveal Panel */}
          <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[#C7A46A]/35 bg-[#2A0F1D]/72 p-7 sm:p-9 backdrop-blur-sm">
            <div>
              <p className="font-sans text-[12px] tracking-[0.18em] text-[#C7A46A]">
                {visitedIds.length} of {CONSTELLATION_STARS.length} notes opened
              </p>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedStar.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  className="mt-6"
                >
                  <p className="font-script text-3xl text-[#D99AAA]">
                    Just for you
                  </p>
                  <h3 className="mt-1 font-editorial text-3xl font-medium text-[#FFF9F2]">
                    {selectedStar.label}
                  </h3>
                  <div className="my-5 h-[1px] w-16 bg-[#C7A46A]/55" />
                  <p className="font-sans text-[15.5px] leading-[1.82] text-[#F6DCE4]/90">
                    {selectedStar.message}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Quick star selector buttons */}
            <div className="mt-8 border-t border-[#C7A46A]/22 pt-5">
              <div className="flex flex-wrap gap-2">
                {CONSTELLATION_STARS.map((star) => {
                  const active = star.id === selectedStar.id;
                  return (
                    <button
                      key={star.id}
                      type="button"
                      onClick={() => handleSelect(star)}
                      className={`rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                        active
                          ? 'border-[#C7A46A] bg-[#C7A46A] text-[#2C0D18]'
                          : 'border-[#C7A46A]/35 text-[#F6DCE4]/85 hover:border-[#C7A46A] hover:text-[#FFF9F2]'
                      }`}
                    >
                      {star.shortTitle}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
