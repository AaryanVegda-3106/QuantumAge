import { Canvas } from '@react-three/fiber';
import { motion } from 'framer-motion';
import QuantumParticles from '../components/3d/QuantumParticles';
import { ChevronDown } from 'lucide-react';

export default function Hero() {
  const scrollToNext = () => {
    const el = document.getElementById('section-1');
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 80;
    window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
  };

  return (
    <section className="relative w-full h-screen flex items-center justify-center overflow-hidden">
      {/* 3D Background — pointer-events:none so it never blocks navbar or other buttons */}
      <div className="absolute inset-0 z-0" style={{ pointerEvents: 'none' }}>
        <Canvas camera={{ position: [0, 0, 1] }}>
          <QuantumParticles />
        </Canvas>
      </div>

      {/* Content overlay */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <h1 className="text-gradient mb-6 drop-shadow-2xl font-display">
            The Quantum Age
          </h1>
          <p className="text-xl md:text-2xl text-[var(--text-secondary)] max-w-3xl mx-auto font-light leading-relaxed mb-12">
            Journey beyond the limits of classical physics. Discover how the strange rules of the quantum realm are about to unlock humanity's greatest era of innovation.
          </p>
          
          <motion.button
            onClick={scrollToNext}
            data-hover="true"
            className="btn-primary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Begin Exploration
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10 text-[var(--accent-blue)]"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
      >
        <ChevronDown size={32} />
      </motion.div>

      {/* Fade out gradient at bottom */}
      <div style={{ position: 'absolute', bottom: 0, left: 0, width: '100%', height: '8rem', background: 'linear-gradient(to top, var(--bg-primary), transparent)', zIndex: 10 }} />
    </section>
  );
}
