import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Droplets, Leaf, Recycle } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const PILLARS = [
  {
    icon: Leaf,
    title: 'Pastoreo Regenerativo',
    desc: 'Alpacas criadas en libertad sobre praderas naturales del altiplano peruano sin degradación del suelo.',
  },
  {
    icon: Droplets,
    title: 'Tintes Botánicos & Agua Circular',
    desc: 'El 72% del agua empleada en lavado y acabado se filtra y recircula; priorizamos fibras en 22 tonos sin teñir.',
  },
  {
    icon: Recycle,
    title: 'Cero Desperdicio en Tejido',
    desc: 'Tejido integral "fully-fashioned" panel por panel que reduce las mermas de corte en más de un 85%.',
  },
];

export const SustainabilityAndes: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const bgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced || !sectionRef.current || !bgRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bgRef.current,
        { yPercent: -10, scale: 1.08 },
        {
          yPercent: 10,
          scale: 1.08,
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
      id="sostenibilidad"
      ref={sectionRef}
      className="relative min-h-[84vh] w-full overflow-hidden bg-[#1C1917] text-[#F6F2EB] flex items-center py-24"
    >
      {/* Parallax Andean Highlands Backdrop */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        <img
          ref={bgRef}
          src="/images/sustainability-andes-fibers.jpg"
          alt="Alpacas pastando libremente en el altiplano andino peruano al amanecer"
          loading="lazy"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#1C1917]/92 via-[#1C1917]/60 to-[#1C1917]/45" />
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 w-full">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-[11px] uppercase tracking-[0.28em] text-[#D5C9B8]"
          >
            Sostenibilidad &amp; Origen Responsable
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, delay: 0.1 }}
            className="mt-4 font-serif text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.05]"
          >
            Moda regenerativa desde los 4,200 metros hasta el guardarropa global.
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.75, delay: 0.18 }}
            className="mt-6 max-w-2xl text-base font-light leading-relaxed text-[#E6DDD0]/90"
          >
            Trabajamos en alianza directa con comunidades productoras de la sierra central en
            Junín, Huancavelica y Pasco, garantizando comercio justo, esquila ética anual y
            preservación de ecotipos ancestrales de alpaca de fibra fina.
          </motion.p>
        </div>

        <div className="mt-14 grid grid-cols-1 md:grid-cols-3 gap-6">
          {PILLARS.map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.1 * idx }}
                className="rounded-sm border border-[#F6F2EB]/18 bg-[#1C1917]/65 p-7 backdrop-blur-md"
              >
                <Icon className="h-5 w-5 text-[#D5C9B8]" strokeWidth={1.5} />
                <h3 className="mt-4 font-serif text-2xl text-[#F6F2EB]">{pillar.title}</h3>
                <p className="mt-2.5 text-sm font-light leading-relaxed text-[#D5C9B8]">
                  {pillar.desc}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
