import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Download, Printer, Lock, Unlock } from 'lucide-react';
import { TIME_CAPSULE_TEXT } from '../data/content';
import { GoldFlourish, WaxSeal } from './BotanicalSVG';

export const TimeCapsule: React.FC = () => {
  const [opened, setOpened] = useState(false);

  const handleDownloadTxt = () => {
    const blob = new Blob([TIME_CAPSULE_TEXT], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'A-Letter-for-Cinderella-Unique-Okewoye.txt';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  };

  const handleSavePdf = () => {
    if (!opened) {
      setOpened(true);
      window.setTimeout(() => window.print(), 350);
      return;
    }
    window.print();
  };

  return (
    <section id="capsule" className="relative bg-[#F6DCE4]/28 paper-grain py-24 sm:py-32">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="font-sans text-[12px] tracking-[0.22em] text-[#9C7A42]">
            Chapter Nine · Time Capsule
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.6rem)] font-medium leading-tight text-[#651F35]">
            A Little Something for Another Day
          </h2>
          <GoldFlourish className="mx-auto my-4 w-36 h-5 text-[#C7A46A]" />
          <p className="font-sans text-[15px] leading-relaxed text-[#6C595E]">
            Keep this tucked away for an ordinary day when you just want a quiet smile and a
            reminder that you are appreciated.
          </p>
        </motion.div>

        <div className="mt-12">
          <AnimatePresence mode="wait">
            {!opened ? (
              <motion.div
                key="sealed-capsule"
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.45 }}
                className="mx-auto flex max-w-lg flex-col items-center rounded-xl border border-[#C7A46A]/60 bg-[#FFFDF9] p-10 text-center shadow-[0_24px_54px_-26px_rgba(101,31,53,0.28)]"
              >
                <WaxSeal size={76} color="#651F35" monogram="U" className="drop-shadow-md" />
                <p className="mt-6 font-script text-3xl text-[#A52A45]">
                  Saved just for you
                </p>
                <p className="mt-2 font-sans text-sm text-[#6C595E] max-w-sm">
                  Sealed inside is a note from me that you can open today and keep to reread
                  whenever you feel like it.
                </p>
                <button
                  type="button"
                  onClick={() => setOpened(true)}
                  className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#651F35] px-7 py-3 text-sm font-medium text-[#FFF9F2] transition-colors hover:bg-[#A52A45] cursor-pointer"
                >
                  <Unlock className="h-4 w-4" />
                  <span>Open Time Capsule</span>
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="opened-capsule"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              >
                <div
                  id="printable-capsule"
                  className="mx-auto max-w-2xl rounded-lg border border-[#C7A46A]/65 bg-[#FFFDF9] p-8 sm:p-12 shadow-[0_28px_64px_-26px_rgba(101,31,53,0.28)]"
                >
                  <div className="flex items-center justify-between border-b border-[#C7A46A]/35 pb-4">
                    <div>
                      <p className="font-sans text-[11px] tracking-[0.2em] text-[#9C7A42]">
                        Time Capsule Keepsake
                      </p>
                      <h3 className="mt-1 font-display text-2xl sm:text-3xl text-[#651F35]">
                        For Another Day
                      </h3>
                    </div>
                    <WaxSeal size={44} color="#651F35" monogram="U" />
                  </div>

                  <p className="mt-6 font-script text-3xl text-[#A52A45]">
                    Dearest Unique,
                  </p>
                  <div className="mt-4 space-y-4 font-sans text-[15.5px] leading-[1.85] text-[#2A2123]">
                    <p>
                      Keep this letter tucked away for an ordinary day — the kind where everything
                      feels a bit busy, a bit quiet, or you simply want a gentle nudge to smile.
                    </p>
                    <p>
                      Pause for a second and take one slow breath. Remember this: you are
                      genuinely appreciated. Not only when there is a birthday to celebrate, but
                      on ordinary days too. Your warmth, your smile, and simply who you are make
                      you someone truly lovely to know.
                    </p>
                    <p>
                      Whenever you want a reminder that good things belong in your story, open
                      this little note back up. I hope it still feels just as warm the second
                      time around.
                    </p>
                  </div>

                  <div className="mt-8 border-t border-[#C7A46A]/35 pt-5">
                    <p className="font-sans text-sm italic text-[#6C595E]">
                      With affection,
                    </p>
                    <p className="mt-1 font-script text-3xl text-[#651F35]">
                      Your Prince Charming
                    </p>
                  </div>
                </div>

                {/* Download & Print PDF controls */}
                <div className="no-print mt-7 flex flex-wrap items-center justify-center gap-3">
                  <button
                    type="button"
                    onClick={handleDownloadTxt}
                    className="inline-flex items-center gap-2 rounded-full bg-[#651F35] px-6 py-2.5 text-sm font-medium text-[#FFF9F2] transition-colors hover:bg-[#A52A45] cursor-pointer"
                  >
                    <Download className="h-4 w-4" />
                    <span>Download Letter (.txt)</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleSavePdf}
                    className="inline-flex items-center gap-2 rounded-full border border-[#651F35] px-6 py-2.5 text-sm font-medium text-[#651F35] transition-colors hover:bg-[#651F35] hover:text-[#FFF9F2] cursor-pointer"
                  >
                    <Printer className="h-4 w-4" />
                    <span>Save as PDF</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setOpened(false)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 text-sm text-[#6C595E] transition-colors hover:text-[#651F35] cursor-pointer"
                  >
                    <Lock className="h-3.5 w-3.5" />
                    <span>Reseal Capsule</span>
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
