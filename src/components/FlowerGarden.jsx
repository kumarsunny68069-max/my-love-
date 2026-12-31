import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Sparkles, X } from 'lucide-react';
import { FLOWERS } from '../data/messages';

/**
 * Hand-crafted botanical SVG blossoms with layered gradients and delicate stems.
 */
function BotanicalFlower({ kind, palette, id }) {
  const gradMain = `grad-main-${id}`;
  const gradHi = `grad-hi-${id}`;
  const gradLeaf = `grad-leaf-${id}`;

  return (
    <svg
      viewBox="0 0 120 140"
      width="100%"
      height="100%"
      aria-hidden="true"
      style={{ overflow: 'visible' }}
    >
      <defs>
        <radialGradient id={gradMain} cx="42%" cy="32%" r="72%">
          <stop offset="0%" stopColor={palette.highlight} />
          <stop offset="48%" stopColor={palette.main} />
          <stop offset="100%" stopColor={palette.deep} />
        </radialGradient>
        <linearGradient id={gradHi} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor={palette.highlight} stopOpacity="0.95" />
          <stop offset="100%" stopColor={palette.main} stopOpacity="0.9" />
        </linearGradient>
        <linearGradient id={gradLeaf} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#6C826A" />
          <stop offset="100%" stopColor="#2E3C2E" />
        </linearGradient>
      </defs>

      {/* Stem & graceful leaves */}
      <path
        d="M60 132 C58 106, 62 84, 60 62"
        stroke={palette.stem}
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M59 102 C42 96, 32 82, 34 72 C46 74, 56 86, 59 102 Z"
        fill={`url(#${gradLeaf})`}
      />
      <path
        d="M61 112 C78 105, 88 92, 86 82 C74 84, 64 96, 61 112 Z"
        fill={`url(#${gradLeaf})`}
        opacity="0.92"
      />

      {/* Blossom head */}
      {kind === 'rose' && (
        <g transform="translate(60, 46)">
          <circle r="31" fill={palette.deep} opacity="0.26" />
          <ellipse cx="-16" cy="-4" rx="18" ry="15" transform="rotate(-24 -16 -4)" fill={`url(#${gradMain})`} />
          <ellipse cx="16" cy="-3" rx="18" ry="15" transform="rotate(24 16 -3)" fill={`url(#${gradMain})`} />
          <ellipse cx="0" cy="-14" rx="18" ry="15" fill={`url(#${gradHi})`} />
          <ellipse cx="-11" cy="10" rx="17" ry="14" transform="rotate(18 -11 10)" fill={`url(#${gradMain})`} />
          <ellipse cx="11" cy="10" rx="17" ry="14" transform="rotate(-18 11 10)" fill={`url(#${gradMain})`} />
          <circle cx="0" cy="1" r="14" fill={palette.deep} opacity="0.55" />
          <path
            d="M-8 1 C-8 -7, 8 -7, 8 1 C8 8, -4 9, -5 3 C-6 -2, 3 -3, 3 1"
            fill="none"
            stroke={palette.highlight}
            strokeWidth="2.1"
            strokeLinecap="round"
            opacity="0.9"
          />
        </g>
      )}

      {kind === 'tulip' && (
        <g transform="translate(60, 46)">
          <path
            d="M-20 12 C-26 -10, -14 -28, -4 -22 C-2 -12, -2 2, 0 18 C-10 20, -18 18, -20 12 Z"
            fill={`url(#${gradMain})`}
          />
          <path
            d="M20 12 C26 -10, 14 -28, 4 -22 C2 -12, 2 2, 0 18 C10 20, 18 18, 20 12 Z"
            fill={`url(#${gradMain})`}
          />
          <path
            d="M0 19 C-16 14, -17 -16, 0 -30 C17 -16, 16 14, 0 19 Z"
            fill={`url(#${gradHi})`}
          />
          <path
            d="M0 -24 C-6 -8, -6 6, 0 16"
            stroke={palette.highlight}
            strokeWidth="1.2"
            opacity="0.55"
            fill="none"
          />
        </g>
      )}

      {kind === 'peony' && (
        <g transform="translate(60, 46)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((ang) => (
            <ellipse
              key={ang}
              cx="0"
              cy="-16"
              rx="13"
              ry="16"
              transform={`rotate(${ang})`}
              fill={`url(#${gradMain})`}
              opacity="0.9"
            />
          ))}
          {[22, 92, 162, 232, 302].map((ang) => (
            <ellipse
              key={`in-${ang}`}
              cx="0"
              cy="-8"
              rx="10"
              ry="11"
              transform={`rotate(${ang})`}
              fill={`url(#${gradHi})`}
              opacity="0.92"
            />
          ))}
          <circle r="7" fill="#E6BE98" opacity="0.85" />
          <circle r="4" fill="#FFF7EA" opacity="0.85" />
        </g>
      )}

      {kind === 'cosmos' && (
        <g transform="translate(60, 46)">
          {[0, 45, 90, 135, 180, 225, 270, 315].map((ang) => (
            <path
              key={ang}
              d="M0 0 C-7 -12, -9 -26, 0 -30 C9 -26, 7 -12, 0 0 Z"
              transform={`rotate(${ang})`}
              fill={`url(#${gradMain})`}
            />
          ))}
          <circle r="8.5" fill="#D9A87E" />
          <circle r="5.5" fill="#8C4C39" opacity="0.5" />
          <circle cx="-2" cy="-2" r="2" fill="#FFF0D8" opacity="0.8" />
        </g>
      )}

      {kind === 'lily' && (
        <g transform="translate(60, 46)">
          {[0, 60, 120, 180, 240, 300].map((ang) => (
            <path
              key={ang}
              d="M0 2 C-10 -8, -8 -26, 0 -32 C8 -26, 10 -8, 0 2 Z"
              transform={`rotate(${ang})`}
              fill={`url(#${gradHi})`}
            />
          ))}
          <path d="M0 0 L-5 -14 M0 0 L5 -14 M0 0 L0 -17" stroke="#D6A48E" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="-5" cy="-14" r="2" fill="#E6B87A" />
          <circle cx="5" cy="-14" r="2" fill="#E6B87A" />
          <circle cx="0" cy="-17" r="2" fill="#E6B87A" />
        </g>
      )}
    </svg>
  );
}

