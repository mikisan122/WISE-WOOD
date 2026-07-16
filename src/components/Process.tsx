import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { WORK_STEPS } from '../data';
import { WorkStep } from '../types';
import { CheckCircle2, ChevronRight, HelpCircle, Activity } from 'lucide-react';

export default function Process() {
  const [activeStepIndex, setActiveStepIndex] = useState<number>(0);

  return (
    <section id="proceso" className="py-24 md:py-36 bg-brand-gray-light relative overflow-hidden">
      {/* Background vector accents for architectural aesthetic */}
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-brand-black/5 -translate-y-1/2 z-0 hidden lg:block" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="max-w-2xl mb-16 md:mb-24">
          <div className="flex items-center space-x-2 mb-4">
            <span className="h-[1px] w-6 bg-brand-accent inline-block" />
            <span className="font-display text-[10px] tracking-[0.3em] uppercase text-brand-accent font-semibold">
              Metodología de Trabajo
            </span>
          </div>
          <h2 className="font-display font-medium text-3xl md:text-5xl tracking-tight text-brand-black leading-tight mb-6">
            De la visión <span className="font-bold text-brand-black italic">a la realidad.</span>
          </h2>
          <p className="text-stone-900 font-semibold text-sm md:text-base leading-relaxed">
            Nuestro proceso meticuloso garantiza el control absoluto de la calidad y los plazos en cada fase, adaptándonos completamente a tus necesidades.
          </p>
        </div>

        {/* Timeline Grid for Steps (Desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-4 mb-16 relative">
          {WORK_STEPS.map((step, index) => {
            const isActive = activeStepIndex === index;
            const isCompleted = index < activeStepIndex;

            return (
              <motion.div
                id={`process-step-${index}`}
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.6 }}
                onClick={() => setActiveStepIndex(index)}
                className={`group flex flex-col justify-between p-6 md:p-8 bg-brand-white border transition-all duration-500 cursor-pointer relative ${
                  isActive
                    ? 'border-brand-accent shadow-xl gold-glow'
                    : 'border-brand-black/5 hover:border-brand-accent/50 hover:shadow-md'
                }`}
              >
                {/* Horizontal progress bar connection (Desktop overlay) */}
                {index < 4 && (
                  <div className="absolute top-1/2 -right-4 w-8 h-[1px] bg-brand-black/10 z-20 hidden lg:block" />
                )}

                <div>
                  {/* Step status and large number */}
                  <div className="flex justify-between items-start mb-6">
                    <span className={`font-display text-3xl md:text-4xl font-extrabold tracking-tight leading-none ${
                      isActive ? 'text-brand-accent' : 'text-brand-black/30 group-hover:text-brand-accent/50'
                    } transition-colors duration-300`}>
                      {step.number}
                    </span>
                    {isCompleted ? (
                      <CheckCircle2 size={18} className="text-brand-accent" />
                    ) : (
                      <div className={`w-2.5 h-2.5 rounded-full border ${
                        isActive ? 'bg-brand-accent border-brand-accent' : 'border-brand-black/20'
                      }`} />
                    )}
                  </div>

                  {/* Step Title */}
                  <h3 className={`font-display font-bold text-sm md:text-base mb-3 ${
                    isActive ? 'text-brand-black' : 'text-brand-black/90'
                  } group-hover:text-brand-accent transition-colors duration-300`}>
                    {step.title}
                  </h3>

                  {/* Step Short Description */}
                  <p className="text-stone-900 font-semibold text-[11px] md:text-xs leading-relaxed">
                    {step.description}
                  </p>
                </div>

                {/* Mobile Active details toggle hint */}
                <div className="mt-6 flex items-center justify-end text-brand-accent text-[9px] uppercase tracking-widest font-bold opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="mr-1">Ver detalles</span>
                  <ChevronRight size={10} />
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Detailed Explanation Drawer Box (Staggered Fade-in) */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeStepIndex}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.5 }}
            className="bg-brand-white border border-brand-black/10 p-8 md:p-12 shadow-xl flex flex-col md:flex-row items-start md:items-center justify-between gap-8 relative"
          >
            {/* Corner visual embellishments */}
            <div className="absolute top-0 left-0 w-8 h-[2px] bg-brand-accent" />
            <div className="absolute top-0 left-0 w-[2px] h-8 bg-brand-accent" />

            <div className="max-w-2xl">
              <span className="font-display text-[9px] tracking-[0.35em] uppercase text-brand-accent font-bold block mb-2">
                Fase de Trabajo {WORK_STEPS[activeStepIndex].number}
              </span>
              <h4 className="font-display font-bold text-xl md:text-2xl text-brand-black mb-4 tracking-wide">
                {WORK_STEPS[activeStepIndex].title}
              </h4>
              <p className="text-stone-900 font-semibold text-xs md:text-sm leading-relaxed">
                {WORK_STEPS[activeStepIndex].detail}
              </p>
            </div>

            {/* Side badge or technical indicator */}
            <div className="flex-shrink-0 bg-brand-black/[0.02] border border-brand-black/5 p-6 rounded-sm text-center min-w-[200px]">
              <div className="flex justify-center mb-2">
                <Activity size={24} className="text-brand-accent animate-pulse" />
              </div>
              <span className="font-display text-[8px] tracking-[0.3em] uppercase text-stone-500 block mb-1">Estado de Ejecución</span>
              <span className="font-display text-xs font-semibold uppercase text-brand-black tracking-widest">
                {activeStepIndex === 4 ? 'Hito Final / Taller' : 'Fase Activa / Análisis'}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
