import { motion } from 'framer-motion';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] } },
};

const stagger = {
  hidden: {},
  show: { transition: { staggerChildren: 0.15, delayChildren: 0.1 } },
};

export default function Evolution() {
  return (
    <section id="section-1" className="section relative" style={{ borderTop: '1px solid var(--glass-border)' }}>
      <div className="container mx-auto">
        <motion.div
          variants={stagger}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.1 }}
        >
          <motion.h2 variants={fadeUp} className="text-gradient">
            The Evolution of Computing
          </motion.h2>

          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
              gap: '3rem',
              alignItems: 'start',
              marginTop: '3rem',
            }}
          >
            {/* Text column */}
            <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.1 }}>
              <motion.div variants={fadeUp}>
                <h3>The Dawn of Calculation</h3>
                <p>
                  Before microchips, there was bronze. The <strong>Antikythera mechanism</strong> (~100 BCE), an ancient Greek hand-held device, used complex interlocking gears to predict astronomical positions. It stands as humanity's first known attempt to automate calculation.
                </p>
              </motion.div>

              <motion.div variants={fadeUp}>
                <h3 style={{ marginTop: '2rem' }}>Mechanical to Electronic</h3>
                <p>
                  In the 1800s, Charles Babbage envisioned the <strong>Analytical Engine</strong>, the first programmable computer concept using punch cards. By the 1940s, we transitioned to electronic computers powered by vacuum tubes—massive, hot, and incredibly fragile machines.
                </p>
              </motion.div>

              <motion.div variants={fadeUp}>
                <h3 style={{ marginTop: '2rem' }}>The Silicon Revolution</h3>
                <p>
                  The invention of silicon transistors and microprocessors shrank computers from room-sized behemoths to the hand-held devices of today, driving an exponential surge in processing power known as Moore's Law.
                </p>
              </motion.div>
            </motion.div>

            {/* Interactive panel */}
            <motion.div variants={fadeUp}>
              <div className="glass-panel" style={{ overflow: 'hidden' }}>
                <h3 style={{ textAlign: 'center', color: 'var(--accent-blue)', marginBottom: '1.5rem' }}>
                  The Physical Limit
                </h3>
                <p style={{ textAlign: 'center', marginBottom: '2rem' }}>
                  Modern transistors are now as small as <strong>3 nanometers</strong>—approximately 20 atoms thick. At this scale, the classical rules of physics break down.
                </p>

                {/* Electron tunneling animation */}
                <div
                  style={{
                    position: 'relative',
                    width: '100%',
                    height: '11rem',
                    background: 'var(--bg-primary)',
                    borderRadius: '0.5rem',
                    border: '1px solid var(--glass-border)',
                    overflow: 'hidden',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  {/* Barrier */}
                  <div
                    style={{
                      position: 'absolute',
                      width: '0.5rem',
                      height: '8rem',
                      background: 'var(--text-secondary)',
                      opacity: 0.3,
                      borderRadius: '9999px',
                    }}
                  />
                  {/* Electron */}
                  <motion.div
                    style={{
                      width: '0.75rem',
                      height: '0.75rem',
                      borderRadius: '9999px',
                      background: 'var(--accent-blue)',
                      boxShadow: '0 0 10px var(--accent-blue)',
                    }}
                    animate={{
                      x: [-120, -24, 24, 120],
                      opacity: [1, 1, 0.5, 1],
                      filter: ['blur(0px)', 'blur(0px)', 'blur(4px)', 'blur(0px)'],
                    }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'linear' }}
                  />
                  <div
                    style={{
                      position: 'absolute',
                      bottom: '0.75rem',
                      left: 0,
                      right: 0,
                      textAlign: 'center',
                      fontFamily: 'monospace',
                      fontSize: '0.7rem',
                      color: 'var(--accent-purple)',
                    }}
                  >
                    ⚠ QUANTUM TUNNELING DETECTED
                  </div>
                </div>

                <p style={{ textAlign: 'center', marginTop: '1.5rem', fontSize: '0.875rem' }}>
                  Electrons teleport across barriers through <strong>quantum tunneling</strong>, causing fatal computational errors. This is the wall classical computing has hit.
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
