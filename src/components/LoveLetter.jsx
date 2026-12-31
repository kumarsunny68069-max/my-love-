import React, { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FastForward, Heart, RotateCcw } from 'lucide-react';
import { LOVE_LETTER } from '../data/letter';

export default function LoveLetter() {
  const [stage, setStage] = useState('sealed'); // 'sealed' | 'opening' | 'open'
  const [charCount, setCharCount] = useState(0);

  const chars = useMemo(() => {
    const full = LOVE_LETTER.paragraphs.join('\n\n');
    if (typeof Intl !== 'undefined' && Intl.Segmenter) {
      const seg = new Intl.Segmenter(undefined, { granularity: 'grapheme' });
      return Array.from(seg.segment(full), (s) => s.segment);
    }
    return Array.from(full);
  }, []);
  const isTypingDone = charCount >= chars.length;

  useEffect(() => {
    if (stage !== 'open' || isTypingDone) return;
    const timer = window.setInterval(() => {
      setCharCount((prev) => {
        if (prev >= chars.length) return prev;
        return Math.min(chars.length, prev + 2);
      });
    }, 28);
    return () => window.clearInterval(timer);
  }, [stage, isTypingDone, chars.length]);

  const handleOpenEnvelope = () => {
    if (stage !== 'sealed') return;
    setStage('opening');
    window.setTimeout(() => {
      setCharCount(0);
      setStage('open');
    }, 1150);
  };

  const handleReplay = () => {
    setCharCount(0);
  };

  const handleFoldBack = () => {
    setStage('sealed');
    setCharCount(0);
  };

  return (
    <section id="letter" className="chapter letter-section" aria-labelledby="letter-title">
      <div className="chapter-inner">
        <motion.div
          className="chapter-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="chapter-eyebrow">Chapter 06 · A Letter For You</span>
          <h2 id="letter-title" className="chapter-title">
            {LOVE_LETTER.envelopePrompt}
          </h2>
          <p className="chapter-subtitle">
            Break the wax seal whenever you&apos;re ready. Take your time with every line.
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {stage !== 'open' ? (
            <motion.div
              key="envelope"
              className="envelope-stage"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: -12 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            >
              <div
                className="envelope-wrapper"
                role="button"
                tabIndex={0}
                aria-label="Open wax-sealed love letter"
                onClick={handleOpenEnvelope}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleOpenEnvelope();
                  }
                }}
              >
                <div className="envelope-body">
                  <div className="envelope-inner-dark" />

                  {/* Rising letter slip inside the envelope */}
                  <motion.div
                    className="envelope-slip"
                    animate={
                      stage === 'opening'
                        ? { y: '-48%', opacity: 1 }
                        : { y: '0%', opacity: 0.9 }
                    }
                    transition={{ duration: 0.85, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <span className="envelope-slip-text">{LOVE_LETTER.greeting}</span>
                    <span
                      style={{
                        marginTop: 8,
                        width: '62%',
                        height: 1,
                        background: 'rgba(116, 31, 60, 0.2)',
                      }}
                    />
                    <span
                      style={{
                        marginTop: 10,
                        width: '48%',
                        height: 1,
                        background: 'rgba(116, 31, 60, 0.16)',
                      }}
                    />
                  </motion.div>

                  <div className="envelope-pocket-left" />
                  <div className="envelope-pocket-right" />
                  <div className="envelope-pocket-bottom" />

                  {/* Animated top flap */}
                  <motion.div
                    className="envelope-flap"
                    animate={
                      stage === 'opening'
                        ? { rotateX: -175, zIndex: 1 }
                        : { rotateX: 0, zIndex: 4 }
                    }
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                  />

                  {/* Wax seal button */}
                  <motion.button
                    type="button"
                    className="wax-seal-btn"
                    aria-label="Break wax seal"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleOpenEnvelope();
                    }}
                    animate={
                      stage === 'opening'
                        ? { scale: 0.65, opacity: 0, y: '-20%' }
                        : { scale: 1, opacity: 1, y: '0%' }
                    }
                    transition={{ duration: 0.4 }}
                  >
                    <Heart size={24} fill="rgba(247,235,221,0.9)" strokeWidth={1.2} />
                  </motion.button>
                </div>
              </div>

              <span className="envelope-prompt">{LOVE_LETTER.envelopeHint}</span>
            </motion.div>
          ) : (
            <motion.article
              key="letter-paper"
              className="letter-paper"
              initial={{ opacity: 0, y: 38, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20 }}
              transition={{ duration: 0.78, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="letter-date">{LOVE_LETTER.dateLabel}</div>
              <h3 className="letter-greeting">{LOVE_LETTER.greeting}</h3>

              <div className="letter-body" aria-live="polite">
                {chars.slice(0, charCount).join('')}
                {!isTypingDone && <span className="letter-cursor" aria-hidden="true" />}
              </div>

              <motion.div
                className="letter-signature"
                initial={{ opacity: 0 }}
                animate={{ opacity: isTypingDone ? 1 : 0.25 }}
                transition={{ duration: 0.7 }}
                style={{ whiteSpace: 'pre-line' }}
              >
                {LOVE_LETTER.signature}
              </motion.div>

              <div className="letter-controls">
                {!isTypingDone && (
                  <button
                    type="button"
                    onClick={() => setCharCount(chars.length)}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 6,
                      padding: '0.52rem 1rem',
                      borderRadius: 999,
                      border: '1px solid rgba(116,31,60,0.32)',
                      fontSize: '0.72rem',
                      letterSpacing: '0.14em',
                      textTransform: 'uppercase',
                      color: '#741F3C',
                    }}
                  >
                    <FastForward size={13} /> Read full letter
                  </button>
                )}
                <button
                  type="button"
                  onClick={handleReplay}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '0.52rem 1rem',
                    borderRadius: 999,
                    border: '1px solid rgba(116,31,60,0.28)',
                    fontSize: '0.72rem',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: '#321622',
                  }}
                >
                  <RotateCcw size={13} /> Replay typing
                </button>
                <button
                  type="button"
                  onClick={handleFoldBack}
                  style={{
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: 6,
                    padding: '0.52rem 1rem',
                    borderRadius: 999,
                    border: '1px solid rgba(116,31,60,0.22)',
                    fontSize: '0.72rem',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: '#5F3847',
                  }}
                >
                  Seal envelope
                </button>
              </div>

              {LOVE_LETTER.editNote && <p className="letter-note">{LOVE_LETTER.editNote}</p>}
            </motion.article>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
