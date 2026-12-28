import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, SkipBack, SkipForward, RotateCcw, Upload, Film } from 'lucide-react';
import { SCRAPBOOK_PHOTOS } from '../data/content';
import { GoldFlourish } from './BotanicalSVG';

const SLIDE_DURATION_MS = 5200;

export const CinematicReel: React.FC = () => {
  const [sceneIndex, setSceneIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [hasStarted, setHasStarted] = useState(false);
  const [progress, setProgress] = useState(0);
  const [customVideoUrl, setCustomVideoUrl] = useState<string | null>(null);
  const [customVideoName, setCustomVideoName] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!playing || customVideoUrl) return;
    const intervalMs = 60;
    const step = (intervalMs / SLIDE_DURATION_MS) * 100;
    const timer = window.setInterval(() => {
      setProgress((prev) => {
        if (prev + step >= 100) {
          setSceneIndex((idx) => (idx + 1) % SCRAPBOOK_PHOTOS.length);
          return 0;
        }
        return prev + step;
      });
    }, intervalMs);
    return () => clearInterval(timer);
  }, [playing, customVideoUrl]);

  useEffect(() => {
    return () => {
      if (customVideoUrl) {
        URL.revokeObjectURL(customVideoUrl);
      }
    };
  }, [customVideoUrl]);

  const activeScene = SCRAPBOOK_PHOTOS[sceneIndex];

  const handleTogglePlay = () => {
    if (!hasStarted) setHasStarted(true);
    setPlaying((prev) => !prev);
  };

  const handleSelectScene = (idx: number) => {
    setHasStarted(true);
    setSceneIndex((idx + SCRAPBOOK_PHOTOS.length) % SCRAPBOOK_PHOTOS.length);
    setProgress(0);
  };

  const handleVideoFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (customVideoUrl) URL.revokeObjectURL(customVideoUrl);
    const url = URL.createObjectURL(file);
    setCustomVideoUrl(url);
    setCustomVideoName(file.name);
    setPlaying(false);
  };

  const handleReturnToReel = () => {
    if (customVideoUrl) URL.revokeObjectURL(customVideoUrl);
    setCustomVideoUrl(null);
    setCustomVideoName('');
  };

  return (
    <section
      id="film"
      className="relative overflow-hidden bg-[#1D0B13] py-24 sm:py-32 text-[#FFF9F2]"
    >
      {/* Ambient subtle theatre spotlight */}
      <div
        className="pointer-events-none absolute inset-0 opacity-45"
        style={{
          background:
            'radial-gradient(circle at 50% 42%, rgba(165,42,69,0.28) 0%, transparent 56%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-5xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-2xl mx-auto"
        >
          <p className="font-sans text-[12px] tracking-[0.22em] text-[#C7A46A]">
            Chapter Seven · A Visual Keepsake
          </p>
          <h2 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium leading-tight text-[#FFF9F2]">
            A Little Film of You
          </h2>
          <GoldFlourish className="mx-auto my-4 w-36 h-5 text-[#C7A46A]" />
          <p className="font-sans text-[15px] leading-relaxed text-[#F6DCE4]/82">
            Press play to drift slowly through a few favourite glimpses of you — or load your own
            video right into this frame anytime.
          </p>
        </motion.div>

        {/* Cinema Screening Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 rounded-xl border border-[#C7A46A]/45 bg-[#12060B] p-2.5 sm:p-4 shadow-[0_36px_80px_-24px_rgba(0,0,0,0.8)]"
        >
          <div className="relative aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden rounded-lg bg-[#0E0509]">
            {customVideoUrl ? (
              <video
                src={customVideoUrl}
                controls
                playsInline
                className="h-full w-full object-contain bg-black"
              />
            ) : (
              <>
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeScene.id}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{
                      opacity: 1,
                      scale: playing ? 1.09 : 1.03,
                    }}
                    exit={{ opacity: 0 }}
                    transition={{
                      opacity: { duration: 0.9, ease: 'easeInOut' },
                      scale: { duration: 5.2, ease: 'linear' },
                    }}
                    className="absolute inset-0"
                  >
                    {/* Blurred atmospheric cinema backdrop */}
                    <img
                      src={activeScene.src}
                      alt=""
                      aria-hidden="true"
                      className="absolute inset-0 h-full w-full scale-125 object-cover blur-3xl opacity-38"
                    />
                    {/* Crisp framed real portrait center-piece */}
                    <div className="relative z-10 flex h-full w-full items-center justify-center p-4 sm:p-6">
                      <img
                        src={activeScene.src}
                        alt={activeScene.alt}
                        referrerPolicy="no-referrer"
                        style={{ objectPosition: activeScene.objectPosition }}
                        className="h-full max-w-full rounded-[3px] object-contain shadow-[0_20px_50px_rgba(0,0,0,0.55)] border border-[#C7A46A]/30"
                      />
                    </div>
                  </motion.div>
                </AnimatePresence>

                {/* Subtle cinematic scrim & title card */}
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-[#12060B]/92 via-[#12060B]/48 to-transparent px-6 pt-16 pb-5 sm:px-8"
                >
                  <p className="font-sans text-[11px] tracking-[0.22em] text-[#C7A46A]">
                    {activeScene.chapter}
                  </p>
                  <p className="mt-1 font-display text-2xl sm:text-3xl italic text-[#FFF9F2]">
                    {activeScene.note}
                  </p>
                </div>

                {/* Introductory overlay before first play */}
                {!hasStarted && (
                  <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-[#18070E]/62 backdrop-blur-[2px] text-center px-6">
                    <Film className="h-7 w-7 text-[#C7A46A] mb-3" />
                    <p className="font-script text-4xl sm:text-5xl text-[#FFF9F2]">
                      Just for you, Cinderella
                    </p>
                    <p className="mt-2 font-sans text-xs tracking-[0.22em] text-[#F6DCE4]/80">
                      Six quiet moments · Press play to begin
                    </p>
                    <button
                      type="button"
                      onClick={handleTogglePlay}
                      className="mt-6 inline-flex items-center gap-2.5 rounded-full border border-[#C7A46A] bg-[#651F35] px-7 py-3 text-sm font-medium text-[#FFF9F2] shadow-lg transition-colors hover:bg-[#A52A45] cursor-pointer"
                    >
                      <Play className="h-4 w-4 fill-current" />
                      <span>Begin Screening</span>
                    </button>
                  </div>
                )}
              </>
            )}
          </div>

          {/* Cinema Controls Bar */}
          <div className="mt-4 flex flex-col gap-4 px-2 pb-1 sm:flex-row sm:items-center sm:justify-between">
            {!customVideoUrl ? (
              <>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleSelectScene(sceneIndex - 1)}
                    aria-label="Previous chapter"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C7A46A]/35 text-[#F6DCE4] transition-colors hover:border-[#C7A46A] hover:text-[#FFF9F2] cursor-pointer"
                  >
                    <SkipBack className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleTogglePlay}
                    aria-label={playing ? 'Pause film reel' : 'Play film reel'}
                    className="flex h-10 w-10 items-center justify-center rounded-full bg-[#C7A46A] text-[#1D0B13] transition-colors hover:bg-[#DEC08A] cursor-pointer"
                  >
                    {playing ? (
                      <Pause className="h-4 w-4 fill-current" />
                    ) : (
                      <Play className="h-4 w-4 fill-current ml-0.5" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleSelectScene(sceneIndex + 1)}
                    aria-label="Next chapter"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C7A46A]/35 text-[#F6DCE4] transition-colors hover:border-[#C7A46A] hover:text-[#FFF9F2] cursor-pointer"
                  >
                    <SkipForward className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setSceneIndex(0);
                      setProgress(0);
                      setHasStarted(true);
                      setPlaying(true);
                    }}
                    aria-label="Restart film reel"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#C7A46A]/35 text-[#F6DCE4] transition-colors hover:border-[#C7A46A] hover:text-[#FFF9F2] cursor-pointer"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                  </button>
                  <span className="ml-2 font-sans text-xs tabular-nums text-[#F6DCE4]/80">
                    {sceneIndex + 1} / {SCRAPBOOK_PHOTOS.length}
                  </span>
                </div>

                {/* Chapter timeline bar */}
                <div className="flex flex-1 items-center gap-1.5 sm:mx-6">
                  {SCRAPBOOK_PHOTOS.map((s, idx) => (
                    <button
                      key={s.id}
                      type="button"
                      onClick={() => handleSelectScene(idx)}
                      aria-label={`Jump to ${s.chapter}`}
                      className="h-1.5 flex-1 overflow-hidden rounded-full bg-[#FFF9F2]/18 cursor-pointer"
                    >
                      <span
                        className="block h-full bg-[#C7A46A] transition-all duration-100"
                        style={{
                          width:
                            idx < sceneIndex
                              ? '100%'
                              : idx === sceneIndex
                              ? `${progress}%`
                              : '0%',
                        }}
                      />
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <div className="flex items-center gap-3 text-xs text-[#F6DCE4]/85 truncate">
                <span className="truncate">Playing: {customVideoName}</span>
                <button
                  type="button"
                  onClick={handleReturnToReel}
                  className="shrink-0 underline underline-offset-4 text-[#C7A46A] hover:text-[#FFF9F2] cursor-pointer"
                >
                  Return to Portrait Reel
                </button>
              </div>
            )}

            {/* Real optional local video loader */}
            <div className="shrink-0">
              <input
                ref={fileInputRef}
                type="file"
                accept="video/*"
                onChange={handleVideoFile}
                className="hidden"
              />
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-2 rounded-full border border-[#C7A46A]/45 px-4 py-1.5 text-xs font-medium text-[#F6DCE4] transition-colors hover:bg-[#C7A46A]/18 hover:text-[#FFF9F2] cursor-pointer whitespace-nowrap"
              >
                <Upload className="h-3.5 w-3.5" />
                <span>Play Local Video</span>
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
