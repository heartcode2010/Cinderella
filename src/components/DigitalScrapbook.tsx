import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';
import { SCRAPBOOK_PHOTOS, PhotoAsset } from '../data/content';
import { RoseSprigDivider } from './BotanicalSVG';

// Curated editorial layout placements so the gallery feels like a luxury physical scrapbook
const FRAME_LAYOUTS = [
  'lg:col-span-5 lg:-rotate-1',
  'lg:col-span-4 lg:mt-10 lg:rotate-[1.2deg]',
  'lg:col-span-3 lg:mt-4 lg:-rotate-[1.4deg]',
  'lg:col-span-4 lg:-mt-4 lg:rotate-[0.9deg]',
  'lg:col-span-4 lg:mt-6 lg:-rotate-[1.1deg]',
  'lg:col-span-4 lg:mt-2 lg:rotate-[1deg]',
];

export const DigitalScrapbook: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const selectedPhoto: PhotoAsset | null =
    selectedIndex !== null ? SCRAPBOOK_PHOTOS[selectedIndex] : null;

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedIndex(null);
      if (e.key === 'ArrowRight') {
        setSelectedIndex((prev) =>
          prev !== null ? (prev + 1) % SCRAPBOOK_PHOTOS.length : null
        );
      }
      if (e.key === 'ArrowLeft') {
        setSelectedIndex((prev) =>
          prev !== null
            ? (prev - 1 + SCRAPBOOK_PHOTOS.length) % SCRAPBOOK_PHOTOS.length
            : null
        );
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedIndex]);

  return (
    <section
      id="scrapbook"
      className="relative overflow-hidden bg-[#FFF9F2] paper-grain py-24 sm:py-32"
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
            Chapter Four · Photo Keepsakes
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium leading-tight text-[#651F35]">
            Little Glimpses of You
          </h2>
          <RoseSprigDivider className="mx-auto mt-4 w-52 h-8" />
          <p className="mt-3 font-sans text-[15px] leading-relaxed text-[#6C595E]">
            A few favourite glimpses of you arranged like keepsakes on linen paper. Tap any frame
            to see it up close.
          </p>
        </motion.div>

        {/* Tactile Archival Scrapbook Collage */}
        <div className="mt-16 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8 items-start">
          {SCRAPBOOK_PHOTOS.map((photo, idx) => (
            <motion.figure
              key={photo.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.7, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className={`group relative transition-transform duration-500 hover:rotate-0 hover:-translate-y-2 hover:z-10 ${FRAME_LAYOUTS[idx]}`}
            >
              {/* Delicate translucent tape accent on top */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -top-2.5 left-1/2 z-10 h-5 w-16 -translate-x-1/2 rotate-[-1.5deg] bg-[#F8EBDD]/80 border border-[#C7A46A]/35 shadow-sm"
              />

              <button
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className="block w-full text-left bg-[#FFFFFF] p-3 pb-6 border border-[#C7A46A]/38 shadow-[0_22px_45px_-26px_rgba(101,31,53,0.28)] cursor-pointer focus-visible:outline-[#A52A45] rounded-[2px]"
                aria-label={`Open ${photo.title} in full view`}
              >
                <div
                  className={`relative w-full overflow-hidden bg-[#F8EBDD] ${
                    photo.aspect === 'landscape' ? 'aspect-[4/3]' : 'aspect-[4/5]'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    referrerPolicy="no-referrer"
                    style={{ objectPosition: photo.objectPosition }}
                    className={`h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06] ${
                      photo.scaleClass ?? ''
                    }`}
                  />
                  <span className="absolute right-2.5 bottom-2.5 flex h-8 w-8 items-center justify-center rounded-full bg-[#2C0D18]/65 text-[#FFF9F2] opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                    <Maximize2 className="h-3.5 w-3.5" />
                  </span>
                </div>

                <figcaption className="mt-4 px-1">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="font-script text-[26px] leading-none text-[#651F35]">
                      {photo.title}
                    </p>
                    <span className="font-sans text-[11px] tabular-nums text-[#9C7A42]">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="mt-2 font-sans text-[13px] leading-relaxed text-[#6C595E]">
                    {photo.caption}
                  </p>
                </figcaption>
              </button>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Fullscreen Cinematic Lightbox */}
      <AnimatePresence>
        {selectedPhoto && selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedIndex(null)}
            className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#18070E]/92 p-4 sm:p-8 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-label={`Photo lightbox: ${selectedPhoto.title}`}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Close photo lightbox"
              className="absolute top-5 right-5 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#C7A46A]/45 bg-[#2C0D18]/75 text-[#FFF9F2] transition-colors hover:bg-[#A52A45] cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex(
                  (selectedIndex - 1 + SCRAPBOOK_PHOTOS.length) % SCRAPBOOK_PHOTOS.length
                );
              }}
              aria-label="Previous photograph"
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#C7A46A]/40 bg-[#2C0D18]/70 text-[#FFF9F2] transition-colors hover:bg-[#A52A45] cursor-pointer"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setSelectedIndex((selectedIndex + 1) % SCRAPBOOK_PHOTOS.length);
              }}
              aria-label="Next photograph"
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-[#C7A46A]/40 bg-[#2C0D18]/70 text-[#FFF9F2] transition-colors hover:bg-[#A52A45] cursor-pointer"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedPhoto.id}
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
                onClick={(e) => e.stopPropagation()}
                className="flex max-h-[88vh] w-full max-w-4xl flex-col items-center"
              >
                <div className="relative max-h-[68vh] w-auto overflow-hidden rounded-[4px] border border-[#C7A46A]/45 bg-[#FFF9F2] p-2 shadow-2xl">
                  <img
                    src={selectedPhoto.src}
                    alt={selectedPhoto.alt}
                    referrerPolicy="no-referrer"
                    className="max-h-[64vh] w-auto object-contain"
                  />
                </div>
                <div className="mt-5 max-w-xl text-center">
                  <p className="font-script text-3xl text-[#F6DCE4]">
                    {selectedPhoto.title}
                  </p>
                  <p className="mt-1 font-sans text-sm text-[#FFF9F2]/85">
                    {selectedPhoto.caption}
                  </p>
                  <p className="mt-2 font-sans text-[11px] tabular-nums tracking-[0.2em] text-[#C7A46A]">
                    Plate {selectedIndex + 1} of {SCRAPBOOK_PHOTOS.length} · {selectedPhoto.chapter}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
