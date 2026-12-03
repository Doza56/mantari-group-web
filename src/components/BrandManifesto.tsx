import React from 'react';
import { motion } from 'framer-motion';

const METRICS = [
  { value: '19.0 µm', label: 'Finura promedio en Baby Alpaca de primera esquila' },
  { value: '22+', label: 'Tonalidades naturales de fibra sin tintes sintéticos' },
  { value: '4,200 m', label: 'Altitud de comunidades alpaqueras aliadas en los Andes' },
  { value: '100%', label: 'Trazabilidad textil de origen en cada lote exportado' },
];

export const BrandManifesto: React.FC = () => {
  return (
    <section className="relative bg-[#F6F2EB] py-20 lg:py-28 hairline-b">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-4"
          >
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#6B4C35]">
              Casa Textil Peruana
            </p>
            <h2 className="mt-3 font-serif text-3xl sm:text-4xl font-light text-[#1C1917] leading-tight">
              Herencia altoandina traducida en lujo silencioso.
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-8 space-y-10"
          >
            <p className="text-lg sm:text-xl font-light leading-relaxed text-[#5C534A]">
              En <strong className="font-medium text-[#1C1917]">MANTARI GROUP S.A.C.</strong>{' '}
              preservamos el vínculo directo entre las comunidades criadoras de los Andes del sur
              y las pasarelas contemporáneas. Cada prenda nace de vellones seleccionados a mano,
              hilados de baja torsión y una confección precisa que honra la nobleza de la fibra.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 pt-6 hairline-t">
              {METRICS.map((metric, idx) => (
                <motion.div
                  key={metric.value}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.08 * idx }}
                >
                  <p className="font-serif text-3xl sm:text-4xl font-light text-[#6B4C35]">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#5C534A]">{metric.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
