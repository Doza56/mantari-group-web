import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Check, Plus, Search, SlidersHorizontal } from 'lucide-react';
import { FiberType, Product, ProductCategory } from '../types';

interface CatalogSectionProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
  onQuickAddQuote: (product: Product) => void;
}

const CATEGORIES: ProductCategory[] = [
  'Todos',
  'Sweaters & Chompas',
  'Abrigos & Ruanas',
  'Bufandas & Accesorios',
  'Algodón Pima',
];

const FIBERS: FiberType[] = [
  'Todas',
  '100% Baby Alpaca',
  'Alpaca Suri & Merino',
  'Algodón Pima Orgánico',
  'Mezcla Alpaca & Pima',
];

export const CatalogSection: React.FC<CatalogSectionProps> = ({
  products,
  onSelectProduct,
  onQuickAddQuote,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('Todos');
  const [activeFiber, setActiveFiber] = useState<FiberType>('Todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'featured' | 'price-asc' | 'price-desc'>('featured');
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = products.filter((p) => {
      const catMatch = activeCategory === 'Todos' || p.category === activeCategory;
      const fiberMatch = activeFiber === 'Todas' || p.fiber === activeFiber;
      const qMatch =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.subtitle.toLowerCase().includes(q) ||
        p.sku.toLowerCase().includes(q) ||
        p.fiber.toLowerCase().includes(q);
      return catMatch && fiberMatch && qMatch;
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.pricePen - b.pricePen);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.pricePen - a.pricePen);
    return list;
  }, [products, activeCategory, activeFiber, searchQuery, sortBy]);

  const handleAdd = (e: React.MouseEvent, product: Product) => {
    e.stopPropagation();
    onQuickAddQuote(product);
    setRecentlyAddedId(product.id);
    window.setTimeout(() => {
      setRecentlyAddedId((prev) => (prev === product.id ? null : prev));
    }, 1400);
  };

  return (
    <section id="catalogo" className="bg-[#F6F2EB] py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Title & Intro */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#6B4C35]">
              Catálogo Profesional · B2B &amp; Boutique
            </p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-light text-[#1C1917]">
              Colección Textil Mantari
            </h2>
          </div>

          <p className="max-w-md text-sm font-light leading-relaxed text-[#5C534A]">
            Prendas diseñadas para mercados internacionales y boutiques exclusivas. Cada referencia
            incluye ficha técnica, micronaje certificado y opción de producción OEM/Private Label.
          </p>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 pb-6 hairline-b">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`relative rounded-full px-5 py-2.5 text-xs uppercase tracking-[0.16em] transition-colors cursor-pointer ${
                  isActive ? 'text-[#F6F2EB]' : 'text-[#5C534A] hover:text-[#1C1917]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="catalog-category-pill"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#1C1917]"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            );
          })}
        </div>

        {/* Secondary Fiber Chips + Search & Sort */}
        <div className="mt-6 mb-12 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] text-[#6B4C35] mr-1">
              <SlidersHorizontal className="h-3.5 w-3.5" strokeWidth={1.5} />
              Fibra:
            </span>
            {FIBERS.map((fiber) => (
              <button
                key={fiber}
                type="button"
                onClick={() => setActiveFiber(fiber)}
                className={`rounded-full px-3.5 py-1.5 text-[11px] tracking-wide transition-all cursor-pointer ${
                  activeFiber === fiber
                    ? 'bg-[#6B4C35] text-[#F6F2EB]'
                    : 'bg-[#EFE9DF] text-[#5C534A] hover:bg-[#E6DDD0] hover:text-[#1C1917]'
                }`}
              >
                {fiber}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <div className="relative flex-1 sm:flex-initial">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-[#5C534A]"
                strokeWidth={1.5}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar prenda o SKU..."
                aria-label="Buscar prenda o SKU"
                className="w-full sm:w-56 rounded-full border border-[#1C1917]/15 bg-[#EFE9DF]/70 py-2 pl-9 pr-4 text-xs text-[#1C1917] placeholder:text-[#5C534A]/70 focus:border-[#6B4C35] focus:outline-none"
              />
            </div>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as 'featured' | 'price-asc' | 'price-desc')}
              aria-label="Ordenar prendas"
              className="rounded-full border border-[#1C1917]/15 bg-[#EFE9DF]/70 px-4 py-2 text-xs text-[#1C1917] focus:border-[#6B4C35] focus:outline-none cursor-pointer"
            >
              <option value="featured">Orden: Destacados</option>
              <option value="price-asc">Precio: Menor a mayor</option>
              <option value="price-desc">Precio: Mayor a menor</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        <AnimatePresence mode="popLayout">
          {filteredProducts.length > 0 ? (
            <motion.div
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-14"
            >
              {filteredProducts.map((product) => {
                const isAdded = recentlyAddedId === product.id;
                return (
                  <motion.article
                    layout
                    key={product.id}
                    initial={{ opacity: 0, y: 22 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                    onClick={() => onSelectProduct(product)}
                    className="group cursor-pointer flex flex-col"
                  >
                    {/* Card Image with Secondary Texture Crossfade on Hover */}
                    <div className="editorial-image-wrap relative aspect-[3/4] w-full bg-[#E6DDD0]">
                      <img
                        src={product.image}
                        alt={product.name}
                        loading="lazy"
                        className="h-full w-full object-cover transition-opacity duration-700 group-hover:opacity-0"
                      />
                      <img
                        src={product.secondaryImage}
                        alt={`Detalle textil de ${product.name}`}
                        loading="lazy"
                        className="absolute inset-0 h-full w-full object-cover opacity-0 transition-all duration-700 group-hover:opacity-100 group-hover:scale-105"
                      />

                      {product.badge && (
                        <span className="absolute top-3.5 left-3.5 bg-[#F6F2EB]/92 px-2.5 py-1 text-[10px] uppercase tracking-[0.18em] text-[#1C1917] backdrop-blur-sm">
                          {product.badge}
                        </span>
                      )}

                      <button
                        type="button"
                        onClick={(e) => handleAdd(e, product)}
                        className={`absolute bottom-3.5 right-3.5 flex items-center gap-1.5 rounded-full px-3.5 py-2 text-[10px] uppercase tracking-[0.16em] shadow-md transition-all duration-300 cursor-pointer ${
                          isAdded
                            ? 'bg-[#6B4C35] text-[#F6F2EB] opacity-100 translate-y-0'
                            : 'bg-[#F6F2EB]/95 text-[#1C1917] opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 hover:bg-[#1C1917] hover:text-[#F6F2EB]'
                        }`}
                        aria-label={`Añadir ${product.name} a solicitud`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="h-3 w-3" />
                            <span>Añadido</span>
                          </>
                        ) : (
                          <>
                            <Plus className="h-3 w-3" />
                            <span>Solicitar</span>
                          </>
                        )}
                      </button>
                    </div>

                    {/* Metadata */}
                    <div className="mt-4 flex flex-col flex-1 justify-between">
                      <div>
                        <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.18em] text-[#6B4C35]">
                          <span>{product.sku}</span>
                          <span>{product.micronage}</span>
                        </div>
                        <h3 className="mt-1.5 font-serif text-xl text-[#1C1917] group-hover:text-[#6B4C35] transition-colors flex items-center justify-between gap-2">
                          <span>{product.name}</span>
                          <ArrowUpRight
                            className="h-4 w-4 shrink-0 opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0"
                            strokeWidth={1.5}
                          />
                        </h3>
                        <p className="mt-0.5 text-xs text-[#5C534A]">{product.subtitle}</p>
                      </div>

                      <div className="mt-4 pt-3 hairline-t flex items-center justify-between">
                        {/* Natural Swatches */}
                        <div className="flex items-center gap-1.5" title="Tonos disponibles">
                          {product.colors.map((c) => (
                            <span
                              key={c.name}
                              className="h-3.5 w-3.5 rounded-full border border-[#1C1917]/20"
                              style={{ backgroundColor: c.hex }}
                              title={c.name}
                            />
                          ))}
                        </div>
                        <div className="text-right">
                          <span className="text-xs font-medium text-[#1C1917]">
                            S/ {product.pricePen.toLocaleString('es-PE')}
                          </span>
                          <span className="block text-[10px] text-[#5C534A]">
                            MOQ {product.moqWholesale} u.
                          </span>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="py-16 text-center border border-dashed border-[#1C1917]/20 rounded-sm"
            >
              <p className="font-serif text-2xl text-[#1C1917]">
                No encontramos prendas con ese criterio.
              </p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('Todos');
                  setActiveFiber('Todas');
                  setSearchQuery('');
                }}
                className="mt-4 rounded-full border border-[#1C1917]/25 px-5 py-2 text-xs uppercase tracking-[0.18em] text-[#1C1917] hover:bg-[#1C1917] hover:text-[#F6F2EB] transition-colors cursor-pointer"
              >
                Restablecer filtros
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
