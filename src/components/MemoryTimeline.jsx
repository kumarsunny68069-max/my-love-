import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Calendar, MapPin, Play, X } from 'lucide-react';
import { MEMORIES, TIMELINE_PERIODS } from '../data/memories';
import MediaSlot from './MediaSlot';

export default function MemoryTimeline() {
  const [selectedPeriod, setSelectedPeriod] = useState('all');
  const [activeMemory, setActiveMemory] = useState(null);

  const visiblePeriods = useMemo(() => {
    if (selectedPeriod === 'all') return TIMELINE_PERIODS;
    return TIMELINE_PERIODS.filter((p) => p.id === selectedPeriod);
  }, [selectedPeriod]);

  return (
    <section id="story" className="chapter story-section" aria-labelledby="story-title">
      <div className="chapter-inner">
        <motion.div
          className="chapter-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="chapter-eyebrow">Chapter 02 · Our Story</span>
          <h2 id="story-title" className="chapter-title">
            A year kept in <em>Polaroids</em>
          </h2>
          <p className="chapter-subtitle">
            Every moment gathered in order — from September straight through December 2026. Tap any
            Polaroid to view the full photograph.
          </p>
        </motion.div>

        {/* Period Filter Tabs */}
        <div className="period-tabs" role="tablist" aria-label="Filter memories by period">
          <button
            type="button"
            role="tab"
            aria-selected={selectedPeriod === 'all'}
            className={`period-tab${selectedPeriod === 'all' ? ' active' : ''}`}
            onClick={() => setSelectedPeriod('all')}
          >
            All Year
          </button>
          {TIMELINE_PERIODS.map((period) => (
            <button
              key={period.id}
              type="button"
              role="tab"
              aria-selected={selectedPeriod === period.id}
              className={`period-tab${selectedPeriod === period.id ? ' active' : ''}`}
              onClick={() => setSelectedPeriod(period.id)}
            >
              {period.label}
            </button>
          ))}
        </div>

        {/* Chronological Periods */}
        {visiblePeriods.map((period) => {
          const items = MEMORIES.filter((m) => m.period === period.id);
          return (
            <div key={period.id} className="timeline-period-block">
              <div className="timeline-period-heading">
                <span className="timeline-period-badge">{period.season}</span>
                <h3 className="timeline-period-title">{period.label}</h3>
                <div className="timeline-period-line" aria-hidden="true" />
              </div>

              <div className="polaroid-grid">
                {items.map((memory, idx) => (
                  <motion.article
                    key={memory.id}
                    className="polaroid-card"
                    style={{ rotate: `${memory.rotation || 0}deg` }}
                    initial={{ opacity: 0, y: 28, rotate: (memory.rotation || 0) * 1.4 }}
                    whileInView={{ opacity: 1, y: 0, rotate: memory.rotation || 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{
                      duration: 0.72,
                      delay: idx * 0.08,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                    onClick={() => setActiveMemory(memory)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveMemory(memory);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    aria-label={`Open ${memory.title}`}
                  >
                    <span className="polaroid-tape" aria-hidden="true" />

                    <div className="polaroid-frame">
                      {memory.photo ? (
                        <img src={memory.photo} alt={memory.title} loading="lazy" />
                      ) : (
                        <MediaSlot
                          type={memory.video ? 'video' : 'photo'}
                          label={memory.photoSlotLabel}
                          hint="Tap to preview slot"
                        />
                      )}
                      {memory.video && (
                        <span className="polaroid-video-pill">
                          <Play size={9} fill="currentColor" /> Video
                        </span>
                      )}
                    </div>

                    <div className="polaroid-meta">
                      <span>{memory.date}</span>
                    </div>
                    <h4 className="polaroid-title">{memory.title}</h4>
                    <p className="polaroid-caption">{memory.caption}</p>
                  </motion.article>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Polaroid Detail Modal */}
      <AnimatePresence>
        {activeMemory && (
          <motion.div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={activeMemory.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveMemory(null)}
          >
            <motion.div
              className="modal-card paper-theme lightbox-wide"
              style={{ maxWidth: 640 }}
              initial={{ opacity: 0, scale: 0.94, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close-btn"
                aria-label="Close memory"
                onClick={() => setActiveMemory(null)}
              >
                <X size={18} />
              </button>

              <div
                style={{
                  borderRadius: 10,
                  overflow: 'hidden',
                  aspectRatio: '4 / 3',
                  background: '#1e0813',
                  marginBottom: '1.25rem',
                }}
              >
                {activeMemory.video ? (
                  <video
                    src={activeMemory.video}
                    controls
                    playsInline
                    preload="metadata"
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                ) : activeMemory.photo ? (
                  <img
                    src={activeMemory.photo}
                    alt={activeMemory.title}
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  />
                ) : (
                  <MediaSlot
                    type="photo"
                    label={activeMemory.photoSlotLabel}
                    hint="Place your photo in that folder & set photo: '/memories/photos/...' in src/data/memories.js"
                  />
                )}
              </div>

              <div
                style={{
                  display: 'flex',
                  flexWrap: 'wrap',
                  gap: '1rem',
                  fontSize: '0.74rem',
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  color: '#741F3C',
                  marginBottom: '0.55rem',
                }}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <Calendar size={13} /> {activeMemory.date}
                </span>
                {activeMemory.location && (
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                    <MapPin size={13} /> {activeMemory.location}
                  </span>
                )}
              </div>

              <h3
                className="font-display"
                style={{ margin: 0, fontSize: 'clamp(1.4rem, 3.5vw, 1.9rem)', color: '#321622' }}
              >
                {activeMemory.title}
              </h3>
              <p
                className="font-script"
                style={{
                  margin: '0.65rem 0 0',
                  fontSize: 'clamp(1.25rem, 3vw, 1.5rem)',
                  lineHeight: 1.48,
                  color: '#5F3847',
                }}
              >
                {activeMemory.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
