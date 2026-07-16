import { motion } from 'motion/react';
import { SERVICES } from '../data';
import * as Icons from 'lucide-react';

export default function Services() {
  // Helper to render Lucide icon dynamically by string name
  const renderIcon = (name: string) => {
    const IconComponent = (Icons as any)[name];
    if (IconComponent) {
      return <IconComponent className="text-brand-accent group-hover:text-brand-black transition-colors duration-500" size={32} strokeWidth={1.2} />;
    }
    return <Icons.Compass className="text-brand-accent group-hover:text-brand-black transition-colors duration-500" size={32} strokeWidth={1.2} />;
  };

  return (
    <section id="servicios" className="py-24 md:py-36 bg-brand-gray-light relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 md:mb-24 gap-6">
          <div className="max-w-xl">
            {/* Tagline */}
            <div className="flex items-center space-x-2 mb-4">
              <span className="h-[1px] w-6 bg-brand-accent inline-block" />
              <span className="font-display text-[10px] tracking-[0.3em] uppercase text-brand-accent font-semibold">
                Nuestros Servicios
              </span>
            </div>
            {/* Title */}
            <h2 className="font-display font-medium text-3xl md:text-5xl tracking-tight text-brand-black leading-tight">
              Diseño integral de <br />
              <span className="font-bold text-brand-black">principio a fin.</span>
            </h2>
          </div>
          <p className="text-stone-900 font-semibold text-sm md:text-base max-w-sm leading-relaxed text-right md:text-left">
            Ofrecemos un abanico completo de soluciones arquitectónicas que equilibran la precisión técnica, el fotorrealismo avanzado y el diseño a medida.
          </p>
        </div>

        {/* Services Grid (Modern, Bento-like) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ delay: index * 0.1, duration: 0.8 }}
              className={`group flex flex-col justify-between p-8 md:p-10 border border-brand-black/10 transition-all duration-700 bg-brand-white relative overflow-hidden rounded-xs ${
                index === 3 || index === 4 ? 'lg:col-span-1.5' : ''
              }`}
            >
              {/* Top border decor */}
              <div className="absolute top-0 left-0 w-0 h-[3px] bg-brand-accent transition-all duration-700 group-hover:w-full" />
              
              {/* Background Accent on Hover */}
              <div className="absolute inset-0 bg-brand-black scale-x-0 origin-left transition-transform duration-700 ease-out z-0 opacity-[0.02]" />

              <div className="relative z-10">
                {/* Icon wrapper with gold outline */}
                <div className="w-16 h-16 border border-brand-accent/20 rounded-sm flex items-center justify-center bg-brand-black/[0.02] mb-8 group-hover:bg-brand-accent group-hover:border-brand-accent transition-all duration-500">
                  {renderIcon(service.iconName)}
                </div>

                {/* Service Title */}
                <h3 className="font-display font-medium text-lg md:text-xl text-brand-black mb-4 tracking-wide group-hover:text-brand-accent transition-colors duration-500">
                  {service.title}
                </h3>

                {/* Service Description */}
                <p className="text-stone-900 font-semibold text-xs md:text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