export default function FlowerGarden({ onOpenWalk }) {
  const [selectedFlower, setSelectedFlower] = useState(null);
  const [openedIds, setOpenedIds] = useState([]);

  const handleOpenFlower = (flower) => {
    setSelectedFlower(flower);
    setOpenedIds((prev) => (prev.includes(flower.id) ? prev : [...prev, flower.id]));
  };

  return (
    <section id="flowers" className="chapter garden-section" aria-labelledby="flowers-title">
      <div className="chapter-inner">
        <motion.div
          className="chapter-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="chapter-eyebrow">Chapter 03 · Flowers For You</span>
          <h2 id="flowers-title" className="chapter-title">
            A garden that <em>never fades</em>
          </h2>
          <p className="chapter-subtitle">
            Step straight onto the candlelit rose path, or tap any bloom below to reveal a quiet
            note written just for you.
          </p>
        </motion.div>

        {/* Photorealistic Walk-Through Garden Portal Card */}
        {onOpenWalk && (
          <motion.div
            className="gwalk-portal"
            role="button"
            tabIndex={0}
            aria-label="Enter the realistic walk-through flower garden"
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            onClick={onOpenWalk}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onOpenWalk();
              }
            }}
          >
            <img
              src="/flowers/garden-arch-close.jpg"
              alt="Candlelit rose arch tunnel inviting you inside"
              className="gwalk-portal-bg"
              loading="lazy"
            />
            <div className="gwalk-portal-scrim" aria-hidden="true" />
            <div className="gwalk-portal-content">
              <span className="chapter-eyebrow" style={{ marginBottom: 0 }}>
                Interactive Walk-Through Experience
              </span>
              <h3 className="gwalk-portal-title">
                Walk through our <em>rose garden</em>
              </h3>
              <p className="gwalk-portal-sub">
                Cross straight down the candlelit cobblestone path, through the blooming arch
                tunnel, all the way to the secret gazebo.
              </p>
              <span className="btn-luxe" style={{ marginTop: '0.45rem' }}>
                <Sparkles size={16} />
                Step Inside the Garden
              </span>
            </div>
          </motion.div>
        )}

        <div className="garden-status">
          <span className="garden-counter">
            <Sparkles size={13} color="#D6A48E" />
            {openedIds.length} of {FLOWERS.length} blooms opened
          </span>
        </div>

        <div className="garden-stage">
          <div className="garden-grid">
            {FLOWERS.map((flower, idx) => {
              const opened = openedIds.includes(flower.id);
              return (
                <motion.button
                  key={flower.id}
                  type="button"
                  className={`flower-tile${opened ? ' bloomed' : ''}`}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.65, delay: idx * 0.06 }}
                  whileHover={{ y: -6 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleOpenFlower(flower)}
                  aria-label={`Open ${flower.name} love note`}
                >
                  {opened && (
                    <span className="flower-opened-dot" aria-hidden="true">
                      <Check size={12} strokeWidth={2.4} />
                    </span>
                  )}

                  <div
                    className="flower-svg-wrap flower-sway"
                    style={{ '--sway-dur': flower.swayDur, '--sway-delay': flower.swayDelay }}
                  >
                    <BotanicalFlower kind={flower.kind} palette={flower.palette} id={flower.id} />
                  </div>

                  <span className="flower-name">{flower.name}</span>
                  <span className="flower-hint">{opened ? 'Read again' : 'Tap to bloom'}</span>
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Flower Message Popup */}
      <AnimatePresence>
        {selectedFlower && (
          <motion.div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={selectedFlower.name}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedFlower(null)}
          >
            <motion.div
              className="modal-card"
              style={{ textAlign: 'center', maxWidth: 460 }}
              initial={{ opacity: 0, scale: 0.88, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 14 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close-btn"
                aria-label="Close flower note"
                onClick={() => setSelectedFlower(null)}
              >
                <X size={18} />
              </button>

              <div style={{ width: 112, height: 126, margin: '0 auto 0.75rem' }}>
                <BotanicalFlower
                  kind={selectedFlower.kind}
                  palette={selectedFlower.palette}
                  id={`modal-${selectedFlower.id}`}
                />
              </div>

              <span
                style={{
                  fontSize: '0.66rem',
                  letterSpacing: '0.26em',
                  textTransform: 'uppercase',
                  color: '#D6A48E',
                }}
              >
                {selectedFlower.name} · {selectedFlower.title}
              </span>

              <h3
                className="font-script"
                style={{
                  margin: '0.85rem 0 0',
                  fontSize: 'clamp(1.75rem, 5vw, 2.25rem)',
                  lineHeight: 1.28,
                  color: '#F7EBDD',
                }}
              >
                &ldquo;{selectedFlower.message}&rdquo;
              </h3>

              <p
                style={{
                  margin: '1rem auto 0',
                  fontSize: '0.9rem',
                  color: 'rgba(247, 235, 221, 0.72)',
                  maxWidth: '34ch',
                  lineHeight: 1.65,
                }}
              >
                {selectedFlower.subnote}
              </p>

              <button
                type="button"
                className="btn-ghost"
                style={{ marginTop: '1.65rem' }}
                onClick={() => setSelectedFlower(null)}
              >
                Keep this bloom
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
