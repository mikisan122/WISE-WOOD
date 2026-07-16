import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { usePortfolio } from '../context/PortfolioContext';
import { PortfolioProject } from '../types';
import { X, Calendar, MapPin, User, Maximize2, Layers, Palette, Grid } from 'lucide-react';

export default function Portfolio() {
  const { projects, isLoading } = usePortfolio();
  const [selectedCategory, setSelectedCategory] = useState<"Todos" | "Renders" | "Carpintería" | "Arquitectura">("Todos");
  const [selectedProject, setSelectedProject] = useState<PortfolioProject | null>(null);

  const categories: ("Todos" | "Renders" | "Carpintería" | "Arquitectura")[] = ["Todos", "Renders", "Carpintería", "Arquitectura"];

  const filteredProjects = selectedCategory === "Todos"
    ? projects
    : projects.filter(project => project.category === selectedCategory);

  return (
    <section id="portafolio" className="py-24 md:py-36 bg-brand-black relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        
        {/* Section Title */}
        <div className="text-center mb-16 md:mb-24">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <span className="h-[1px] w-6 bg-brand-accent inline-block" />
            <span className="font-display text-[10px] tracking-[0.3em] uppercase text-brand-accent font-semibold">
              Obras y Visualizaciones
            </span>
            <span className="h-[1px] w-6 bg-brand-accent inline-block" />
          </div>
          <h2 className="font-display font-medium text-3xl md:text-5xl tracking-tight text-brand-white mb-6">
            Proyectos que inspiran <span className="font-bold text-brand-accent italic">precisión</span>
          </h2>
          <p className="text-white font-medium text-sm md:text-base max-w-xl mx-auto leading-relaxed">
            Explora una cuidada selección de renders fotorrealistas de alta fidelidad, planos ejecutivos técnicos y piezas exclusivas de carpintería artesanal de autor.
          </p>
        </div>

        {/* Filters Panel */}
        <div className="flex justify-center flex-wrap gap-2 md:gap-4 mb-16">
          {categories.map((cat) => (
            <button
              id={`filter-btn-${cat.toLowerCase()}`}
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`font-display text-[10px] md:text-xs tracking-widest uppercase py-3 px-6 md:px-8 border rounded-none transition-all duration-500 cursor-pointer ${
                selectedCategory === cat
                  ? 'border-brand-accent bg-brand-accent text-brand-black font-semibold shadow-lg'
                  : 'border-white/10 text-brand-white/80 hover:border-brand-accent hover:text-brand-accent bg-transparent'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Masonry-like Bento Grid */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="animate-pulse bg-brand-gray-dark border border-white/5 aspect-[4/3] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full animate-shimmer" />
                <div className="absolute bottom-6 left-6 right-6 space-y-2">
                  <div className="h-2 w-16 bg-white/10 rounded" />
                  <div className="h-4 w-48 bg-white/10 rounded" />
                  <div className="h-3 w-32 bg-white/10 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.div
                  layout
                  id={`project-card-${project.id}`}
                  key={project.id}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  onClick={() => setSelectedProject(project)}
                  className="group relative cursor-pointer overflow-hidden bg-brand-gray-dark border border-white/5 aspect-[4/3]"
                >
                  {/* Project Image */}
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-center transition-all duration-1000 scale-100 group-hover:scale-105 filter brightness-90 group-hover:brightness-100"
                  />

                  {/* Glassmorphic Gradient Overlay on Hover */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8" />

                  {/* Title & Category - visible on hover/focus */}
                  <div className="absolute bottom-0 left-0 w-full p-6 md:p-8 flex items-end justify-between translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500 z-10">
                    <div>
                      <span className="font-display text-[9px] tracking-widest uppercase text-brand-accent font-bold mb-2 block">
                        {project.category}
                      </span>
                      <h3 className="font-display font-bold text-lg md:text-xl text-brand-white leading-tight">
                        {project.title}
                      </h3>
                      <p className="text-white text-xs font-semibold mt-1 max-w-xs truncate">
                        {project.subtitle}
                      </p>
                    </div>
                    <div className="w-10 h-10 border border-brand-accent/30 rounded-sm flex items-center justify-center bg-brand-black/60 text-brand-accent group-hover:bg-brand-accent group-hover:text-brand-black transition-all duration-500">
                      <Maximize2 size={14} />
                    </div>
                  </div>

                  {/* Subtle static bottom accent line */}
                  <div className="absolute bottom-0 left-0 w-full h-[2px] bg-brand-accent scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-left" />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

        {/* Dynamic Detail Modal (Minimalist Lightbox) */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-brand-black/95 backdrop-blur-md"
            >
              {/* Outer clicking listener to close */}
              <div className="absolute inset-0 cursor-pointer" onClick={() => setSelectedProject(null)} />

              {/* Modal Container */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="relative z-10 max-w-5xl w-full flex flex-col items-center justify-center rounded-none overflow-hidden"
              >
                {/* Close Button */}
                <button
                  id="close-modal-btn"
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 z-20 w-10 h-10 bg-brand-black/80 hover:bg-brand-accent hover:text-brand-black border border-white/10 hover:border-brand-accent text-brand-white transition-colors duration-300 flex items-center justify-center rounded-xs cursor-pointer shadow-lg backdrop-blur-xs"
                  aria-label="Cerrar"
                >
                  <X size={20} />
                </button>

                {/* The Enlarged Image - Perfect Proportions */}
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  referrerPolicy="no-referrer"
                  className="max-w-full max-h-[85vh] object-contain border border-white/10 shadow-2xl rounded-xs bg-brand-gray-dark"
                />

                {/* Subtle caption displaying only the project title */}
                <div className="absolute bottom-4 left-4 right-4 md:right-auto bg-brand-black/80 px-4 py-2 border border-white/5 rounded-xs pointer-events-none backdrop-blur-xs max-w-sm">
                  <p className="text-[10px] tracking-wider uppercase text-brand-accent font-semibold mb-0.5">
                    {selectedProject.category}
                  </p>
                  <p className="text-xs text-brand-white font-bold truncate">
                    {selectedProject.title}
                  </p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
