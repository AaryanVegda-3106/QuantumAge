import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ThemeToggle from './ThemeToggle';

const NAV_ITEMS = [
  { id: 'section-1', label: 'Evolution' },
  { id: 'section-2', label: 'Foundation' },
  { id: 'section-3', label: 'How It Works' },
  { id: 'section-4', label: 'Engineering' },
  { id: 'section-5', label: 'Future' },
];

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('');
  const [scrolled, setScrolled] = useState(false);
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });
  const navRef = useRef(null);
  const buttonRefs = useRef({});

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 60);

      let current = '';
      NAV_ITEMS.forEach(({ id }) => {
        const el = document.getElementById(id);
        if (el) {
          const top = el.getBoundingClientRect().top + window.pageYOffset;
          if (window.pageYOffset >= top - window.innerHeight / 2.5) {
            current = id;
          }
        }
      });
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // run once on mount
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Update the sliding indicator position whenever the active section changes
  useEffect(() => {
    const activeBtn = buttonRefs.current[activeSection];
    const nav = navRef.current;
    if (activeBtn && nav) {
      const btnRect = activeBtn.getBoundingClientRect();
      const navRect = nav.getBoundingClientRect();
      setIndicatorStyle({
        left: btnRect.left - navRect.left,
        width: btnRect.width,
      });
    }
  }, [activeSection]);

  const scrollTo = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    // getBoundingClientRect gives position relative to viewport;
    // add window.scrollY to get absolute document position.
    const top = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };

  return (
    <header
      className="navbar-header"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 40,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: scrolled ? '0.75rem 1.5rem' : '1.25rem 1.5rem',
        transition: 'padding 0.3s ease, background 0.3s ease, backdrop-filter 0.3s ease, border-color 0.3s ease',
        background: scrolled ? 'var(--navbar-bg)' : 'transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
        WebkitBackdropFilter: scrolled ? 'blur(16px)' : 'none',
        borderBottom: scrolled ? '1px solid var(--glass-border)' : '1px solid transparent',
      }}
    >
      {/* Logo */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        data-hover="true"
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          fontFamily: 'var(--font-display)',
          fontWeight: 800,
          fontSize: '1.125rem',
          letterSpacing: '-0.01em',
          padding: 0,
          lineHeight: 1,
        }}
      >
        <span className="text-gradient">The Quantum Age</span>
      </button>

      {/* Pill Nav */}
      <nav
        ref={navRef}
        style={{
          position: 'relative',
          display: 'flex',
          alignItems: 'center',
          gap: '0.125rem',
          background: 'var(--glass-bg)',
          border: '1px solid var(--glass-border)',
          borderRadius: '9999px',
          padding: '0.25rem',
        }}
      >
        {/* Sliding active indicator */}
        <AnimatePresence>
          {activeSection && (
            <motion.span
              layoutId="nav-indicator"
              style={{
                position: 'absolute',
                top: '0.25rem',
                height: 'calc(100% - 0.5rem)',
                borderRadius: '9999px',
                background: 'linear-gradient(135deg, var(--accent-blue), var(--accent-purple))',
                opacity: 0.2,
                pointerEvents: 'none',
                left: indicatorStyle.left,
                width: indicatorStyle.width,
              }}
              initial={false}
              animate={{ left: indicatorStyle.left, width: indicatorStyle.width }}
              transition={{ type: 'spring', stiffness: 380, damping: 36 }}
            />
          )}
        </AnimatePresence>

        {NAV_ITEMS.map(({ id, label }) => {
          const isActive = activeSection === id;
          return (
            <button
              key={id}
              ref={(el) => { buttonRefs.current[id] = el; }}
              onClick={() => scrollTo(id)}
              data-hover="true"
              style={{
                position: 'relative',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                fontFamily: 'var(--font-body)',
                fontWeight: isActive ? 600 : 400,
                fontSize: '0.8rem',
                letterSpacing: '0.01em',
                color: isActive ? 'var(--accent-blue)' : 'var(--text-secondary)',
                padding: '0.375rem 0.75rem',
                borderRadius: '9999px',
                transition: 'color 0.2s ease',
                whiteSpace: 'nowrap',
              }}
            >
              {label}
            </button>
          );
        })}
      </nav>

      {/* Theme Toggle */}
      <ThemeToggle />
    </header>
  );
}
