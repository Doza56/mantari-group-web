import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { LOOKBOOK_FRAMES } from '../data/catalog';
import { LookbookFrame } from '../types';

export const LookbookGallery: React.FC = () => {
  const [selectedFrame, setSelectedFrame] = useState<LookbookFrame | null>(null);

  const selectedIndex = selectedFrame
    ? LOOKBOOK_FRAMES.findIndex((f) => f.id === selectedFrame.id)
    : -1;

  const navigate = (dir: -1 | 1) => {
    if (selectedIndex < 0) return;
    const nextIdx = (selectedIndex + dir + LOOKBOOK_FRAMES.length) % LOOKBOOK_FRAMES.length;
    setSelectedFrame(LOOKBOOK_FRAMES[nextIdx]);
  };

  useEffect(() => {
    if (!selectedFrame) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedFrame(null);
      if (e.key === 'ArrowRight') navigate(1);
      if (e.key === 'ArrowLeft') navigate(-1);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  return (
    <section id="lookbook" className="bg-[#F6F2EB] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#6B4C35]">
              Campaña Editorial · Archivo Visual
            </p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-light text-[#1C1917]">
              Lookbook Interactivo
            </h2>
          </div>
          <p className="max-w-md text-sm font-light text-[#5C534A]">
            Explora cada fotografía en formato ampliado para apreciar la caída, textura y luz de
            nuestras prendas y talleres.
          </p>
        </div>

        {/* Asymmetric Editorial Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {LOOKBOOK_FRAMES.map((frame, idx) => {
            const colSpan =
              frame.aspect === 'wide'
                ? 'md:col-span-7'
                : frame.aspect === 'square'
                  ? 'md:col-span-5'
                  : 'md:col-span-4';

            const aspectClass =
              frame.aspect === 'wide'
                ? 'aspect-[16/10]'
                : frame.aspect === 'square'
                  ? 'aspect-[4/3]'
                  : 'aspect-[3/4]';

            return (
              <motion.figure
                key={frame.id}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: 0.05 * idx }}
                onClick={() => setSelectedFrame(frame)}
                className={`group relative cursor-pointer ${colSpan}`}
              >
                <div className={`editorial-image-wrap relative w-full ${aspectClass}`}>
                  <img
                    src={frame.image}
                    alt={`${frame.title} — ${frame.caption}`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-[#1C1917]/0 transition-colors duration-500 group-hover:bg-[#1C1917]/30" />
                  <span className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full bg-[#F6F2EB]/90 text-[#1C1917] opacity-0 scale-90 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100">
                    <Expand className="h-4 w-4" strokeWidth={1.5} />
                  </span>
                </div>

                <figcaption className="mt-3 flex items-baseline justify-between gap-4">
                  <div>
                    <p className="font-serif text-xl text-[#1C1917]">{frame.title}</p>
                    <p className="text-xs text-[#5C534A]">{frame.garments}</p>
                  </div>
                  <span className="text-[10px] uppercase tracking-[0.2em] text-[#6B4C35] whitespace-nowrap">
                    {frame.season}
                  </span>
                </figcaption>
              </motion.figure>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedFrame && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedFrame(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/92 p-4 sm:p-8 backdrop-blur-md"
          >
            <button
              type="button"
              onClick={() => setSelectedFrame(null)}
              className="absolute top-5 right-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 text-[#F6F2EB] hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Cerrar galería"
            >
              <X className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                navigate(-1);
              }}
              className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#1C1917]/60 text-[#F6F2EB] hover:bg-[#F6F2EB] hover:text-[#1C1917] transition-colors cursor-pointer"
              aria-label="Fotografía anterior"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                navigate(1);
              }}
              className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#1C1917]/60 text-[#F6F2EB] hover:bg-[#F6F2EB] hover:text-[#1C1917] transition-colors cursor-pointer"
              aria-label="Siguiente fotografía"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            <motion.div
              key={selectedFrame.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl w-full flex flex-col items-center"
            >
              <img
                src={selectedFrame.image}
                alt={selectedFrame.title}
                className="max-h-[74vh] w-auto object-contain shadow-2xl"
              />
              <div className="mt-5 text-center text-[#F6F2EB] max-w-xl">
                <p className="text-[10px] uppercase tracking-[0.26em] text-[#D5C9B8]">
                  {selectedFrame.season} · {selectedFrame.location}
                </p>
                <h3 className="mt-1 font-serif text-3xl font-light">{selectedFrame.title}</h3>
                <p className="mt-1.5 text-sm font-light text-[#D5C9B8]">
                  {selectedFrame.caption}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
