import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { GoldFlourish } from './BotanicalSVG';
import { GoldenKeySVG } from './MysteryIllustrations';
import { musicEngine } from '../utils/musicEngine';

interface GreatUnlockingProps {
  onEnteredWorld: () => void;
}

const SPARKLES = [
  { x: -160, y: -110, size: 10, delay: 0.1 },
  { x: -95, y: -145, size: 7, delay: 0.2 },
  { x: -25, y: -160, size: 11, delay: 0.15 },
  { x: 45, y: -148, size: 8, delay: 0.22 },
  { x: 115, y: -120, size: 10, delay: 0.18 },
  { x: 170, y: -60, size: 7, delay: 0.25 },
  { x: -175, y: -20, size: 8, delay: 0.3 },
  { x: -110, y: 40, size: 9, delay: 0.28 },
  { x: 120, y: 35, size: 9, delay: 0.32 },
  { x: 0, y: -40, size: 12, delay: 0.12 },
];

export const GreatUnlocking: React.FC<GreatUnlockingProps> = ({ onEnteredWorld }) => {
  const [phase, setPhase] = useState<'ready' | 'key-moving' | 'opening' | 'welcome'>('ready');

  const handleUnlock = () => {
    if (phase !== 'ready') return;
    musicEngine.playChime('unlock');
    setPhase('key-moving');

    window.setTimeout(() => {
      setPhase('opening');
      // Gently swell into the main website piano music
      musicEngine.start();
    }, 1050);

    window.setTimeout(() => {
      setPhase('welcome');
    }, 2250);

    window.setTimeout(() => {
      onEnteredWorld();
    }, 4550);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.85, ease: [0.16, 1, 0.3, 1] } }}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden px-5 py-12 text-[#FFF9F2]"
      style={{
        background:
          'radial-gradient(circle at 50% 38%, rgba(165,42,69,0.4) 0%, transparent 58%), radial-gradient(circle at 50% 72%, rgba(199,164,106,0.22) 0%, transparent 52%), linear-gradient(180deg, #280B16 0%, #19060E 100%)',
      }}
    >
      {/* Golden Radiance Blooming as Door Opens */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 0, scale: 0.6 }}
        animate={
          phase === 'opening' || phase === 'welcome'
            ? { opacity: 1, scale: 2.2 }
            : { opacity: 0, scale: 0.6 }
        }
        transition={{ duration: 1.6, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"
        style={{
          background:
            'radial-gradient(circle, rgba(255,239,196,0.92) 0%, rgba(216,179,114,0.42) 45%, transparent 72%)',
        }}
      />

      {/* Sparkle Burst */}
      <AnimatePresence>
        {(phase === 'opening' || phase === 'welcome') && (
          <div className="pointer-events-none absolute left-1/2 top-1/2 z-30 -translate-x-1/2 -translate-y-1/2">
            {SPARKLES.map((sp, idx) => (
              <motion.span
                key={idx}
                initial={{ opacity: 0, x: 0, y: 0, scale: 0.2 }}
                animate={{ opacity: [0, 1, 0], x: sp.x, y: sp.y, scale: [0.3, 1.3, 0.4] }}
                transition={{ duration: 1.8, delay: sp.delay, ease: 'easeOut' }}
                className="absolute rounded-full bg-[#FFF2C9]"
                style={{ width: sp.size, height: sp.size }}
              />
            ))}
          </div>
        )}
      </AnimatePresence>

      <div className="relative z-20 flex w-full max-w-2xl flex-col items-center text-center">
        <AnimatePresence mode="wait">
          {phase !== 'welcome' ? (
            <motion.div
              key="door-stage"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.6 }}
              className="flex flex-col items-center"
            >
              <p className="font-sans text-[11px] tracking-[0.26em] text-[#C7A46A]">
                The Great Unlocking
              </p>

              <h1 className="mt-3 font-display text-[clamp(2.2rem,5vw,3.6rem)] font-medium leading-tight text-[#FFF9F2] text-balance">
                You’ve found it, Cinderella.
              </h1>

              <GoldFlourish className="my-4 w-36 h-5 text-[#C7A46A]" />

              <p className="max-w-lg font-sans text-[15px] sm:text-[16px] leading-[1.82] text-[#F6DCE4]/88">
                The letters, the clues, the little discoveries... they were all leading here. But
                I have one final question. Are you ready to see what I’ve been preparing for you?
              </p>

              {/* Enchanted Arched Golden Double Door */}
              <div className="relative mt-9 flex flex-col items-center">
                <div
                  className="relative h-[265px] w-[230px] sm:h-[310px] sm:w-[270px] rounded-t-[160px] p-2.5 border-2 border-[#C7A46A] shadow-[0_26px_70px_-14px_rgba(199,164,106,0.45)]"
                  style={{
                    background: 'linear-gradient(180deg, #D8B372 0%, #8C662C 100%)',
                    perspective: '1200px',
                  }}
                >
                  {/* Glowing golden interior waiting behind doors */}
                  <div
                    className="relative flex h-full w-full overflow-hidden rounded-t-[148px]"
                    style={{
                      background:
                        'radial-gradient(circle at 50% 60%, #FFF9E6 0%, #F6DCA0 48%, #C7A46A 100%)',
                    }}
                  >
                    {/* Left Door Panel */}
                    <motion.div
                      animate={{
                        rotateY: phase === 'opening' ? -105 : 0,
                      }}
                      transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
                      style={{ transformOrigin: 'left center', transformStyle: 'preserve-3d' }}
                      className="relative h-full w-1/2 rounded-tl-[148px] border-r border-[#C7A46A]/80 bg-gradient-to-br from-[#651F35] to-[#3B0E1D]"
                    >
                      <div className="absolute inset-x-3 top-14 bottom-5 rounded-t-[90px] border border-[#C7A46A]/55" />
                      <div className="absolute right-2.5 top-1/2 h-9 w-2.5 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#F8E7BF] to-[#B88E49]" />
                    </motion.div>

                    {/* Right Door Panel */}
                    <motion.div
                      animate={{
                        rotateY: phase === 'opening' ? 105 : 0,
                      }}
                      transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1] }}
                      style={{ transformOrigin: 'right center', transformStyle: 'preserve-3d' }}
                      className="relative h-full w-1/2 rounded-tr-[148px] border-l border-[#C7A46A]/80 bg-gradient-to-bl from-[#651F35] to-[#3B0E1D]"
                    >
                      <div className="absolute inset-x-3 top-14 bottom-5 rounded-t-[90px] border border-[#C7A46A]/55" />
                      <div className="absolute left-2.5 top-1/2 h-9 w-2.5 -translate-y-1/2 rounded-full bg-gradient-to-b from-[#F8E7BF] to-[#B88E49]" />
                    </motion.div>

                    {/* Central Keyhole Medallion */}
                    <motion.div
                      animate={{
                        opacity: phase === 'opening' ? 0 : 1,
                        scale: phase === 'key-moving' ? 1.15 : 1,
                      }}
                      transition={{ duration: 0.45 }}
                      className="pointer-events-none absolute left-1/2 top-1/2 z-10 flex h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[#F8E7BF] bg-gradient-to-br from-[#E2C282] to-[#9A7338] shadow-lg"
                    >
                      <div className="flex flex-col items-center">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#240A13]" />
                        <span className="-mt-0.5 h-3 w-1.5 rounded-b-sm bg-[#240A13]" />
                      </div>
                    </motion.div>
                  </div>
                </div>

                {/* Floating Golden Key that flies into the keyhole */}
                <motion.div
                  initial={{ y: 0, scale: 1, rotate: 0, opacity: 1 }}
                  animate={
                    phase === 'key-moving'
                      ? { y: -155, scale: 0.56, rotate: 90, opacity: 1 }
                      : phase === 'opening'
                      ? { y: -155, scale: 0.4, rotate: 90, opacity: 0 }
                      : { y: [0, -6, 0], scale: 1, rotate: 0, opacity: 1 }
                  }
                  transition={
                    phase === 'ready'
                      ? { duration: 3.2, repeat: Infinity, ease: 'easeInOut' }
                      : { duration: 0.95, ease: [0.16, 1, 0.3, 1] }
                  }
                  className="pointer-events-none mt-5 z-20"
                >
                  <GoldenKeySVG className="w-44 sm:w-52 h-auto drop-shadow-[0_12px_28px_rgba(216,179,114,0.5)]" />
                </motion.div>

                <button
                  type="button"
                  disabled={phase !== 'ready'}
                  onClick={handleUnlock}
                  className="mt-4 inline-flex items-center justify-center rounded-full border border-[#F8E7BF] bg-gradient-to-r from-[#D8B372] via-[#E9CC90] to-[#C7A46A] px-8 py-3.5 text-xs sm:text-sm font-semibold tracking-[0.12em] text-[#240A13] shadow-[0_16px_38px_-12px_rgba(216,179,114,0.65)] transition-all hover:scale-[1.03] disabled:opacity-65 cursor-pointer"
                >
                  UNLOCK MY BIRTHDAY SURPRISE
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="welcome-reveal"
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center px-4 py-12"
            >
              <p className="font-script text-4xl sm:text-6xl text-[#2C0D18] drop-shadow-sm">
                Welcome to your little world, Cinderella.
              </p>
              <p className="mt-4 font-editorial text-xl sm:text-2xl italic text-[#4D1729]">
                I’ve been waiting for you.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.section>
  );
};
