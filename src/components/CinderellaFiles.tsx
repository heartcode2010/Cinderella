import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  Lightbulb,
  RotateCcw,
  ArrowRight,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Sparkles,
} from 'lucide-react';
import { CHAPTER_META } from '../data/cinderellaFiles';
import { GoldFlourish, WaxSeal } from './BotanicalSVG';
import { EnchantedRoseSVG, GoldenKeySVG, TreasureChestSVG } from './MysteryIllustrations';
import { musicEngine } from '../utils/musicEngine';

interface CinderellaFilesProps {
  currentChapter: number;
  completedChapters: number[];
  collectedEvidence: string[];
  onCompleteChapter: (chapterIdx: number, evidenceLabel: string) => void;
  onAdvanceToUnlocking: () => void;
  onSelectChapter: (chapterIdx: number) => void;
  onRestart: () => void;
  isPlaying: boolean;
  isMuted: boolean;
  onTogglePlay: () => void;
  onToggleMute: () => void;
}

const CLOCK_HOURS = [12, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

const ROSES = [
  { id: 'R', name: 'Blush Rose', petal: '#E5B0BE', inner: '#651F35', desc: 'Soft & shy' },
  { id: 'G', name: 'Golden Rose', petal: '#D8B372', inner: '#651F35', desc: 'Warm & luminous' },
  { id: 'M', name: 'Crimson Rose', petal: '#A52A45', inner: '#F6DCE4', desc: 'Bold & classic' },
];

const MISSING_WORD_TILES = ['E', 'N', '', 'E', 'L', 'O', 'P', 'E'];
const LETTER_CHOICES = ['R', 'V', 'T', 'S', 'D', 'L'];

export const CinderellaFiles: React.FC<CinderellaFilesProps> = ({
  currentChapter,
  completedChapters,
  collectedEvidence,
  onCompleteChapter,
  onAdvanceToUnlocking,
  onSelectChapter,
  onRestart,
  isPlaying,
  isMuted,
  onTogglePlay,
  onToggleMute,
}) => {
  const [inputValue, setInputValue] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'error' | 'success'; message: string } | null>(
    null
  );
  const [selectedRose, setSelectedRose] = useState<string | null>(null);
  const [selectedEnvelope, setSelectedEnvelope] = useState<string | null>(null);
  const [chestState, setChestState] = useState<'locked' | 'key-flying' | 'open'>('locked');
  const [confirmRestart, setConfirmRestart] = useState(false);

  const chapter = CHAPTER_META[currentChapter];
  const isChapterSolved = completedChapters.includes(currentChapter);

  useEffect(() => {
    setInputValue('');
    setShowHint(false);
    setFeedback(null);
    setSelectedRose(isChapterSolved && currentChapter === 2 ? 'G' : null);
    setSelectedEnvelope(isChapterSolved && currentChapter === 4 ? 'GOLD' : null);
    setChestState(isChapterSolved && currentChapter === 5 ? 'open' : 'locked');
  }, [currentChapter, isChapterSolved]);

  const markSolved = (evidenceLabel: string, message: string) => {
    musicEngine.playChime('clue');
    setFeedback({ type: 'success', message });
    onCompleteChapter(currentChapter, evidenceLabel);
  };

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = inputValue.trim().toUpperCase();
    if (!cleaned) return;
    if (cleaned === 'BOOK' || cleaned === 'A BOOK') {
      markSolved('BOOK', chapter.successNote);
    } else {
      setFeedback({
        type: 'error',
        message: 'Not quite that one, Cinderella. Have another read of the riddle — or peek at the hint.',
      });
    }
  };

  const handleClockSubmit = (value?: string) => {
    const cleaned = (value ?? inputValue).trim().toLowerCase();
    if (!cleaned) return;
    if (cleaned === '3' || cleaned === '03' || cleaned === 'iii' || cleaned === 'three') {
      setInputValue('3');
      markSolved('Hour 3', chapter.successNote);
    } else {
      setFeedback({
        type: 'error',
        message: 'Close — look where the gold hour hand is resting on the dial and try again.',
      });
    }
  };

  const handleRoseSelect = (id: string) => {
    setSelectedRose(id);
    if (id === 'G') {
      markSolved('Letter G', chapter.successNote);
    } else {
      setFeedback({
        type: 'error',
        message: `That rose holds “${id}”. Think of Grace, Gold, and Good things — try choosing again.`,
      });
    }
  };

  const handleWordLetter = (letter: string) => {
    const cleaned = letter.trim().toUpperCase();
    setInputValue(cleaned);
    if (cleaned === 'V') {
      markSolved('V · ENVELOPE', chapter.successNote);
    } else {
      setFeedback({
        type: 'error',
        message: `“EN${cleaned}ELOPE” sounds slightly mischievous, though not quite the real word. Try another letter.`,
      });
    }
  };

  const handleEnvelopeSelect = (env: 'IVORY' | 'CRIMSON' | 'GOLD') => {
    setSelectedEnvelope(env);
    if (env === 'GOLD') {
      markSolved('Gold Envelope', chapter.successNote);
    } else {
      setFeedback({
        type: 'error',
        message:
          env === 'IVORY'
            ? 'Pretty, though completely empty inside. Keep an eye out for something touched with gold.'
            : 'Bold choice, Cinderella — yet this one only holds a teasing blank card. Try again.',
      });
    }
  };

  const handleUnlockChest = () => {
    if (chestState !== 'locked') return;
    setChestState('key-flying');
    musicEngine.playChime('unlock');
    window.setTimeout(() => {
      setChestState('open');
      onCompleteChapter(5, 'Golden Key');
      setFeedback({ type: 'success', message: chapter.successNote });
    }, 900);
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } }}
      className="relative flex min-h-screen flex-col bg-[#FFF9F2] paper-grain text-[#2A2123]"
    >
      {/* Subtle atmospheric glow */}
      <div
        className="pointer-events-none fixed -top-28 right-[-8%] h-[32rem] w-[32rem] rounded-full opacity-45 blur-3xl"
        style={{ background: 'radial-gradient(circle, #F6DCE4 0%, transparent 72%)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none fixed -bottom-28 left-[-8%] h-[32rem] w-[32rem] rounded-full opacity-45 blur-3xl"
        style={{ background: 'radial-gradient(circle, #F8EBDD 0%, transparent 72%)' }}
        aria-hidden="true"
      />

      {/* Top Mystery Header */}
      <header className="sticky top-0 z-30 border-b border-[#C7A46A]/35 bg-[#FFF9F2]/92 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <span className="font-display text-xl sm:text-2xl italic font-medium text-[#651F35] whitespace-nowrap">
              The Cinderella Files
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {/* Compact Music Control */}
            <div className="flex items-center gap-1 rounded-full border border-[#C7A46A]/45 bg-[#FFFDF9] px-1.5 py-1">
              <button
                type="button"
                onClick={onTogglePlay}
                aria-label={isPlaying ? 'Pause piano music' : 'Play piano music'}
                className="flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-medium text-[#651F35] hover:bg-[#F6DCE4]/60 cursor-pointer"
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                <span className="hidden sm:inline">{isPlaying ? 'Pause' : 'Music'}</span>
              </button>
              {isPlaying && (
                <button
                  type="button"
                  onClick={onToggleMute}
                  aria-label={isMuted ? 'Unmute music' : 'Mute music'}
                  className="flex h-6 w-6 items-center justify-center rounded-full text-[#651F35] hover:bg-[#F6DCE4]/60 cursor-pointer"
                >
                  {isMuted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
                </button>
              )}
            </div>

            {/* Restart Mystery */}
            {!confirmRestart ? (
              <button
                type="button"
                onClick={() => setConfirmRestart(true)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C7A46A]/40 px-3 py-1.5 text-xs font-medium text-[#6C595E] transition-colors hover:border-[#651F35] hover:text-[#651F35] cursor-pointer"
                aria-label="Restart the mystery game"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Restart</span>
              </button>
            ) : (
              <div className="flex items-center gap-1.5 rounded-full border border-[#A52A45]/50 bg-[#F6DCE4]/45 px-2.5 py-1 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setConfirmRestart(false);
                    onRestart();
                  }}
                  className="font-medium text-[#A52A45] hover:underline cursor-pointer whitespace-nowrap"
                >
                  Reset
                </button>
                <span className="text-[#6C595E]">/</span>
                <button
                  type="button"
                  onClick={() => setConfirmRestart(false)}
                  className="text-[#6C595E] hover:text-[#2A2123] cursor-pointer whitespace-nowrap"
                >
                  Keep
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Mystery Stage */}
      <main className="relative z-10 mx-auto flex w-full max-w-4xl flex-1 flex-col px-5 py-8 sm:px-8 sm:py-12">
        {/* Six-Stage Progress Indicator */}
        <nav aria-label="Mystery chapter progress" className="mb-8">
          <div className="flex items-center justify-between gap-2 max-w-2xl mx-auto">
            {CHAPTER_META.map((ch, idx) => {
              const completed = completedChapters.includes(idx);
              const active = idx === currentChapter;
              const reachable = completed || active || idx <= completedChapters.length;
              return (
                <React.Fragment key={ch.numeral}>
                  <button
                    type="button"
                    disabled={!reachable}
                    onClick={() => reachable && onSelectChapter(idx)}
                    aria-label={`Chapter ${ch.numeral}: ${ch.title}`}
                    aria-current={active ? 'step' : undefined}
                    className={`group flex flex-col items-center gap-1.5 transition-all ${
                      reachable ? 'cursor-pointer' : 'cursor-not-allowed opacity-55'
                    }`}
                  >
                    <span
                      className={`flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full border font-editorial text-sm transition-all ${
                        completed
                          ? 'border-[#C7A46A] bg-[#C7A46A] text-[#1F0911] shadow-sm'
                          : active
                          ? 'border-[#651F35] bg-[#651F35] text-[#FFF9F2] ring-4 ring-[#F6DCE4]'
                          : 'border-[#C7A46A]/50 bg-[#FFFDF9] text-[#6C595E]'
                      }`}
                    >
                      {completed ? <Check className="h-4 w-4" /> : ch.numeral}
                    </span>
                    <span
                      className={`hidden sm:block font-sans text-[11px] tracking-wide ${
                        active ? 'font-medium text-[#651F35]' : 'text-[#6C595E]'
                      }`}
                    >
                      {ch.shortLabel}
                    </span>
                  </button>
                  {idx < CHAPTER_META.length - 1 && (
                    <span
                      aria-hidden="true"
                      className={`h-[1px] flex-1 transition-colors duration-500 ${
                        completedChapters.includes(idx) ? 'bg-[#C7A46A]' : 'bg-[#C7A46A]/30'
                      }`}
                    />
                  )}
                </React.Fragment>
              );
            })}
          </div>
        </nav>

        {/* Chapter Puzzle Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentChapter}
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="relative rounded-xl border border-[#C7A46A]/55 bg-[#FFFDF9] p-6 sm:p-11 shadow-[0_28px_64px_-28px_rgba(101,31,53,0.24)]"
          >
            <div className="text-center max-w-xl mx-auto">
              <p className="font-sans text-[11px] font-medium tracking-[0.24em] text-[#9C7A42]">
                File {chapter.numeral} of VI
              </p>
              <h1 className="mt-2 font-display text-3xl sm:text-5xl font-medium text-[#651F35] text-balance">
                {chapter.title}
              </h1>
              <GoldFlourish className="mx-auto my-4 w-32 h-5 text-[#C7A46A]" />
            </div>

            {/* CHAPTER 1 — THE MYSTERIOUS LETTER (BOOK) */}
            {currentChapter === 0 && (
              <div className="mt-4 flex flex-col items-center">
                <div className="relative w-full max-w-lg rounded-lg border border-[#C7A46A]/45 bg-[#F8EBDD]/65 p-6 sm:p-8 text-center">
                  <p className="font-script text-2xl text-[#A52A45] mb-3">
                    Found beneath a satin ribbon...
                  </p>
                  <p className="font-editorial text-lg sm:text-[21px] italic leading-relaxed text-[#651F35]">
                    “I have leaves, yet I am not a tree. I have a spine, yet I carry no bones. I
                    hold entire worlds between my covers, waiting quietly for you to turn a page.”
                  </p>
                  <p className="mt-4 font-sans text-xs tracking-[0.18em] text-[#9C7A42]">
                    Four letters · What am I?
                  </p>
                </div>

                {!isChapterSolved && (
                  <form
                    onSubmit={handleBookSubmit}
                    className="mt-7 flex w-full max-w-sm flex-col sm:flex-row items-stretch sm:items-center gap-3"
                  >
                    <label htmlFor="ch1-answer" className="sr-only">
                      Enter your answer for The Mysterious Letter
                    </label>
                    <input
                      id="ch1-answer"
                      type="text"
                      value={inputValue}
                      onChange={(e) => {
                        setInputValue(e.target.value);
                        if (feedback?.type === 'error') setFeedback(null);
                      }}
                      placeholder="Type the 4-letter word..."
                      autoComplete="off"
                      className="flex-1 rounded-full border border-[#C7A46A]/65 bg-[#FFF9F2] px-5 py-3 text-center font-editorial text-base tracking-[0.15em] uppercase text-[#651F35] placeholder:tracking-normal placeholder:normal-case placeholder:font-sans placeholder:text-sm placeholder:text-[#6C595E]/65 focus:border-[#A52A45] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="rounded-full bg-[#651F35] px-7 py-3 text-sm font-medium text-[#FFF9F2] transition-colors hover:bg-[#A52A45] cursor-pointer whitespace-nowrap"
                    >
                      Check Clue
                    </button>
                  </form>
                )}
              </div>
            )}

            {/* CHAPTER 2 — THE CLOCK (3) */}
            {currentChapter === 1 && (
              <div className="mt-4 flex flex-col items-center">
                <p className="max-w-lg text-center font-editorial text-lg italic leading-relaxed text-[#651F35]">
                  “Twelve golden numbers watch the evening pass, yet midnight is not our secret
                  today. Follow the gold hand where quiet magic rests — just a quarter circle past
                  the top.”
                </p>

                {/* Interactive Fairytale Clock Face */}
                <div className="relative mt-7 h-56 w-56 sm:h-64 sm:w-64 rounded-full border-2 border-[#C7A46A] bg-gradient-to-br from-[#FFFDF9] to-[#F5E7D6] shadow-[0_18px_40px_-20px_rgba(101,31,53,0.3)]">
                  <div className="absolute inset-2 rounded-full border border-[#C7A46A]/35" />

                  {/* Clickable hour markers */}
                  {CLOCK_HOURS.map((hour, i) => {
                    const angleDeg = i * 30 - 90;
                    const rad = (angleDeg * Math.PI) / 180;
                    const rx = 50 + 38 * Math.cos(rad);
                    const ry = 50 + 38 * Math.sin(rad);
                    const isThree = hour === 3;
                    return (
                      <button
                        key={hour}
                        type="button"
                        disabled={isChapterSolved}
                        onClick={() => handleClockSubmit(String(hour))}
                        style={{ left: `${rx}%`, top: `${ry}%` }}
                        aria-label={`Select hour ${hour}`}
                        className={`absolute -translate-x-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-full font-editorial text-sm sm:text-base transition-all cursor-pointer ${
                          isThree
                            ? 'text-[#A52A45] font-semibold hover:bg-[#F6DCE4]/75'
                            : 'text-[#651F35] hover:bg-[#F8EBDD]'
                        }`}
                      >
                        {hour}
                      </button>
                    );
                  })}

                  {/* Minute hand pointing gently to 12 */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute left-1/2 bottom-1/2 w-[2.5px] h-16 sm:h-20 -translate-x-1/2 rounded-full bg-[#651F35]/70"
                  />
                  {/* Gold hour hand pointing unmistakably to 3 */}
                  <motion.div
                    aria-hidden="true"
                    initial={{ rotate: 0 }}
                    animate={{ rotate: 90 }}
                    transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                    style={{ transformOrigin: 'center bottom' }}
                    className="pointer-events-none absolute left-1/2 bottom-1/2 w-[4px] h-12 sm:h-14 -translate-x-1/2 rounded-full bg-[#C7A46A]"
                  />
                  {/* Center jewel */}
                  <div className="pointer-events-none absolute left-1/2 top-1/2 h-3.5 w-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#C7A46A] bg-[#651F35]" />
                </div>

                {!isChapterSolved && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleClockSubmit();
                    }}
                    className="mt-7 flex w-full max-w-xs items-center gap-3"
                  >
                    <label htmlFor="ch2-answer" className="sr-only">
                      Enter the secret hour
                    </label>
                    <input
                      id="ch2-answer"
                      type="text"
                      inputMode="numeric"
                      value={inputValue}
                      onChange={(e) => {
                        setInputValue(e.target.value);
                        if (feedback?.type === 'error') setFeedback(null);
                      }}
                      placeholder="Enter the hour..."
                      className="flex-1 rounded-full border border-[#C7A46A]/65 bg-[#FFF9F2] px-5 py-3 text-center font-editorial text-lg text-[#651F35] placeholder:font-sans placeholder:text-sm placeholder:text-[#6C595E]/65 focus:border-[#A52A45] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="rounded-full bg-[#651F35] px-6 py-3 text-sm font-medium text-[#FFF9F2] hover:bg-[#A52A45] cursor-pointer"
                    >
                      Check
                    </button>
                  </form>
                )}
              </div>
            )}

            {/* CHAPTER 3 — THE THREE ROSES (G) */}
            {currentChapter === 2 && (
              <div className="mt-4 flex flex-col items-center">
                <p className="max-w-lg text-center font-editorial text-lg italic leading-relaxed text-[#651F35]">
                  “Three roses sit before you, each keeping a quiet letter beneath its petals. One
                  carries the beginning of Grace, of Gold, and of every Good thing I wish for you.
                  Which rose holds it?”
                </p>

                <div className="mt-8 grid w-full max-w-2xl grid-cols-1 gap-5 sm:grid-cols-3">
                  {ROSES.map((rose) => {
                    const isSelected = selectedRose === rose.id;
                    const isRight = isChapterSolved && rose.id === 'G';
                    return (
                      <button
                        key={rose.id}
                        type="button"
                        disabled={isChapterSolved}
                        onClick={() => handleRoseSelect(rose.id)}
                        className={`group flex flex-col items-center rounded-xl border p-5 transition-all cursor-pointer ${
                          isRight
                            ? 'border-[#C7A46A] bg-[#F8EBDD]/85 shadow-md'
                            : isSelected
                            ? 'border-[#A52A45]/60 bg-[#F6DCE4]/40'
                            : 'border-[#C7A46A]/35 bg-[#FFF9F2] hover:border-[#C7A46A] hover:-translate-y-1'
                        }`}
                      >
                        <EnchantedRoseSVG
                          petalColor={rose.petal}
                          innerColor={rose.inner}
                          letter={rose.id}
                          selected={isSelected}
                          bloomed={isRight}
                        />
                        <p className="mt-2 font-editorial text-lg font-medium text-[#651F35]">
                          {rose.name}
                        </p>
                        <p className="font-sans text-xs text-[#6C595E]">{rose.desc}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* CHAPTER 4 — THE MISSING WORD (V -> ENVELOPE) */}
            {currentChapter === 3 && (
              <div className="mt-4 flex flex-col items-center">
                <p className="max-w-lg text-center font-editorial text-lg italic leading-relaxed text-[#651F35]">
                  “Paper folded with care, sealed with crimson wax, carrying words meant only for
                  your eyes. One letter stepped away — place it back where it belongs.”
                </p>

                {/* Letter tiles spelling EN_ELOPE */}
                <div className="mt-8 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
                  {MISSING_WORD_TILES.map((char, idx) => {
                    const isMissingSlot = idx === 2;
                    const displayChar = isMissingSlot
                      ? isChapterSolved
                        ? 'V'
                        : inputValue || '?'
                      : char;
                    return (
                      <div
                        key={idx}
                        className={`flex h-12 w-10 sm:h-16 sm:w-12 items-center justify-center rounded-lg border font-display text-2xl sm:text-3xl font-medium transition-all ${
                          isMissingSlot
                            ? isChapterSolved
                              ? 'border-[#C7A46A] bg-[#C7A46A] text-[#1F0911] shadow-md scale-105'
                              : 'border-2 border-dashed border-[#A52A45] bg-[#F6DCE4]/45 text-[#A52A45]'
                            : 'border-[#C7A46A]/45 bg-[#F8EBDD]/65 text-[#651F35]'
                        }`}
                      >
                        {displayChar}
                      </div>
                    );
                  })}
                </div>

                {!isChapterSolved && (
                  <div className="mt-8 flex flex-col items-center gap-4">
                    <p className="font-sans text-xs tracking-[0.18em] text-[#9C7A42]">
                      Choose the missing letter
                    </p>
                    <div className="flex flex-wrap justify-center gap-2.5">
                      {LETTER_CHOICES.map((ltr) => (
                        <button
                          key={ltr}
                          type="button"
                          onClick={() => handleWordLetter(ltr)}
                          className="flex h-12 w-12 items-center justify-center rounded-full border border-[#C7A46A]/65 bg-[#FFF9F2] font-editorial text-lg font-medium text-[#651F35] transition-all hover:bg-[#651F35] hover:border-[#651F35] hover:text-[#FFF9F2] cursor-pointer"
                        >
                          {ltr}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* CHAPTER 5 — THE RIGHT ENVELOPE (GOLD ENVELOPE) */}
            {currentChapter === 4 && (
              <div className="mt-4 flex flex-col items-center">
                <p className="max-w-lg text-center font-editorial text-lg italic leading-relaxed text-[#651F35]">
                  “Three sealed envelopes rest before you — one pale, one deep crimson, one touched
                  with warm gold. Follow the colour that has traced every discovery so far.”
                </p>

                <div className="mt-8 grid w-full max-w-2xl grid-cols-1 gap-6 sm:grid-cols-3">
                  {[
                    {
                      id: 'IVORY' as const,
                      label: 'Ivory Envelope',
                      bg: 'linear-gradient(155deg, #FFFDF9 0%, #EFE9E2 100%)',
                      seal: '#D99AAA',
                      border: 'border-[#D9C7B5]',
                      note: 'Quiet and plain',
                    },
                    {
                      id: 'GOLD' as const,
                      label: 'Gold Envelope',
                      bg: 'linear-gradient(155deg, #F6E2B3 0%, #C7A46A 58%, #B18A49 100%)',
                      seal: '#651F35',
                      border: 'border-[#C7A46A]',
                      note: 'Touched with warm shimmer',
                    },
                    {
                      id: 'CRIMSON' as const,
                      label: 'Crimson Envelope',
                      bg: 'linear-gradient(155deg, #8B223B 0%, #5B1528 100%)',
                      seal: '#C7A46A',
                      border: 'border-[#651F35]',
                      note: 'Bold and dramatic',
                    },
                  ].map((env) => {
                    const isPicked = selectedEnvelope === env.id;
                    const isRight = isChapterSolved && env.id === 'GOLD';
                    return (
                      <button
                        key={env.id}
                        type="button"
                        disabled={isChapterSolved}
                        onClick={() => handleEnvelopeSelect(env.id)}
                        className={`group flex flex-col items-center text-center cursor-pointer transition-transform duration-300 ${
                          isRight ? 'scale-105' : 'hover:-translate-y-1.5'
                        }`}
                      >
                        <div
                          className={`relative w-full aspect-[1.48/1] overflow-hidden rounded-lg border-2 shadow-md ${env.border} ${
                            isRight ? 'ring-4 ring-[#F6E2B3]/70' : isPicked ? 'ring-2 ring-[#A52A45]' : ''
                          }`}
                          style={{ background: env.bg }}
                        >
                          <svg
                            viewBox="0 0 240 162"
                            preserveAspectRatio="none"
                            className="pointer-events-none absolute inset-0 h-full w-full"
                            aria-hidden="true"
                          >
                            <polygon
                              points="0,0 240,0 120,88"
                              fill="rgba(255,255,255,0.18)"
                              stroke="rgba(255,255,255,0.3)"
                              strokeWidth="1"
                            />
                          </svg>
                          <div className="absolute left-1/2 top-[54%] -translate-x-1/2 -translate-y-1/2">
                            <WaxSeal size={42} color={env.seal} monogram={env.id === 'GOLD' ? 'U' : '·'} />
                          </div>
                        </div>
                        <p className="mt-3 font-editorial text-lg font-medium text-[#651F35]">
                          {env.label}
                        </p>
                        <p className="font-sans text-xs text-[#6C595E]">{env.note}</p>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* CHAPTER 6 — THE FINAL SECRET (CHEST + GOLDEN KEY) */}
            {currentChapter === 5 && (
              <div className="mt-4 flex flex-col items-center text-center">
                <p className="max-w-lg font-editorial text-lg italic leading-relaxed text-[#651F35]">
                  {chestState === 'open'
                    ? 'Inside the velvet-lined chest gleams the golden key that opens your birthday kingdom.'
                    : 'Every clue has brought you right here. Use the golden key to unlock what waits inside the chest.'}
                </p>

                <div className="relative mt-8 flex flex-col items-center">
                  <TreasureChestSVG open={chestState === 'open'} />

                  <AnimatePresence>
                    {chestState !== 'open' && (
                      <motion.button
                        type="button"
                        onClick={handleUnlockChest}
                        initial={{ opacity: 0, y: 12 }}
                        animate={
                          chestState === 'key-flying'
                            ? { y: -115, scale: 0.72, rotate: -90, opacity: 0 }
                            : { opacity: 1, y: 0, scale: 1 }
                        }
                        whileHover={chestState === 'locked' ? { scale: 1.07, y: -4 } : undefined}
                        transition={{ duration: chestState === 'key-flying' ? 0.85 : 0.4 }}
                        className="mt-4 cursor-pointer focus-visible:outline-[#C7A46A] rounded-full p-2"
                        aria-label="Use the golden key to unlock the treasure chest"
                      >
                        <GoldenKeySVG className="w-40 sm:w-48 h-auto drop-shadow-[0_12px_22px_rgba(156,122,66,0.45)]" />
                      </motion.button>
                    )}
                  </AnimatePresence>

                  {chestState === 'locked' && (
                    <button
                      type="button"
                      onClick={handleUnlockChest}
                      className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#651F35] px-8 py-3.5 text-sm font-medium tracking-[0.06em] text-[#FFF9F2] shadow-[0_14px_30px_-14px_rgba(101,31,53,0.6)] transition-all hover:bg-[#A52A45] cursor-pointer"
                    >
                      <Sparkles className="h-4 w-4 text-[#FFE9C2]" />
                      <span>Use the Golden Key</span>
                    </button>
                  )}
                </div>
              </div>
            )}

            {/* Feedback Message Area */}
            <AnimatePresence mode="wait">
              {feedback && (
                <motion.div
                  key={`${currentChapter}-${feedback.type}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.3 }}
                  className={`mx-auto mt-7 max-w-lg rounded-lg border px-5 py-4 text-center ${
                    feedback.type === 'success'
                      ? 'border-[#C7A46A] bg-[#F8EBDD]/85 text-[#651F35]'
                      : 'border-[#A52A45]/35 bg-[#F6DCE4]/45 text-[#651F35]'
                  }`}
                >
                  <p className="font-sans text-sm leading-relaxed">{feedback.message}</p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Bottom Controls: Gentle Hint + Next Chapter / Unlock */}
            <div className="mt-8 flex flex-col items-center justify-between gap-4 border-t border-[#C7A46A]/28 pt-6 sm:flex-row">
              {!isChapterSolved ? (
                <button
                  type="button"
                  onClick={() => setShowHint((prev) => !prev)}
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#9C7A42] transition-colors hover:text-[#651F35] cursor-pointer"
                >
                  <Lightbulb className="h-4 w-4" />
                  <span>{showHint ? 'Hide Gentle Hint' : 'Need a Gentle Hint?'}</span>
                </button>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9C7A42]">
                  <Check className="h-4 w-4" />
                  <span>Evidence collected: {chapter.evidenceLabel}</span>
                </span>
              )}

              {isChapterSolved && currentChapter < 5 && (
                <button
                  type="button"
                  onClick={() => onSelectChapter(currentChapter + 1)}
                  className="inline-flex items-center gap-2 rounded-full bg-[#651F35] px-7 py-3 text-sm font-medium text-[#FFF9F2] shadow-md transition-all hover:bg-[#A52A45] cursor-pointer"
                >
                  <span>Next Discovery</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}

              {isChapterSolved && currentChapter === 5 && (
                <button
                  type="button"
                  onClick={onAdvanceToUnlocking}
                  className="inline-flex items-center gap-2 rounded-full bg-[#C7A46A] px-8 py-3 text-sm font-semibold tracking-wide text-[#1F0911] shadow-lg transition-all hover:bg-[#DEC08A] cursor-pointer"
                >
                  <Sparkles className="h-4 w-4" />
                  <span>Step Toward the Golden Door</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
              )}
            </div>

            <AnimatePresence>
              {showHint && !isChapterSolved && (
                <motion.p
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-3 overflow-hidden rounded-lg bg-[#F8EBDD]/60 px-4 py-3 text-center font-sans text-xs sm:text-sm italic text-[#6C595E]"
                >
                  Hint: {chapter.hint}
                </motion.p>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>

        {/* Compact Evidence Collection Panel */}
        <aside
          aria-label="Collected evidence"
          className="mt-7 rounded-xl border border-[#C7A46A]/35 bg-[#FFFDF9]/78 px-5 py-4"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
            <p className="font-sans text-[11px] font-medium tracking-[0.2em] text-[#9C7A42]">
              Evidence Collected
            </p>
            <span className="font-sans text-xs tabular-nums text-[#6C595E]">
              {collectedEvidence.length} of 6 discoveries
            </span>
          </div>
          {collectedEvidence.length === 0 ? (
            <p className="font-sans text-xs italic text-[#6C595E]">
              Each clue you uncover will be tucked neatly here.
            </p>
          ) : (
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-[#651F35]">
              {collectedEvidence.map((item, idx) => (
                <span key={item} className="inline-flex items-center gap-2 font-editorial">
                  <span className="text-xs text-[#C7A46A]">{CHAPTER_META[idx]?.numeral ?? '·'}</span>
                  <span>{item}</span>
                  {idx < collectedEvidence.length - 1 && (
                    <span aria-hidden="true" className="text-[#C7A46A]/60 ml-2">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          )}
        </aside>
      </main>
    </motion.section>
  );
};
