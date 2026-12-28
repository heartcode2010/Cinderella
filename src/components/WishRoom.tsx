import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RotateCcw, Heart } from 'lucide-react';
import { GoldFlourish } from './BotanicalSVG';

const WISH_STORAGE_KEY = 'unique_cinderella_birthday_wish_v1';

const SPARK_BURST = [
  { x: -120, y: -90, delay: 0 },
  { x: -70, y: -120, delay: 0.05 },
  { x: -20, y: -135, delay: 0.08 },
  { x: 30, y: -130, delay: 0.03 },
  { x: 85, y: -110, delay: 0.06 },
  { x: 125, y: -80, delay: 0.09 },
  { x: -95, y: -50, delay: 0.1 },
  { x: 100, y: -45, delay: 0.12 },
];

export const WishRoom: React.FC = () => {
  const [candlesLit, setCandlesLit] = useState(true);
  const [wishText, setWishText] = useState('');
  const [savedWish, setSavedWish] = useState<string | null>(null);
  const [justSubmitted, setJustSubmitted] = useState(false);

  useEffect(() => {
    try {
      const existing = window.localStorage.getItem(WISH_STORAGE_KEY);
      if (existing) {
        setSavedWish(existing);
      }
    } catch {
      // Ignore storage access errors in private mode
    }
  }, []);

  const handleBlowOut = () => {
    setCandlesLit(false);
  };

  const handleRelight = () => {
    setCandlesLit(true);
  };

  const handleSaveWish = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = wishText.trim();
    if (!cleaned) return;
    setSavedWish(cleaned);
    setWishText('');
    setJustSubmitted(true);
    try {
      window.localStorage.setItem(WISH_STORAGE_KEY, cleaned);
    } catch {
      // Safe fallback
    }
  };

  return (
    <section
      id="wishes"
      className="relative overflow-hidden bg-[#FFF9F2] paper-grain py-24 sm:py-32"
    >
      <div className="mx-auto max-w-4xl px-5 sm:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-sans text-[12px] tracking-[0.22em] text-[#9C7A42]">
            Chapter Six · Make a Wish
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium leading-tight text-[#651F35] text-balance">
            Close your eyes, Cinderella. Make a wish.
          </h2>
          <GoldFlourish className="mx-auto my-4 w-36 h-5 text-[#C7A46A]" />
        </motion.div>

        {/* Illustrated Luxury Two-Tier Birthday Cake */}
        <div className="relative mx-auto mt-10 flex max-w-sm flex-col items-center">
          {/* Ambient golden burst when candles are blown out */}
          <AnimatePresence>
            {!candlesLit && (
              <div className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2">
                {SPARK_BURST.map((sp, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 1, x: 0, y: 0, scale: 0.4 }}
                    animate={{ opacity: 0, x: sp.x, y: sp.y, scale: 1.2 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.15, delay: sp.delay, ease: 'easeOut' }}
                    className="absolute h-2.5 w-2.5 rounded-full bg-[#C7A46A]"
                  />
                ))}
              </div>
            )}
          </AnimatePresence>

          <svg
            viewBox="0 0 320 265"
            className="w-full max-w-[310px] overflow-visible"
            role="img"
            aria-label={
              candlesLit
                ? 'Illustrated two-tier birthday cake with five lit candles'
                : 'Illustrated two-tier birthday cake with five extinguished candles'
            }
          >
            <defs>
              <radialGradient id="flameGlow" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#FFE9A8" stopOpacity="0.85" />
                <stop offset="55%" stopColor="#C7A46A" stopOpacity="0.25" />
                <stop offset="100%" stopColor="#C7A46A" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="cakeCream" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#F5E4D3" />
                <stop offset="50%" stopColor="#FFFDF9" />
                <stop offset="100%" stopColor="#F1DBC8" />
              </linearGradient>
              <linearGradient id="cakeBlush" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#E6BEC9" />
                <stop offset="50%" stopColor="#F6DCE4" />
                <stop offset="100%" stopColor="#DFB2BF" />
              </linearGradient>
              <linearGradient id="standGold" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#B59155" />
                <stop offset="50%" stopColor="#E3C78F" />
                <stop offset="100%" stopColor="#A37E42" />
              </linearGradient>
            </defs>

            {/* Candles (5 graceful tapers) */}
            {[104, 132, 160, 188, 216].map((cx, i) => {
              const topY = i === 2 ? 32 : i % 2 === 0 ? 44 : 38;
              return (
                <g key={cx}>
                  {/* Candle taper body */}
                  <rect
                    x={cx - 4}
                    y={topY}
                    width="8"
                    height={94 - topY}
                    rx="2"
                    fill={i % 2 === 0 ? '#FFFDF9' : '#F6DCE4'}
                    stroke="#C7A46A"
                    strokeWidth="0.8"
                  />
                  {/* Diagonal gold ribbon */}
                  <line
                    x1={cx - 4}
                    y1={topY + 12}
                    x2={cx + 4}
                    y2={topY + 20}
                    stroke="#C7A46A"
                    strokeWidth="0.9"
                    strokeOpacity="0.6"
                  />
                  {/* Wick */}
                  <line
                    x1={cx}
                    y1={topY}
                    x2={cx}
                    y2={topY - 6}
                    stroke="#3C232A"
                    strokeWidth="1.2"
                  />

                  {/* Flame when lit */}
                  {candlesLit ? (
                    <g>
                      <circle cx={cx} cy={topY - 15} r="20" fill="url(#flameGlow)" />
                      <path
                        d={`M ${cx} ${topY - 26} C ${cx + 6} ${topY - 16} ${cx + 5} ${topY - 7} ${cx} ${topY - 6} C ${cx - 5} ${topY - 7} ${cx - 6} ${topY - 16} ${cx} ${topY - 26} Z`}
                        fill="#F4B740"
                        className="animate-flame"
                        style={{
                          transformOrigin: `${cx}px ${topY - 6}px`,
                          animationDelay: `${i * -0.35}s`,
                        }}
                      />
                      <ellipse
                        cx={cx}
                        cy={topY - 11}
                        rx="2"
                        ry="4"
                        fill="#FFF8DA"
                      />
                    </g>
                  ) : (
                    /* Gentle drifting smoke wisp when extinguished */
                    <motion.path
                      d={`M ${cx} ${topY - 8} Q ${cx - 6} ${topY - 22} ${cx + 4} ${topY - 34} T ${cx - 2} ${topY - 52}`}
                      stroke="#9C878C"
                      strokeWidth="1.4"
                      fill="none"
                      strokeLinecap="round"
                      initial={{ pathLength: 0, opacity: 0.7 }}
                      animate={{ pathLength: 1, opacity: 0, y: -12 }}
                      transition={{ duration: 1.9, delay: i * 0.08, ease: 'easeOut' }}
                    />
                  )}
                </g>
              );
            })}

            {/* Top Tier */}
            <rect x="86" y="92" width="148" height="58" rx="8" fill="url(#cakeCream)" stroke="#C7A46A" strokeOpacity="0.45" />
            {/* Soft blush frosting scallop */}
            <path
              d="M86 100 Q100 118 115 104 Q130 120 145 104 Q160 122 175 104 Q190 120 205 104 Q220 118 234 100 L234 94 Q234 90 226 90 L94 90 Q86 90 86 94 Z"
              fill="#F6DCE4"
            />
            {/* Delicate rosebuds on top edge */}
            {[112, 160, 208].map((rx) => (
              <g key={rx}>
                <circle cx={rx} cy="92" r="5" fill="#A52A45" fillOpacity="0.88" />
                <circle cx={rx} cy="92" r="2" fill="#F6DCE4" />
              </g>
            ))}

            {/* Bottom Tier */}
            <rect x="48" y="148" width="224" height="72" rx="10" fill="url(#cakeBlush)" stroke="#C7A46A" strokeOpacity="0.5" />
            {/* Cream pearl piping divider */}
            {[62, 82, 102, 122, 142, 162, 182, 202, 222, 242, 260].map((px) => (
              <circle key={px} cx={px} cy="150" r="4" fill="#FFFDF9" stroke="#C7A46A" strokeWidth="0.5" />
            ))}
            {/* Gold foil band */}
            <rect x="48" y="182" width="224" height="8" fill="url(#standGold)" fillOpacity="0.55" />
            {/* Centered script monogram on bottom tier */}
            <text
              x="160"
              y="209"
              textAnchor="middle"
              fill="#651F35"
              fontFamily="Allura, cursive"
              fontSize="24"
            >
              Cinderella
            </text>

            {/* Luxury Gold Cake Pedestal */}
            <ellipse cx="160" cy="222" rx="134" ry="12" fill="url(#standGold)" />
            <ellipse cx="160" cy="220" rx="130" ry="9" fill="#FFFDF9" fillOpacity="0.55" />
            <path d="M138 232 L182 232 L192 254 L128 254 Z" fill="url(#standGold)" />
            <ellipse cx="160" cy="255" rx="54" ry="7" fill="url(#standGold)" />
          </svg>

          {/* Candle Action Button */}
          <div className="mt-6 flex items-center gap-3">
            {candlesLit ? (
              <button
                type="button"
                onClick={handleBlowOut}
                className="inline-flex items-center gap-2 rounded-full bg-[#651F35] px-7 py-3 text-sm font-medium tracking-wide text-[#FFF9F2] shadow-[0_14px_30px_-14px_rgba(101,31,53,0.65)] transition-all hover:bg-[#A52A45] hover:-translate-y-0.5 cursor-pointer"
              >
                <Sparkles className="h-4 w-4 text-[#FFE9C2]" />
                <span>Blow Out the Candles</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={handleRelight}
                className="inline-flex items-center gap-2 rounded-full border border-[#C7A46A] px-6 py-2.5 text-sm font-medium text-[#651F35] transition-colors hover:bg-[#F8EBDD] cursor-pointer"
              >
                <RotateCcw className="h-4 w-4" />
                <span>Relight Candles</span>
              </button>
            )}
          </div>

          <AnimatePresence>
            {!candlesLit && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="mt-5 font-script text-4xl text-[#A52A45]"
              >
                Now make a wish, Cinderella.
              </motion.p>
            )}
          </AnimatePresence>
        </div>

        {/* Personal Wish Composer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="mx-auto mt-12 max-w-xl rounded-xl border border-[#C7A46A]/45 bg-[#FFFDF9] p-7 sm:p-9 shadow-[0_20px_50px_-28px_rgba(101,31,53,0.22)] text-left"
        >
          <p className="font-editorial text-xl font-medium text-[#651F35]">
            Keep a Birthday Wish Here
          </p>
          <p className="mt-1 font-sans text-sm text-[#6C595E]">
            Write one hope you are carrying into this new year. It stays privately right here on
            your device so you can look back at it later.
          </p>

          <form onSubmit={handleSaveWish} className="mt-5 space-y-4">
            <label htmlFor="birthday-wish-input" className="sr-only">
              Write your personal birthday wish
            </label>
            <textarea
              id="birthday-wish-input"
              rows={3}
              value={wishText}
              onChange={(e) => setWishText(e.target.value)}
              placeholder="This year, I wish for..."
              className="w-full resize-none rounded-lg border border-[#C7A46A]/45 bg-[#FFF9F2] px-4 py-3 font-sans text-[15px] text-[#2A2123] placeholder:text-[#6C595E]/60 focus:border-[#A52A45] focus:outline-none"
            />
            <div className="flex flex-wrap items-center justify-between gap-3">
              <button
                type="submit"
                disabled={!wishText.trim()}
                className="inline-flex items-center gap-2 rounded-full bg-[#A52A45] px-6 py-2.5 text-sm font-medium text-[#FFF9F2] transition-all hover:bg-[#651F35] disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
              >
                <Heart className="h-4 w-4" />
                <span>Send My Wish</span>
              </button>
              <span className="font-sans text-xs text-[#6C595E]">
                No sign-in required · Private to this device
              </span>
            </div>
          </form>

          <AnimatePresence>
            {savedWish && (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 rounded-lg border border-[#C7A46A]/40 bg-[#F6DCE4]/35 p-5"
              >
                <p className="font-sans text-[11px] font-medium tracking-[0.18em] text-[#9C7A42]">
                  {justSubmitted
                    ? 'Your wish has been tucked safely beneath the stars'
                    : 'Your saved birthday wish'}
                </p>
                <p className="mt-2 font-editorial text-lg italic text-[#651F35]">
                  “{savedWish}”
                </p>
                {justSubmitted && (
                  <p className="mt-2 font-sans text-xs text-[#6C595E]">
                    May the coming year answer this with even greater beauty than you imagined.
                  </p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
