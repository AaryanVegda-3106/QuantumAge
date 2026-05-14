import { useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import CustomCursor from './components/CustomCursor';
import LoadingScreen from './components/LoadingScreen';
import Navbar from './components/Navbar';
import BackToTop from './components/BackToTop';
import Footer from './components/Footer';

// Section Imports
import Hero from './sections/Hero';
import Evolution from './sections/Evolution';
import QuantumFoundation from './sections/QuantumFoundation';
import HowItWorks from './sections/HowItWorks';
import Engineering from './sections/Engineering';
import Future from './sections/Future';

function App() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
  }, []);

  return (
    <>
      <CustomCursor />
      
      {/* Loading screen overlays on top — sections always mounted so IDs exist */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen key="loading" onLoadingComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {/* Main content: always rendered so section IDs are always in the DOM */}
      <div className="min-h-screen" style={{ visibility: isLoading ? 'hidden' : 'visible' }}>
        <Navbar />
        
        <main>
          <Hero />
          <Evolution />
          <QuantumFoundation />
          <HowItWorks />
          <Engineering />
          <Future />
        </main>

        <Footer />
        <BackToTop />
      </div>
    </>
  );
}

export default App;
