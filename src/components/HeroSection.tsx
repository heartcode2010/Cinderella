import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import { PHOTOS } from '../data/content';
import { CornerBotanical, GoldFlourish } from './BotanicalSVG';

export const HeroSection: React.FC = () => {
  const heroPhoto = PHOTOS.midnight;

  return (
    <section
      id="hero"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-[#FFF9F2] paper-grain pt-24 pb-16 lg:pt-28 lg:pb-20"
    >
      {/* Soft warm light leaks */}
      <div
        className="pointer-events-none absolute -top-24 right-[-8%] h-[34rem] w-[34rem] rounded-full opacity-55 blur-3xl"
        style={{ background: 'radial-gradient(circle, #F6DCE4 0%, transparent 68%)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute bottom-0 left-[-10%] h-[28rem] w-[28rem] rounded-full opacity-50 blur-3xl"
        style={{ background: 'radial-gradient(circle, #F8EBDD 0%, transparent 72%)' }}
        aria-hidden="true"
      />

      <CornerBotanical className="pointer-events-none hidden lg:block absolute top-20 left-6 h-28 w-28 -rotate-90 opacity-50" />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Editorial Copy Column */}
          <motion.div
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            className="order-2 flex flex-col items-center text-center lg:order-1 lg:col-span-7 lg:items-start lg:text-left"
          >
            <p className="font-sans text-[12px] font-medium tracking-[0.22em] text-[#9C7A42]">
              A Little Birthday Surprise · Just For You
            </p>

            <h1 className="mt-4 font-display text-[clamp(2.9rem,6vw,5.1rem)] font-medium leading-[1.02] tracking-[-0.01em] text-[#651F35] text-balance">
              Happy Birthday, Cinderella.
            </h1>

            <p className="mt-2 font-script text-[clamp(2rem,3.6vw,3.1rem)] leading-tight text-[#A52A45]">
              Unique Okewoye
            </p>

            <GoldFlourish className="my-6 w-36 h-5 text-[#C7A46A]" />

            <div className="max-w-xl space-y-4 font-sans text-[15.5px] sm:text-[16.5px] leading-[1.82] text-[#2A2123]/92">
              <p>
                You know, some people are simply a delight to know. And today, I get to make a
                little fuss about one of them. Yes, you.
              </p>
              <p>
                I put together a quiet little corner of the internet just for your birthday — warm
                notes, a bit of teasing, a few wishes, and a gentle reminder of how easy it is to
                appreciate you.
              </p>
            </div>

            <div className="mt-8 w-full max-w-xl border-t border-b border-[#C7A46A]/45 py-4 text-center lg:text-left">
              <p className="font-editorial text-xl sm:text-2xl italic font-normal text-[#651F35]">
                From Your Prince Charming — take your time exploring.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <a
                href="#universe"
                className="inline-flex items-center gap-2 rounded-full bg-[#651F35] px-7 py-3 text-sm font-medium tracking-wide text-[#FFF9F2] shadow-[0_12px_28px_-14px_rgba(101,31,53,0.65)] transition-all duration-300 hover:bg-[#A52A45] hover:-translate-y-0.5"
              >
                Step Inside
              </a>
              <a
                href="#letters"
                className="inline-flex items-center gap-2 border-b border-[#C7A46A] pb-1 text-sm font-medium text-[#651F35] transition-colors hover:border-[#A52A45] hover:text-[#A52A45]"
              >
                Read My Letters to You
              </a>
            </div>
          </motion.div>

          {/* Editorial Arched Hero Portrait Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.05, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
            className="order-1 flex justify-center lg:order-2 lg:col-span-5"
          >
            <div className="relative w-full max-w-[390px]">
              {/* Offset delicate gold arch frame */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-3 -right-3 bottom-3 left-3 rounded-t-[220px] rounded-b-[10px] border border-[#C7A46A]/65"
              />

              {/* Primary arch portrait */}
              <div className="relative aspect-[3/4.1] overflow-hidden rounded-t-[210px] rounded-b-[8px] border border-[#C7A46A]/45 bg-[#3A2831] shadow-[0_30px_60px_-24px_rgba(101,31,53,0.34)]">
                <img
                  src={heroPhoto.src}
                  alt={heroPhoto.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-[50%_18%] scale-[1.12] origin-top transition-transform duration-700 hover:scale-[1.15]"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#240D16]/75 via-[#240D16]/25 to-transparent"
                  aria-hidden="true"
                />
                <p className="absolute bottom-4 inset-x-5 text-center font-script text-2xl text-[#FFF9F2] drop-shadow">
                  {heroPhoto.title}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="mt-14 flex flex-col items-center gap-2 text-[#6C595E]"
        >
          <a
            href="#universe"
            className="group flex flex-col items-center gap-2 text-[11px] tracking-[0.2em] transition-colors hover:text-[#651F35]"
          >
            <span>Keep Scrolling, Birthday Girl</span>
            <motion.span
              animate={{ y: [0, 6, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
            >
              <ArrowDown className="h-4 w-4 text-[#C7A46A]" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
};
