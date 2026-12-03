import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, ShoppingBag, X } from 'lucide-react';

interface NavbarProps {
  quoteCount: number;
  onOpenQuote: () => void;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'coleccion', label: 'Colección' },
  { id: 'catalogo', label: 'Catálogo' },
  { id: 'materiales', label: 'Materiales' },
  { id: 'atelier', label: 'Atelier' },
  { id: 'sostenibilidad', label: 'Sostenibilidad' },
  { id: 'lookbook', label: 'Lookbook' },
];

export const Navbar: React.FC<NavbarProps> = ({
  quoteCount,
  onOpenQuote,
  onNavigate,
}) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'bg-[#F6F2EB]/92 backdrop-blur-md border-b border-[#1C1917]/10 py-3.5'
            : 'bg-gradient-to-b from-[#1C1917]/45 via-[#1C1917]/20 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          {/* Brand Wordmark */}
          <button
            type="button"
            onClick={() => handleLinkClick('inicio')}
            className="group flex flex-col items-start text-left focus:outline-none"
            aria-label="MANTARI GROUP S.A.C. Inicio"
          >
            <span
              className={`font-serif text-2xl tracking-[0.22em] font-medium transition-colors duration-300 ${
                scrolled ? 'text-[#1C1917]' : 'text-[#F6F2EB]'
              }`}
            >
              MANTARI
            </span>
            <span
              className={`text-[9px] tracking-[0.34em] uppercase transition-colors duration-300 ${
                scrolled ? 'text-[#6B4C35]' : 'text-[#E6DDD0]'
              }`}
            >
              GROUP S.A.C. · HUANCAYO
            </span>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Navegación principal">
            {NAV_LINKS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className={`relative text-xs uppercase tracking-[0.18em] transition-colors duration-300 py-1 group cursor-pointer ${
                  scrolled
                    ? 'text-[#1C1917]/80 hover:text-[#6B4C35]'
                    : 'text-[#F6F2EB]/90 hover:text-white'
                }`}
              >
                {item.label}
                <span
                  className={`absolute bottom-0 left-0 h-[1px] w-0 transition-all duration-300 group-hover:w-full ${
                    scrolled ? 'bg-[#6B4C35]' : 'bg-[#F6F2EB]'
                  }`}
                />
              </button>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="button"
              onClick={onOpenQuote}
              className={`flex items-center gap-2.5 rounded-full px-4 py-2 text-xs uppercase tracking-[0.14em] transition-all duration-300 cursor-pointer ${
                scrolled
                  ? 'border border-[#1C1917]/20 bg-[#1C1917] text-[#F6F2EB] hover:bg-[#6B4C35] hover:border-[#6B4C35]'
                  : 'border border-[#F6F2EB]/40 bg-[#1C1917]/40 text-[#F6F2EB] backdrop-blur-sm hover:bg-[#F6F2EB] hover:text-[#1C1917]'
              }`}
            >
              <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span className="hidden sm:inline">Solicitud</span>
              <span className="inline-flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#8C6A4F] px-1 text-[10px] font-medium text-[#F6F2EB]">
                {quoteCount}
              </span>
            </motion.button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className={`lg:hidden p-2 rounded-full transition-colors cursor-pointer ${
                scrolled ? 'text-[#1C1917] hover:bg-[#E6DDD0]' : 'text-[#F6F2EB] hover:bg-white/10'
              }`}
              aria-label="Abrir menú"
            >
              <Menu className="h-5 w-5" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="fixed inset-0 z-50 bg-[#1C1917] text-[#F6F2EB] flex flex-col justify-between p-8"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="font-serif text-2xl tracking-[0.22em]">MANTARI</p>
                <p className="text-[10px] tracking-[0.3em] text-[#D5C9B8]">GROUP S.A.C.</p>
              </div>
              <button
                type="button"
                onClick={() => setMobileOpen(false)}
                className="p-2 rounded-full border border-white/15 hover:bg-white/10 transition-colors cursor-pointer"
                aria-label="Cerrar menú"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <nav className="flex flex-col gap-5 my-auto" aria-label="Menú móvil">
              {NAV_LINKS.map((item, idx) => (
                <motion.button
                  key={item.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.06 * idx, duration: 0.4 }}
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className="text-left font-serif text-4xl font-light tracking-wide text-[#F6F2EB] hover:text-[#D5C9B8] transition-colors cursor-pointer"
                >
                  <span className="text-xs font-sans tracking-[0.2em] text-[#8C6A4F] mr-4">
                    0{idx + 1}
                  </span>
                  {item.label}
                </motion.button>
              ))}
            </nav>

            <div className="pt-6 border-t border-white/10 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-[#D5C9B8] tracking-wider">
                Huancayo · Región Junín · Fabricación Textil
              </p>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  handleLinkClick('contacto');
                }}
                className="text-xs uppercase tracking-[0.2em] text-[#F6F2EB] underline underline-offset-4 text-left cursor-pointer"
              >
                Contacto Corporativo →
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
