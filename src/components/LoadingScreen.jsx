import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

export default function LoadingScreen({ onLoadingComplete }) {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Simulate loading progress
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(onLoadingComplete, 500); // Wait a bit at 100%
          return 100;
        }
        return prev + Math.floor(Math.random() * 15) + 5;
      });
    }, 200);

    return () => clearInterval(interval);
  }, [onLoadingComplete]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: "-100%" }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
    >
      {/* Quantum Core Visual */}
      <div className="relative w-32 h-32 mb-8">
        <motion.div
          className="absolute inset-0 rounded-full border-t-2 border-r-2 border-[var(--accent-blue)]"
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute inset-2 rounded-full border-b-2 border-l-2 border-[var(--accent-purple)]"
          animate={{ rotate: -360 }}
          transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
        />
        <motion.div
          className="absolute inset-4 rounded-full border-t-2 border-l-2 border-white opacity-50"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
        />
        
        {/* Core Dot */}
        <motion.div
          className="absolute inset-0 m-auto w-4 h-4 rounded-full bg-white"
          animate={{ 
            scale: [1, 1.5, 1],
            boxShadow: [
              "0 0 10px var(--accent-blue)",
              "0 0 30px var(--accent-purple)",
              "0 0 10px var(--accent-blue)"
            ]
          }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
      </div>

      <div className="text-[var(--accent-blue)] font-display text-2xl tracking-widest uppercase mb-4">
        Initializing State
      </div>
      
      {/* Progress Bar */}
      <div className="w-64 h-1 bg-[var(--bg-surface)] rounded-full overflow-hidden relative">
        <motion.div 
          className="absolute top-0 left-0 h-full bg-gradient-to-r from-[var(--accent-blue)] to-[var(--accent-purple)]"
          initial={{ width: "0%" }}
          animate={{ width: `${progress}%` }}
          transition={{ type: "tween", ease: "linear" }}
        />
      </div>
      <div className="text-white mt-2 font-mono text-sm opacity-70">
        {Math.min(progress, 100)}%
      </div>
    </motion.div>
  );
}
