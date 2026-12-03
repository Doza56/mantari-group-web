import React from 'react';
import { ArrowUp } from 'lucide-react';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-[#1C1917] text-[#E6DDD0] pt-16 pb-10">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-14 border-b border-white/10">
          <div className="md:col-span-5 space-y-4">
            <p className="font-serif text-3xl tracking-[0.22em] text-[#F6F2EB]">MANTARI</p>
            <p className="text-[10px] uppercase tracking-[0.3em] text-[#8C6A4F]">
              MANTARI GROUP S.A.C. · HUANCAYO, JUNÍN
            </p>
            <p className="max-w-sm text-xs font-light leading-relaxed text-[#D5C9B8]/80">
              Empresa dedicada a la fabricación de prendas de vestir en Baby Alpaca y Algodón Pima
              orgánico. Av. Mártir José Olaya Nro. 290, Huancayo, región Junín.
            </p>
          </div>

          <div className="md:col-span-3 space-y-3">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#8C6A4F]">Navegación</p>
            <ul className="space-y-2 text-xs text-[#D5C9B8]">
              {[
                { id: 'coleccion', label: 'Colección Destacada' },
                { id: 'catalogo', label: 'Catálogo Textil' },
                { id: 'materiales', label: 'Fibras & Micronaje' },
                { id: 'atelier', label: 'Proceso & Atelier' },
                { id: 'sostenibilidad', label: 'Sostenibilidad' },
                { id: 'lookbook', label: 'Lookbook' },
              ].map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className="hover:text-[#F6F2EB] transition-colors cursor-pointer"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4 space-y-3">
            <p className="text-[10px] uppercase tracking-[0.24em] text-[#8C6A4F]">
              Estándares &amp; Origen
            </p>
            <p className="text-xs font-light leading-relaxed text-[#D5C9B8]/85">
              RAS (Responsible Alpaca Standard) · GOTS Organic Cotton · OEKO-TEX® Standard 100 ·
              Marca Perú Textil.
            </p>
            <div className="pt-3">
              <button
                type="button"
                onClick={() => onNavigate('inicio')}
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-[10px] uppercase tracking-[0.2em] text-[#F6F2EB] hover:bg-[#F6F2EB] hover:text-[#1C1917] transition-colors cursor-pointer"
              >
                <span>Volver arriba</span>
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-[#D5C9B8]/60">
          <p>© 2026 MANTARI GROUP S.A.C. Todos los derechos reservados.</p>
          <p>Av. Mártir José Olaya Nro. 290 · Huancayo, Región Junín</p>
        </div>
      </div>
    </footer>
  );
};
