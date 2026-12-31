import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUp, Heart, Sparkles } from 'lucide-react';
import { FINALE_PHOTOS } from '../data/memories';
import MediaSlot from './MediaSlot';

const LOVE_WHISPERS = [
  'I love youuuuuuu, meri puchuuu! ❤️',
  'Meri chuklupukluuu, hamesha khush rehna! 🥹',
  'Dher sara pyaar, oye tamuuuuu! 🫶🏻',
  'Sabse pyaari meri cutuuuuuuu! ❤️✨',
  'I love youuuuuuu forever & always! ❤️',
];

const POLAROID_POSITIONS = [
  { top: '12%', left: '4%', rotate: -11, floatY: -10 },
  { top: '18%', right: '5%', rotate: 9, floatY: 12 },
  { bottom: '16%', left: '7%', rotate: 7, floatY: 9 },
  { bottom: '14%', right: '6%', rotate: -8, floatY: -11 },
];

/**
 * Chapter 07 — Happy New Year 2027 Finale
 * Elegant midnight sky canvas with twinkling stars and subtle rose-gold/ivory fireworks.
 * Remains peacefully visible at the end without auto-restarting.
 */
export default function NewYearEnding() {
  const canvasRef = useRef(null);
  const burstRef = useRef(null);
  const [loveClicks, setLoveClicks] = useState(0);
  const [floatingNotes, setFloatingNotes] = useState([]);

  const handleSendLove = () => {
    burstRef.current?.();
    const id = Date.now() + Math.random();
    const text = LOVE_WHISPERS[loveClicks % LOVE_WHISPERS.length];
    const xPct = 20 + Math.random() * 60;
    setLoveClicks((c) => c + 1);
    setFloatingNotes((prev) => [...prev.slice(-4), { id, text, xPct }]);
    window.setTimeout(() => {
      setFloatingNotes((prev) => prev.filter((item) => item.id !== id));
    }, 3000);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;
    let width = 0;
    let height = 0;
    let stars = [];
    let sparks = [];
    let lastBurst = 0;

    const palette = [
      '232, 184, 201', // soft blush
      '247, 235, 221', // warm ivory
      '214, 164, 142', // rose gold
      '236, 208, 190', // champagne gold
      '186, 92, 126',  // wine rose
    ];

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const starCount = Math.min(120, Math.floor((width * height) / 9000));
      stars = Array.from({ length: starCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height * 0.85,
        r: 0.6 + Math.random() * 1.4,
        phase: Math.random() * Math.PI * 2,
        speed: 0.008 + Math.random() * 0.018,
      }));
    };

    const spawnFirework = (customX, customY) => {
      const cx = customX ?? width * (0.16 + Math.random() * 0.68);
      const cy = customY ?? height * (0.12 + Math.random() * 0.36);
      const color = palette[Math.floor(Math.random() * palette.length)];
      const count = 34 + Math.floor(Math.random() * 22);
      for (let i = 0; i < count; i += 1) {
        const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
        const speed = 1.1 + Math.random() * 2.55;
        sparks.push({
          x: cx,
          y: cy,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          alpha: 1,
          decay: 0.009 + Math.random() * 0.009,
          radius: 1.1 + Math.random() * 1.4,
          color,
        });
      }
    };

    burstRef.current = () => {
      spawnFirework(width * 0.3, height * 0.24);
      spawnFirework(width * 0.7, height * 0.22);
      spawnFirework(width * 0.5, height * 0.17);
    };

    resize();
    window.addEventListener('resize', resize);

    const draw = (time) => {
      ctx.clearRect(0, 0, width, height);

      // Draw gentle twinkling stars
      for (const s of stars) {
        s.phase += s.speed;
        const a = 0.22 + (Math.sin(s.phase) * 0.5 + 0.5) * 0.65;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(247, 235, 221, ${a.toFixed(3)})`;
        ctx.fill();
      }

      if (!prefersReduced) {
        // Subtle spaced fireworks
        if (time - lastBurst > 2600) {
          spawnFirework();
          lastBurst = time;
        }

        const nextSparks = [];
        for (const p of sparks) {
          p.x += p.vx;
          p.y += p.vy;
          p.vy += 0.022;
          p.vx *= 0.988;
          p.alpha -= p.decay;
          if (p.alpha > 0.01) {
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(${p.color}, ${p.alpha.toFixed(3)})`;
            ctx.fill();
            nextSparks.push(p);
          }
        }
        sparks = nextSparks;
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, []);

  return (
    <section id="newyear" className="ending-section" aria-labelledby="ending-title">
      <canvas ref={canvasRef} className="ending-canvas" aria-hidden="true" />

      {/* Subtle floating Polaroids around the sky */}
      <div className="ending-floating-photos" aria-hidden="true">
        {FINALE_PHOTOS.map((item, idx) => {
          const pos = POLAROID_POSITIONS[idx % POLAROID_POSITIONS.length];
          return (
            <motion.div
              key={item.id}
              className="ending-polaroid"
              style={{
                top: pos.top,
                bottom: pos.bottom,
                left: pos.left,
                right: pos.right,
                rotate: pos.rotate,
              }}
              animate={{ y: [0, pos.floatY, 0] }}
              transition={{ duration: 7 + idx * 1.1, repeat: Infinity, ease: 'easeInOut' }}
            >
              <div className="ending-polaroid-inner">
                {item.photo ? (
                  <img
                    src={item.photo}
                    alt=""
                    loading="lazy"
                    style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center 22%' }}
                  />
                ) : (
                  <MediaSlot type="photo" label={item.slot} compact />
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      <motion.div
        className="ending-content"
        initial={{ opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="ending-year-badge">
          <Sparkles size={13} />
          Chapter 07 · Welcome 2027
        </div>

        <h2 id="ending-title" className="ending-heading">
          HAPPY NEW YEAR, MY LOVE ❤️
        </h2>

        <p className="ending-subtitle">Another year, another chapter of us.</p>

        <p className="ending-message">
          Thank you for being a part of my life. Here&apos;s to more memories, more laughter, more
          love and countless beautiful moments together.
        </p>

        <p className="ending-signoff">With love, always. ❤️</p>

        <p
          style={{
            margin: '0.85rem auto 0',
            fontFamily: 'var(--font-script)',
            fontSize: 'clamp(1.25rem, 3vw, 1.6rem)',
            color: '#E8B8C9',
            textShadow: '0 0 18px rgba(232,184,201,0.32)',
          }}
        >
          Dher sara I love youuuuuuu — puchuuu, chuklupukluuu, tamuuuuu, cutuuuuuuu 🥹🫶🏻
        </p>

        <div className="ending-actions">
          <button
            type="button"
            className="btn-luxe"
            onClick={handleSendLove}
          >
            <Heart size={16} fill="currentColor" />
            {loveClicks > 0 ? `Love youuuuuuu × ${loveClicks} ❤️` : 'Send Love Youuuuuuu ❤️'}
          </button>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => burstRef.current?.()}
          >
            <Sparkles size={14} />
            Fireworks
          </button>
          <button
            type="button"
            className="btn-ghost"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <ArrowUp size={14} />
            Back to top
          </button>
        </div>

        {/* Floating love whisper popups */}
        <div
          aria-live="polite"
          style={{
            position: 'fixed',
            inset: 0,
            pointerEvents: 'none',
            zIndex: 55,
            overflow: 'hidden',
          }}
        >
          <AnimatePresence>
            {floatingNotes.map((note) => (
              <motion.span
                key={note.id}
                initial={{ opacity: 0, y: 18, scale: 0.85 }}
                animate={{ opacity: 1, y: -120, scale: 1.04 }}
                exit={{ opacity: 0, y: -190, scale: 0.96 }}
                transition={{ duration: 2.6, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  position: 'absolute',
                  left: `${note.xPct}%`,
                  bottom: '22%',
                  transform: 'translateX(-50%)',
                  padding: '0.52rem 1.05rem',
                  borderRadius: 999,
                  background: 'rgba(37, 11, 24, 0.88)',
                  border: '1px solid rgba(232, 184, 201, 0.55)',
                  boxShadow: '0 10px 30px rgba(0,0,0,0.45)',
                  color: '#F7EBDD',
                  fontFamily: 'var(--font-script)',
                  fontSize: 'clamp(1.1rem, 3vw, 1.4rem)',
                  whiteSpace: 'nowrap',
                }}
              >
                {note.text}
              </motion.span>
            ))}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
