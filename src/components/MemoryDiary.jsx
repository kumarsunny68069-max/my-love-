import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, MailOpen, X } from 'lucide-react';
import { DIARY_ENTRIES } from '../data/messages';

export default function MemoryDiary() {
  const [activeEntry, setActiveEntry] = useState(null);

  return (
    <section id="diary" className="chapter diary-section" aria-labelledby="diary-title">
      <div className="chapter-inner">
        <motion.div
          className="chapter-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="chapter-eyebrow">Chapter 05 · Memory Diary</span>
          <h2 id="diary-title" className="chapter-title">
            Things I never want <em>to forget</em>
          </h2>
          <p className="chapter-subtitle">
            Little diary cards sealed with the conversations, laughs, and small details that made
            this year feel like ours. Tap any card to unfold it.
          </p>
        </motion.div>

        <div className="diary-grid">
          {DIARY_ENTRIES.map((entry, idx) => (
            <motion.button
              key={entry.id}
              type="button"
              className="diary-card"
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setActiveEntry(entry)}
              aria-label={`Open diary card: ${entry.title}`}
            >
              <span className="diary-seal" aria-hidden="true">
                <Heart size={13} fill="currentColor" strokeWidth={1.5} />
              </span>

              <span className="diary-category">{entry.category}</span>
              <h3 className="diary-card-title">{entry.title}</h3>
              <p className="diary-card-preview">{entry.preview}</p>

              <div className="diary-card-footer">
                <span>{entry.dateLabel}</span>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <MailOpen size={13} /> Open Note
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Opened Diary Entry Modal */}
      <AnimatePresence>
        {activeEntry && (
          <motion.div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={activeEntry.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveEntry(null)}
          >
            <motion.div
              className="modal-card paper-theme"
              style={{ maxWidth: 540, position: 'relative' }}
              initial={{ opacity: 0, scale: 0.92, y: 20, rotateX: 8 }}
              animate={{ opacity: 1, scale: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close-btn"
                aria-label="Close diary entry"
                onClick={() => setActiveEntry(null)}
              >
                <X size={18} />
              </button>

              <div
                style={{
                  fontSize: '0.66rem',
                  fontWeight: 600,
                  letterSpacing: '0.24em',
                  textTransform: 'uppercase',
                  color: '#741F3C',
                  marginBottom: '0.5rem',
                }}
              >
                {activeEntry.category} · {activeEntry.dateLabel}
              </div>

              <h3
                className="font-display"
                style={{
                  margin: 0,
                  fontSize: 'clamp(1.5rem, 3.8vw, 2rem)',
                  color: '#321622',
                  lineHeight: 1.2,
                }}
              >
                {activeEntry.title}
              </h3>

              <div
                style={{
                  width: 56,
                  height: 1,
                  background: 'rgba(116, 31, 60, 0.35)',
                  margin: '1.1rem 0',
                }}
              />

              <p
                className="font-script"
                style={{
                  margin: 0,
                  fontSize: 'clamp(1.32rem, 3.2vw, 1.62rem)',
                  lineHeight: 1.65,
                  color: '#462231',
                }}
              >
                {activeEntry.fullMessage}
              </p>

              <div
                style={{
                  marginTop: '1.75rem',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  borderTop: '1px dashed rgba(116, 31, 60, 0.25)',
                  paddingTop: '1rem',
                }}
              >
                <span
                  style={{
                    fontSize: '0.68rem',
                    letterSpacing: '0.16em',
                    textTransform: 'uppercase',
                    color: '#741F3C',
                  }}
                >
                  Filed under {activeEntry.footerTag}
                </span>
                <button
                  type="button"
                  onClick={() => setActiveEntry(null)}
                  style={{
                    fontSize: '0.72rem',
                    letterSpacing: '0.14em',
                    textTransform: 'uppercase',
                    color: '#321622',
                    padding: '0.45rem 0.9rem',
                    borderRadius: 999,
                    border: '1px solid rgba(116, 31, 60, 0.32)',
                  }}
                >
                  Fold back
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
