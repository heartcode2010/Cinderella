import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { musicEngine } from './utils/musicEngine';
import {
  CinderellaProgress,
  DEFAULT_PROGRESS,
  loadProgress,
  saveProgress,
} from './data/cinderellaFiles';
import { CinderellaArrival } from './components/CinderellaArrival';
import { CinderellaFiles } from './components/CinderellaFiles';
import { GreatUnlocking } from './components/GreatUnlocking';
import { FloatingPetals } from './components/FloatingPetals';
import { Navigation } from './components/Navigation';
import { HeroSection } from './components/HeroSection';
import { UniverseSection } from './components/UniverseSection';
import { MemoryVault } from './components/MemoryVault';
import { TenReasons } from './components/TenReasons';
import { DigitalScrapbook } from './components/DigitalScrapbook';
import { SecretGarden } from './components/SecretGarden';
import { WishRoom } from './components/WishRoom';
import { CinematicReel } from './components/CinematicReel';
import { ThreeLetters } from './components/ThreeLetters';
import { TimeCapsule } from './components/TimeCapsule';
import { GrandFinale } from './components/GrandFinale';

export default function App() {
  const [progress, setProgress] = useState<CinderellaProgress>(() => loadProgress());
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Persist every progression update to localStorage so refreshes preserve her journey
  useEffect(() => {
    saveProgress(progress);
  }, [progress]);

  // Stop audio gracefully on unmount
  useEffect(() => {
    return () => {
      musicEngine.pause();
    };
  }, []);

  const handleTogglePlay = useCallback(() => {
    if (isPlaying) {
      musicEngine.pause();
      setIsPlaying(false);
    } else {
      musicEngine.start();
      musicEngine.setMuted(isMuted);
      setIsPlaying(true);
    }
  }, [isPlaying, isMuted]);

  const handleToggleMute = useCallback(() => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    musicEngine.setMuted(nextMuted);
  }, [isMuted]);

  // Stage 1 -> Stage 2
  const handleBeginAdventure = useCallback((startMusic: boolean) => {
    if (startMusic) {
      musicEngine.start();
      musicEngine.setMuted(false);
      setIsMuted(false);
      setIsPlaying(true);
    }
    setProgress((prev) => ({
      ...prev,
      stage: prev.completedChapters.length === 6 ? 'unlocking' : 'game',
    }));
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  // Mark chapter solved and collect evidence
  const handleCompleteChapter = useCallback((chapterIdx: number, evidenceLabel: string) => {
    setProgress((prev) => {
      const completed = prev.completedChapters.includes(chapterIdx)
        ? prev.completedChapters
        : [...prev.completedChapters, chapterIdx].sort((a, b) => a - b);
      const evidence = prev.collectedEvidence.includes(evidenceLabel)
        ? prev.collectedEvidence
        : [...prev.collectedEvidence, evidenceLabel];
      return {
        ...prev,
        completedChapters: completed,
        collectedEvidence: evidence,
      };
    });
  }, []);

  const handleSelectChapter = useCallback((chapterIdx: number) => {
    setProgress((prev) => ({
      ...prev,
      currentChapter: Math.max(0, Math.min(5, chapterIdx)),
    }));
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Stage 2 -> Stage 3
  const handleAdvanceToUnlocking = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      stage: 'unlocking',
    }));
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  // Stage 3 -> Stage 4 (Existing Birthday Website unlocked & persisted!)
  const handleEnteredWorld = useCallback(() => {
    setProgress((prev) => ({
      ...prev,
      stage: 'experience',
      unlocked: true,
    }));
    setIsPlaying(true);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  // Intentional restart / replay back to Stage 1
  const handleRestartMystery = useCallback(() => {
    setProgress({ ...DEFAULT_PROGRESS });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#FFF9F2] text-[#2A2123]">
        <AnimatePresence mode="wait">
          {progress.stage === 'arrival' && (
            <CinderellaArrival
              key="arrival"
              onBegin={handleBeginAdventure}
              hasSavedProgress={progress.completedChapters.length > 0 && !progress.unlocked}
              savedChapterCount={progress.completedChapters.length}
            />
          )}

          {progress.stage === 'game' && (
            <CinderellaFiles
              key="game"
              currentChapter={progress.currentChapter}
              completedChapters={progress.completedChapters}
              collectedEvidence={progress.collectedEvidence}
              onCompleteChapter={handleCompleteChapter}
              onAdvanceToUnlocking={handleAdvanceToUnlocking}
              onSelectChapter={handleSelectChapter}
              onRestart={handleRestartMystery}
              isPlaying={isPlaying}
              isMuted={isMuted}
              onTogglePlay={handleTogglePlay}
              onToggleMute={handleToggleMute}
            />
          )}

          {progress.stage === 'unlocking' && (
            <GreatUnlocking key="unlocking" onEnteredWorld={handleEnteredWorld} />
          )}

          {progress.stage === 'experience' && (
            <div key="experience" className="relative">
              <FloatingPetals variant="light" count={8} />

              <Navigation
                isPlaying={isPlaying}
                isMuted={isMuted}
                onTogglePlay={handleTogglePlay}
                onToggleMute={handleToggleMute}
              />

              <main>
                <HeroSection />
                <UniverseSection />
                <MemoryVault />
                <TenReasons />
                <DigitalScrapbook />
                <SecretGarden />
                <WishRoom />
                <CinematicReel />
                <ThreeLetters />
                <TimeCapsule />
              </main>

              <GrandFinale onReplayInvitation={handleRestartMystery} />
            </div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
