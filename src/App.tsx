import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, MotionConfig } from 'framer-motion';
import { musicEngine } from './utils/musicEngine';
import { FloatingPetals } from './components/FloatingPetals';
import { InvitationGate } from './components/InvitationGate';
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
  const [invitationOpened, setInvitationOpened] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  // Stop audio gracefully on unmount
  useEffect(() => {
    return () => {
      musicEngine.pause();
    };
  }, []);

  const handleOpenInvitation = useCallback((startMusic: boolean) => {
    setInvitationOpened(true);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    if (startMusic) {
      musicEngine.start();
      musicEngine.setMuted(false);
      setIsMuted(false);
      setIsPlaying(true);
    }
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

  const handleReplayInvitation = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setInvitationOpened(false);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#FFF9F2] text-[#2A2123]">
        <AnimatePresence mode="wait">
          {!invitationOpened ? (
            <InvitationGate key="invitation" onOpen={handleOpenInvitation} />
          ) : (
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

              <GrandFinale onReplayInvitation={handleReplayInvitation} />
            </div>
          )}
        </AnimatePresence>
      </div>
    </MotionConfig>
  );
}
