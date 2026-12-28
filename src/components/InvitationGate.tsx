import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { CornerBotanical, GoldFlourish, WaxSeal } from './BotanicalSVG';
import { Volume2 } from 'lucide-react';

interface InvitationGateProps {
  onOpen: (startMusic: boolean) => void;
}

export const InvitationGate: React.FC<InvitationGateProps> = ({ onOpen }) => {
  const [stage, setStage] = useState<'sealed' | 'opening' | 'done'>('sealed');
  const [withMusic, setWithMusic] = useState(true);

  const handleOpen = () => {
    if (stage !== 'sealed') return;
    setStage('opening');
    window.setTimeout(() => {
      setStage('done');
      onOpen(withMusic);
    }, 1550);
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#FFF9F2] paper-grain px-5 py-10"
      initial={{ opacity: 1 }}
      animate={{ opacity: stage === 'done' ? 0 : 1 }}
      exit={{ opacity: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } }}
    >
      {/* Subtle ambient blush & gold glow */}
      <div
        className="pointer-events-none absolute -top-28 -left-24 h-96 w-96 rounded-full opacity-55 blur-3xl"
        style={{ background: 'radial-gradient(circle, #F6DCE4 0%, transparent 72%)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -right-24 h-[28rem] w-[28rem] rounded-full opacity-45 blur-3xl"
        style={{ background: 'radial-gradient(circle, #F8EBDD 0%, transparent 72%)' }}
        aria-hidden="true"
      />

      {/* Corner botanicals */}
      <CornerBotanical className="pointer-events-none absolute top-4 left-4 h-24 w-24 sm:h-32 sm:w-32 -rotate-90 opacity-65" />
      <CornerBotanical className="pointer-events-none absolute bottom-4 right-4 h-24 w-24 sm:h-32 sm:w-32 rotate-90 opacity-65" />

      <div className="relative z-10 flex w-full max-w-lg flex-col items-center text-center">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="font-sans text-[12px] tracking-[0.22em] text-[#9C7A42] mb-2"
        >
          Made Just For You
        </motion.p>
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.1 }}
          className="font-script text-3xl sm:text-4xl text-[#A52A45] mb-8"
        >
          A little something for you, Cinderella...
        </motion.p>

        {/* Luxury Champagne Envelope */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 18 }}
          animate={{
            opacity: 1,
            scale: stage === 'opening' ? 1.04 : 1,
            y: stage === 'opening' ? 24 : 0,
          }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
          className="relative w-full max-w-[430px] aspect-[1.46/1] [perspective:1200px]"
        >
          {/* Envelope outer shadow plate */}
          <div
            className="absolute inset-0 rounded-[4px] border border-[#C7A46A]/55"
            style={{
              background: 'linear-gradient(145deg, #FBF2E6 0%, #F1DFC8 55%, #EAD3B7 100%)',
              boxShadow: '0 32px 68px -28px rgba(101, 31, 53, 0.32), 0 8px 20px -12px rgba(156, 122, 66, 0.28)',
            }}
          />

          {/* Rising letter card inside envelope */}
          <motion.div
            initial={{ y: 0, opacity: 0.96 }}
            animate={
              stage === 'opening'
                ? { y: -96, opacity: 1, scale: 1.03 }
                : { y: 0, opacity: 0.92, scale: 0.97 }
            }
            transition={{ duration: 0.95, delay: stage === 'opening' ? 0.38 : 0, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-5 top-4 bottom-4 flex flex-col items-center justify-center rounded-[3px] border border-[#C7A46A]/45 bg-[#FFFDF9] px-6 py-5 shadow-md"
          >
            <p className="font-script text-2xl sm:text-3xl text-[#651F35]">
              Happy Birthday
            </p>
            <p className="font-display text-2xl sm:text-[28px] tracking-wide text-[#2A2123] mt-0.5">
              Unique Okewoye
            </p>
            <GoldFlourish className="w-28 h-4 text-[#C7A46A] mt-2" />
            <p className="font-sans text-[11px] tracking-[0.16em] text-[#6C595E] mt-2">
              From Your Prince Charming
            </p>
          </motion.div>

          {/* Left & Right envelope folds */}
          <svg
            viewBox="0 0 400 274"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            <polygon points="0,0 205,152 0,274" fill="#F5E5D1" />
            <polygon points="400,0 195,152 400,274" fill="#EFE0CC" />
            <polygon points="0,274 200,136 400,274" fill="#F7EADF" stroke="#C7A46A" strokeOpacity="0.45" strokeWidth="0.9" />
            <line x1="0" y1="0" x2="200" y2="148" stroke="#C7A46A" strokeOpacity="0.28" strokeWidth="0.8" />
            <line x1="400" y1="0" x2="200" y2="148" stroke="#C7A46A" strokeOpacity="0.28" strokeWidth="0.8" />
          </svg>

          {/* Recipient calligraphy printed gracefully on front flap lower area */}
          <motion.div
            animate={{ opacity: stage === 'opening' ? 0 : 1 }}
            transition={{ duration: 0.35 }}
            className="pointer-events-none absolute inset-x-0 bottom-5 z-10 text-center"
          >
            <p className="font-script text-[26px] sm:text-3xl leading-none text-[#651F35]">
              Unique Okewoye
            </p>
            <p className="mt-1 font-sans text-[10px] tracking-[0.22em] text-[#9C7A42]">
              For My Cinderella
            </p>
          </motion.div>

          {/* Top hinged triangular flap */}
          <motion.div
            animate={{
              rotateX: stage === 'opening' ? 180 : 0,
            }}
            transition={{ duration: 0.85, ease: [0.4, 0, 0.2, 1] }}
            style={{
              transformOrigin: 'top center',
              transformStyle: 'preserve-3d',
              zIndex: stage === 'opening' ? 0 : 20,
            }}
            className="pointer-events-none absolute inset-x-0 top-0 h-[58%]"
          >
            <svg viewBox="0 0 400 160" preserveAspectRatio="none" className="h-full w-full drop-shadow-[0_6px_12px_rgba(101,31,53,0.12)]" aria-hidden="true">
              <polygon
                points="0,0 400,0 200,152"
                fill="#F8ECDD"
                stroke="#C7A46A"
                strokeOpacity="0.58"
                strokeWidth="1"
              />
              {/* Delicate gold inner filigree triangle */}
              <polygon
                points="22,8 378,8 200,136"
                fill="none"
                stroke="#C7A46A"
                strokeOpacity="0.32"
                strokeWidth="0.8"
              />
            </svg>
          </motion.div>

          {/* Interactive Wax Seal button centered on flap point */}
          <motion.button
            type="button"
            onClick={handleOpen}
            aria-label="Break wax seal and open birthday invitation"
            animate={
              stage === 'opening'
                ? { scale: 1.35, opacity: 0, y: -18 }
                : { scale: 1, opacity: 1, y: 0 }
            }
            whileHover={stage === 'sealed' ? { scale: 1.08 } : undefined}
            whileTap={stage === 'sealed' ? { scale: 0.96 } : undefined}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="absolute left-1/2 top-[53%] z-30 -translate-x-1/2 -translate-y-1/2 cursor-pointer rounded-full focus-visible:outline-[#A52A45]"
          >
            <WaxSeal size={66} color="#651F35" monogram="U" className="drop-shadow-[0_8px_16px_rgba(44,13,24,0.38)]" />
          </motion.button>
        </motion.div>

        {/* Primary Invitation Action */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: stage === 'opening' ? 0 : 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-10 flex flex-col items-center gap-4"
        >
          <button
            type="button"
            onClick={handleOpen}
            className="group relative inline-flex items-center justify-center rounded-full border border-[#651F35] bg-[#651F35] px-8 py-3.5 text-sm font-medium tracking-[0.08em] text-[#FFF9F2] shadow-[0_14px_30px_-14px_rgba(101,31,53,0.65)] transition-all duration-300 hover:bg-[#A52A45] hover:border-[#A52A45] hover:-translate-y-0.5 cursor-pointer"
          >
            <span>Open Your Surprise</span>
          </button>

          <button
            type="button"
            onClick={() => setWithMusic((prev) => !prev)}
            className="inline-flex items-center gap-2 text-xs text-[#6C595E] transition-colors hover:text-[#651F35] cursor-pointer"
          >
            <Volume2 className={`h-3.5 w-3.5 ${withMusic ? 'text-[#A52A45]' : 'text-[#6C595E]/60'}`} />
            <span>{withMusic ? 'Soft piano music will play on open' : 'Open silently (music off)'}</span>
          </button>
        </motion.div>
      </div>
    </motion.div>
  );
};
