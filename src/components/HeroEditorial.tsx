import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDownRight, ArrowRight, Sparkles } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface HeroEditorialProps {
  onExploreCatalog: () => void;
  onExploreAtelier: () => void;
}

export const HeroEditorial: React.FC<HeroEditorialProps> = ({
  onExploreCatalog,
  onExploreAtelier,
}) => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgImageRef = useRef<HTMLImageElement>(null);
  const floatingCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (bgImageRef.current) {
        gsap.to(bgImageRef.current, {
          yPercent: 14,
          scale: 1.06,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
      if (floatingCardRef.current) {
        gsap.to(floatingCardRef.current, {
          yPercent: -12,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="inicio"
      ref={sectionRef}
      className="relative min-h-screen w-full overflow-hidden bg-[#1C1917] text-[#F6F2EB] flex items-end pb-14 pt-28 lg:pb-20"
    >
      {/* Parallax Editorial Backdrop */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          ref={bgImageRef}
          src="/images/hero-editorial-alpaca.jpg"
          alt="Modelo vistiendo abrigo y tejido de Baby Alpaca MANTARI GROUP en paisaje andino"
          className="h-[112%] w-full object-cover object-center -top-[4%] relative"
          fetchPriority="high"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/90 via-[#1C1917]/38 to-[#1C1917]/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#1C1917]/80 via-[#1C1917]/25 to-transparent" />
      </div>

      {/* Asymmetric Foreground Composition */}
      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          {/* Left Editorial Headline Block */}
          <div className="lg:col-span-7 space-y-7">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#F6F2EB]/25 bg-[#1C1917]/40 px-4 py-1.5 backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#D5C9B8]" strokeWidth={1.5} />
              <span className="text-[9.5px] sm:text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.26em] text-[#E6DDD0]">
                Colección Altiplano · Baby Alpaca &amp; Pima
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-5xl sm:text-6xl lg:text-[5.25rem] font-light leading-[0.98] tracking-[-0.015em] text-[#F6F2EB]"
            >
              El arte del{' '}
              <span className="italic font-light text-[#E6DDD0]">tejido andino</span>{' '}
              en arquitectura contemporánea.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="max-w-xl text-sm sm:text-base font-light leading-relaxed text-[#E6DDD0]/90"
            >
              MANTARI GROUP S.A.C. diseña y confecciona prendas en Baby Alpaca peruana de 19 micrones
              y Algodón Pima orgánico, uniendo trazabilidad altoandina con sastrería de exportación.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.36, ease: [0.22, 1, 0.36, 1] }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={onExploreCatalog}
                className="group inline-flex items-center gap-3 rounded-full bg-[#F6F2EB] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#1C1917] transition-colors hover:bg-[#D5C9B8] cursor-pointer"
              >
                <span>Explorar Catálogo</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  strokeWidth={1.5}
                />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="button"
                onClick={onExploreAtelier}
                className="group inline-flex items-center gap-2.5 rounded-full border border-[#F6F2EB]/35 bg-[#1C1917]/30 px-6 py-3.5 text-xs uppercase tracking-[0.2em] text-[#F6F2EB] backdrop-blur-sm transition-colors hover:bg-[#F6F2EB]/15 cursor-pointer"
              >
                <span>Nuestro Atelier</span>
                <ArrowDownRight className="h-4 w-4 text-[#D5C9B8]" strokeWidth={1.5} />
              </motion.button>
            </motion.div>
          </div>

          {/* Right Layered Editorial Portrait Card */}
          <div className="lg:col-span-5 hidden md:flex justify-end">
            <motion.div
              ref={floatingCardRef}
              initial={{ opacity: 0, y: 35 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-72 lg:w-80 rounded-sm border border-[#F6F2EB]/20 bg-[#1C1917]/65 p-3 backdrop-blur-md shadow-2xl"
            >
              <div className="aspect-[3/4] overflow-hidden">
                <img
                  src="/images/hero-editorial-detail.jpg"
                  alt="Detalle de cárdigan en canalé y bufanda de alpaca Mantari Group"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="mt-3 flex items-center justify-between px-1 pb-1">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#D5C9B8]">
                    Silueta 02 · Atelier Huancayo
                  </p>
                  <p className="font-serif text-lg text-[#F6F2EB]">Cárdigan Ribbing Altiplano</p>
                </div>
                <span className="text-[11px] font-light text-[#E6DDD0]">19.5 µm</span>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Editorial Provenance Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.9 }}
          className="mt-12 pt-6 border-t border-[#F6F2EB]/15 flex flex-wrap items-center justify-between gap-6 text-[11px] uppercase tracking-[0.2em] text-[#D5C9B8]"
        >
          <div className="flex flex-wrap gap-x-8 gap-y-2">
            <span>Origen: Huancayo · Región Junín, Perú</span>
            <span>Certificación RAS &amp; GOTS</span>
          </div>
          <span className="hidden sm:inline">Desplaza para descubrir la colección ↓</span>
        </motion.div>
      </div>
    </section>
  );
};
