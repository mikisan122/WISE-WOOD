import { ArrowUp, Instagram, Mail, Layout, Lock } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onOpenAdmin: () => void;
}

export default function Footer({ onNavigate, onOpenAdmin }: FooterProps) {
  const currentYear = new Date().getFullYear();

  const handleBackToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="footer" className="bg-brand-gray-dark py-16 md:py-24 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 pb-12 border-b border-white/5">
          
          {/* Logo & Brand statement */}
          <div className="md:col-span-5 flex flex-col justify-between">
            <div className="space-y-4">
              <button
                id="footer-logo-btn"
                onClick={() => onNavigate('inicio')}
                className="text-left flex flex-col items-start cursor-pointer"
              >
                <span className="font-display font-bold text-lg tracking-[0.2em] uppercase italic text-brand-white">
                  Wise <span className="text-brand-accent">Wood</span>
                </span>
                <span className="font-display text-[8px] tracking-[0.5em] text-brand-accent uppercase pl-0.5 mt-0.5">
                  Arquitectura de Autor
                </span>
              </button>
            </div>
          </div>

          {/* Nav Links Column */}
          <div className="md:col-span-3">
            <h4 className="font-display text-[10px] tracking-widest uppercase text-brand-white font-bold mb-6">
              Navegación
            </h4>
            <ul className="space-y-3">
              {[
                { name: 'Inicio', id: 'inicio' },
                { name: 'Sobre Nosotros', id: 'sobre-nosotros' },
                { name: 'Servicios', id: 'servicios' },
                { name: 'Portafolio', id: 'portafolio' },
                { name: 'Proceso de Trabajo', id: 'proceso' },
                { name: 'Contacto', id: 'contacto' }
              ].map((link) => (
                <li key={link.id}>
                  <button
                    id={`footer-link-${link.id}`}
                    onClick={() => onNavigate(link.id)}
                    className="text-xs text-white hover:text-brand-accent font-semibold transition-colors duration-300 cursor-pointer"
                  >
                    {link.name}
                  </button>
                </li>
              ))}
              <li className="pt-2">
                <button
                  id="footer-admin-btn"
                  onClick={onOpenAdmin}
                  className="text-xs text-brand-accent hover:text-brand-white font-bold transition-colors duration-300 cursor-pointer flex items-center space-x-1.5 uppercase tracking-wider"
                >
                  <Lock size={10} />
                  <span>Acceso CMS</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Contact Details Column */}
          <div className="md:col-span-4">
            <h4 className="font-display text-[10px] tracking-widest uppercase text-brand-white font-bold mb-6">
              Contacto
            </h4>
            <ul className="space-y-4 text-xs font-semibold text-white">
              <li className="flex items-center space-x-3">
                <Mail size={14} className="text-brand-accent" />
                <a href="mailto:olivermerancio1@gmail.com" className="hover:text-brand-accent transition-colors">
                  olivermerancio1@gmail.com
                </a>
              </li>
              <li className="flex items-center space-x-3">
                <Instagram size={14} className="text-brand-accent" />
                <a href="https://instagram.com/arq.olivermerancio" target="_blank" rel="noopener noreferrer" className="hover:text-brand-accent transition-colors">
                  @arq.olivermerancio
                </a>
              </li>
              <li className="flex items-start space-x-3 pt-2">
                <Layout size={14} className="text-brand-accent flex-shrink-0 mt-0.5" />
                <span>
                  Consultas globales de renders fotorrealistas. <br />
                  Fabricación de carpintería y obra en México.
                </span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom part of the footer */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-white uppercase tracking-wider font-bold">
          <div>
            <span>© {currentYear} WISE WOOD. TODOS LOS DERECHOS RESERVADOS.</span>
          </div>
          <div className="flex items-center gap-6">
            <button
              id="back-to-top-btn"
              onClick={handleBackToTop}
              className="w-8 h-8 border border-white/10 hover:border-brand-accent bg-transparent hover:bg-brand-accent text-brand-white hover:text-brand-black transition-all duration-500 rounded-sm flex items-center justify-center cursor-pointer"
              aria-label="Volver arriba"
            >
              <ArrowUp size={12} />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
