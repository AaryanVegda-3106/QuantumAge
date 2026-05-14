import { motion } from 'framer-motion';
import { AnimatePresence } from 'framer-motion';
import DoubleSlit from './DoubleSlit';
import { useState } from 'react';
import { Eye, EyeOff } from 'lucide-react';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } },
};
const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.18, delayChildren: 0.1 } },
};

export default function QuantumFoundation() {
  return (
    <section id="section-2" className="section relative" style={{ borderTop: '1px solid var(--glass-border)' }}>
      <div className="container mx-auto">
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.05 }}>

          <motion.h2 variants={fadeUp} className="text-gradient" style={{ textAlign: 'center', marginBottom: '1rem' }}>
            The Quantum Foundation
          </motion.h2>
          <motion.p variants={fadeUp} style={{ textAlign: 'center', marginBottom: '3rem', marginLeft: 'auto', marginRight: 'auto' }}>
            Before understanding quantum computers, you need to witness the bizarre rules of the quantum world for yourself.
          </motion.p>

          {/* Concepts grid */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', marginBottom: '4rem' }}>

            <motion.div variants={fadeUp}>
              <h3 style={{ color: 'var(--accent-blue)' }}>Wave-Particle Duality</h3>
              <p>
                In the famous <strong>Double-Slit Experiment</strong>, firing electrons through two slits without observing them produces an interference wave pattern. This proves that solid matter can travel as a wave, existing in multiple places at once.
              </p>
            </motion.div>

            <motion.div variants={fadeUp}>
              <h3 style={{ color: 'var(--accent-purple)' }}>The Illusion of Observation</h3>
              <p>
                The moment a detector is placed to observe which slit the particle passes through, the wave pattern vanishes. The electron acts like a solid object, creating two distinct bands. <em>Observation alters reality.</em>
              </p>
            </motion.div>

            <motion.div variants={fadeUp}>
              <h3>Quantum Decoherence</h3>
              <p>
                This "wave function collapse" is NOT caused by consciousness. It is caused by <strong>quantum decoherence</strong>—when the particle physically interacts with environmental particles, their wave frequencies fall out of sync, forcing the particle into a definite state.
              </p>
            </motion.div>

          </div>

          {/* Interactive Experiment — full width */}
          <motion.div variants={fadeUp}>
            <div className="glass-panel" style={{ padding: '2rem' }}>
              <DoubleSlit />
            </div>
          </motion.div>

        </motion.div>
      </div>
    </section>
  );
}
