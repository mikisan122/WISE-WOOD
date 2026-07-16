import { useState, useEffect } from 'react';
import { Menu, X, Lock } from 'lucide-react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  onOpenAdmin: () => void;
}

export default function Navbar({ onNavigate, onOpenAdmin }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Inicio', id: 'inicio' },
    { name: 'Sobre Nosotros', id: 'sobre-nosotros' },
    { name: 'Servicios', id: 'servicios' },
    { name: 'Portafolio', id: 'portafolio' },
    { name: 'Proceso', id: 'proceso' },
  ];

  const handleLinkClick = (id: string) => {
    setIsMobileMenuOpen(false);
    onNavigate(id);
  };

  return (
    <nav
      id="navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-brand-black/90 backdrop-blur-md py-4 border-b border-white/10 shadow-lg'
          : 'bg-transparent py-6 border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        {/* Logo */}
        <button
          id="logo-btn"
          onClick={() => handleLinkClick('inicio')}
          className="group flex flex-col items-start cursor-pointer text-left"
        >
          <span className="font-display font-bold text-lg md:text-xl tracking-[0.2em] uppercase italic text-brand-white transition-colors duration-300">
            Wise <span className="text-brand-accent">Wood</span>
          </span>
          <span className="font-display text-[8px] tracking-[0.5em] text-brand-accent uppercase pl-0.5 mt-0.5">
            Arquitectura de Autor
          </span>
        </button>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <button
              id={`nav-link-${link.id}`}
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className="font-display text-xs tracking-widest text-brand-white hover:text-brand-accent transition-colors duration-300 uppercase relative py-2 group cursor-pointer font-bold"
            >
              {link.name}
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-brand-accent transition-all duration-300 group-hover:w-full" />
            </button>
          ))}
          <button
            id="nav-admin-btn"
            onClick={onOpenAdmin}
            className="p-2 border border-white/10 hover:border-brand-accent/50 text-zinc-400 hover:text-brand-accent transition-colors rounded-xs cursor-pointer flex items-center justify-center"
            title="Consola de Administración (CMS)"
          >
            <Lock size={14} />
          </button>
          <button
            id="nav-cta-btn"
            onClick={() => handleLinkClick('contacto')}
            className="border-2 border-brand-accent text-brand-accent hover:bg-brand-accent hover:text-brand-black px-5 py-2 font-display text-[10px] tracking-widest uppercase transition-all duration-500 rounded-sm font-bold gold-glow-hover cursor-pointer"
          >
            Contacto
          </button>
        </div>

        {/* Mobile Menu Button */}
        <button
          id="mobile-menu-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-brand-white hover:text-brand-accent transition-colors cursor-pointer p-1"
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Panel */}
      <div
        id="mobile-nav-panel"
        className={`fixed inset-0 top-[73px] bg-brand-black/98 backdrop-blur-lg z-40 transition-all duration-500 ease-in-out md:hidden border-t border-white/5 ${
          isMobileMenuOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-full pointer-events-none'
        }`}
      >
        <div className="flex flex-col items-center justify-center h-[calc(100vh-100px)] space-y-8 px-6">
          {navLinks.map((link) => (
            <button
              id={`mobile-link-${link.id}`}
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className="font-display text-lg tracking-widest text-brand-white hover:text-brand-accent transition-colors duration-300 uppercase py-2 font-bold"
            >
              {link.name}
            </button>
          ))}
          <button
            id="mobile-nav-admin"
            onClick={() => {
              setIsMobileMenuOpen(false);
              onOpenAdmin();
            }}
            className="flex items-center justify-center space-x-2 border border-white/10 hover:border-brand-accent/50 text-zinc-300 hover:text-brand-accent px-8 py-3 font-display text-xs tracking-widest uppercase transition-all duration-500 rounded-sm w-full max-w-xs font-bold"
          >
            <Lock size={12} />
            <span>Acceso Admin / CMS</span>
          </button>
          <button
            id="mobile-nav-cta"
            onClick={() => handleLinkClick('contacto')}
            className="border-2 border-brand-accent text-brand-accent hover:bg-brand-accent hover:text-brand-black px-8 py-3 font-display text-xs tracking-widest uppercase transition-all duration-500 rounded-sm w-full max-w-xs font-bold"
          >
            Presupuesto / Contacto
          </button>
        </div>
      </div>
    </nav>
  );
}
