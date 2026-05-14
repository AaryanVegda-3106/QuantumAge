import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ── Shared pixel style tokens ────────────────────────────────────
const PX = {
  panel: {
    background: '#0a0a0a',
    border: '1px solid rgba(255,255,255,0.12)',
    borderRadius: '4px',
    padding: '1.5rem',
    fontFamily: "'Courier New', monospace",
  },
  label: {
    fontSize: '0.65rem',
    fontFamily: "'Courier New', monospace",
    textTransform: 'uppercase',
    letterSpacing: '0.12em',
    color: '#666',
  },
  tag: (active) => ({
    fontFamily: "'Courier New', monospace",
    fontSize: '0.7rem',
    padding: '0.2rem 0.6rem',
    border: `1px solid ${active ? '#fff' : '#333'}`,
    borderRadius: '2px',
    color: active ? '#fff' : '#555',
    background: active ? 'rgba(255,255,255,0.08)' : 'transparent',
    cursor: 'pointer',
    letterSpacing: '0.08em',
    transition: 'all 0.15s',
  }),
};

const fadeUp = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] } },
};
const stagger = { hidden: {}, show: { transition: { staggerChildren: 0.14, delayChildren: 0.05 } } };

// ── 1. Bits vs Qubits ────────────────────────────────────────────
function BitsVsQubits() {
  const [bitVal, setBitVal] = useState(1);
  const [qubitAngle, setQubitAngle] = useState(45);
  useEffect(() => {
    const t = setInterval(() => {
      setBitVal(v => v === 0 ? 1 : 0);
      setQubitAngle(a => (a + 7) % 360);
    }, 800);
    return () => clearInterval(t);
  }, []);

  const r = 38;
  const qx = 50 + r * Math.sin((qubitAngle * Math.PI) / 180);
  const qy = 50 - r * Math.cos((qubitAngle * Math.PI) / 180);

  return (
    <motion.div variants={fadeUp} style={{ ...PX.panel, display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
      <div style={{ ...PX.label, color: '#fff', fontSize: '0.75rem' }}>[ 01 ] Bits vs. Qubits</div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>

        {/* Classical bit */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ ...PX.label }}>Classical Bit</div>
          <div style={{ width: '72px', height: '72px', border: '1px solid #333', background: '#111', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2rem', fontFamily: 'monospace', color: '#fff', borderRadius: '2px', boxShadow: bitVal ? 'inset 0 0 20px rgba(255,255,255,0.05)' : 'none' }}>
            <motion.span animate={{ opacity: [1, 0.2, 1] }} transition={{ duration: 0.8, repeat: Infinity }}>{bitVal}</motion.span>
          </div>
          <div style={{ ...PX.label, textAlign: 'center', lineHeight: 1.6 }}>Strictly<br />0 or 1</div>
        </div>

        {/* Qubit */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
          <div style={{ ...PX.label, color: '#ccc' }}>Qubit</div>
          <svg width="72" height="72" viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="40" fill="none" stroke="#333" strokeWidth="1.5" />
            <line x1="50" y1="10" x2="50" y2="90" stroke="#222" strokeWidth="1" />
            <line x1="10" y1="50" x2="90" y2="50" stroke="#222" strokeWidth="1" />
            <circle cx="50" cy="10" r="3" fill="#555" />
            <circle cx="50" cy="90" r="3" fill="#555" />
            {/* Bloch vector */}
            <motion.line
              x1="50" y1="50" x2={qx} y2={qy}
              stroke="#fff" strokeWidth="2"
              animate={{ x2: qx, y2: qy }}
              transition={{ duration: 0.08 }}
            />
            <motion.circle cx={qx} cy={qy} r="5" fill="#fff"
              animate={{ cx: qx, cy: qy }}
              transition={{ duration: 0.08 }}
            />
            {/* Equator arc */}
            <ellipse cx="50" cy="50" rx="40" ry="12" fill="none" stroke="#222" strokeWidth="1" strokeDasharray="3,3" />
          </svg>
          <div style={{ ...PX.label, textAlign: 'center', lineHeight: 1.6, color: '#aaa' }}>Both states<br />simultaneously</div>
        </div>
      </div>
      <p style={{ fontSize: '0.8rem', color: '#888', lineHeight: 1.7, fontFamily: "'Courier New', monospace", borderTop: '1px solid #1a1a1a', paddingTop: '1rem' }}>
        A classical bit is a strict binary switch. A <span style={{ color: '#fff' }}>qubit</span> exists on a quantum sphere (Bloch sphere) — it can be any combination of 0 and 1 until measured.
      </p>
    </motion.div>
  );
}

// ── 2. Maze Analogy ──────────────────────────────────────────────
const GRID = 6;
// Classical path through a 6x6 maze (pre-defined route)
const CLASSICAL_PATH = [0, 1, 2, 3, 4, 5, 11, 17, 16, 15, 21, 27, 33, 32, 31, 30, 35];
// Dead ends (cells classical tries but backtracks from)
const DEAD_ENDS = [6, 7, 8, 10, 14, 20, 22, 23, 28, 29, 34];

function MazeCell({ index, mode, classicalStep, classicalPath, deadEnds }) {
  const isExit = index === GRID * GRID - 1; // bottom-right
  const isStart = index === 0;
  const pathIdx = classicalPath.indexOf(index);
  const isOnPath = pathIdx !== -1 && pathIdx <= classicalStep;
  const isDeadEnd = deadEnds.includes(index) && mode === 'classical' && classicalStep > 8;
  const isQuantum = mode === 'quantum';

  let bg = '#0d0d0d';
  let border = '#1a1a1a';
  let glow = 'none';

  if (isStart) { bg = '#1a1a1a'; border = '#333'; }
  if (isExit) { bg = isQuantum || (isOnPath && classicalStep >= classicalPath.length - 1) ? 'rgba(255,255,255,0.15)' : '#0d0d0d'; border = '#fff'; }
  if (isQuantum) { bg = `rgba(255,255,255,${0.04 + (index % 7) * 0.01})`; border = 'rgba(255,255,255,0.15)'; glow = '0 0 4px rgba(255,255,255,0.1)'; }
  if (isOnPath && !isQuantum) { bg = '#fff'; border = '#fff'; glow = '0 0 6px rgba(255,255,255,0.4)'; }
  if (isDeadEnd) { bg = '#1a0000'; border = '#3a1010'; }

  return (
    <motion.div
      animate={{ background: bg, borderColor: border, boxShadow: glow }}
      transition={{ duration: isQuantum ? 0.05 + (index % GRID) * 0.04 : 0.2 }}
      style={{ border: `1px solid`, borderRadius: '1px', aspectRatio: '1', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '8px', fontFamily: 'monospace', color: '#fff' }}
    >
      {isStart && !isOnPath && <span style={{ opacity: 0.4 }}>S</span>}
      {isExit && <span style={{ opacity: isQuantum || isOnPath ? 1 : 0.3 }}>E</span>}
    </motion.div>
  );
}

function MazeDemo() {
  const [mode, setMode] = useState('classical');
  const [classicalStep, setClassicalStep] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const intervalRef = useRef(null);

  const startClassical = () => {
    setMode('classical');
    setClassicalStep(0);
    setIsRunning(true);
    clearInterval(intervalRef.current);
    let step = 0;
    intervalRef.current = setInterval(() => {
      step++;
      setClassicalStep(step);
      if (step >= CLASSICAL_PATH.length + DEAD_ENDS.length) {
        clearInterval(intervalRef.current);
        setIsRunning(false);
      }
    }, 200);
  };

  const startQuantum = () => {
    setMode('quantum');
    setClassicalStep(0);
    setIsRunning(false);
    clearInterval(intervalRef.current);
  };

  const reset = () => {
    clearInterval(intervalRef.current);
    setMode('classical');
    setClassicalStep(0);
    setIsRunning(false);
  };

  useEffect(() => () => clearInterval(intervalRef.current), []);

  const stepsToExit = mode === 'quantum' ? 1 : Math.max(0, Math.min(classicalStep, CLASSICAL_PATH.length));
  const totalCells = GRID * GRID;
  const classicalPct = Math.round((classicalStep / (CLASSICAL_PATH.length + DEAD_ENDS.length)) * 100);

  return (
    <motion.div variants={fadeUp} style={{ ...PX.panel }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div style={{ ...PX.label, color: '#fff', fontSize: '0.75rem' }}>[ 02 ] Superposition: Maze Analogy</div>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
          <button onClick={startClassical} disabled={isRunning} style={{ ...PX.tag(mode === 'classical'), opacity: isRunning ? 0.5 : 1 }}>▶ Classical</button>
          <button onClick={startQuantum} style={PX.tag(mode === 'quantum')}>⚛ Quantum</button>
          <button onClick={reset} style={PX.tag(false)}>↺</button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', alignItems: 'start' }}>
        {/* Grid */}
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: `repeat(${GRID}, 1fr)`, gap: '2px', background: '#050505', padding: '6px', border: '1px solid #1a1a1a', borderRadius: '2px' }}>
            {Array.from({ length: totalCells }).map((_, i) => (
              <MazeCell key={i} index={i} mode={mode} classicalStep={classicalStep} classicalPath={CLASSICAL_PATH} deadEnds={DEAD_ENDS} />
            ))}
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '0.5rem' }}>
            <span style={{ ...PX.label }}>START [0,0]</span>
            <span style={{ ...PX.label }}>EXIT [5,5]</span>
          </div>
        </div>

        {/* Status panel */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.875rem' }}>
          <div style={{ background: '#080808', border: '1px solid #1a1a1a', borderRadius: '2px', padding: '0.875rem', fontFamily: 'monospace' }}>
            <div style={{ ...PX.label, marginBottom: '0.5rem' }}>// STATUS</div>
            <div style={{ fontSize: '0.75rem', color: mode === 'classical' ? '#bbb' : '#fff', lineHeight: 2 }}>
              {mode === 'classical' ? (
                <>
                  <div style={{ color: '#555' }}>MODE: CLASSICAL</div>
                  <div>PATHS_TESTED: <span style={{ color: '#fff' }}>{Math.min(classicalStep, CLASSICAL_PATH.length)}</span></div>
                  <div>DEAD_ENDS: <span style={{ color: '#622' }}>{isRunning || classicalStep > 0 ? Math.min(Math.max(0, classicalStep - CLASSICAL_PATH.length + 3), DEAD_ENDS.length) : 0}</span></div>
                  <div>PROGRESS: <span style={{ color: '#fff' }}>{classicalPct}%</span></div>
                  <div style={{ marginTop: '0.25rem', color: classicalStep >= CLASSICAL_PATH.length - 1 ? '#8f8' : '#888' }}>
                    {classicalStep === 0 ? 'WAITING...' : isRunning ? 'SEARCHING...' : 'EXIT FOUND ✓'}
                  </div>
                </>
              ) : (
                <>
                  <div style={{ color: '#fff' }}>MODE: QUANTUM</div>
                  <div>PATHS_TESTED: <span style={{ color: '#fff' }}>ALL ({totalCells})</span></div>
                  <div>SUPERPOSITION: <span style={{ color: '#aaa' }}>ACTIVE</span></div>
                  <div>STEPS_TO_EXIT: <span style={{ color: '#fff' }}>1</span></div>
                  <div style={{ marginTop: '0.25rem', color: '#8f8' }}>EXIT FOUND ✓ INSTANTLY</div>
                </>
              )}
            </div>
          </div>

          <div style={{ fontSize: '0.75rem', color: '#555', fontFamily: 'monospace', lineHeight: 1.7 }}>
            {mode === 'classical'
              ? '→ Classical explores one path at a time — hits dead ends, backtracks, retries.'
              : '→ Quantum superposition explores every path simultaneously. The exit is found in a single step.'}
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// ── 3. Entanglement Demo ─────────────────────────────────────────
const ENTANGLED_PAIRS = { '↑': '↓', '↓': '↑', '?': '?' };

function QubitDisplay({ label, value, measuring, onMeasure, disabled }) {
  const isDetermined = value !== '?';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.75rem' }}>
      <div style={{ ...PX.label, color: isDetermined ? '#fff' : '#555' }}>QUBIT {label}</div>
      <motion.div
        onClick={!disabled && !isDetermined ? onMeasure : undefined}
        style={{
          width: '80px', height: '80px', border: `2px solid ${isDetermined ? '#fff' : '#333'}`,
          borderRadius: '2px', display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '2rem', fontFamily: 'monospace', color: '#fff',
          background: isDetermined ? 'rgba(255,255,255,0.06)' : '#080808',
          cursor: (!disabled && !isDetermined) ? 'pointer' : 'default',
          position: 'relative', overflow: 'hidden',
          boxShadow: isDetermined ? '0 0 20px rgba(255,255,255,0.15)' : 'none',
        }}
        animate={measuring ? { borderColor: ['#333', '#fff', '#333'] } : {}}
        transition={{ duration: 0.3, repeat: measuring ? 3 : 0 }}
        whileHover={!disabled && !isDetermined ? { borderColor: '#888', background: '#0f0f0f' } : {}}
      >
        {!isDetermined && (
          <motion.div
            style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', color: '#333' }}
            animate={{ opacity: [0.3, 1, 0.3], scale: [0.9, 1.05, 0.9] }}
            transition={{ duration: 1, repeat: Infinity }}
          >↑↓</motion.div>
        )}
        {isDetermined && <span>{value}</span>}
      </motion.div>
      {!isDetermined && !disabled && (
        <div style={{ ...PX.label, color: '#555', textAlign: 'center', lineHeight: 1.6 }}>
          Click to<br />measure
        </div>
      )}
      {isDetermined && (
        <div style={{ ...PX.label, color: '#888' }}>{value === '↑' ? 'SPIN UP' : 'SPIN DOWN'}</div>
      )}
    </div>
  );
}

function EntanglementDemo() {
  const [qubitA, setQubitA] = useState('?');
  const [qubitB, setQubitB] = useState('?');
  const [measuring, setMeasuring] = useState(false);
  const [pulseLink, setPulseLink] = useState(false);
  const [measureTime, setMeasureTime] = useState(null);
  const [history, setHistory] = useState([]);

  const measure = (qubit) => {
    if (measuring || qubitA !== '?' ) return;
    setMeasuring(true);
    const t0 = performance.now();

    setTimeout(() => {
      const spin = Math.random() < 0.5 ? '↑' : '↓';
      const partner = ENTANGLED_PAIRS[spin];
      if (qubit === 'A') {
        setQubitA(spin);
        setPulseLink(true);
        setTimeout(() => {
          setQubitB(partner);
          const elapsed = performance.now() - t0;
          setMeasureTime(Math.round(elapsed));
          setMeasuring(false);
          setPulseLink(false);
          setHistory(h => [...h.slice(-4), { a: spin, b: partner }]);
        }, 350);
      }
    }, 400);
  };

  const reset = () => {
    setQubitA('?'); setQubitB('?');
    setMeasuring(false); setPulseLink(false); setMeasureTime(null);
  };

  return (
    <motion.div variants={fadeUp} style={{ ...PX.panel }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', flexWrap: 'wrap', gap: '0.5rem' }}>
        <div style={{ ...PX.label, color: '#fff', fontSize: '0.75rem' }}>[ 03 ] Quantum Entanglement — Interactive</div>
        <button onClick={reset} style={PX.tag(false)}>↺ Reset</button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'start' }}>

        {/* Demo */}
        <div>
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0', background: '#050505', border: '1px solid #111', borderRadius: '2px', padding: '1.5rem 1rem' }}>
            <QubitDisplay label="A" value={qubitA} measuring={measuring} onMeasure={() => measure('A')} disabled={qubitA !== '?'} />

            {/* Link */}
            <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.35rem', padding: '0 0.5rem' }}>
              <div style={{ ...PX.label, marginBottom: '0.25rem' }}>ENTANGLED</div>
              <div style={{ position: 'relative', width: '100%', height: '12px', display: 'flex', alignItems: 'center' }}>
                <div style={{ width: '100%', height: '1px', background: '#222' }} />
                <AnimatePresence>
                  {pulseLink && (
                    <motion.div
                      style={{ position: 'absolute', left: 0, top: '50%', transform: 'translateY(-50%)', width: '12px', height: '12px', borderRadius: '1px', background: '#fff' }}
                      initial={{ x: 0, opacity: 1 }}
                      animate={{ x: '100%', opacity: 0 }}
                      exit={{}}
                      transition={{ duration: 0.32, ease: 'linear' }}
                    />
                  )}
                </AnimatePresence>
              </div>
              {measureTime && (
                <div style={{ ...PX.label, color: '#8f8', textAlign: 'center', lineHeight: 1.8 }}>
                  Δt = 0 ms<br />Instantaneous
                </div>
              )}
            </div>

            <QubitDisplay label="B" value={qubitB} measuring={false} onMeasure={null} disabled={true} />
          </div>

          {/* Instruction */}
          <div style={{ marginTop: '0.75rem', padding: '0.6rem 0.875rem', background: '#060606', border: '1px solid #1a1a1a', borderRadius: '2px' }}>
            <div style={{ fontSize: '0.75rem', fontFamily: 'monospace', color: '#555', lineHeight: 1.7 }}>
              {qubitA === '?' ? '> Click Qubit A to measure it. Watch B collapse instantly.' : `> Qubit A collapsed to ${qubitA}. Qubit B instantly became ${qubitB} — no signal sent.`}
            </div>
          </div>
        </div>

        {/* Info + history */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div style={{ background: '#060606', border: '1px solid #111', borderRadius: '2px', padding: '1rem' }}>
            <div style={{ ...PX.label, marginBottom: '0.75rem' }}>// WHAT IS ENTANGLEMENT?</div>
            <p style={{ fontSize: '0.78rem', color: '#777', lineHeight: 1.8, fontFamily: 'monospace' }}>
              When two qubits are entangled, measuring one <span style={{ color: '#ccc' }}>instantly</span> determines the state of its partner — no matter how far apart they are.<br /><br />
              Einstein called it <span style={{ color: '#fff' }}>"spooky action at a distance"</span>. It is the foundation of quantum teleportation and quantum cryptography.
            </p>
          </div>

          {history.length > 0 && (
            <div style={{ background: '#060606', border: '1px solid #111', borderRadius: '2px', padding: '1rem' }}>
              <div style={{ ...PX.label, marginBottom: '0.75rem' }}>// MEASUREMENT LOG</div>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                {history.map((h, i) => (
                  <div key={i} style={{ display: 'flex', gap: '1rem', fontSize: '0.72rem', fontFamily: 'monospace', color: '#555' }}>
                    <span>#{i + 1}</span>
                    <span>A={h.a}</span>
                    <span>B={h.b}</span>
                    <span style={{ color: '#333' }}>always opposite</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}

// ── Main Export ──────────────────────────────────────────────────
export default function HowItWorks() {
  return (
    <section id="section-3" className="section relative" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
      {/* Pixel grid background */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(255,255,255,0.015) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.015) 1px, transparent 1px)', backgroundSize: '32px 32px', pointerEvents: 'none', zIndex: 0 }} />

      <div className="container mx-auto" style={{ position: 'relative', zIndex: 1 }}>
        <motion.div variants={stagger} initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.05 }}>

          <motion.div variants={fadeUp} style={{ textAlign: 'center', marginBottom: '3rem' }}>
            <div style={{ fontFamily: "'Courier New', monospace", fontSize: '0.7rem', color: '#555', letterSpacing: '0.2em', marginBottom: '0.75rem' }}>// SECTION_03</div>
            <h2 style={{ fontFamily: "'Courier New', monospace", fontSize: 'clamp(1.6rem, 4vw, 2.75rem)', fontWeight: 700, color: '#fff', letterSpacing: '-0.01em' }}>
              How Quantum<br />Computers Work
            </h2>
          </motion.div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem' }}>
              <BitsVsQubits />
              <motion.div variants={fadeUp} style={{ ...PX.panel, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ fontFamily: "'Courier New', monospace", fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.12em', color: '#fff' }}>[ 00 ] Why Quantum?</div>
                <p style={{ fontSize: '0.8rem', color: '#777', fontFamily: 'monospace', lineHeight: 1.8 }}>
                  Classical computers process problems <span style={{ color: '#ccc' }}>sequentially</span>. For an N-bit problem, they try up to 2ᴺ possibilities one by one.<br /><br />
                  A quantum computer with N qubits holds <span style={{ color: '#fff' }}>all 2ᴺ states simultaneously</span> in superposition, evaluating every possibility in parallel.
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', marginTop: 'auto' }}>
                  {[['Classical', '300 qubits', '2³⁰⁰ steps'], ['Quantum', '300 qubits', '1 step']].map(([type, q, steps]) => (
                    <div key={type} style={{ background: '#070707', border: '1px solid #1a1a1a', borderRadius: '2px', padding: '0.75rem' }}>
                      <div style={{ fontFamily: 'monospace', fontSize: '0.65rem', color: '#444', marginBottom: '0.35rem' }}>{type}</div>
                      <div style={{ fontFamily: 'monospace', fontSize: '0.75rem', color: type === 'Quantum' ? '#fff' : '#555' }}>{q}</div>
                      <div style={{ fontFamily: 'monospace', fontSize: '0.65rem', color: type === 'Quantum' ? '#8f8' : '#622' }}>{steps}</div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>

            <MazeDemo />
            <EntanglementDemo />
          </div>

        </motion.div>
      </div>
    </section>
  );
}
