import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

// ── Layout constants ─────────────────────────────────────────────
const VW = 640, VH = 340;
const GUN_X = 36;
const CENTER_Y = VH / 2;       // 170
const BARRIER_X = 220;
const SCREEN_X = 500;
const SLIT1_Y = 110;           // center of top slit
const SLIT2_Y = 230;           // center of bottom slit
const SLIT_HALF = 14;          // half-height of each slit opening

// ── Physics samplers ─────────────────────────────────────────────
// Young's double-slit: I(y) ∝ cos²(π d sinθ / λ) × sinc²(a sinθ / λ)
// Approximated here with tuned parameters to show ~5 clear fringes
function sampleInterference() {
  for (let i = 0; i < 3000; i++) {
    const y = Math.random() * VH;
    const u = (y / VH - 0.5) * 2;            // –1 to +1
    const theta = u * Math.PI * 7;            // controls fringe spacing
    const single = Math.abs(theta) < 1e-6
      ? 1
      : Math.sin(theta / 2.5) / (theta / 2.5);
    const doublet = Math.cos(theta * 0.6);    // double-slit term
    const I = single * single * doublet * doublet;
    if (Math.random() < Math.max(0, I)) return y;
  }
  return CENTER_Y + (Math.random() - 0.5) * 20;
}

function sampleParticle() {
  const slitY = Math.random() < 0.5 ? SLIT1_Y : SLIT2_Y;
  const sigma = 22;
  const u1 = Math.max(1e-9, Math.random());
  const u2 = Math.random();
  const g = Math.sqrt(-2 * Math.log(u1)) * Math.cos(2 * Math.PI * u2);
  return Math.max(3, Math.min(VH - 3, slitY + sigma * g));
}

// ── Wave path through slits (for animation) ──────────────────────
function makeSineWavePath(x1, x2, cy, amp, freq) {
  const steps = 40;
  let d = `M ${x1} ${cy}`;
  for (let i = 1; i <= steps; i++) {
    const t = i / steps;
    const x = x1 + (x2 - x1) * t;
    const y = cy + amp * Math.sin(freq * Math.PI * t);
    d += ` L ${x} ${y}`;
  }
  return d;
}

// ── Flying Electron ───────────────────────────────────────────────
function FlyingElectron({ electron }) {
  const { finalY, observed, observedSlitY } = electron;
  const midY = observed ? observedSlitY : CENTER_Y;
  const color = observed ? '#C040FF' : '#00F0FF';

  return (
    <motion.g>
      {/* Glow */}
      <motion.circle r={7} fill={color} opacity={0.12}
        initial={{ cx: GUN_X + 18, cy: CENTER_Y }}
        animate={{ cx: [GUN_X + 18, BARRIER_X - 5, SCREEN_X], cy: [CENTER_Y, midY, finalY] }}
        transition={{ duration: 1.0, ease: 'easeIn', times: [0, 0.43, 1] }}
      />
      {/* Core */}
      <motion.circle r={3.5} fill={color}
        initial={{ cx: GUN_X + 18, cy: CENTER_Y, opacity: 1 }}
        animate={{ cx: [GUN_X + 18, BARRIER_X - 5, SCREEN_X], cy: [CENTER_Y, midY, finalY], opacity: [1, 1, 0] }}
        transition={{ duration: 1.0, ease: 'easeIn', times: [0, 0.43, 1] }}
        style={{ filter: `drop-shadow(0 0 5px ${color})` }}
      />
    </motion.g>
  );
}

