import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Mail, MapPin } from 'lucide-react';

export default function Contact() {
  return (
    <section id="contacto" className="py-24 md:py-36 bg-brand-black relative overflow-hidden">
      {/* Subtle architectural light glow in background */}
      <div className="absolute bottom-0 left-0 w-1/3 h-1/2 bg-gradient-to-tr from-brand-accent/5 to-transparent pointer-events-none" />
      <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-gradient-to-bl from-brand-accent/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-center">
          
          {/* Left Column: Heading and Description */}
          <div className="lg:col-span-6 space-y-6">
            {/* Tagline */}
            <div className="flex items-center space-x-2">
              <span className="h-[1px] w-6 bg-brand-accent inline-block" />
              <span className="font-display text-[10px] tracking-[0.3em] uppercase text-brand-accent font-semibold">
                Hablemos de tu Proyecto
              </span>
            </div>
            
            {/* Title */}
            <h2 className="font-display font-medium text-3xl md:text-5xl lg:text-6xl tracking-tight text-brand-white leading-tight">
              Construyamos algo <br />
              <span className="font-bold text-brand-accent italic">excepcional.</span>
            </h2>
            
            <p className="text-white font-semibold text-sm md:text-base leading-relaxed max-w-xl">
              ¿Tienes un proyecto en mente, planos por digitalizar o necesitas renders fotorrealistas? Hablemos de tus ideas.
            </p>
          </div>

          {/* Right Column: High-contrast Minimal Contact Cards */}
          <div className="lg:col-span-6 space-y-4">
            {/* Email Card */}
            <motion.a
              id="contact-email"
              href="mailto:olivermerancio1@gmail.com"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center space-x-6 p-6 border border-white/20 bg-white/[0.02] hover:border-brand-accent/60 hover:bg-white/[0.04] transition-all duration-300 rounded-sm group cursor-pointer"
            >
              <div className="w-12 h-12 border border-brand-accent/40 rounded-sm flex items-center justify-center bg-brand-accent/10 group-hover:bg-brand-accent group-hover:text-brand-black transition-all duration-300">
                <Mail size={20} className="text-brand-accent group-hover:text-brand-black" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-brand-accent font-bold mb-1">Escríbenos directamente</p>
                <p className="text-base md:text-lg text-brand-white font-bold group-hover:text-brand-accent transition-colors">
                  olivermerancio1@gmail.com
                </p>
              </div>
            </motion.a>

            {/* Instagram Card */}
            <motion.a
              id="contact-instagram"
              href="https://instagram.com/arq.olivermerancio"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-center space-x-6 p-6 border border-white/20 bg-white/[0.02] hover:border-brand-accent/60 hover:bg-white/[0.04] transition-all duration-300 rounded-sm group cursor-pointer"
            >
              <div className="w-12 h-12 border border-brand-accent/40 rounded-sm flex items-center justify-center bg-brand-accent/10 group-hover:bg-brand-accent group-hover:text-brand-black transition-all duration-300">
                <Instagram size={20} className="text-brand-accent group-hover:text-brand-black" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-brand-accent font-bold mb-1">Síguenos en Instagram</p>
                <p className="text-base md:text-lg text-brand-white font-bold group-hover:text-brand-accent transition-colors">
                  @arq.olivermerancio
                </p>
              </div>
            </motion.a>

            {/* Atelier Card */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="flex items-center space-x-6 p-6 border border-white/10 bg-white/[0.01] rounded-sm"
            >
              <div className="w-12 h-12 border border-white/20 rounded-sm flex items-center justify-center bg-white/[0.03]">
                <MapPin size={20} className="text-brand-accent" />
              </div>
              <div>
                <p className="text-[10px] uppercase tracking-widest text-zinc-300 font-bold mb-1">Atelier Físico</p>
                <p className="text-sm md:text-base text-white font-semibold">
                  Disponible en México / Remoto Global
                </p>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
