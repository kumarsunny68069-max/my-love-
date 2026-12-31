import React, { useMemo } from 'react';

/**
 * Lightweight CSS-driven floating rose petals and subtle glowing dust particles.
 * Uses memoized deterministic layout so renders stay silky on mobile.
 */
export default function FloatingAtmosphere({ active = true, count = 16, particles = 18 }) {
  const petals = useMemo(() => {
    return Array.from({ length: count }, (_, i) => {
      const seed = (i * 37 + 13) % 100;
      const left = (seed * 1.07 + i * 7.3) % 98;
      const size = 9 + (i % 5) * 3.5;
      const duration = 12 + (i % 7) * 2.6;
      const delay = -((i * 2.9) % 18);
      const drift = (i % 2 === 0 ? 1 : -1) * (35 + (i % 5) * 22);
      const spin = (i % 2 === 0 ? 1 : -1) * (220 + (i % 4) * 90);
      const opacity = 0.34 + (i % 4) * 0.14;
      return {
        id: i,
        left: `${left}%`,
        width: `${size}px`,
        height: `${size * 1.18}px`,
        animationDuration: `${duration}s`,
        animationDelay: `${delay}s`,
        deep: i % 3 === 0,
        style: {
          '--petal-drift': `${drift}px`,
          '--petal-spin': `${spin}deg`,
          '--petal-opacity': opacity,
        },
      };
    });
  }, [count]);

  const dots = useMemo(() => {
    return Array.from({ length: particles }, (_, i) => {
      const left = ((i * 29 + 11) * 3) % 97;
      const top = ((i * 43 + 7) * 2) % 96;
      const size = 2 + (i % 3) * 1.3;
      const duration = 3.2 + (i % 5) * 1.1;
      const delay = -((i * 1.4) % 6);
      return {
        id: i,
        left: `${left}%`,
        top: `${top}%`,
        size: `${size}px`,
        duration: `${duration}s`,
        delay: `${delay}s`,
      };
    });
  }, [particles]);

  if (!active) return null;

  return (
    <div className="petal-layer" aria-hidden="true">
      {dots.map((d) => (
        <span
          key={`dot-${d.id}`}
          className="particle-dot"
          style={{
            left: d.left,
            top: d.top,
            width: d.size,
            height: d.size,
            animationDuration: d.duration,
            animationDelay: d.delay,
          }}
        />
      ))}
      {petals.map((p) => (
        <span
          key={`petal-${p.id}`}
          className="petal-item"
          style={{
            left: p.left,
            width: p.width,
            height: p.height,
            animationDuration: p.animationDuration,
            animationDelay: p.animationDelay,
            ...p.style,
          }}
        >
          <span className={`petal-shape${p.deep ? ' deep' : ''}`} />
        </span>
      ))}
    </div>
  );
}
