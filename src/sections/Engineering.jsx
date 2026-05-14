import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.18, delayChildren: 0.1 } },
};

export default function Engineering() {
  const [timeLeft, setTimeLeft] = useState(100);

  useEffect(() => {
    let interval;
    const startTimer = () => {
      setTimeLeft(100);
      interval = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 0) {
            clearInterval(interval);
            setTimeout(startTimer, 2000);
            return 0;
          }
          return prev - 1;
        });
      }, 20);
    };
    startTimer();
    return () => clearInterval(interval);
  }, []);

  return (
    <section id="section-4" className="section relative" style={{ borderTop: '1px solid var(--glass-border)' }}>
      <div className="container mx-auto">
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }}>
          <motion.h2 variants={fadeUp} className="text-gradient" style={{ textAlign: 'center', marginBottom: '3rem' }}>The Ultimate Engineering Challenge</motion.h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem', alignItems: 'start' }}>
            <motion.div variants={fadeUp}>
              <h3>Fragility and Extreme Cold</h3>
              <p>Qubits are extraordinarily fragile. The slightest heat, vibration, or electromagnetic interference causes decoherence, destroying the quantum state.</p>
              <p>To counter this, quantum processors must be housed inside massive "golden chandeliers" called <strong>dilution refrigerators</strong>, cooled to <strong>absolute zero (−273°C)</strong>, which is colder than deep space.</p>
              <h3 style={{ marginTop: '2rem' }}>The Race Against Coherence Time</h3>
              <p>Even at absolute zero, qubits maintain their quantum state for an extremely brief time. Google's Willow chip has a coherence time of just <strong>100 microseconds</strong> (0.0001 seconds).</p>
              <div style={{ background: 'var(--bg-secondary)', border: '1px solid var(--accent-purple)', borderRadius: '0.5rem', padding: '1.5rem', marginBottom: '2rem', textAlign: 'center', boxShadow: '0 0 20px var(--accent-glow)' }}>
                <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--accent-purple)', marginBottom: '0.5rem' }}>Google Willow Coherence Timer</div>
                <div style={{ fontFamily: 'monospace', fontSize: '2.25rem', color: 'var(--accent-blue)', fontWeight: 700 }}>
                  {timeLeft.toString().padStart(3, '0')} <span style={{ fontSize: '1.25rem' }}>µs</span>
                </div>
                <div style={{ width: '100%', background: '#1F2937', height: '0.5rem', borderRadius: '9999px', marginTop: '1rem', overflow: 'hidden' }}>
                  <motion.div style={{ height: '100%', background: 'var(--accent-blue)', borderRadius: '9999px' }} animate={{ width: `${timeLeft}%` }} transition={{ duration: 0.02 }} />
                </div>
              </div>
              <h3 style={{ marginTop: '2rem' }}>Quantum Error Correction (QEC)</h3>
              <p>Scientists use <strong>Quantum Error Correction</strong>: a single "logical qubit" is surrounded by multiple "helper qubits" that monitor and correct errors in real time, without directly measuring the logical qubit's state.</p>
              <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', fontStyle: 'italic', borderLeft: '2px solid var(--accent-blue)', paddingLeft: '1rem' }}>Think of it like a relay race: if a runner stumbles, a teammate instantly compensates to keep the baton moving forward.</p>
            </motion.div>

            <motion.div variants={fadeUp} className="glass-panel" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
              <div style={{ width: '100%', textAlign: 'center' }}>
                <h4 style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>Logical Qubit Array</h4>
                <div style={{ position: 'relative', width: '100%', maxWidth: '20rem', margin: '0 auto', aspectRatio: '1/1', background: '#000', borderRadius: '9999px', border: '1px solid var(--glass-border)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '2rem' }}>
                  {/* Central qubit */}
                  <motion.div style={{ width: '4rem', height: '4rem', borderRadius: '9999px', background: 'var(--accent-blue)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#000', fontWeight: 700, zIndex: 10, boxShadow: '0 0 30px var(--accent-blue)' }}
                    animate={{ scale: [1, 1.06, 1] }} transition={{ duration: 2, repeat: Infinity }}
                  >Data</motion.div>
                  {/* Helper qubits */}
                  {[0,1,2,3,4,5].map(i => (
                    <motion.div key={i}
                      style={{ position: 'absolute', top: '50%', left: '50%', width: '2rem', height: '2rem', marginTop: '-1rem', marginLeft: '-1rem', borderRadius: '9999px', background: 'rgba(178,0,255,0.8)', border: '1px solid var(--accent-purple)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '0.7rem', fontWeight: 700 }}
                      animate={{ x: Math.cos((i * Math.PI) / 3) * 90, y: Math.sin((i * Math.PI) / 3) * 90, rotate: 360 }}
                      transition={{ rotate: { duration: 10, repeat: Infinity, ease: 'linear' } }}
                    >E</motion.div>
                  ))}
                  <svg style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', color: 'var(--accent-purple)', opacity: 0.3 }} viewBox="-150 -150 300 300">
                    <circle cx="0" cy="0" r="90" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="5,5" />
                  </svg>
                  <div style={{ position: 'absolute', bottom: '-2rem', width: '100%', textAlign: 'center', fontSize: '0.7rem', color: 'var(--accent-purple)' }}>Helper Qubits correcting errors in real-time</div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
