import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GARDEN_FLOWERS, GardenFlower } from '../data/content';
import { GoldFlourish } from './BotanicalSVG';

const FlowerHead: React.FC<{ flower: GardenFlower; bloomed: boolean }> = ({ flower, bloomed }) => {
  const petalScale = bloomed ? 1.18 : 0.78;
  return (
    <g
      style={{
        transform: `scale(${petalScale})`,
        transformOrigin: '40px 36px',
        transition: 'transform 0.55s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {flower.type === 'tulip' ? (
        <>
          <ellipse cx="32" cy="34" rx="10" ry="15" transform="rotate(-18 32 34)" fill={flower.petalColor} fillOpacity="0.88" />
          <ellipse cx="48" cy="34" rx="10" ry="15" transform="rotate(18 48 34)" fill={flower.petalColor} fillOpacity="0.88" />
          <ellipse cx="40" cy="32" rx="9" ry="16" fill={flower.petalColor} />
          <circle cx="40" cy="34" r={bloomed ? 5.2 : 2.5} fill={flower.centerColor} />
        </>
      ) : flower.type === 'rose' ? (
        <>
          {[0, 60, 120, 180, 240, 300].map((deg) => (
            <ellipse
              key={deg}
              cx="40"
              cy="24"
              rx="10.5"
              ry="13"
              transform={`rotate(${deg} 40 36)`}
              fill={flower.petalColor}
              fillOpacity={bloomed ? 0.9 : 0.72}
              stroke="#FFF9F2"
              strokeOpacity="0.35"
              strokeWidth="0.6"
            />
          ))}
          <circle cx="40" cy="36" r="8" fill={flower.petalColor} stroke={flower.centerColor} strokeWidth="1" />
          <circle cx="40" cy="36" r={bloomed ? 4 : 2.4} fill={flower.centerColor} />
        </>
      ) : (
        <>
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <ellipse
              key={deg}
              cx="40"
              cy="22"
              rx={flower.type === 'camellia' ? 8.5 : 7}
              ry="14"
              transform={`rotate(${deg} 40 36)`}
              fill={flower.petalColor}
              fillOpacity={bloomed ? 0.94 : 0.78}
              stroke="#651F35"
              strokeOpacity="0.16"
              strokeWidth="0.6"
            />
          ))}
          <circle cx="40" cy="36" r={bloomed ? 6 : 4} fill={flower.centerColor} />
        </>
      )}
    </g>
  );
};

