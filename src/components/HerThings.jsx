import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Film, Heart, Play, X } from 'lucide-react';
import { HER_PHOTOS, HER_VIDEOS } from '../data/media';

/**
 * Special Editorial Chapter — Her Little Things
 * Masonry gallery of her personal snapshots (natural aspect ratio, zero cropping)
 * plus a clean 5-clip video showcase with lightbox & automatic music ducking.
 */
export default function HerThings({ onDuckMusic }) {
  const [photoIdx, setPhotoIdx] = useState(null);
  const [activeClip, setActiveClip] = useState(null);
  const [isClipPlaying, setIsClipPlaying] = useState(false);

  useEffect(() => {
    onDuckMusic?.(isClipPlaying);
  }, [isClipPlaying, onDuckMusic]);

  useEffect(() => {
    return () => onDuckMusic?.(false);
  }, [onDuckMusic]);

  const activePhoto = photoIdx !== null ? HER_PHOTOS[photoIdx] : null;

  const stepPhoto = (dir) => {
    setPhotoIdx((curr) => {
      if (curr === null) return null;
      return (curr + dir + HER_PHOTOS.length) % HER_PHOTOS.length;
    });
  };

  const closeClip = () => {
    setIsClipPlaying(false);
    setActiveClip(null);
  };

  return (
    <section id="her-things" className="chapter her-section" aria-labelledby="her-things-title">
      <div className="chapter-inner">
        <motion.div
          className="chapter-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="chapter-eyebrow">
            <Heart size={10} fill="currentColor" style={{ marginRight: 2 }} />
            Special Corner · Her Little Things
          </span>
          <h2 id="her-things-title" className="chapter-title">
            The little things that make you <em>you</em>
          </h2>
          <p className="chapter-subtitle">
            Your flowers, tiny details, and favourite clips — kept together right here because
            everything about you means so much to me, meri puchuuu. I love youuuuuuu. ❤️
          </p>
        </motion.div>

        {/* Natural-Ratio Editorial Masonry Photo Grid */}
        <div className="her-masonry" aria-label="Her little things photo collection">
          {HER_PHOTOS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              className="her-photo-card"
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.12 }}
              transition={{ duration: 0.62, delay: (idx % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
              onClick={() => setPhotoIdx(idx)}
              aria-label={`View photo ${item.label}: ${item.note}`}
            >
              <img src={item.photo} alt={item.note} loading="lazy" />
              <div className="her-photo-overlay">
                <span className="her-photo-num">{item.label}</span>
                <span className="her-photo-note">{item.note}</span>
              </div>
            </motion.button>
          ))}
        </div>

        {/* 5 Vertical Video Clips Strip */}
        <div className="her-videos-block">
          <div className="cinema-subhead">
            <Film size={16} color="#D6A48E" />
            <h3>Her Little Clips</h3>
            <span>Tap any clip to watch</span>
          </div>

          <div className="her-video-grid">
            {HER_VIDEOS.map((clip, idx) => (
              <motion.button
                key={clip.id}
                type="button"
                className="her-video-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.6, delay: idx * 0.06 }}
                onClick={() => {
                  setIsClipPlaying(false);
                  setActiveClip(clip);
                }}
                aria-label={`Play ${clip.title}`}
              >
                <div className="her-video-preview">
                  <video
                    src={`${clip.videoSrc}#t=0.4`}
                    muted
                    playsInline
                    preload="metadata"
                    aria-hidden="true"
                  />
                  <div className="her-video-scrim">
                    <span className="her-video-play">
                      <Play size={16} fill="currentColor" style={{ marginLeft: 2 }} />
                    </span>
                  </div>
                </div>
                <div className="her-video-meta">
                  <span className="her-video-title">{clip.title}</span>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Photo Lightbox */}
      <AnimatePresence>
        {activePhoto && (
          <motion.div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={activePhoto.note}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPhotoIdx(null)}
          >
            <motion.div
              className="modal-card lightbox-wide"
              style={{ maxWidth: 680 }}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close-btn"
                aria-label="Close photo viewer"
                onClick={() => setPhotoIdx(null)}
              >
                <X size={18} />
              </button>

              <div
                style={{
                  borderRadius: 12,
                  overflow: 'hidden',
                  background: '#12030a',
                  maxHeight: '68svh',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <img
                  src={activePhoto.photo}
                  alt={activePhoto.note}
                  style={{
                    width: '100%',
                    maxHeight: '68svh',
                    objectFit: 'contain',
                  }}
                />
              </div>

              <div
                style={{
                  marginTop: '1rem',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                }}
              >
                <div>
                  <span style={{ fontSize: '0.66rem', letterSpacing: '0.2em', color: '#D6A48E' }}>
                    {activePhoto.label} / {HER_PHOTOS.length}
                  </span>
                  <h4
                    className="font-script"
                    style={{ margin: '0.15rem 0 0', fontSize: '1.5rem', color: '#F7EBDD' }}
                  >
                    {activePhoto.note}
                  </h4>
                </div>
                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    type="button"
                    className="btn-ghost"
                    style={{ padding: '0.45rem 0.85rem' }}
                    aria-label="Previous photo"
                    onClick={() => stepPhoto(-1)}
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    className="btn-ghost"
                    style={{ padding: '0.45rem 0.85rem' }}
                    aria-label="Next photo"
                    onClick={() => stepPhoto(1)}
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Video Clip Modal */}
      <AnimatePresence>
        {activeClip && (
          <motion.div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={activeClip.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeClip}
          >
            <motion.div
              className="modal-card lightbox-wide"
              style={{ maxWidth: 640 }}
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close-btn"
                aria-label="Close video clip"
                onClick={closeClip}
              >
                <X size={18} />
              </button>

              <div
                style={{
                  borderRadius: 12,
                  overflow: 'hidden',
                  background: '#090206',
                  maxHeight: '72svh',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <video
                  key={activeClip.videoSrc}
                  src={activeClip.videoSrc}
                  controls
                  autoPlay
                  playsInline
                  onPlay={() => setIsClipPlaying(true)}
                  onPause={() => setIsClipPlaying(false)}
                  onEnded={() => setIsClipPlaying(false)}
                  style={{ width: '100%', maxHeight: '72svh', objectFit: 'contain' }}
                />
              </div>

              <div style={{ marginTop: '0.85rem', textAlign: 'center' }}>
                <span style={{ fontSize: '0.66rem', letterSpacing: '0.22em', color: '#D6A48E' }}>
                  HER LITTLE CLIPS
                </span>
                <h4 className="font-display" style={{ margin: '0.2rem 0 0', fontSize: '1.2rem' }}>
                  {activeClip.title}
                </h4>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