// ── Wave Propagation Visual ───────────────────────────────────────
function WavePropagation() {
  // Animate dash offset to simulate moving waves
  return (
    <>
      {/* Incoming wave from gun to barrier */}
      {[0, 1, 2].map(i => (
        <motion.path
          key={`in-${i}`}
          d={makeSineWavePath(GUN_X + 20, BARRIER_X - 8, CENTER_Y, 8 - i * 2, 3)}
          fill="none"
          stroke="#00F0FF"
          strokeWidth={1.2 - i * 0.3}
          strokeOpacity={0.5 - i * 0.12}
          strokeDasharray="6 4"
          animate={{ strokeDashoffset: [30, 0] }}
          transition={{ duration: 0.7, repeat: Infinity, ease: 'linear', delay: i * 0.1 }}
        />
      ))}
      {/* Outgoing waves from each slit — fan out to screen */}
      {[SLIT1_Y, SLIT2_Y].map((sy, si) => (
        [0, 1, 2, 3].map(i => {
          const amp = (i + 1) * 12;
          return (
            <motion.path
              key={`out-${si}-${i}`}
              d={makeSineWavePath(BARRIER_X + 8, SCREEN_X - 5, sy, amp * (si === 0 ? 1 : -1), 2 + i * 0.5)}
              fill="none"
              stroke="#00F0FF"
              strokeWidth={0.8}
              strokeOpacity={0.18 - i * 0.03}
              strokeDasharray="5 5"
              animate={{ strokeDashoffset: [30, 0] }}
              transition={{ duration: 0.9, repeat: Infinity, ease: 'linear', delay: i * 0.15 }}
            />
          );
        })
      ))}
    </>
  );
}

