import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Camera,
  ChevronLeft,
  ChevronRight,
  Film,
  Mic,
  Pause,
  Play,
  X,
} from 'lucide-react';
import { FILMSTRIP_PHOTOS, VIDEO_REELS, VOICE_NOTES } from '../data/media';
import MediaSlot from './MediaSlot';

export default function Cinema({ onDuckMusic }) {
  const [activeReelIdx, setActiveReelIdx] = useState(0);
  const [isVideoStarted, setIsVideoStarted] = useState(false);
  const [isVideoPlaying, setIsVideoPlaying] = useState(false);
  const [lightboxIdx, setLightboxIdx] = useState(null);
  const [playingVoiceId, setPlayingVoiceId] = useState(null);
  const theaterRef = useRef(null);
  const videoRef = useRef(null);
  const voiceAudioRef = useRef(null);

  const activeReel = VIDEO_REELS[activeReelIdx] || VIDEO_REELS[0];
  const activeVoiceNotes = VOICE_NOTES.filter((n) => Boolean(n.audioSrc));

  // Automatically lower background song only while a video or voice note is actually playing
  useEffect(() => {
    onDuckMusic?.(isVideoPlaying || Boolean(playingVoiceId));
  }, [isVideoPlaying, playingVoiceId, onDuckMusic]);

  useEffect(() => {
    return () => {
      if (voiceAudioRef.current) {
        voiceAudioRef.current.pause();
      }
      onDuckMusic?.(false);
    };
  }, [onDuckMusic]);

  const selectReel = (idx, autoPlay = true, shouldScroll = false) => {
    const nextIdx = (idx + VIDEO_REELS.length) % VIDEO_REELS.length;
    setActiveReelIdx(nextIdx);
    setIsVideoStarted(autoPlay);
    setIsVideoPlaying(false);
    if (shouldScroll && theaterRef.current) {
      theaterRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const handleToggleVoice = (note) => {
    if (playingVoiceId === note.id) {
      voiceAudioRef.current?.pause();
      setPlayingVoiceId(null);
      return;
    }

    if (videoRef.current && !videoRef.current.paused) {
      videoRef.current.pause();
    }

    if (!voiceAudioRef.current) {
      voiceAudioRef.current = new Audio();
      voiceAudioRef.current.addEventListener('ended', () => setPlayingVoiceId(null));
    }
    voiceAudioRef.current.src = note.audioSrc;
    voiceAudioRef.current
      .play()
      .then(() => setPlayingVoiceId(note.id))
      .catch(() => setPlayingVoiceId(null));
  };

  const activeLightboxPhoto = lightboxIdx !== null ? FILMSTRIP_PHOTOS[lightboxIdx] : null;

  const stepLightbox = (dir) => {
    setLightboxIdx((curr) => {
      if (curr === null) return null;
      return (curr + dir + FILMSTRIP_PHOTOS.length) % FILMSTRIP_PHOTOS.length;
    });
  };

  return (
    <section id="cinema" className="chapter cinema-section" aria-labelledby="cinema-title">
      <div className="chapter-inner">
        <motion.div
          className="chapter-header"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="chapter-eyebrow">Chapter 04 · Our Little Cinema</span>
          <h2 id="cinema-title" className="chapter-title">
            Private screening <em>for two</em>
          </h2>
          <p className="chapter-subtitle">
            Pick a reel below to play it on the big screen. Background music softens automatically
            while a video plays.
          </p>
        </motion.div>

        {/* Clean Single-Row Reel Switcher */}
        <div className="cinema-reel-tabs" role="tablist" aria-label="Choose video reel">
          {VIDEO_REELS.map((reel, idx) => (
            <button
              key={reel.id}
              type="button"
              role="tab"
              aria-selected={idx === activeReelIdx}
              className={`cinema-reel-tab${idx === activeReelIdx ? ' active' : ''}`}
              onClick={() => selectReel(idx, true, false)}
            >
              <Play size={11} fill={idx === activeReelIdx ? 'currentColor' : 'none'} />
              <span>Reel {reel.number}</span>
            </button>
          ))}
        </div>

        {/* Main Video Theater */}
        <motion.div
          ref={theaterRef}
          className="cinema-featured"
          initial={{ opacity: 0, y: 26 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
        >
          <div className="cinema-screen">
            {isVideoStarted ? (
              <video
                ref={videoRef}
                key={activeReel.videoSrc}
                src={activeReel.videoSrc}
                controls
                autoPlay
                playsInline
                preload="auto"
                onPlay={() => {
                  setIsVideoPlaying(true);
                  if (voiceAudioRef.current) {
                    voiceAudioRef.current.pause();
                    setPlayingVoiceId(null);
                  }
                }}
                onPause={() => setIsVideoPlaying(false)}
                onEnded={() => setIsVideoPlaying(false)}
                style={{ width: '100%', height: '100%', objectFit: 'contain', background: '#090206' }}
              />
            ) : (
              <>
                <img
                  src="/flowers/cinema-cover.jpg"
                  alt="Vintage cinema light rays"
                  className="cinema-cover-img"
                  loading="lazy"
                />
                <div className="cinema-cover-overlay">
                  <button
                    type="button"
                    className="cinema-play-circle"
                    aria-label={`Play ${activeReel.title}`}
                    onClick={() => setIsVideoStarted(true)}
                  >
                    <Play size={28} fill="currentColor" style={{ marginLeft: 4 }} />
                  </button>
                  <span className="cinema-overlay-label">
                    Now Showing · {activeReel.title}
                  </span>
                </div>
              </>
            )}
          </div>

          <div className="cinema-featured-caption">
            <div>
              <span className="cinema-featured-meta">
                Video {activeReelIdx + 1} of {VIDEO_REELS.length}
                {isVideoPlaying ? ' · Playing' : ''}
              </span>
              <h3 className="cinema-featured-title">{activeReel.title}</h3>
            </div>

            <div className="cinema-nav-arrows">
              <button
                type="button"
                className="btn-ghost"
                style={{ padding: '0.45rem 0.85rem', minHeight: 36 }}
                onClick={() => selectReel(activeReelIdx - 1, true, false)}
                aria-label="Previous video"
              >
                <ChevronLeft size={15} />
                <span>Prev</span>
              </button>
              <button
                type="button"
                className="btn-ghost"
                style={{ padding: '0.45rem 0.85rem', minHeight: 36 }}
                onClick={() => selectReel(activeReelIdx + 1, true, false)}
                aria-label="Next video"
              >
                <span>Next</span>
                <ChevronRight size={15} />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Live Thumbnail Cards for All Videos */}
        <div className="cinema-reel-grid" aria-label="All video reels">
          {VIDEO_REELS.map((reel, idx) => {
            const isActive = idx === activeReelIdx;
            return (
              <button
                key={reel.id}
                type="button"
                className={`cinema-reel-card${isActive ? ' active' : ''}`}
                onClick={() => selectReel(idx, true, true)}
              >
                <div className="cinema-reel-thumb">
                  <video
                    src={`${reel.videoSrc}#t=0.4`}
                    muted
                    playsInline
                    preload="metadata"
                    aria-hidden="true"
                  />
                  <div className="cinema-reel-thumb-overlay">
                    <span className="cinema-mini-play">
                      <Play size={14} fill="currentColor" style={{ marginLeft: 2 }} />
                    </span>
                  </div>
                  {isActive && <span className="cinema-active-badge">Selected</span>}
                </div>
                <div className="cinema-reel-card-info">
                  <span className="cinema-reel-card-title">{reel.title}</span>
                  <span className="cinema-reel-card-sub">
                    {isActive && isVideoPlaying ? 'Playing above' : 'Tap to watch'}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* 35mm Film-Strip Photo Roll (clearly separated from Videos!) */}
        <div className="cinema-subblock">
          <div className="cinema-subhead">
            <Camera size={16} color="#D6A48E" />
            <h3>35mm Photo Roll</h3>
            <span>Swipe or tap any frame</span>
          </div>

          <div className="filmstrip-wrap" aria-label="Film-strip photo gallery">
            <div className="filmstrip-sprockets" aria-hidden="true" />
            <div className="filmstrip-track">
              {FILMSTRIP_PHOTOS.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  className="filmstrip-frame"
                  onClick={() => setLightboxIdx(idx)}
                  aria-label={`View ${item.title} full screen`}
                >
                  <div className="filmstrip-frame-media">
                    {item.photo ? (
                      <img src={item.photo} alt={item.title} loading="lazy" />
                    ) : (
                      <MediaSlot type="photo" label={item.slotLabel} compact />
                    )}
                  </div>
                  <div className="filmstrip-frame-label">
                    <span>{item.title}</span>
                    <span style={{ color: '#D6A48E', fontSize: '0.66rem', letterSpacing: '0.16em' }}>
                      {item.frame}
                    </span>
                  </div>
                </button>
              ))}
            </div>
            <div className="filmstrip-sprockets" aria-hidden="true" />
          </div>
        </div>

        {/* Voice Notes section renders automatically once real audio files are added */}
        {activeVoiceNotes.length > 0 && (
          <div className="cinema-panel" style={{ marginTop: '2.25rem' }}>
            <h3 className="cinema-panel-heading">
              <Mic size={18} color="#D6A48E" />
              Voice Notes
            </h3>
            <div className="voice-note-list">
              {activeVoiceNotes.map((note) => {
                const isPlaying = playingVoiceId === note.id;
                return (
                  <div key={note.id} className={`voice-note-card${isPlaying ? ' playing' : ''}`}>
                    <button
                      type="button"
                      className="voice-play-btn"
                      aria-label={isPlaying ? `Stop ${note.title}` : `Play ${note.title}`}
                      onClick={() => handleToggleVoice(note)}
                    >
                      {isPlaying ? <Pause size={16} /> : <Play size={16} fill="currentColor" style={{ marginLeft: 2 }} />}
                    </button>
                    <div className="voice-meta">
                      <div className="voice-title">{note.title}</div>
                      <div className="voice-desc">{note.description}</div>
                    </div>
                    <div className="voice-bars" aria-hidden="true">
                      {[8, 16, 12, 18, 9].map((h, idx) => (
                        <span
                          key={idx}
                          className="voice-bar"
                          style={{ height: `${h}px`, animationDelay: `${idx * 0.14}s` }}
                        />
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </div>

      {/* Full-Screen Photo Lightbox */}
      <AnimatePresence>
        {activeLightboxPhoto && (
          <motion.div
            className="modal-backdrop"
            role="dialog"
            aria-modal="true"
            aria-label={activeLightboxPhoto.title}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIdx(null)}
          >
            <motion.div
              className="modal-card lightbox-wide"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close-btn"
                aria-label="Close full-screen viewer"
                onClick={() => setLightboxIdx(null)}
              >
                <X size={18} />
              </button>

              <div
                style={{
                  position: 'relative',
                  aspectRatio: '16 / 10',
                  borderRadius: 12,
                  overflow: 'hidden',
                  background: '#14040c',
                }}
              >
                {activeLightboxPhoto.photo ? (
                  <img
                    src={activeLightboxPhoto.photo}
                    alt={activeLightboxPhoto.title}
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                  />
                ) : (
                  <MediaSlot type="photo" label={activeLightboxPhoto.slotLabel} />
                )}
              </div>

              <div
                style={{
                  marginTop: '1rem',
                  display: 'flex',
                  flexWrap: 'wrap',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                }}
              >
                <div>
                  <span style={{ fontSize: '0.68rem', letterSpacing: '0.2em', color: '#D6A48E' }}>
                    FRAME {activeLightboxPhoto.frame}
                  </span>
                  <h4 className="font-display" style={{ margin: '0.15rem 0 0', fontSize: '1.25rem' }}>
                    {activeLightboxPhoto.title}
                  </h4>
                  <p style={{ margin: '0.2rem 0 0', fontSize: '0.86rem', color: 'rgba(247,235,221,0.7)' }}>
                    {activeLightboxPhoto.caption}
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '0.5rem' }}>
                  <button
                    type="button"
                    className="btn-ghost"
                    style={{ padding: '0.5rem 0.85rem' }}
                    aria-label="Previous photo"
                    onClick={() => stepLightbox(-1)}
                  >
                    <ChevronLeft size={16} />
                  </button>
                  <button
                    type="button"
                    className="btn-ghost"
                    style={{ padding: '0.5rem 0.85rem' }}
                    aria-label="Next photo"
                    onClick={() => stepLightbox(1)}
                  >
                    <ChevronRight size={16} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
