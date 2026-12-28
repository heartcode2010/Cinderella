import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { KeyRound, Volume2, VolumeX } from 'lucide-react';
import { CornerBotanical, GoldFlourish, WaxSeal } from './BotanicalSVG';

interface CinderellaArrivalProps {
  onBegin: (startMusic: boolean) => void;
  hasSavedProgress: boolean;
  savedChapterCount: number;
}

export const CinderellaArrival: React.FC<CinderellaArrivalProps> = ({
  onBegin,
  hasSavedProgress,
  savedChapterCount,
}) => {
  const [waiting, setWaiting] = useState(false);
  const [withMusic, setWithMusic] = useState(true);

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } }}
      className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#FFF9F2] paper-grain px-5 py-12"
    >
      {/* Subtle romantic atmospheric glow */}
      <div
        className="pointer-events-none absolute -top-32 left-[-10%] h-[32rem] w-[32rem] rounded-full opacity-55 blur-3xl"
        style={{ background: 'radial-gradient(circle, #F6DCE4 0%, transparent 72%)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 right-[-10%] h-[34rem] w-[34rem] rounded-full opacity-50 blur-3xl"
        style={{ background: 'radial-gradient(circle, #F8EBDD 0%, transparent 72%)' }}
        aria-hidden="true"
      />

      {/* Corner botanical accents */}
      <CornerBotanical className="pointer-events-none absolute top-5 left-5 h-24 w-24 sm:h-32 sm:w-32 -rotate-90 opacity-65" />
      <CornerBotanical className="pointer-events-none absolute bottom-5 right-5 h-24 w-24 sm:h-32 sm:w-32 rotate-90 opacity-65" />

      {/* Main Mystery Invitation Card */}
      <motion.div
        initial={{ opacity: 0, y: 24, scale: 0.97 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.95, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-full max-w-xl rounded-xl border border-[#C7A46A]/60 bg-[#FFFDF9]/94 p-8 sm:p-12 text-center shadow-[0_32px_72px_-28px_rgba(101,31,53,0.28)]"
      >
        {/* Subtle inner gold hairline frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-3 rounded-lg border border-[#C7A46A]/28"
        />

        <div className="relative z-10 flex flex-col items-center">
          <WaxSeal
            size={62}
            color="#651F35"
            monogram="U"
            className="drop-shadow-[0_8px_16px_rgba(101,31,53,0.28)]"
          />

          <p className="mt-5 font-sans text-[11px] font-medium tracking-[0.26em] text-[#9C7A42]">
            The Cinderella Files
          </p>

          <p className="mt-4 font-editorial text-lg sm:text-xl italic text-[#A52A45]">
            Well, well, well... Look who finally arrived.
          </p>

          <h1 className="mt-2 font-display text-[clamp(2.5rem,5.5vw,4rem)] font-medium leading-[1.04] text-[#651F35] text-balance">
            Happy Birthday, Cinderella.
          </h1>

          <GoldFlourish className="my-5 w-36 h-5 text-[#C7A46A]" />

          <div className="max-w-md space-y-3.5 font-sans text-[15.5px] leading-[1.82] text-[#2A2123]/90">
            <p>
              Before you enter your little birthday kingdom, there’s something you must do.
            </p>
            <p>
              I’ve prepared a little mystery for you. Six discoveries stand between you and your
              surprise.
            </p>
            <p className="font-editorial text-lg italic text-[#651F35]">
              Are you ready?
            </p>
          </div>

          <AnimatePresence mode="wait">
            {waiting ? (
              <motion.div
                key="waiting-note"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
                className="mt-7 w-full rounded-lg border border-[#C7A46A]/45 bg-[#F8EBDD]/65 px-5 py-5"
              >
                <p className="font-script text-2xl text-[#A52A45]">
                  No rush at all, Cinderella.
                </p>
                <p className="mt-1.5 font-sans text-sm leading-relaxed text-[#2A2123]/85">
                  Take a breath, get comfortable, and smile. Your little mystery will wait right
                  here for you whenever you’re ready to begin.
                </p>
                <button
                  type="button"
                  onClick={() => onBegin(withMusic)}
                  className="mt-5 inline-flex items-center justify-center gap-2 rounded-full bg-[#651F35] px-7 py-3 text-sm font-medium tracking-[0.06em] text-[#FFF9F2] shadow-md transition-all hover:bg-[#A52A45] cursor-pointer"
                >
                  <KeyRound className="h-4 w-4 text-[#FFE9C2]" />
                  <span>{hasSavedProgress ? 'CONTINUE THE ADVENTURE' : 'OKAY, I’M READY'}</span>
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="arrival-buttons"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                className="mt-8 flex w-full flex-col items-center gap-3.5"
              >
                <button
                  type="button"
                  onClick={() => onBegin(withMusic)}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#651F35] px-8 py-3.5 text-xs sm:text-sm font-medium tracking-[0.12em] text-[#FFF9F2] shadow-[0_14px_32px_-14px_rgba(101,31,53,0.62)] transition-all duration-300 hover:bg-[#A52A45] hover:-translate-y-0.5 cursor-pointer"
                >
                  <KeyRound className="h-4 w-4 text-[#FFE9C2]" />
                  <span>
                    {hasSavedProgress
                      ? `CONTINUE MY ADVENTURE (${savedChapterCount}/6)`
                      : 'LET THE ADVENTURE BEGIN'}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={() => setWaiting(true)}
                  className="inline-flex w-full sm:w-auto items-center justify-center rounded-full border border-[#C7A46A]/65 bg-transparent px-7 py-3 text-xs sm:text-sm font-medium tracking-[0.1em] text-[#651F35] transition-colors hover:bg-[#F6DCE4]/45 cursor-pointer"
                >
                  <span>I NEED A LITTLE MORE TIME</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Quiet optional sound toggle */}
          <button
            type="button"
            onClick={() => setWithMusic((prev) => !prev)}
            className="mt-6 inline-flex items-center gap-2 text-xs text-[#6C595E] transition-colors hover:text-[#651F35] cursor-pointer"
          >
            {withMusic ? (
              <Volume2 className="h-3.5 w-3.5 text-[#A52A45]" />
            ) : (
              <VolumeX className="h-3.5 w-3.5 text-[#6C595E]/70" />
            )}
            <span>{withMusic ? 'Soft piano ambience on' : 'Start quietly (music off)'}</span>
          </button>

          <p className="mt-5 font-script text-2xl text-[#651F35]/90">
            Signed, Your Prince Charming
          </p>
        </div>
      </motion.div>
    </motion.section>
  );
};
