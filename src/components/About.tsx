import { motion } from 'motion/react';
import { ABOUT_ASSETS } from '../data';
import { Check } from 'lucide-react';

export default function About() {
  const pillars = [
    "Compromiso absoluto (100%) con cada encargo sin importar la escala.",
    "Fusión entre la arquitectura vanguardista y la calidez natural de la madera.",
    "Soluciones fotorrealistas de alta fidelidad para previsualizar cada espacio.",
    "Artesanía en carpintería para dotar de personalidad única a los proyectos."
  ];

  return (
    <section id="sobre-nosotros" className="py-24 md:py-36 bg-brand-black relative">
      {/* Subtle Background Decor */}
      <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-gradient-to-l from-brand-accent/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24 items-center">
          
          {/* Left Column: Image with architectural details */}
          <div className="lg:col-span-5 order-2 lg:order-1">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 1 }}
              className="relative"
            >
              {/* Outer Decorative Line */}
              <div className="absolute -top-4 -left-4 w-12 h-12 border-t-2 border-l-2 border-brand-accent" />
              <div className="absolute -bottom-4 -right-4 w-12 h-12 border-b-2 border-r-2 border-brand-accent" />

              {/* Main Image */}
              <div className="overflow-hidden bg-brand-gray-dark shadow-2xl relative group">
                <img
                  src={ABOUT_ASSETS.image}
                  alt="Wise Wood Filosofía de Diseño"
                  referrerPolicy="no-referrer"
                  className="w-full h-[500px] object-cover object-center grayscale hover:grayscale-0 transition-all duration-1000 scale-100 hover:scale-105"
                />
                <div className="absolute inset-0 bg-brand-black/10 group-hover:bg-transparent transition-colors duration-500" />
              </div>

              {/* Float Card */}
              <div className="absolute -bottom-6 -left-6 bg-brand-black border border-white/20 p-6 md:p-8 max-w-xs shadow-2xl">
                <p className="font-display font-bold text-3xl text-brand-accent mb-1">100%</p>
                <p className="font-display text-[10px] tracking-widest text-brand-white uppercase font-bold">Compromiso Personal</p>
                <p className="text-white text-xs mt-2 leading-relaxed font-medium">
                  Nos involucramos en cada etapa del desarrollo, garantizando excelencia técnica y artesanal.
                </p>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Text & Philosophy */}
          <div className="lg:col-span-7 order-1 lg:order-2 flex flex-col justify-center">
            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="flex items-center space-x-2 mb-4"
            >
              <span className="h-[1px] w-6 bg-brand-accent inline-block" />
              <span className="font-display text-[10px] tracking-[0.3em] uppercase text-brand-accent font-semibold">
                Sobre Wise Wood
              </span>
            </motion.div>

            {/* Title */}
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1, duration: 0.8 }}
              className="font-display font-medium text-3xl md:text-5xl tracking-tight leading-tight text-brand-white mb-8"
            >
              Elegancia natural. <br />
              <span className="font-bold text-brand-white">Rigurosidad constructiva.</span>
            </motion.h2>

            {/* Philosophy Text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="space-y-6 text-white font-medium text-sm md:text-base leading-relaxed"
            >
              <p>
                Fundado por el arquitecto <strong className="text-brand-white font-bold">Oliver Merancio</strong>, <strong className="text-brand-white font-bold">Wise Wood</strong> diseña habitáculos atemporales, renders fotorrealistas de alto impacto y ebanistería a medida. Fusionamos la rigurosidad técnica del detalle constructivo con la nobleza de materiales naturales para materializar espacios únicos.
              </p>
            </motion.div>

            {/* Brand Pillars List */}
            <div className="mt-10 space-y-4">
              {pillars.map((pillar, index) => (
                <motion.div
                   key={index}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1, duration: 0.6 }}
                  className="flex items-start space-x-4"
                >
                  <div className="flex-shrink-0 mt-1">
                    <div className="border border-brand-accent rounded-sm p-0.5 flex items-center justify-center bg-brand-accent/5">
                      <Check size={12} className="text-brand-accent" />
                    </div>
                  </div>
                  <p className="text-brand-white text-sm font-semibold leading-snug">
                    {pillar}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
