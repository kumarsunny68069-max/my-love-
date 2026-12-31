import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowUp,
  ArrowDown,
  Pause,
  Play,
  Sparkles,
  X,
} from 'lucide-react';
import { FLOWERS } from '../data/messages';

const SCENES = [
  {
    id: 'gate',
    src: '/flowers/garden-path-wide.jpg',
    label: 'Garden Gate',
    caption: 'Step onto the stone path — the roses are waiting for you.',
    at: 0,
  },
  {
    id: 'tunnel',
    src: '/flowers/garden-arch-close.jpg',
    label: 'Rose Tunnel',
    caption: 'Walk slowly underneath the arch of burgundy blooms and warm lights.',
    at: 36,
  },
  {
    id: 'gazebo',
    src: '/flowers/garden-sanctuary.jpg',
    label: 'Secret Gazebo',
    caption: 'Every step brought us right here — to the quiet heart of our garden.',
    at: 72,
  },
];

// Interactive glowing flower stops placed along the walk path
const PATH_BLOOMS = FLOWERS.slice(0, 6).map((flower, idx) => ({
  ...flower,
  depth: 12 + idx * 14, // 12, 26, 40, 54, 68, 82
  side: idx % 2 === 0 ? 'left' : 'right',
  topPct: 48 + ((idx * 7) % 14),
}));

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n));
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

/**
 * Full-screen photorealistic walk-through flower garden experience.
 * Cross straight down the middle of the garden via scroll, touch swipe,
 * arrow keys, step buttons, or Auto-Walk cinematic mode.
 */
