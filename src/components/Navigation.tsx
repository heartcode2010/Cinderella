import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Volume2, VolumeX, Play, Pause } from 'lucide-react';

interface NavigationProps {
  isPlaying: boolean;
  isMuted: boolean;
  onTogglePlay: () => void;
  onToggleMute: () => void;
}

const NAV_LINKS = [
  { href: '#universe', label: 'For You' },
  { href: '#vault', label: 'Notes' },
  { href: '#reasons', label: 'Reasons' },
  { href: '#scrapbook', label: 'Glimpses' },
  { href: '#letters', label: 'Letters' },
];

export const Navigation: React.FC<NavigationProps> = ({
  isPlaying,
  isMuted,
  onTogglePlay,
  onToggleMute,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <>
      <header
        className={`no-print fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FFF9F2]/92 backdrop-blur-md border-b border-[#C7A46A]/30 shadow-[0_6px_28px_-18px_rgba(101,31,53,0.18)]'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
          {/* Zone 1: Single text element wordmark */}
          <a
            href="#hero"
            className="font-display text-2xl font-medium italic tracking-wide text-[#651F35] whitespace-nowrap shrink-0 hover:text-[#A52A45] transition-colors"
          >
            Unique
          </a>

          {/* Zone 2: Clean single-line text nav links */}
          <nav aria-label="Primary sections" className="hidden md:flex items-center gap-7 text-[13px] font-medium tracking-wide text-[#6C595E]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#651F35] after:absolute after:bottom-0 after:left-0 after:h-[1px] after:w-0 after:bg-[#C7A46A] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Graceful Music Control (+ mobile menu toggle) */}
          <div className="flex items-center gap-2 shrink-0">
            <div className="flex items-center gap-1 border border-[#C7A46A]/45 bg-[#FFF9F2]/80 rounded-full px-1.5 py-1">
              <button
                type="button"
                onClick={onTogglePlay}
                aria-label={isPlaying ? 'Pause background piano music' : 'Play background piano music'}
                className="flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[12px] font-medium text-[#651F35] transition-colors hover:bg-[#F6DCE4]/60 whitespace-nowrap shrink-0"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span className="hidden sm:inline">{isPlaying ? 'Music' : 'Play Music'}</span>
                {isPlaying && !isMuted && (
                  <span className="flex items-end gap-[2px] h-3 ml-0.5" aria-hidden="true">
                    <span className="w-[2px] h-2 bg-[#A52A45] animate-sound-bar" />
                    <span className="w-[2px] h-3 bg-[#C7A46A] animate-sound-bar [animation-delay:0.2s]" />
                    <span className="w-[2px] h-1.5 bg-[#A52A45] animate-sound-bar [animation-delay:0.4s]" />
                  </span>
                )}
              </button>
              {isPlaying && (
                <button
                  type="button"
                  onClick={onToggleMute}
                  aria-label={isMuted ? 'Unmute background music' : 'Mute background music'}
                  className="flex h-6 w-6 items-center justify-center rounded-full text-[#651F35] transition-colors hover:bg-[#F6DCE4]/70"
                >
                  {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={menuOpen}
              className="flex md:hidden h-10 w-10 items-center justify-center rounded-full border border-[#C7A46A]/40 text-[#651F35] transition-colors hover:bg-[#F6DCE4]/60"
            >
              {menuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile navigation drawer */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="no-print fixed inset-0 z-30 bg-[#2C0D18]/45 backdrop-blur-sm md:hidden"
            onClick={() => setMenuOpen(false)}
          >
            <motion.nav
              initial={{ y: -24, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -24, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              aria-label="Mobile sections"
              className="mt-16 mx-4 rounded-xl border border-[#C7A46A]/40 bg-[#FFF9F2] p-6 shadow-xl"
            >
              <ul className="flex flex-col divide-y divide-[#C7A46A]/20">
                {[
                  { href: '#universe', label: 'Little Things I Appreciate' },
                  { href: '#vault', label: 'Letters I Wanted You to Have' },
                  { href: '#reasons', label: 'Ten Little Things' },
                  { href: '#scrapbook', label: 'Little Glimpses of You' },
                  { href: '#garden', label: 'The Secret Garden' },
                  { href: '#wishes', label: 'Your Birthday Wish' },
                  { href: '#film', label: 'A Little Keepsake' },
                  { href: '#letters', label: 'Three Letters for You' },
                  { href: '#capsule', label: 'For Another Day' },
                ].map((item) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="block py-3 font-editorial text-lg text-[#651F35] transition-colors hover:text-[#A52A45]"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
