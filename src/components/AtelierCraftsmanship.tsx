import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ATELIER_STAGES } from '../data/catalog';

export const AtelierCraftsmanship: React.FC = () => {
  const [activeStage, setActiveStage] = useState(1);

  return (
    <section id="atelier" className="bg-[#EFE9DF] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-14">
          <div className="lg:col-span-7">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#6B4C35]">
              Procesos de Confección &amp; Manufactura
            </p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-light text-[#1C1917]">
              Precisión industrial y oficio artesanal en nuestro taller
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm font-light leading-relaxed text-[#5C534A]">
            Cada prenda atraviesa cuatro etapas auditadas en nuestra planta de fabricación en
            Huancayo, región Junín: desde la clasificación táctil de la fibra hasta el remallado
            punto por punto y la costura de acabado.
          </p>
        </div>

        {/* Documentary Dual Photography + Stage Selector */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Stages List */}
          <div className="lg:col-span-5 space-y-2">
            {ATELIER_STAGES.map((stage, idx) => {
              const isSelected = activeStage === idx;
              return (
                <button
                  key={stage.number}
                  type="button"
                  onClick={() => setActiveStage(idx)}
                  className={`w-full text-left p-5 transition-all duration-300 border-l-2 cursor-pointer ${
                    isSelected
                      ? 'border-[#6B4C35] bg-[#F6F2EB] shadow-sm'
                      : 'border-[#1C1917]/15 bg-transparent hover:bg-[#F6F2EB]/60'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] uppercase tracking-[0.22em] text-[#6B4C35]">
                      Etapa {stage.number} · {stage.location}
                    </span>
                  </div>
                  <h3 className="mt-1.5 font-serif text-2xl text-[#1C1917]">{stage.title}</h3>
                  {isSelected && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      transition={{ duration: 0.35 }}
                      className="mt-3 space-y-2"
                    >
                      <p className="text-sm font-light leading-relaxed text-[#5C534A]">
                        {stage.description}
                      </p>
                      <p className="text-[11px] uppercase tracking-[0.16em] text-[#6B4C35] pt-1">
                        {stage.detail}
                      </p>
                    </motion.div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Right Layered Atelier Photography */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7 }}
              className="sm:col-span-7"
            >
              <div className="editorial-image-wrap aspect-[3/4] w-full shadow-lg">
                <img
                  src="/images/production-sewing-craft.jpg"
                  alt="Confección textil de precisión en máquina de coser del taller Mantari Group"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
              <p className="mt-3 text-xs text-[#5C534A] tracking-wide">
                Confección fina y control de costuras en atelier certificado.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 36 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="sm:col-span-5 space-y-5"
            >
              <div className="editorial-image-wrap aspect-[3/4] w-full shadow-lg">
                <img
                  src="/images/production-atelier-knitting.jpg"
                  alt="Maestro sastre trabajando en taller textil con carretes de hilo y patronaje"
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="bg-[#F6F2EB] p-5 hairline-all">
                <p className="text-[10px] uppercase tracking-[0.22em] text-[#6B4C35]">
                  Capacidad Exportadora
                </p>
                <p className="mt-1 font-serif text-xl text-[#1C1917]">
                  Desarrollo de colecciones Private Label &amp; OEM
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#5C534A]">
                  Muestrario en 18 días hábiles y despacho aéreo/marítimo con certificado de origen
                  peruano.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
