import React from 'react';
import { motion } from 'framer-motion';
import { Volume2 } from 'lucide-react';
import FloatingAtmosphere from './FloatingAtmosphere';

/**
 * Chapter 01 — The Invitation
 * Full-screen opening veil with velvet burgundy rose, glowing particles,
 * drifting petals, and the opening CTA that starts music and reveals the story.
 */
export default function Intro({ onOpen }) {
  return (
    <motion.section
      className="intro-overlay"
      aria-label="Chapter 01: The Invitation"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.045,
        filter: 'blur(8px)',
        transition: { duration: 1.05, ease: [0.22, 1, 0.36, 1] },
      }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      <FloatingAtmosphere active count={14} particles={22} />
      <div className="intro-vignette" aria-hidden="true" />

      <div className="intro-content">
        <motion.div
          className="intro-rose-stage"
          initial={{ opacity: 0, scale: 0.84 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.35, ease: [0.22, 1, 0.36, 1], delay: 0.15 }}
        >
          <div className="intro-rose-halo" aria-hidden="true" />
          <img
            src="/flowers/hero-rose.jpg"
            alt="A single blooming deep burgundy velvet rose"
            className="intro-rose-img"
            onError={(e) => {
              // Graceful fallback if hero image is missing
              e.currentTarget.style.display = 'none';
            }}
          />
        </motion.div>

        <motion.span
          className="intro-year-tag"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 0.9, y: 0 }}
          transition={{ duration: 0.8, delay: 0.35 }}
        >
          New Year 2027 · A Private Keepsake
        </motion.span>

        <motion.h1
          className="intro-heading"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.52, ease: [0.22, 1, 0.36, 1] }}
        >
          Hey, meri puchuuu...
        </motion.h1>

        <motion.p
          className="intro-line-primary"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.78, ease: [0.22, 1, 0.36, 1] }}
        >
          I love youuuuuuu, my cutuuuuuuu. ❤️
        </motion.p>

        <motion.p
          className="intro-line-secondary"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 1.0, ease: [0.22, 1, 0.36, 1] }}
        >
          Meri chuklupukluuu, meri tamuuuuu — I made this whole little world filled with our
          memories, feelings and moments just for you.
        </motion.p>

        <motion.div
          className="intro-cta-wrap"
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <button
            type="button"
            className="btn-luxe"
            onClick={onOpen}
            id="open-universe-btn"
          >
            <span>Open Your Little Universe</span>
            <span aria-hidden="true">❤️</span>
          </button>

          <span className="intro-sound-note">
            <Volume2 size={13} strokeWidth={1.6} aria-hidden="true" />
            Best experienced with sound on
          </span>
        </motion.div>
      </div>
    </motion.section>
  );
}