export default function GardenWalk({ onClose }) {
  const targetDepthRef = useRef(0);
  const smoothDepthRef = useRef(0);
  const touchYRef = useRef(null);
  const mouseTargetRef = useRef({ x: 0, y: 0 });
  const mouseSmoothRef = useRef({ x: 0, y: 0 });

  const [depth, setDepth] = useState(0); // 0 → 100
  const [parallax, setParallax] = useState({ x: 0, y: 0 });
  const [autoWalk, setAutoWalk] = useState(false);
  const [activeBloom, setActiveBloom] = useState(null);
  const [openedIds, setOpenedIds] = useState([]);
  const [hasInteracted, setHasInteracted] = useState(false);

  // Subtle floating fireflies & foreground depth-of-field petals
  const fireflies = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: ((i * 37 + 11) % 94) + 3,
        top: ((i * 29 + 17) % 74) + 12,
        size: 2.5 + (i % 3) * 1.6,
        delay: -((i * 1.3) % 5),
        dur: 3 + (i % 4) * 1.1,
        depthFactor: 0.4 + (i % 5) * 0.25,
      })),
    []
  );

  const fgPetals = useMemo(
    () =>
      Array.from({ length: 12 }, (_, i) => ({
        id: i,
        side: i % 2 === 0 ? -1 : 1,
        baseX: i % 2 === 0 ? 6 + (i * 5) % 24 : 70 + (i * 5) % 24,
        baseY: 10 + ((i * 19) % 78),
        size: 14 + (i % 4) * 7,
        rot: (i * 47) % 360,
        speed: 0.9 + (i % 3) * 0.55,
      })),
    []
  );

  const nudgeDepth = useCallback((delta) => {
    setHasInteracted(true);
    targetDepthRef.current = clamp(targetDepthRef.current + delta, 0, 100);
  }, []);

  // Lock page body scroll while inside the full-screen garden walk
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Smooth cinematic Steadicam interpolation loop
  useEffect(() => {
    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (autoWalk && !activeBloom) {
        targetDepthRef.current = clamp(targetDepthRef.current + dt * 4.8, 0, 100);
        if (targetDepthRef.current >= 100) {
          setAutoWalk(false);
        }
      }

      const dDiff = targetDepthRef.current - smoothDepthRef.current;
      smoothDepthRef.current += dDiff * Math.min(1, dt * 6.5);
      if (Math.abs(dDiff) < 0.01) smoothDepthRef.current = targetDepthRef.current;

      mouseSmoothRef.current.x +=
        (mouseTargetRef.current.x - mouseSmoothRef.current.x) * Math.min(1, dt * 4.5);
      mouseSmoothRef.current.y +=
        (mouseTargetRef.current.y - mouseSmoothRef.current.y) * Math.min(1, dt * 4.5);

      setDepth(smoothDepthRef.current);
      setParallax({
        x: mouseSmoothRef.current.x,
        y: mouseSmoothRef.current.y,
      });

      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, [autoWalk, activeBloom]);

  // Keyboard navigation (ArrowUp/Down, W/S, Space to pause/resume autoWalk, Escape to close)
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        if (activeBloom) setActiveBloom(null);
        else onClose?.();
      } else if (e.key === 'ArrowUp' || e.key === 'w' || e.key === 'W') {
        e.preventDefault();
        setAutoWalk(false);
        nudgeDepth(5.5);
      } else if (e.key === 'ArrowDown' || e.key === 's' || e.key === 'S') {
        e.preventDefault();
        setAutoWalk(false);
        nudgeDepth(-5.5);
      } else if (e.key === ' ') {
        if (!activeBloom) {
          e.preventDefault();
          setHasInteracted(true);
          setAutoWalk((prev) => !prev);
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeBloom, nudgeDepth, onClose]);

  const handleWheel = (e) => {
    if (activeBloom) return;
    setAutoWalk(false);
    const delta = e.deltaY * 0.045;
    nudgeDepth(delta);
  };

  const handleTouchStart = (e) => {
    if (activeBloom) return;
    touchYRef.current = e.touches[0].clientY;
  };

  const handleTouchMove = (e) => {
    if (activeBloom || touchYRef.current === null) return;
    setAutoWalk(false);
    const currentY = e.touches[0].clientY;
    const diff = touchYRef.current - currentY;
    touchYRef.current = currentY;
    nudgeDepth(diff * 0.14);
  };

  const handleTouchEnd = () => {
    touchYRef.current = null;
  };

  const handleMouseMove = (e) => {
    const nx = (e.clientX / window.innerWidth - 0.5) * 2;
    const ny = (e.clientY / window.innerHeight - 0.5) * 2;
    mouseTargetRef.current = { x: nx, y: ny };
  };

  const handleOpenBloom = (bloom) => {
    setAutoWalk(false);
    setActiveBloom(bloom);
    setOpenedIds((prev) => (prev.includes(bloom.id) ? prev : [...prev, bloom.id]));
  };

  // Compute smooth 3-scene Steadicam dolly-zoom opacity & scale
  const op1 = 1 - smoothstep(28, 46, depth);
  const scale1 = 1.03 + smoothstep(0, 48, depth) * 0.42;

  const op2 = smoothstep(26, 46, depth) * (1 - smoothstep(64, 82, depth));
  const scale2 = 1.03 + smoothstep(26, 84, depth) * 0.42;

  const op3 = smoothstep(62, 82, depth);
  const scale3 = 1.04 + smoothstep(62, 100, depth) * 0.24;

  // Gentle organic footstep sway while walking
  const stepBobY = Math.sin(depth * 0.95) * (hasInteracted ? 4.2 : 0);
  const stepBobX = Math.cos(depth * 0.48) * (hasInteracted ? 2.6 : 0);

  const currentSceneIdx = depth >= 68 ? 2 : depth >= 32 ? 1 : 0;
  const currentScene = SCENES[currentSceneIdx];

  return (
    <motion.div
      className="gwalk-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Walk Through Our Flower Garden"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
      onWheel={handleWheel}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      onMouseMove={handleMouseMove}
    >
      {/* Photorealistic 3-Layer Dolly-Zoom Garden Viewport */}
      <div className="gwalk-stage" aria-hidden="true">
        <div
          className="gwalk-layer"
          style={{
            opacity: op1,
            transform: `translate3d(${-parallax.x * 16 + stepBobX}px, ${-parallax.y * 10 + stepBobY}px, 0) scale(${scale1})`,
          }}
        >
          <img src={SCENES[0].src} alt="" className="gwalk-img" />
        </div>

        <div
          className="gwalk-layer"
          style={{
            opacity: op2,
            transform: `translate3d(${-parallax.x * 18 + stepBobX}px, ${-parallax.y * 10 + stepBobY}px, 0) scale(${scale2})`,
          }}
        >
          <img src={SCENES[1].src} alt="" className="gwalk-img" />
        </div>

        <div
          className="gwalk-layer"
          style={{
            opacity: op3,
            transform: `translate3d(${-parallax.x * 14 + stepBobX}px, ${-parallax.y * 8 + stepBobY}px, 0) scale(${scale3})`,
          }}
        >
          <img src={SCENES[2].src} alt="" className="gwalk-img" />
        </div>

        {/* Cinematic soft burgundy vignette & moonlight haze */}
        <div className="gwalk-vignette" />
        <div
          className="gwalk-mist"
          style={{ opacity: 0.28 + Math.sin(depth * 0.08) * 0.08 }}
        />

        {/* Golden floating fireflies that drift outward as you walk forward */}
        {fireflies.map((f) => {
          const drift = ((depth * f.depthFactor * 0.6) % 26) - 13;
          const xOffset = (f.left > 50 ? 1 : -1) * drift;
          return (
            <span
              key={f.id}
              className="gwalk-firefly"
              style={{
                left: `${clamp(f.left + xOffset, 2, 98)}%`,
                top: `${f.top}%`,
                width: `${f.size}px`,
                height: `${f.size}px`,
                animationDuration: `${f.dur}s`,
                animationDelay: `${f.delay}s`,
                transform: `translate3d(${-parallax.x * 26 * f.depthFactor}px, ${-parallax.y * 16 * f.depthFactor}px, 0)`,
              }}
            />
          );
        })}

        {/* Foreground blurred rose petals rushing softly past both edges as you walk */}
        {fgPetals.map((p) => {
          const travel = ((depth * p.speed * 1.4 + p.id * 9) % 100) / 100;
          const spreadX = p.baseX + p.side * travel * 36;
          const scaleP = 0.72 + travel * 0.9;
          const opP = Math.sin(travel * Math.PI) * 0.55;
          return (
            <span
              key={p.id}
              className="gwalk-fg-petal"
              style={{
                left: `${spreadX}%`,
                top: `${p.baseY}%`,
                width: `${p.size}px`,
                height: `${p.size * 1.2}px`,
                opacity: opP,
                transform: `translate(-50%, -50%) scale(${scaleP}) rotate(${p.rot + depth * p.speed * 3.2}deg)`,
              }}
            />
          );
        })}
      </div>

      {/* Interactive Glowing Bloom Markers Positioned Along the Path */}
      <div className="gwalk-hotspots">
        {PATH_BLOOMS.map((bloom) => {
          const dist = Math.abs(depth - bloom.depth);
          const visible = dist < 13;
          const opened = openedIds.includes(bloom.id);
          if (!visible) return null;
          const proximity = 1 - dist / 13;
          const xPos = bloom.side === 'left' ? 18 + (1 - proximity) * 10 : 82 - (1 - proximity) * 10;
          return (
            <motion.button
              key={bloom.id}
              type="button"
              className={`gwalk-bloom-pin${opened ? ' opened' : ''}`}
              style={{ left: `${xPos}%`, top: `${bloom.topPct}%` }}
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 0.4 + proximity * 0.6, scale: 0.8 + proximity * 0.3 }}
              exit={{ opacity: 0, scale: 0.6 }}
              onClick={() => handleOpenBloom(bloom)}
              aria-label={`Read note from ${bloom.name}`}
            >
              <span className="gwalk-bloom-ring" aria-hidden="true" />
              <Sparkles size={14} />
              <span className="gwalk-bloom-label">{bloom.name}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Top Navigation HUD */}
      <div className="gwalk-topbar">
        <button type="button" className="gwalk-pill-btn" onClick={onClose}>
          <ArrowLeft size={15} />
          <span>Back to Universe</span>
        </button>

        <div className="gwalk-counter-pill">
          <Sparkles size={12} color="#D6A48E" />
          <span>
            {openedIds.length} / {PATH_BLOOMS.length} blooms
          </span>
        </div>
      </div>

      {/* Center Story Caption (Gentle & Unobtrusive) */}
      <div className="gwalk-story-caption">
        <AnimatePresence mode="wait">
          {depth < 93 ? (
            <motion.div
              key={currentScene.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
            >
              <span className="gwalk-stage-eyebrow">
                {currentScene.label} · {Math.round(depth)}%
              </span>
              <p className="gwalk-stage-line">{currentScene.caption}</p>
            </motion.div>
          ) : (
            <motion.div
              key="arrived"
              className="gwalk-finale-card"
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="gwalk-stage-eyebrow">Secret Gazebo · Arrived</span>
              <h2 className="gwalk-finale-title">
                I love youuuuuuu, meri puchuuu ❤️
              </h2>
              <p className="gwalk-finale-sub">
                Meri chuklupukluuu, meri tamuuuuu, meri cutuuuuuuu — agar main tumhare liye duniya
                ka sabse khoobsurat rose garden bhi bana doon, woh phir bhi tumse zyada special nahi
                ho sakta. 🥹🫶🏻
              </p>
              <div className="gwalk-finale-actions">
                <button
                  type="button"
                  className="btn-luxe"
                  style={{ padding: '0.72rem 1.45rem', minHeight: 42 }}
                  onClick={() => {
                    targetDepthRef.current = 0;
                    setAutoWalk(true);
                  }}
                >
                  Walk again
                </button>
                <button type="button" className="btn-ghost" onClick={onClose}>
                  Return to Chapters
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Walk Controller Dock */}
      <div className="gwalk-dock">
        <div className="gwalk-landmarks">
          {SCENES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              className={`gwalk-landmark${currentSceneIdx === idx ? ' active' : ''}`}
              onClick={() => {
                setAutoWalk(false);
                setHasInteracted(true);
                targetDepthRef.current = idx === 0 ? 0 : idx === 1 ? 45 : 92;
              }}
            >
              {s.label}
            </button>
          ))}
        </div>

        <input
          type="range"
          className="gwalk-slider"
          min="0"
          max="100"
          step="0.5"
          value={depth}
          onChange={(e) => {
            setAutoWalk(false);
            setHasInteracted(true);
            targetDepthRef.current = parseFloat(e.target.value);
          }}
          aria-label="Walk position along the garden path"
        />

        <div className="gwalk-controls-row">
          <button
            type="button"
            className="gwalk-step-btn"
            onClick={() => {
              setAutoWalk(false);
              nudgeDepth(-10);
            }}
            aria-label="Step back"
          >
            <ArrowDown size={15} />
            <span>Back</span>
          </button>

          <button
            type="button"
            className={`gwalk-auto-btn${autoWalk ? ' playing' : ''}`}
            onClick={() => {
              setHasInteracted(true);
              if (depth >= 98) {
                targetDepthRef.current = 0;
              }
              setAutoWalk((prev) => !prev);
            }}
          >
            {autoWalk ? <Pause size={15} /> : <Play size={15} fill="currentColor" style={{ marginLeft: 1 }} />}
            <span>{autoWalk ? 'Pause Walk' : 'Auto Walk'}</span>
          </button>

          <button
            type="button"
            className="gwalk-step-btn primary"
            onClick={() => {
              setAutoWalk(false);
              nudgeDepth(10);
            }}
            aria-label="Walk forward"
          >
            <span>Forward</span>
            <ArrowUp size={15} />
          </button>
        </div>

        <span className="gwalk-hint-text">
          Scroll, swipe, or tap Forward to walk right through the garden
        </span>
      </div>

      {/* Bloom Note Popup */}
      <AnimatePresence>
        {activeBloom && (
          <motion.div
            className="modal-backdrop"
            style={{ zIndex: 110 }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveBloom(null)}
          >
            <motion.div
              className="modal-card"
              style={{ textAlign: 'center', maxWidth: 440 }}
              initial={{ opacity: 0, scale: 0.9, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                className="modal-close-btn"
                aria-label="Close bloom note"
                onClick={() => setActiveBloom(null)}
              >
                <X size={18} />
              </button>
              <span
                style={{
                  fontSize: '0.66rem',
                  letterSpacing: '0.26em',
                  textTransform: 'uppercase',
                  color: '#D6A48E',
                }}
              >
                {activeBloom.name} · {activeBloom.title}
              </span>
              <h3
                className="font-script"
                style={{
                  margin: '0.85rem 0 0',
                  fontSize: 'clamp(1.7rem, 5vw, 2.2rem)',
                  lineHeight: 1.3,
                  color: '#F7EBDD',
                }}
              >
                &ldquo;{activeBloom.message}&rdquo;
              </h3>
              <p
                style={{
                  margin: '0.9rem auto 0',
                  fontSize: '0.9rem',
                  color: 'rgba(247, 235, 221, 0.72)',
                  maxWidth: '34ch',
                }}
              >
                {activeBloom.subnote}
              </p>
              <button
                type="button"
                className="btn-ghost"
                style={{ marginTop: '1.5rem' }}
                onClick={() => setActiveBloom(null)}
              >
                Keep walking
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
