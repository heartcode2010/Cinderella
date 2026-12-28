import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { TEN_REASONS } from '../data/content';
import { RoseSprigDivider } from './BotanicalSVG';

export const TenReasons: React.FC = () => {
  const [focusedIndex, setFocusedIndex] = useState<number>(0);

  return (
    <section id="reasons" className="relative bg-[#FFF9F2] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="font-sans text-[12px] tracking-[0.22em] text-[#9C7A42]">
            Chapter Three · Just So You Hear It
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.2rem,4.4vw,3.6rem)] font-medium leading-[1.08] text-[#651F35] text-balance">
            Ten Little Things Worth Celebrating About You
          </h2>
          <RoseSprigDivider className="mx-auto mt-5 w-52 h-8" />
        </motion.div>

        {/* Two-column editorial grid with delicate hairline borders (no heavy boxes) */}
        <div className="mt-14 grid grid-cols-1 gap-x-10 gap-y-2 md:grid-cols-2">
          {TEN_REASONS.map((reason, idx) => {
            const isActive = focusedIndex === idx;
            return (
              <motion.button
                key={reason.number}
                type="button"
                onClick={() => setFocusedIndex(idx)}
                onMouseEnter={() => setFocusedIndex(idx)}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{ duration: 0.55, delay: (idx % 5) * 0.05 }}
                className={`group text-left border-b border-[#C7A46A]/35 py-6 px-4 -mx-4 rounded-md transition-all duration-300 cursor-pointer ${
                  isActive ? 'bg-[#F6DCE4]/28' : 'hover:bg-[#F8EBDD]/40'
                }`}
              >
                <div className="flex items-baseline gap-5">
                  <span
                    className={`font-display text-3xl sm:text-4xl italic tabular-nums transition-colors duration-300 shrink-0 ${
                      isActive ? 'text-[#A52A45]' : 'text-[#C7A46A]'
                    }`}
                  >
                    {reason.number}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-editorial text-xl sm:text-[22px] font-medium text-[#651F35] transition-colors group-hover:text-[#A52A45]">
                      {reason.title}
                    </h3>
                    <p className="mt-2 font-sans text-[14.5px] sm:text-[15px] leading-[1.72] text-[#2A2123]/86">
                      {reason.detail}
                    </p>
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
};
