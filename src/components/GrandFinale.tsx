import React from 'react';
import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { GoldFlourish } from './BotanicalSVG';

interface GrandFinaleProps {
  onReplayInvitation: () => void;
}

export const GrandFinale: React.FC<GrandFinaleProps> = ({ onReplayInvitation }) => {
  return (
    <footer
      id="finale"
      className="relative overflow-hidden py-28 sm:py-36 text-[#FFF9F2]"
      style={{
        background:
          'radial-gradient(circle at 50% 25%, rgba(165,42,69,0.42) 0%, transparent 55%), radial-gradient(circle at 80% 80%, rgba(199,164,106,0.18) 0%, transparent 45%), linear-gradient(180deg, #2C0D18 0%, #1F0911 100%)',
      }}
    >
      {/* Subtle floating light orbs */}
      <div
        className="pointer-events-none absolute top-16 left-12 h-56 w-56 rounded-full bg-[#D99AAA]/12 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-12 right-12 h-64 w-64 rounded-full bg-[#C7A46A]/12 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-3xl px-5 sm:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-sans text-[12px] tracking-[0.26em] text-[#C7A46A]">
            Before you close this page...
          </p>

          <h2 className="mt-5 font-display text-[clamp(2.8rem,6vw,5rem)] font-medium leading-[1.02] text-[#FFF9F2] text-balance">
            Happy Birthday, Unique.
          </h2>

          <GoldFlourish className="mx-auto my-8 w-44 h-6 text-[#C7A46A]" />

          <div className="space-y-5 font-sans text-[16px] sm:text-[17px] leading-[1.9] text-[#F6DCE4]/90">
            <p>
              Well, Cinderella, I hope this little corner of the internet made you smile.
            </p>
            <p>
              I may not have a glass slipper to leave behind, or a grand ballroom to whisk you
              away to, but I could at least create a little fairytale on a screen and dedicate it
              to you.
            </p>
            <p>
              Thank you for being someone worth celebrating. May this new chapter bring you
              beautiful surprises, genuine happiness, exciting opportunities, and countless
              reasons to smile.
            </p>
            <p className="font-editorial text-xl sm:text-2xl italic text-[#FFF9F2]">
              Never forget that you deserve lovely things.
            </p>
          </div>

          <div className="mt-10 pt-8 border-t border-[#C7A46A]/28">
            <p className="font-sans text-sm tracking-wide text-[#F6DCE4]/75">
              With affection,
            </p>
            <p className="mt-2 font-script text-4xl sm:text-5xl text-[#FFE9C2]">
              Your Prince Charming
            </p>
          </div>

          <div className="no-print mt-12 flex flex-wrap items-center justify-center gap-5">
            <button
              type="button"
              onClick={onReplayInvitation}
              className="inline-flex items-center gap-2 rounded-full border border-[#C7A46A]/60 px-6 py-2.5 text-sm font-medium text-[#FFE9C2] transition-colors hover:bg-[#C7A46A] hover:text-[#1F0911] cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Replay the Invitation</span>
            </button>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};
