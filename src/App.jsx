import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'framer-motion';
import { MUSIC_CONFIG } from './data/media';
import Intro from './components/Intro';
import Navigation, { CHAPTERS } from './components/Navigation';
import FloatingAtmosphere from './components/FloatingAtmosphere';
import MemoryTimeline from './components/MemoryTimeline';
import FlowerGarden from './components/FlowerGarden';
import Cinema from './components/Cinema';
import HerThings from './components/HerThings';
import MemoryDiary from './components/MemoryDiary';
import LoveLetter from './components/LoveLetter';
import NewYearEnding from './components/NewYearEnding';
import MusicPlayer from './components/MusicPlayer';
import GardenWalk from './components/GardenWalk';

export default function App() {
  const [loading, setLoading] = useState(true);
  const [opened, setOpened] = useState(false);
  const [gardenWalkOpen, setGardenWalkOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('invitation');

  // Persistent background audio state
  const audioRef = useRef(null);
  const fadeTimerRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolume] = useState(MUSIC_CONFIG.defaultVolume);
  const [audioError, setAudioError] = useState(false);
  const [isDucked, setIsDucked] = useState(false);

  // Brief cinematic preloader
  useEffect(() => {
    const timer = window.setTimeout(() => setLoading(false), 900);
    return () => window.clearTimeout(timer);
  }, []);

  // Lock body scroll while intro overlay is covering the screen
  useEffect(() => {
    if (!opened) {
      document.body.classList.add('locked');
    } else {
      document.body.classList.remove('locked');
    }
    return () => document.body.classList.remove('locked');
  }, [opened]);

  // Smooth volume transition helper
  const fadeVolumeTo = useCallback((target, durationMs = 550) => {
    const audio = audioRef.current;
    if (!audio) return;
    if (fadeTimerRef.current) window.clearInterval(fadeTimerRef.current);

    const start = audio.volume;
    const clampedTarget = Math.max(0, Math.min(1, target));
    const steps = 18;
    const stepTime = Math.max(16, durationMs / steps);
    let current = 0;

    fadeTimerRef.current = window.setInterval(() => {
      current += 1;
      const ratio = current / steps;
      audio.volume = Math.max(0, Math.min(1, start + (clampedTarget - start) * ratio));
      if (current >= steps) {
        window.clearInterval(fadeTimerRef.current);
        fadeTimerRef.current = null;
      }
    }, stepTime);
  }, []);

  // Update effective volume when muted, volume slider, or media ducking changes
  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const effective = isMuted ? 0 : isDucked ? volume * 0.2 : volume;
    fadeVolumeTo(effective, isDucked ? 450 : 320);
  }, [isMuted, volume, isDucked, fadeVolumeTo]);

  // Track active chapter section for navigation highlight
  useEffect(() => {
    if (!opened) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -52% 0px', threshold: [0.1, 0.25, 0.5] }
    );

    CHAPTERS.forEach((ch) => {
      const el = document.getElementById(ch.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [opened]);

  const handleOpenUniverse = () => {
    setOpened(true);
    const audio = audioRef.current;
    if (audio) {
      setAudioError(false);
      if (audio.readyState === 0) {
        audio.load();
      }
      audio.muted = isMuted;
      audio.volume = isMuted ? 0 : volume;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setAudioError(false);
        })
        .catch(() => {
          setIsPlaying(false);
        });
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  const handleTogglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (!audio.paused && isPlaying) {
      fadeVolumeTo(0, 260);
      window.setTimeout(() => {
        audio.pause();
        setIsPlaying(false);
      }, 280);
    } else {
      setAudioError(false);
      if (audio.error || audio.readyState === 0) {
        audio.load();
      }
      audio.muted = isMuted;
      audio.volume = isMuted ? 0 : volume;
      audio
        .play()
        .then(() => {
          setIsPlaying(true);
          setAudioError(false);
        })
        .catch(() => {
          setIsPlaying(false);
          setAudioError(true);
        });
    }
  };

  const handleToggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  const handleVolumeChange = (nextVol) => {
    setVolume(nextVol);
    if (nextVol > 0 && isMuted) {
      setIsMuted(false);
    }
  };

  // Support direct #garden-walk URL hash & browser back button
  useEffect(() => {
    const syncHash = () => {
      if (window.location.hash === '#garden-walk') {
        setOpened(true);
        setGardenWalkOpen(true);
      } else {
        setGardenWalkOpen(false);
      }
    };
    syncHash();
    window.addEventListener('hashchange', syncHash);
    return () => window.removeEventListener('hashchange', syncHash);
  }, []);

  const handleOpenGardenWalk = useCallback(() => {
    setGardenWalkOpen(true);
    if (window.location.hash !== '#garden-walk') {
      window.history.pushState(null, '', '#garden-walk');
    }
  }, []);

  const handleCloseGardenWalk = useCallback(() => {
    setGardenWalkOpen(false);
    if (window.location.hash === '#garden-walk') {
      window.history.pushState(null, '', window.location.pathname + window.location.search);
    }
  }, []);

  const handleDuckMusic = useCallback((shouldDuck) => {
    setIsDucked(shouldDuck);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {/* Persistent HTML5 Audio element (never autoplays before user clicks) */}
      <audio
        ref={audioRef}
        src={MUSIC_CONFIG.src}
        loop
        preload="auto"
        playsInline
        onCanPlay={() => setAudioError(false)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onError={() => setAudioError(true)}
      />

      <div className="film-grain" aria-hidden="true" />

      {/* Subtle preloader veil */}
      <AnimatePresence>
        {loading && (
          <motion.div
            className="preloader-veil"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.7 } }}
            aria-label="Loading Our Little Universe"
          >
            <span className="preloader-monogram">Our Little Universe</span>
            <div className="preloader-bar" aria-hidden="true">
              <div className="preloader-bar-fill" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Chapter 01 — Full-screen Invitation */}
      <AnimatePresence>
        {!loading && !opened && <Intro onOpen={handleOpenUniverse} />}
      </AnimatePresence>

      {/* Main Scrollable Cinematic Experience */}
      {opened && (
        <>
          <FloatingAtmosphere active count={11} particles={14} />
          <Navigation activeSection={activeSection} onOpenGardenWalk={handleOpenGardenWalk} />

          <motion.main
            className="universe-main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.0, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
          >
            {/* Opening Chapter Welcome Band */}
            <section id="invitation" className="hero-welcome" aria-label="Welcome">
              <motion.img
                src="/flowers/hero-rose.jpg"
                alt="Velvet burgundy rose"
                className="hero-welcome-rose"
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 0.92, scale: 1 }}
                transition={{ duration: 1.1, delay: 0.3 }}
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
              />
              <motion.span
                className="chapter-eyebrow"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.35 }}
              >
                Chapter 01 · New Year 2027
              </motion.span>
              <motion.h1
                className="hero-welcome-title"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.95, delay: 0.48, ease: [0.22, 1, 0.36, 1] }}
              >
                Our Little <em>Universe</em>
              </motion.h1>
              <motion.p
                className="hero-welcome-script"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.65 }}
              >
                I love youuuuuuu, meri puchuuu — scroll slowly. ❤️
              </motion.p>
              <motion.p
                className="hero-welcome-copy"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 0.8 }}
              >
                Har ek chapter, har ek photo, aur dher sara pyaar sirf tumhare liye — meri
                chuklupukluuu, tamuuuuu, aur cutuuuuuuu.
              </motion.p>

              <button
                type="button"
                className="hero-scroll-cue"
                onClick={() => {
                  document.getElementById('story')?.scrollIntoView({ behavior: 'smooth' });
                }}
                aria-label="Scroll to Chapter 02"
              >
                <span>Begin the journey</span>
                <span className="hero-scroll-line" aria-hidden="true" />
              </button>
            </section>

            <div className="chapter-divider" aria-hidden="true" />
            <MemoryTimeline />

            <div className="chapter-divider" aria-hidden="true" />
            <FlowerGarden onOpenWalk={handleOpenGardenWalk} />

            <div className="chapter-divider" aria-hidden="true" />
            <Cinema onDuckMusic={handleDuckMusic} />

            <div className="chapter-divider" aria-hidden="true" />
            <HerThings onDuckMusic={handleDuckMusic} />

            <div className="chapter-divider" aria-hidden="true" />
            <MemoryDiary />

            <div className="chapter-divider" aria-hidden="true" />
            <LoveLetter />

            <div className="chapter-divider" aria-hidden="true" />
            <NewYearEnding />
          </motion.main>

          <MusicPlayer
            isPlaying={isPlaying}
            isMuted={isMuted}
            volume={volume}
            audioError={audioError}
            onTogglePlay={handleTogglePlay}
            onToggleMute={handleToggleMute}
            onVolumeChange={handleVolumeChange}
          />

          <AnimatePresence>
            {gardenWalkOpen && <GardenWalk onClose={handleCloseGardenWalk} />}
          </AnimatePresence>
        </>
      )}
    </MotionConfig>
  );
}
