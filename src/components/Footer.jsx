import { Share2, Globe, MessageCircle, Hash } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Footer() {
  const shareLinks = [
    { icon: Hash, href: 'https://twitter.com/intent/tweet?text=Explore%20The%20Quantum%20Age&url=https://quantumage.example.com' },
    { icon: Globe, href: 'https://www.linkedin.com/sharing/share-offsite/?url=https://quantumage.example.com' },
    { icon: MessageCircle, href: 'whatsapp://send?text=Explore The Quantum Age: https://quantumage.example.com' }
  ];

  return (
    <footer className="bg-[var(--bg-secondary)] border-t border-[var(--glass-border)] py-12 mt-20 relative z-10">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8">
          <div className="mb-6 md:mb-0 text-center md:text-left">
            <h2 className="text-2xl font-display font-bold text-gradient mb-2">The Quantum Age</h2>
            <p className="text-[var(--text-secondary)] max-w-md text-sm">
              An interactive exploration of the principles and power of future computing. Designed to educate and inspire the next generation of innovators.
            </p>
          </div>
          
          <div className="flex flex-col items-center md:items-end">
            <h3 className="text-sm font-bold uppercase tracking-widest text-[var(--text-primary)] mb-4">Share This Article</h3>
            <div className="flex space-x-4">
              {shareLinks.map((link, i) => (
                <motion.a
                  key={i}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                  data-hover="true"
                  className="p-3 rounded-full bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--text-secondary)] hover:text-[var(--accent-blue)] transition-colors"
                >
                  <link.icon size={20} />
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="border-t border-[var(--glass-border)] pt-8">
          <h3 className="text-sm font-bold uppercase tracking-widest text-[var(--text-primary)] mb-4">Fact References & Sources</h3>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs text-[var(--text-secondary)]">
            <li><strong>F-01:</strong> The Antikythera mechanism is ~2,000 years old, ancient Greek, uses interlocking bronze gears.</li>
            <li><strong>F-05:</strong> Modern transistors are as small as 3 nanometers, approximately 20 atoms thick.</li>
            <li><strong>F-07:</strong> The Double-Slit Experiment demonstrates wave-particle duality in both light and solid matter.</li>
            <li><strong>F-17:</strong> Google's Willow chip has a coherence time of 100 microseconds.</li>
            {/* Add more sources as needed based on the PRD Appendix */}
          </ul>
        </div>
        
        <div className="mt-12 text-center text-xs text-[var(--text-secondary)] opacity-50">
          <p>&copy; {new Date().getFullYear()} The Quantum Age. For educational purposes only.</p>
        </div>
      </div>
    </footer>
  );
}