// ── Main Component ────────────────────────────────────────────────
export default function DoubleSlit() {
  const [dots, setDots] = useState([]);
  const [flying, setFlying] = useState([]);
  const [observed, setObserved] = useState(false);
  const [autoFire, setAutoFire] = useState(false);
  const [count, setCount] = useState(0);

  const idRef = useRef(0);
  const autoIntervalRef = useRef(null);
  // Keep a ref to the latest values so the interval always reads fresh state
  const stateRef = useRef({ observed, dots, count });
  stateRef.current = { observed, dots, count };

  // Core fire function – reads from stateRef so it's always fresh
  const fire = () => {
    const isObs = stateRef.current.observed;
    const finalY = isObs ? sampleParticle() : sampleInterference();
    const observedSlitY = isObs
      ? (finalY < CENTER_Y ? SLIT1_Y : SLIT2_Y)
      : CENTER_Y;
    const id = idRef.current++;

    setFlying(p => [...p, { id, finalY, observed: isObs, observedSlitY }]);
    setCount(c => c + 1);

    setTimeout(() => {
      setFlying(p => p.filter(e => e.id !== id));
      setDots(p => [
        ...p.slice(-600),
        { id, x: SCREEN_X + 4 + Math.random() * 24, y: finalY, obs: isObs },
      ]);
    }, 1020);
  };

  // Auto-fire: plain setInterval, no dependency on stale closures
  const startAuto = () => {
    stopAuto();
    autoIntervalRef.current = setInterval(fire, 230);
  };
  const stopAuto = () => {
    if (autoIntervalRef.current) {
      clearInterval(autoIntervalRef.current);
      autoIntervalRef.current = null;
    }
  };

  const handleAutoToggle = () => {
    if (autoFire) {
      stopAuto();
      setAutoFire(false);
    } else {
      startAuto();
      setAutoFire(true);
    }
  };

  const handleDetectorToggle = () => {
    stopAuto();
    setAutoFire(false);
    setObserved(v => !v);
    setDots([]);
    setCount(0);
    setFlying([]);
  };

  const handleReset = () => {
    stopAuto();
    setAutoFire(false);
    setDots([]);
    setFlying([]);
    setCount(0);
  };

  // Clean up on unmount
  useEffect(() => () => stopAuto(), []);

  // ── Styles ──────────────────────────────────────────────────────
  const btn = (active, activeColor, inactiveColor) => ({
    border: `1px solid ${active ? activeColor : inactiveColor}`,
    borderRadius: '9999px',
    fontFamily: 'var(--font-body)',
    fontWeight: 600,
    fontSize: '0.78rem',
    cursor: 'pointer',
    padding: '0.4rem 1rem',
    transition: 'all 0.2s',
    letterSpacing: '0.02em',
    background: active ? `${activeColor}18` : 'transparent',
    color: active ? activeColor : inactiveColor,
  });

  return (
    <div style={{ width: '100%' }}>
      {/* Header & controls */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.75rem' }}>
        <div>
          <h3 style={{ margin: 0, fontSize: '1.25rem' }}>🔬 Young's Double-Slit Experiment</h3>
          <p style={{ margin: '0.25rem 0 0', fontSize: '0.8rem', color: 'var(--text-secondary)', maxWidth: 'none' }}>
            Fire electrons and watch quantum patterns emerge. Toggle the detector to collapse the wave.
          </p>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <button
            onClick={fire}
            disabled={autoFire}
            style={{ ...btn(!autoFire, '#00F0FF', '#475569'), opacity: autoFire ? 0.35 : 1 }}
          >
            ⚡ Fire
          </button>
          <button onClick={handleAutoToggle} style={btn(autoFire, '#22c55e', '#94a3b8')}>
            {autoFire ? '⏹ Stop' : '▶ Auto'}
          </button>
          <button onClick={handleDetectorToggle} style={btn(observed, '#C040FF', '#00F0FF')}>
            {observed ? '👁 Detector ON' : '🚫 No Detector'}
          </button>
          <button onClick={handleReset} style={btn(false, '#fff', '#475569')}>
            ↺ Reset
          </button>
        </div>
      </div>

      {/* SVG canvas */}
      <div style={{ width: '100%', borderRadius: '0.75rem', overflow: 'hidden', border: '1px solid var(--glass-border)', background: '#020209' }}>
        <svg viewBox={`0 0 ${VW} ${VH}`} style={{ width: '100%', display: 'block' }}>
          <defs>
            <linearGradient id="screenGrad2" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0%" stopColor="#1e2a3a" />
              <stop offset="100%" stopColor="#080c14" />
            </linearGradient>
          </defs>

          {/* Background grid */}
          {Array.from({ length: 10 }).map((_, i) => (
            <line key={`h${i}`} x1={0} y1={(i + 1) * (VH / 11)} x2={VW} y2={(i + 1) * (VH / 11)}
              stroke="#fff" strokeOpacity={0.025} strokeWidth={1} />
          ))}
          {Array.from({ length: 18 }).map((_, i) => (
            <line key={`v${i}`} x1={(i + 1) * (VW / 19)} y1={0} x2={(i + 1) * (VW / 19)} y2={VH}
              stroke="#fff" strokeOpacity={0.025} strokeWidth={1} />
          ))}

          {/* ── ZONE LABELS ── */}
          <text x={GUN_X + 10} y={14} fill="#334155" fontSize="8" fontFamily="monospace" textAnchor="middle">EMITTER</text>
          <text x={(GUN_X + BARRIER_X) / 2} y={14} fill="#334155" fontSize="8" fontFamily="monospace" textAnchor="middle">PROPAGATION</text>
          <text x={(BARRIER_X + SCREEN_X) / 2} y={14} fill="#334155" fontSize="8" fontFamily="monospace" textAnchor="middle">DIFFRACTION</text>
          <text x={SCREEN_X + (VW - SCREEN_X) / 2} y={14} fill="#334155" fontSize="8" fontFamily="monospace" textAnchor="middle">PATTERN</text>

          {/* ── ELECTRON GUN ── */}
          <rect x={GUN_X - 20} y={CENTER_Y - 16} width={36} height={32} rx={5} fill="#1a2233" stroke="#2d3f55" strokeWidth={1.5} />
          <rect x={GUN_X + 14} y={CENTER_Y - 6} width={10} height={12} rx={2} fill="#0d1626" stroke="#2d3f55" strokeWidth={1} />
          {/* Nozzle glow */}
          <motion.circle cx={GUN_X + 18} cy={CENTER_Y} r={4} fill="#00F0FF"
            animate={{ opacity: [0.5, 1, 0.5], r: [3.5, 5.5, 3.5] }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'easeInOut' }}
            style={{ filter: 'drop-shadow(0 0 8px #00F0FF)' }}
          />

          {/* ── WAVE PROPAGATION (only when unobserved) ── */}
          <AnimatePresence>
            {!observed && (
              <motion.g
                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
              >
                <WavePropagation />
              </motion.g>
            )}
          </AnimatePresence>

          {/* ── BARRIER ── */}
          {/* Top block */}
          <rect x={BARRIER_X - 6} y={0} width={12} height={SLIT1_Y - SLIT_HALF}
            fill="#253040" stroke="#3a4f65" strokeWidth={1} />
          {/* Middle block */}
          <rect x={BARRIER_X - 6} y={SLIT1_Y + SLIT_HALF} width={12}
            height={SLIT2_Y - SLIT1_Y - SLIT_HALF * 2}
            fill="#253040" stroke="#3a4f65" strokeWidth={1} />
          {/* Bottom block */}
          <rect x={BARRIER_X - 6} y={SLIT2_Y + SLIT_HALF} width={12}
            height={VH - SLIT2_Y - SLIT_HALF}
            fill="#253040" stroke="#3a4f65" strokeWidth={1} />
          {/* Slit openings highlight */}
          <rect x={BARRIER_X - 6} y={SLIT1_Y - SLIT_HALF} width={12} height={SLIT_HALF * 2}
            fill="none" stroke="#00F0FF" strokeWidth={0.5} strokeOpacity={0.5} />
          <rect x={BARRIER_X - 6} y={SLIT2_Y - SLIT_HALF} width={12} height={SLIT_HALF * 2}
            fill="none" stroke="#00F0FF" strokeWidth={0.5} strokeOpacity={0.5} />
          {/* Labels */}
          <text x={BARRIER_X} y={SLIT1_Y + 4} textAnchor="middle" fill="#00F0FF" fontSize="7" fontFamily="monospace" opacity={0.8}>S₁</text>
          <text x={BARRIER_X} y={SLIT2_Y + 4} textAnchor="middle" fill="#00F0FF" fontSize="7" fontFamily="monospace" opacity={0.8}>S₂</text>
          <text x={BARRIER_X} y={VH - 5} textAnchor="middle" fill="#3a4f65" fontSize="7" fontFamily="monospace">BARRIER</text>

          {/* ── DETECTOR (when observed) ── */}
          <AnimatePresence>
            {observed && (
              <motion.g
                initial={{ opacity: 0, y: -8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35 }}
              >
                {/* Slit 1 detector */}
                <rect x={BARRIER_X + 10} y={SLIT1_Y - 22} width={30} height={18} rx={3}
                  fill="#1a0f2a" stroke="#C040FF" strokeWidth={1.5} />
                <text x={BARRIER_X + 25} y={SLIT1_Y - 10} textAnchor="middle" fill="#C040FF" fontSize="10">👁</text>
                <line x1={BARRIER_X + 8} y1={SLIT1_Y - 13} x2={BARRIER_X} y2={SLIT1_Y}
                  stroke="#C040FF" strokeWidth={1} strokeOpacity={0.5} strokeDasharray="3,3" />
                {/* Slit 2 detector */}
                <rect x={BARRIER_X + 10} y={SLIT2_Y + 4} width={30} height={18} rx={3}
                  fill="#1a0f2a" stroke="#C040FF" strokeWidth={1.5} />
                <text x={BARRIER_X + 25} y={SLIT2_Y + 16} textAnchor="middle" fill="#C040FF" fontSize="10">👁</text>
                <line x1={BARRIER_X + 8} y1={SLIT2_Y + 13} x2={BARRIER_X} y2={SLIT2_Y}
                  stroke="#C040FF" strokeWidth={1} strokeOpacity={0.5} strokeDasharray="3,3" />
              </motion.g>
            )}
          </AnimatePresence>

          {/* ── DETECTION SCREEN ── */}
          <rect x={SCREEN_X - 5} y={0} width={10} height={VH}
            fill="url(#screenGrad2)" stroke="#2d3f55" strokeWidth={1} />
          <rect x={SCREEN_X + 5} y={0} width={VW - SCREEN_X - 5} height={VH} fill="#040810" />
          <text x={SCREEN_X} y={VH - 5} textAnchor="middle" fill="#2d3f55" fontSize="7" fontFamily="monospace">SCREEN</text>

          {/* ── ACCUMULATED DOTS ── */}
          {dots.map(d => (
            <circle key={d.id} cx={d.x} cy={d.y} r={2.5}
              fill={d.obs ? '#C040FF' : '#00F0FF'}
              opacity={0.8}
            />
          ))}

          {/* ── FLYING ELECTRONS ── */}
          {flying.map(e => <FlyingElectron key={e.id} electron={e} />)}

          {/* Placeholder text */}
          {dots.length === 0 && !flying.length && (
            <text x={SCREEN_X + 60} y={CENTER_Y + 4} textAnchor="middle"
              fill="#1e3a4a" fontSize="10" fontFamily="monospace">
              ← Fire electrons
            </text>
          )}
        </svg>
      </div>

      {/* Stats bar */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
        marginTop: '0.75rem', padding: '0.625rem 1rem',
        background: 'var(--glass-bg)', border: '1px solid var(--glass-border)',
        borderRadius: '0.5rem', flexWrap: 'wrap', gap: '0.5rem',
      }}>
        <div style={{ display: 'flex', gap: '1.25rem', fontSize: '0.8rem', color: 'var(--text-secondary)', flexWrap: 'wrap' }}>
          <span>Electrons fired: <strong style={{ color: 'var(--text-primary)', fontFamily: 'monospace' }}>{count}</strong></span>
          <span>Dots on screen: <strong style={{ color: 'var(--text-primary)', fontFamily: 'monospace' }}>{dots.length}</strong></span>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <div style={{
            width: '8px', height: '8px', borderRadius: '9999px',
            background: observed ? '#C040FF' : '#00F0FF',
            boxShadow: `0 0 6px ${observed ? '#C040FF' : '#00F0FF'}`,
          }} />
          <span style={{ fontSize: '0.8rem', fontWeight: 600, color: observed ? '#C040FF' : '#00F0FF' }}>
            {observed ? 'Particle mode — 2 bands forming' : 'Wave mode — interference pattern forming'}
          </span>
        </div>
      </div>

      {/* Explanation cards */}
      <div style={{ marginTop: '0.875rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem' }}>
        <div style={{ padding: '0.875rem 1rem', background: 'rgba(0,240,255,0.04)', border: '1px solid rgba(0,240,255,0.15)', borderRadius: '0.5rem' }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#00F0FF', marginBottom: '0.35rem', textTransform: 'uppercase', letterSpacing: '0.07em' }}>🌊 No Detector</div>
          <p style={{ fontSize: '0.8rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: 'none' }}>
            Each electron travels as a <em>wave through both slits at once</em>. The two waves interfere — brightening where they align, cancelling where they don't. Multiple bands emerge.
          </p>
        </div>
        <div style={{ padding: '0.875rem 1rem', background: 'rgba(192,64,255,0.04)', border: '1px solid rgba(192,64,255,0.2)', borderRadius: '0.5rem' }}>
          <div style={{ fontSize: '0.72rem', fontWeight: 700, color: '#C040FF', marginBottom: '0.35rem', textTransform: 'uppercase', letterSpacing: '0.07em' }}>🎯 Detector ON</div>
          <p style={{ fontSize: '0.8rem', margin: 0, color: 'var(--text-secondary)', lineHeight: 1.6, maxWidth: 'none' }}>
            The moment we <em>measure</em> which slit the electron passes through, its wave function collapses. It acts as a solid particle — only 2 bands appear. Reality itself changes.
          </p>
        </div>
      </div>
    </div>
  );
}
