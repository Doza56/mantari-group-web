import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, CheckCircle2, Sparkles } from 'lucide-react';
import { MATERIALS } from '../data/catalog';

gsap.registerPlugin(ScrollTrigger);

export const MaterialsMacro: React.FC = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = MATERIALS[activeIdx];
  const sectionRef = useRef<HTMLElement>(null);
  const imgFrameRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current || !imgFrameRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        imgFrameRef.current,
        { yPercent: 6 },
        {
          yPercent: -6,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="materiales"
      ref={sectionRef}
      className="relative bg-[#1C1917] text-[#F6F2EB] py-20 lg:py-28 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Macro Visual */}
          <div className="lg:col-span-6">
            <div ref={imgFrameRef} className="relative">
              <div className="aspect-[4/3] sm:aspect-square overflow-hidden bg-[#2E2722]">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={current.id}
                    src={current.image}
                    alt={`Fotografía macro de ${current.title}`}
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </AnimatePresence>
              </div>

              {/* Floating Micronage Badge */}
              <div className="mt-4 sm:mt-0 sm:absolute sm:-bottom-6 sm:right-6 bg-[#F6F2EB] text-[#1C1917] p-5 shadow-xl max-w-xs">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#6B4C35]">
                  Especificación Técnica
                </p>
                <p className="mt-1 font-serif text-2xl">{current.micronage}</p>
                <p className="mt-1 text-xs text-[#5C534A]">{current.origin}</p>
              </div>
            </div>
          </div>

          {/* Right Interactive Material Selector */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <p className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.26em] text-[#D5C9B8]">
                <Sparkles className="h-3.5 w-3.5 text-[#8C6A4F]" strokeWidth={1.5} />
                Fibras Nobles del Perú
              </p>
              <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-light text-[#F6F2EB]">
                Materia prima en estado puro
              </h2>
            </div>

            {/* Interactive Tabs */}
            <div className="flex flex-wrap gap-3 border-b border-white/15 pb-5">
              {MATERIALS.map((mat, idx) => (
                <button
                  key={mat.id}
                  type="button"
                  onClick={() => setActiveIdx(idx)}
                  className={`rounded-full px-5 py-2.5 text-xs uppercase tracking-[0.16em] transition-all cursor-pointer ${
                    activeIdx === idx
                      ? 'bg-[#F6F2EB] text-[#1C1917]'
                      : 'border border-white/20 text-[#D5C9B8] hover:border-white/50 hover:text-white'
                  }`}
                >
                  {mat.title}
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[#8C6A4F]">
                    {current.subtitle}
                  </p>
                  <p className="mt-3 text-base font-light leading-relaxed text-[#E6DDD0]/90">
                    {current.description}
                  </p>
                </div>

                <ul className="space-y-3">
                  {current.properties.map((prop) => (
                    <li key={prop} className="flex items-start gap-3 text-sm text-[#D5C9B8]">
                      <CheckCircle2
                        className="h-4 w-4 text-[#8C6A4F] shrink-0 mt-0.5"
                        strokeWidth={1.5}
                      />
                      <span>{prop}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-white/10 flex items-center gap-3 text-xs text-[#D5C9B8]">
                  <Award className="h-4 w-4 text-[#8C6A4F]" strokeWidth={1.5} />
                  <span className="tracking-wide uppercase">{current.certification}</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
