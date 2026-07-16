import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { PortfolioProvider } from './context/PortfolioContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import Contact from './components/Contact';
import SocialFeed from './components/SocialFeed';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isAdminOpen, setIsAdminOpen] = useState(false);

  // Loading animation simulation for the premium entryway
  useEffect(() => {
    if (!isLoading) return;

    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsLoading(false);
          }, 600); // Small pause at 100% for aesthetic rhythm
          return 100;
        }
        // Random incremental jumps for realistic loading rhythm
        const increment = Math.floor(Math.random() * 15) + 5;
        return Math.min(prev + increment, 100);
      });
    }, 120);

    return () => clearInterval(interval);
  }, [isLoading]);

  // Handle smooth scroll navigation
  const handleScrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const navbarOffset = 80; // Offset for navbar height
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - navbarOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <PortfolioProvider>
      <div className="relative min-h-screen bg-brand-black text-brand-white selection:bg-brand-accent selection:text-brand-black overflow-x-hidden">
        
        {/* Premium Loader Overlay */}
        <AnimatePresence>
          {isLoading && (
            <motion.div
              id="premium-loader"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="fixed inset-0 bg-brand-black z-100 flex flex-col items-center justify-center"
            >
              <div className="flex flex-col items-center space-y-6 max-w-xs w-full px-6">
                {/* Centered logo */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  className="text-center"
                >
                  <h2 className="font-display font-bold text-2xl tracking-[0.3em] text-brand-white">
                    WISE WOOD
                  </h2>
                  <span className="font-display text-[9px] tracking-[0.6em] text-brand-accent uppercase block mt-1">
                    Arquitectura de Autor
                  </span>
                </motion.div>

                {/* Progress Bar Container */}
                <div className="w-full h-[1px] bg-white/10 relative overflow-hidden mt-6">
                  <motion.div
                    className="absolute left-0 top-0 h-full bg-brand-accent"
                    style={{ width: `${loadingProgress}%` }}
                    transition={{ ease: "easeInOut" }}
                  />
                </div>

                {/* Progress counter */}
                <div className="flex justify-between w-full text-[9px] font-mono text-brand-gray-medium tracking-widest">
                  <span>INDEX.INIT</span>
                  <span className="text-brand-accent font-semibold">{loadingProgress}%</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content (revealed only after loading) */}
        <div className={`transition-opacity duration-1000 ${isLoading ? 'opacity-0' : 'opacity-100'}`}>
          {/* Navigation bar */}
          <Navbar onNavigate={handleScrollToSection} onOpenAdmin={() => setIsAdminOpen(true)} />

          {/* Hero Area */}
          <Hero onScrollToProjects={() => handleScrollToSection('portafolio')} />

          {/* About Section */}
          <About />

          {/* Services Showcase */}
          <Services />

          {/* Elegant Portfolio / Project Gallery */}
          <Portfolio />

          {/* Timeline Metodología */}
          <Process />

          {/* Contact Form and Details */}
          <Contact />

          {/* Instagram Social Feed */}
          <SocialFeed />

          {/* Site Footer */}
          <Footer onNavigate={handleScrollToSection} onOpenAdmin={() => setIsAdminOpen(true)} />
        </div>

        {/* CMS / Admin Control Panel Drawer */}
        <AdminPanel isOpen={isAdminOpen} onClose={() => setIsAdminOpen(false)} />

      </div>
    </PortfolioProvider>
  );
}
