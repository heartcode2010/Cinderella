import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, MailOpen } from 'lucide-react';
import { THREE_LETTERS, LongLetter } from '../data/content';
import { GoldFlourish, WaxSeal } from './BotanicalSVG';

export const ThreeLetters: React.FC = () => {
  const [activeLetter, setActiveLetter] = useState<LongLetter | null>(null);

  useEffect(() => {
    if (!activeLetter) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveLetter(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeLetter]);

  return (
    <section
      id="letters"
      className="relative overflow-hidden bg-[#F8EBDD]/65 paper-grain py-24 sm:py-32"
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
            Chapter Eight · Written Just For You
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium leading-tight text-[#651F35]">
            Three Letters for Cinderella
          </h2>
          <GoldFlourish className="mx-auto my-4 w-36 h-5 text-[#C7A46A]" />
          <p className="font-sans text-[15px] leading-relaxed text-[#6C595E]">
            Three different moods, one person writing to you — open whichever letter calls to you
            first.
          </p>
        </motion.div>

        <div className="mt-14 grid grid-cols-1 gap-8 md:grid-cols-3">
          {THREE_LETTERS.map((letter, idx) => (
            <motion.button
              key={letter.id}
              type="button"
              onClick={() => setActiveLetter(letter)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: idx * 0.08 }}
              whileHover={{ y: -6 }}
              className="group relative flex flex-col justify-between rounded-lg border border-[#C7A46A]/55 bg-[#FFFDF9] p-7 text-left shadow-[0_20px_48px_-26px_rgba(101,31,53,0.22)] transition-shadow hover:shadow-[0_28px_56px_-22px_rgba(101,31,53,0.3)] cursor-pointer focus-visible:outline-[#A52A45]"
            >
              <div>
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-sans text-[11px] font-medium tracking-[0.2em] text-[#9C7A42]">
                      {letter.label}
                    </p>
                    <p className="mt-1 font-sans text-xs text-[#6C595E]">
                      {letter.dateNote}
                    </p>
                  </div>
                  <WaxSeal
                    size={42}
                    color={idx === 1 ? '#9C7A42' : idx === 2 ? '#A52A45' : '#651F35'}
                    monogram={idx === 0 ? 'P' : idx === 1 ? 'C' : 'U'}
                    className="shrink-0 transition-transform duration-300 group-hover:scale-110"
                  />
                </div>

                <div className="my-5 h-[1px] w-full bg-[#C7A46A]/30" />

                <h3 className="font-display text-2xl sm:text-[26px] font-medium leading-snug text-[#651F35] group-hover:text-[#A52A45] transition-colors">
                  {letter.sender}
                </h3>
                <p className="mt-2 font-editorial text-base italic text-[#6C595E]">
                  “{letter.title}”
                </p>
              </div>

              <div className="mt-8 inline-flex items-center gap-2 text-sm font-medium text-[#651F35] group-hover:text-[#A52A45] transition-colors">
                <MailOpen className="h-4 w-4 text-[#C7A46A]" />
                <span>Open Letter</span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Archival Stationery Reader Modal */}
      <AnimatePresence>
        {activeLetter && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveLetter(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C0D18]/65 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="letter-modal-title"
          >
            <motion.article
              initial={{ opacity: 0, y: 26, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.96 }}
              transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-[#C7A46A]/65 bg-[#FFFDF9] p-7 sm:p-12 shadow-[0_38px_80px_-20px_rgba(18,5,10,0.65)]"
            >
              <button
                type="button"
                onClick={() => setActiveLetter(null)}
                aria-label="Close letter"
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#C7A46A]/45 text-[#651F35] transition-colors hover:bg-[#F6DCE4]/70 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-sans text-[11px] tracking-[0.22em] text-[#9C7A42]">
                {activeLetter.label} · {activeLetter.sender}
              </p>
              <h3
                id="letter-modal-title"
                className="mt-2 font-display text-3xl sm:text-4xl font-medium text-[#651F35]"
              >
                {activeLetter.title}
              </h3>
              <GoldFlourish className="my-5 w-32 h-5 text-[#C7A46A]" />

              <p className="font-script text-3xl sm:text-4xl text-[#A52A45] mb-5">
                {activeLetter.salutation}
              </p>

              <div className="space-y-4 font-sans text-[15.5px] leading-[1.88] text-[#2A2123]">
                {activeLetter.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              <div className="mt-10 border-t border-[#C7A46A]/35 pt-6">
                <p className="font-sans text-sm italic text-[#6C595E]">
                  {activeLetter.closing}
                </p>
                <p className="mt-2 font-script text-4xl text-[#651F35]">
                  {activeLetter.signature}
                </p>
              </div>
            </motion.article>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
