import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { VAULT_ENVELOPES, VaultEnvelope } from '../data/content';
import { GoldFlourish, WaxSeal } from './BotanicalSVG';

export const MemoryVault: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [openedIds, setOpenedIds] = useState<string[]>([]);

  const activeEnvelope: VaultEnvelope | null =
    activeIndex !== null ? VAULT_ENVELOPES[activeIndex] : null;

  const openEnvelope = (index: number) => {
    setActiveIndex(index);
    const id = VAULT_ENVELOPES[index].id;
    setOpenedIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
  };

  useEffect(() => {
    if (activeIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev !== null ? (prev + 1) % VAULT_ENVELOPES.length : null));
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev !== null ? (prev - 1 + VAULT_ENVELOPES.length) % VAULT_ENVELOPES.length : null
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex]);

  return (
    <section id="vault" className="relative bg-[#F8EBDD]/55 paper-grain py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="font-sans text-[12px] tracking-[0.22em] text-[#9C7A42]">
            Chapter Two · Sealed Notes
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium leading-tight text-[#651F35] text-balance">
            Letters I Wanted You to Have
          </h2>
          <GoldFlourish className="mx-auto my-4 w-36 h-5 text-[#C7A46A]" />
          <p className="font-sans text-[15px] leading-relaxed text-[#6C595E]">
            Six sealed notes written just from me to you. Break any wax seal below whenever you
            are curious what waits inside.
          </p>
        </motion.div>

        {/* Six illustrated interactive envelopes */}
        <div className="mt-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {VAULT_ENVELOPES.map((env, idx) => {
            const isOpened = openedIds.includes(env.id);
            return (
              <motion.button
                key={env.id}
                type="button"
                onClick={() => openEnvelope(idx)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: idx * 0.06 }}
                whileHover={{ y: -6 }}
                className="group relative flex flex-col items-center text-center cursor-pointer focus-visible:outline-[#A52A45] rounded-lg"
              >
                {/* Envelope miniature */}
                <div
                  className="relative w-full aspect-[1.52/1] overflow-hidden rounded-[6px] border border-[#C7A46A]/50 transition-shadow duration-300 group-hover:shadow-[0_24px_42px_-20px_rgba(101,31,53,0.3)]"
                  style={{
                    background: 'linear-gradient(155deg, #FFFDF9 0%, #F5E6D3 100%)',
                    boxShadow: '0 14px 32px -20px rgba(101, 31, 53, 0.2)',
                  }}
                >
                  {/* Envelope flap lines */}
                  <svg
                    viewBox="0 0 320 210"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute inset-0 h-full w-full"
                    aria-hidden="true"
                  >
                    <polygon
                      points="0,0 320,0 160,118"
                      fill="#F7EAD9"
                      stroke="#C7A46A"
                      strokeOpacity="0.45"
                      strokeWidth="0.9"
                    />
                    <polygon
                      points="0,210 160,104 320,210"
                      fill="#EFE0CC"
                      fillOpacity="0.45"
                      stroke="#C7A46A"
                      strokeOpacity="0.3"
                      strokeWidth="0.8"
                    />
                  </svg>

                  {/* Top subtle index number */}
                  <span className="absolute top-3 left-4 font-editorial text-xs tabular-nums tracking-[0.2em] text-[#9C7A42]">
                    {env.number}
                  </span>
                  <span className="absolute top-3 right-4 font-sans text-[11px] tracking-wide text-[#6C595E]">
                    {isOpened ? 'Opened' : 'Sealed'}
                  </span>

                  {/* Centered wax seal */}
                  <div className="absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 group-hover:scale-110">
                    <WaxSeal
                      size={50}
                      color={env.sealColor}
                      monogram="P"
                    />
                  </div>
                </div>

                {/* Envelope caption */}
                <div className="mt-4 px-2">
                  <h3 className="font-editorial text-xl font-medium text-[#651F35] transition-colors group-hover:text-[#A52A45]">
                    {env.title}
                  </h3>
                  <p className="mt-1 font-sans text-[13px] text-[#6C595E]">
                    {env.subtitle}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Opened envelope parchment modal */}
      <AnimatePresence>
        {activeEnvelope && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2C0D18]/60 p-4 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="vault-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[88vh] w-full max-w-xl overflow-y-auto rounded-lg border border-[#C7A46A]/60 bg-[#FFFDF9] p-7 sm:p-11 shadow-[0_36px_80px_-20px_rgba(24,6,14,0.55)]"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close envelope letter"
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#C7A46A]/40 text-[#651F35] transition-colors hover:bg-[#F6DCE4]/60 cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              <p className="font-sans text-[11px] tracking-[0.22em] text-[#9C7A42]">
                Envelope {activeEnvelope.number} of 06
              </p>
              <h3
                id="vault-modal-title"
                className="mt-2 font-display text-3xl sm:text-4xl font-medium text-[#651F35]"
              >
                {activeEnvelope.title}
              </h3>
              <div className="my-5 h-[1px] w-20 bg-[#C7A46A]/60" />

              <p className="font-script text-3xl text-[#A52A45] mb-4">
                {activeEnvelope.greeting}
              </p>

              <div className="space-y-4 font-sans text-[15.5px] leading-[1.82] text-[#2A2123]">
                {activeEnvelope.body.map((para, i) => (
                  <p key={i}>{para}</p>
                ))}
              </div>

              <p className="mt-8 font-script text-3xl text-[#651F35]">
                {activeEnvelope.signoff}
              </p>

              <div className="mt-8 flex items-center justify-between border-t border-[#C7A46A]/30 pt-5">
                <button
                  type="button"
                  onClick={() =>
                    openEnvelope((activeIndex - 1 + VAULT_ENVELOPES.length) % VAULT_ENVELOPES.length)
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#651F35] transition-colors hover:text-[#A52A45] cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span>Previous</span>
                </button>
                <span className="font-sans text-xs tabular-nums text-[#6C595E]">
                  {activeIndex + 1} / {VAULT_ENVELOPES.length}
                </span>
                <button
                  type="button"
                  onClick={() => openEnvelope((activeIndex + 1) % VAULT_ENVELOPES.length)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-[#651F35] transition-colors hover:text-[#A52A45] cursor-pointer"
                >
                  <span>Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
