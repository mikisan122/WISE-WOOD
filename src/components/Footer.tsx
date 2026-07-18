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
    <footer id="footer" className="bg-brand-gray-dark py-8 md:py-10 border-t border-white/5 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 pb-6 border-b border-white/5">
          
          {/* Logo */}
          <button
            id="footer-logo-btn"
            onClick={() => onNavigate('inicio')}
            className="text-left flex flex-col items-start cursor-pointer"
          >
            <span className="font-display font-bold text-base tracking-[0.2em] uppercase italic text-brand-white">
              Wise <span className="text-brand-accent">Wood</span>
            </span>
            <span className="font-display text-[7px] tracking-[0.5em] text-brand-accent uppercase pl-0.5 mt-0.5">
              Arquitectura de Autor
            </span>
          </button>

          {/* Contact Details inline */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-xs font-semibold text-white">
            <a href="mailto:olivermerancio1@gmail.com" className="flex items-center space-x-1.5 hover:text-brand-accent transition-colors">
              <Mail size={12} className="text-brand-accent" />
              <span>olivermerancio1@gmail.com</span>
            </a>
            <a href="https://instagram.com/arq.olivermerancio" target="_blank" rel="noopener noreferrer" className="flex items-center space-x-1.5 hover:text-brand-accent transition-colors">
              <Instagram size={12} className="text-brand-accent" />
              <span>@arq.olivermerancio</span>
            </a>
            <button
              id="footer-admin-btn"
              onClick={onOpenAdmin}
              className="text-brand-accent hover:text-brand-white transition-colors duration-300 cursor-pointer flex items-center space-x-1.5 text-[10px] uppercase tracking-wider font-bold"
            >
              <Lock size={10} />
              <span>Acceso CMS</span>
            </button>
          </div>

        </div>

        {/* Bottom part of the footer */}
        <div className="pt-6 flex flex-col md:flex-row justify-between items-center gap-6 text-[9px] text-white uppercase tracking-wider font-bold">
          <div>
            <span>© {currentYear} WISE WOOD. TODOS LOS DERECHOS RESERVADOS.</span>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            {[
              { name: 'Inicio', id: 'inicio' },
              { name: 'Sobre Nosotros', id: 'sobre-nosotros' },
              { name: 'Servicios', id: 'servicios' },
              { name: 'Portafolio', id: 'portafolio' },
              { name: 'Proceso', id: 'proceso' },
              { name: 'Contacto', id: 'contacto' }
            ].map((link) => (
              <button
                key={link.id}
                id={`footer-link-${link.id}`}
                onClick={() => onNavigate(link.id)}
                className="text-[9px] text-zinc-400 hover:text-brand-accent transition-colors cursor-pointer uppercase tracking-widest font-bold"
              >
                {link.name}
              </button>
            ))}
          </div>

          <div>
            <button
              id="back-to-top-btn"
              onClick={handleBackToTop}
              className="w-7 h-7 border border-white/10 hover:border-brand-accent bg-transparent hover:bg-brand-accent text-brand-white hover:text-brand-black transition-all duration-500 rounded-sm flex items-center justify-center cursor-pointer"
              aria-label="Volver arriba"
            >
              <ArrowUp size={10} />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
