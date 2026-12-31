import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export const CHAPTERS = [
  { id: 'invitation', num: '01', label: 'Invitation' },
  { id: 'story', num: '02', label: 'Our Story' },
  { id: 'flowers', num: '03', label: 'Flowers' },
  { id: 'cinema', num: '04', label: 'Cinema' },
  { id: 'her-things', num: '♥', label: 'Her Things' },
  { id: 'diary', num: '05', label: 'Diary' },
  { id: 'letter', num: '06', label: 'Letter' },
  { id: 'newyear', num: '07', label: '2027' },
];

export default function Navigation({ activeSection, onOpenGardenWalk }) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleJump = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <div className="nav-progress-track" aria-hidden="true">
        <motion.div className="nav-progress-bar" style={{ scaleX }} />
      </div>

      <header className={`universe-nav${scrolled ? ' scrolled' : ''}`}>
        <a
          href="#invitation"
          className="nav-brand"
          onClick={(e) => {
            e.preventDefault();
            handleJump('invitation');
          }}
        >
          <span className="nav-brand-dot" aria-hidden="true" />
          <span>Our Little Universe</span>
        </a>

        <nav className="nav-links" aria-label="Chapter navigation">
          {CHAPTERS.slice(1).map((ch) => (
            <button
              key={ch.id}
              type="button"
              className={`nav-link${activeSection === ch.id ? ' active' : ''}`}
              onClick={() => handleJump(ch.id)}
            >
              {ch.label}
            </button>
          ))}
          {onOpenGardenWalk && (
            <button
              type="button"
              className="nav-link"
              style={{ color: '#E8B8C9' }}
              onClick={onOpenGardenWalk}
            >
              Garden Walk ↗
            </button>
          )}
        </nav>

        <button
          type="button"
          className="nav-menu-btn"
          aria-label="Open chapters menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(true)}
        >
          <Menu size={15} strokeWidth={1.7} />
          <span>Chapters</span>
        </button>
      </header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            className="mobile-drawer"
            role="dialog"
            aria-modal="true"
            aria-label="Chapters menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <button
              type="button"
              className="mobile-drawer-close"
              aria-label="Close chapters menu"
              onClick={() => setMenuOpen(false)}
            >
              <X size={20} strokeWidth={1.6} />
            </button>

            {CHAPTERS.map((ch, idx) => (
              <motion.button
                key={ch.id}
                type="button"
                className={`mobile-drawer-link${activeSection === ch.id ? ' active' : ''}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ delay: idx * 0.045, duration: 0.35 }}
                onClick={() => handleJump(ch.id)}
              >
                <span>{ch.num}</span>
                {ch.label}
              </motion.button>
            ))}
            {onOpenGardenWalk && (
              <motion.button
                type="button"
                className="mobile-drawer-link"
                style={{ color: '#E8B8C9', marginTop: '0.5rem' }}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 8 }}
                transition={{ delay: 0.36, duration: 0.35 }}
                onClick={() => {
                  setMenuOpen(false);
                  onOpenGardenWalk();
                }}
              >
                <span>✨</span>
                Garden Walk
              </motion.button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
