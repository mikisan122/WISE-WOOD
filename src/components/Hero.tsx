import { motion } from 'motion/react';
import { HERO_ASSETS } from '../data';
import { ArrowDown } from 'lucide-react';

interface HeroProps {
  onScrollToProjects: () => void;
}

export default function Hero({ onScrollToProjects }: HeroProps) {
  return (
    <section
      id="inicio"
      className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-brand-black"
    >
      {/* Background Image Container with Parallax Effect */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.45 }}
          transition={{ duration: 1.8, ease: [0.16, 1, 0.3, 1] }}
          style={{
            backgroundImage: `url(${HERO_ASSETS.background})`,
            backgroundPosition: 'center',
            backgroundSize: 'cover',
          }}
          className="w-full h-full"
        />
        {/* Vignette Overlay for Premium Contrast */}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/40 to-brand-black/70" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 text-center flex flex-col items-center">
        {/* Small subtitle with gold accent */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 1 }}
          className="flex items-center space-x-3 mb-6"
        >
          <span className="h-[1px] w-8 bg-brand-accent inline-block" />
          <span className="font-display text-[10px] md:text-xs tracking-[0.4em] uppercase text-brand-accent font-medium">
            Wise Wood Architecture
          </span>
          <span className="h-[1px] w-8 bg-brand-accent inline-block" />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 1.2 }}
          className="font-display font-medium text-4xl sm:text-5xl md:text-7xl lg:text-8xl tracking-tight leading-none text-brand-white max-w-5xl"
        >
          Transformamos <br />
          <span className="italic font-serif text-[#DFB52C] font-semibold">ideas</span> en <span className="font-bold text-brand-white">espacios</span> <br />
          que <span className="text-brand-white font-semibold">perduran</span>
        </motion.h1>

        {/* Short description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 1.2 }}
          className="text-white font-medium text-sm sm:text-base md:text-lg max-w-2xl mt-8 tracking-wide leading-relaxed"
        >
          Arquitectura moderna, renders y ebanistería a medida con precisión milimétrica.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 1 }}
          className="flex justify-center mt-12 w-full sm:w-auto"
        >
          <button
            id="hero-projects-btn"
            onClick={onScrollToProjects}
            className="w-full sm:w-auto bg-brand-accent text-brand-black hover:bg-brand-white hover:text-brand-black px-8 py-4 font-display text-xs tracking-widest uppercase transition-all duration-500 rounded-sm font-semibold gold-glow cursor-pointer"
          >
            Ver proyectos
          </button>
        </motion.div>
      </div>

      {/* Floating Indicator for Scrolling Down */}
      <motion.button
        id="scroll-indicator"
        onClick={onScrollToProjects}
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        className="absolute bottom-10 z-10 flex flex-col items-center cursor-pointer text-brand-gray-medium hover:text-brand-accent transition-colors"
      >
        <span className="font-display text-[8px] tracking-[0.4em] uppercase mb-2">Desplazar</span>
        <ArrowDown size={14} className="text-brand-accent" />
      </motion.button>
    </section>
  );
}
