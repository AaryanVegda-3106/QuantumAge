import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.2, delayChildren: 0.1 } },
};

const cards = [
  {
    title: 'Medical Miracles',
    color: 'var(--accent-blue)',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--accent-blue)" strokeWidth="1.5">
        <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
      </svg>
    ),
    text: (
      <>
        Quantum computers will simulate protein folding and molecular interactions at scales impossible for classical machines, unlocking cures for incurable diseases and potentially extending human lifespan to <strong>150–200 years</strong>.
      </>
    ),
  },
  {
    title: 'Space & Alien Life',
    color: 'var(--accent-purple)',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--accent-purple)" strokeWidth="1.5">
        <circle cx="12" cy="12" r="10" /><path d="M12 2a15 15 0 0 1 0 20M2 12h20" />
      </svg>
    ),
    text: (
      <>
        They can simultaneously process <strong>billions of radio frequencies</strong> from space, filtering cosmic noise to identify signals from intelligent extraterrestrial life—beyond the reach of any classical system.
      </>
    ),
  },
  {
    title: 'The AI Synergy',
    color: '#ffffff',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="1.5">
        <rect x="2" y="2" width="20" height="20" rx="3" /><path d="M8 12h8M12 8v8" />
      </svg>
    ),
    text: (
      <>
        The most profound implication: pairing quantum speed with <strong>Artificial Intelligence</strong> creates a self-reinforcing loop. AI accelerates quantum research; quantum hardware accelerates AI. A rate of progress previously unimaginable.
      </>
    ),
  },
];

export default function Future() {
  return (
    <section id="section-5" className="section relative" style={{ borderTop: '1px solid var(--glass-border)', paddingBottom: '6rem' }}>
      <div className="container mx-auto" style={{ position: 'relative', zIndex: 10 }}>
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }}>
          <motion.h2 variants={fadeUp} className="text-gradient" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            A Future Reimagined
          </motion.h2>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
            {cards.map(({ title, color, icon, text }) => (
              <motion.div
                key={title}
                variants={fadeUp}
                className="glass-panel"
                style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}
                whileHover={{ y: -6, boxShadow: `0 20px 40px rgba(0,0,0,0.3)` }}
                transition={{ type: 'spring', stiffness: 300, damping: 22 }}
                data-hover="true"
              >
                {/* Icon ring */}
                <div style={{ position: 'relative', width: '4.5rem', height: '4.5rem', borderRadius: '9999px', border: `1px solid ${color}`, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                  <motion.div
                    style={{ position: 'absolute', inset: 0, borderRadius: '9999px', border: `2px solid ${color}`, borderTopColor: 'transparent' }}
                    animate={{ rotate: 360 }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                  />
                  {icon}
                </div>
                <h3 style={{ fontSize: '1.25rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>{title}</h3>
                <p style={{ fontSize: '0.9rem', lineHeight: 1.7, marginBottom: 0 }}>{text}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Ambient background rings */}
      <div style={{ position: 'absolute', inset: 0, zIndex: 0, opacity: 0.15, pointerEvents: 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
        <motion.div style={{ width: '700px', height: '700px', border: '1px dashed var(--accent-purple)', borderRadius: '9999px' }}
          animate={{ rotate: 360 }} transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div style={{ position: 'absolute', width: '500px', height: '500px', border: '1px dotted var(--accent-blue)', borderRadius: '9999px' }}
          animate={{ rotate: -360 }} transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
        />
      </div>
    </section>
  );
}