export const SecretGarden: React.FC = () => {
  const [selectedId, setSelectedId] = useState<string>(GARDEN_FLOWERS[0].id);
  const [bloomedIds, setBloomedIds] = useState<string[]>([GARDEN_FLOWERS[0].id]);

  const activeFlower =
    GARDEN_FLOWERS.find((f) => f.id === selectedId) ?? GARDEN_FLOWERS[0];

  const handleBloom = (flower: GardenFlower) => {
    setSelectedId(flower.id);
    setBloomedIds((prev) => (prev.includes(flower.id) ? prev : [...prev, flower.id]));
  };

  const handleBloomAll = () => {
    setBloomedIds(GARDEN_FLOWERS.map((f) => f.id));
  };

  return (
    <section
      id="garden"
      className="relative overflow-hidden py-24 sm:py-32"
      style={{
        background: 'linear-gradient(180deg, #F8EBDD 0%, #FBF3EA 52%, #F6DCE4 100%)',
      }}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="font-sans text-[12px] tracking-[0.22em] text-[#9C7A42]">
            Chapter Five · The Secret Garden
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium leading-tight text-[#651F35]">
            Eight Blooms, Eight Wishes for You
          </h2>
          <GoldFlourish className="mx-auto my-4 w-36 h-5 text-[#C7A46A]" />
          <p className="font-sans text-[15px] leading-relaxed text-[#6C595E]">
            Tap any flower below to watch it open and read a birthday wish I planted here for you.
          </p>
        </motion.div>

        {/* Active Wish Keepsake Banner */}
        <div className="mt-10 mx-auto max-w-2xl rounded-xl border border-[#C7A46A]/50 bg-[#FFFDF9]/92 px-6 py-7 sm:px-10 text-center shadow-[0_20px_48px_-26px_rgba(101,31,53,0.22)]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeFlower.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35 }}
            >
              <p className="font-script text-2xl sm:text-3xl text-[#A52A45]">
                {activeFlower.name}
              </p>
              <p className="mt-2 font-editorial text-xl sm:text-[23px] italic leading-relaxed text-[#651F35] text-balance">
                “{activeFlower.wish}”
              </p>
            </motion.div>
          </AnimatePresence>
          <div className="mt-5 flex items-center justify-center gap-4 text-xs text-[#6C595E]">
            <span className="tabular-nums">
              {bloomedIds.length} of {GARDEN_FLOWERS.length} in bloom
            </span>
            {bloomedIds.length < GARDEN_FLOWERS.length && (
              <>
                <span aria-hidden="true">·</span>
                <button
                  type="button"
                  onClick={handleBloomAll}
                  className="font-medium text-[#651F35] underline underline-offset-4 hover:text-[#A52A45] cursor-pointer"
                >
                  Bloom all
                </button>
              </>
            )}
          </div>
        </div>

        {/* Interactive Flower Bed */}
        <div className="mt-12 border-b border-[#C7A46A]/45 pb-2">
          <div className="grid grid-cols-4 gap-x-2 gap-y-8 sm:grid-cols-8 items-end justify-items-center">
            {GARDEN_FLOWERS.map((flower, idx) => {
              const isBloomed = bloomedIds.includes(flower.id);
              const isSelected = selectedId === flower.id;
              return (
                <button
                  key={flower.id}
                  type="button"
                  onClick={() => handleBloom(flower)}
                  aria-label={`Bloom ${flower.name} to reveal birthday wish`}
                  aria-pressed={isSelected}
                  className="group relative flex flex-col items-center cursor-pointer focus-visible:outline-[#A52A45] rounded-lg px-1 pt-2"
                >
                  <div
                    className={`animate-sway transition-transform duration-300 ${
                      isSelected ? 'scale-105' : 'group-hover:scale-105'
                    }`}
                    style={{ animationDelay: `${idx * -0.7}s` }}
                  >
                    <svg
                      width="76"
                      height={flower.stemHeight + 66}
                      viewBox={`0 0 80 ${flower.stemHeight + 66}`}
                      fill="none"
                      aria-hidden="true"
                      className="overflow-visible"
                    >
                      {/* Graceful botanical stem */}
                      <path
                        d={`M40 42 Q ${idx % 2 === 0 ? 34 : 46} ${42 + flower.stemHeight * 0.5} 40 ${flower.stemHeight + 62}`}
                        stroke="#586B55"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                      {/* Delicate leaves */}
                      <path
                        d={`M39 ${42 + flower.stemHeight * 0.42} C22 ${34 + flower.stemHeight * 0.42} 18 ${52 + flower.stemHeight * 0.42} 39 ${52 + flower.stemHeight * 0.42}Z`}
                        fill="#7D9178"
                        fillOpacity="0.82"
                      />
                      <path
                        d={`M41 ${42 + flower.stemHeight * 0.58} C58 ${32 + flower.stemHeight * 0.58} 62 ${50 + flower.stemHeight * 0.58} 41 ${52 + flower.stemHeight * 0.58}Z`}
                        fill="#6B7F66"
                        fillOpacity="0.85"
                      />
                      <FlowerHead flower={flower} bloomed={isBloomed} />
                    </svg>
                  </div>
                  <span
                    className={`mt-1.5 text-center font-sans text-[11px] leading-tight transition-colors ${
                      isSelected ? 'font-medium text-[#651F35]' : 'text-[#6C595E] group-hover:text-[#651F35]'
                    }`}
                  >
                    {flower.name}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
