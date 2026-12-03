import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Layers, MapPin, ShieldCheck, X } from 'lucide-react';
import { Product } from '../types';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToQuote: (product: Product, color: string, size: string) => void;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToQuote,
}) => {
  const [selectedColor, setSelectedColor] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [activeImage, setActiveImage] = useState<'primary' | 'secondary'>('primary');
  const [added, setAdded] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors[0]?.name ?? '');
      setSelectedSize(product.sizes[0] ?? '');
      setActiveImage('primary');
      setAdded(false);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/75 p-4 sm:p-6 backdrop-blur-sm overflow-y-auto"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-label={`Ficha técnica de ${product.name}`}
            className="relative grid w-full max-w-4xl grid-cols-1 md:grid-cols-12 bg-[#F6F2EB] text-[#1C1917] shadow-2xl overflow-hidden my-auto max-h-[92vh]"
          >
            <button
              type="button"
              onClick={onClose}
              className="absolute top-4 right-4 z-20 flex h-9 w-9 items-center justify-center rounded-full bg-[#F6F2EB]/90 text-[#1C1917] border border-[#1C1917]/15 hover:bg-[#1C1917] hover:text-[#F6F2EB] transition-colors cursor-pointer"
              aria-label="Cerrar ficha técnica"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Left Visual Column */}
            <div className="md:col-span-6 bg-[#E6DDD0] flex flex-col">
              <div className="relative aspect-[3/4] w-full overflow-hidden">
                <img
                  src={activeImage === 'primary' ? product.image : product.secondaryImage}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="grid grid-cols-2 gap-2 p-3 bg-[#EFE9DF]">
                <button
                  type="button"
                  onClick={() => setActiveImage('primary')}
                  className={`flex items-center gap-2 p-1.5 text-left border transition-colors cursor-pointer ${
                    activeImage === 'primary'
                      ? 'border-[#6B4C35] bg-[#F6F2EB]'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={product.image}
                    alt="Vista prenda"
                    className="h-10 w-8 object-cover"
                  />
                  <span className="text-[10px] uppercase tracking-[0.14em]">Silueta</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveImage('secondary')}
                  className={`flex items-center gap-2 p-1.5 text-left border transition-colors cursor-pointer ${
                    activeImage === 'secondary'
                      ? 'border-[#6B4C35] bg-[#F6F2EB]'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <img
                    src={product.secondaryImage}
                    alt="Detalle fibra"
                    className="h-10 w-8 object-cover"
                  />
                  <span className="text-[10px] uppercase tracking-[0.14em]">Textura &amp; Proceso</span>
                </button>
              </div>
            </div>

            {/* Right Specs Column */}
            <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between overflow-y-auto">
              <div className="space-y-5">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#6B4C35]">
                    {product.sku} · {product.category}
                  </p>
                  <h3 className="mt-1.5 font-serif text-3xl font-light text-[#1C1917]">
                    {product.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#5C534A]">{product.subtitle}</p>
                </div>

                <div className="flex items-baseline justify-between py-3 hairline-t hairline-b">
                  <div>
                    <span className="font-serif text-2xl text-[#1C1917]">
                      S/ {product.pricePen.toLocaleString('es-PE')}
                    </span>
                    <span className="ml-2 text-[11px] text-[#5C534A]">Referencia Taller / Boutique</span>
                  </div>
                  <span className="text-[11px] uppercase tracking-[0.14em] text-[#6B4C35]">
                    MOQ {product.moqWholesale} unid.
                  </span>
                </div>

                <p className="text-sm font-light leading-relaxed text-[#5C534A]">
                  {product.description}
                </p>

                {/* Color Selection */}
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#1C1917] mb-2">
                    Tono Natural: <span className="text-[#6B4C35]">{selectedColor}</span>
                  </p>
                  <div className="flex flex-wrap gap-2.5">
                    {product.colors.map((c) => (
                      <button
                        key={c.name}
                        type="button"
                        onClick={() => setSelectedColor(c.name)}
                        className={`flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs transition-all cursor-pointer ${
                          selectedColor === c.name
                            ? 'border-[#1C1917] bg-[#EFE9DF]'
                            : 'border-[#1C1917]/15 hover:border-[#6B4C35]'
                        }`}
                      >
                        <span
                          className="h-3.5 w-3.5 rounded-full border border-[#1C1917]/20"
                          style={{ backgroundColor: c.hex }}
                        />
                        <span>{c.name}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Size Selection */}
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-[#1C1917] mb-2">
                    Talla / Formato
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`min-w-[44px] rounded-sm border px-3 py-1.5 text-xs transition-colors cursor-pointer ${
                          selectedSize === size
                            ? 'border-[#1C1917] bg-[#1C1917] text-[#F6F2EB]'
                            : 'border-[#1C1917]/20 text-[#1C1917] hover:border-[#6B4C35]'
                        }`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Technical Specs */}
                <div className="space-y-2 rounded-sm bg-[#EFE9DF] p-4 text-xs text-[#5C534A]">
                  <div className="flex items-center gap-2.5">
                    <Layers className="h-3.5 w-3.5 text-[#6B4C35] shrink-0" strokeWidth={1.5} />
                    <span>
                      <strong className="font-medium text-[#1C1917]">Composición:</strong>{' '}
                      {product.fiber} ({product.micronage}) · {product.gauge}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <MapPin className="h-3.5 w-3.5 text-[#6B4C35] shrink-0" strokeWidth={1.5} />
                    <span>
                      <strong className="font-medium text-[#1C1917]">Trazabilidad:</strong>{' '}
                      {product.origin}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5">
                    <ShieldCheck className="h-3.5 w-3.5 text-[#6B4C35] shrink-0" strokeWidth={1.5} />
                    <span>{product.craftNotes}</span>
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 hairline-t flex gap-3">
                <motion.button
                  whileTap={{ scale: 0.98 }}
                  type="button"
                  onClick={() => {
                    onAddToQuote(product, selectedColor, selectedSize);
                    setAdded(true);
                  }}
                  className="flex-1 flex items-center justify-center gap-2 rounded-full bg-[#1C1917] py-3.5 text-xs uppercase tracking-[0.2em] text-[#F6F2EB] hover:bg-[#6B4C35] transition-colors cursor-pointer"
                >
                  {added ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Agregado a Solicitud</span>
                    </>
                  ) : (
                    <span>Agregar a Lista de Cotización</span>
                  )}
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
