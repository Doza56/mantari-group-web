import React, { useRef } from 'react';
import { motion } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Navigation, Pagination } from 'swiper/modules';
import type { Swiper as SwiperInstance } from 'swiper';
import { ArrowLeft, ArrowRight, Eye } from 'lucide-react';
import { Product } from '../types';

import 'swiper/css';
import 'swiper/css/pagination';

interface CollectionShowcaseProps {
  products: Product[];
  onSelectProduct: (product: Product) => void;
}

export const CollectionShowcase: React.FC<CollectionShowcaseProps> = ({
  products,
  onSelectProduct,
}) => {
  const swiperRef = useRef<SwiperInstance | null>(null);
  const featured = products.slice(0, 6);

  return (
    <section id="coleccion" className="bg-[#EFE9DF] py-20 lg:py-28 overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#6B4C35]">
              Selección Editorial · Temporada 2026
            </p>
            <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-light text-[#1C1917]">
              Siluetas Destacadas
            </h2>
          </motion.div>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => swiperRef.current?.slidePrev()}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#1C1917]/20 text-[#1C1917] transition-colors hover:bg-[#1C1917] hover:text-[#F6F2EB] cursor-pointer"
              aria-label="Prenda anterior"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => swiperRef.current?.slideNext()}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#1C1917]/20 text-[#1C1917] transition-colors hover:bg-[#1C1917] hover:text-[#F6F2EB] cursor-pointer"
              aria-label="Siguiente prenda"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>

        {/* Swiper Carousel */}
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          onSwiper={(swiper) => {
            swiperRef.current = swiper;
          }}
          spaceBetween={24}
          slidesPerView={1.15}
          speed={750}
          autoplay={{
            delay: 4800,
            disableOnInteraction: true,
            pauseOnMouseEnter: true,
          }}
          pagination={{
            clickable: true,
            el: '.mantari-showcase-pagination',
          }}
          breakpoints={{
            640: { slidesPerView: 2.1, spaceBetween: 24 },
            1024: { slidesPerView: 3.15, spaceBetween: 28 },
          }}
          className="mantari-swiper"
        >
          {featured.map((product) => (
            <SwiperSlide key={product.id}>
              <article
                onClick={() => onSelectProduct(product)}
                className="group cursor-pointer select-none"
              >
                <div className="editorial-image-wrap relative aspect-[3/4] w-full bg-[#E6DDD0]">
                  <img
                    src={product.image}
                    alt={`${product.name} — ${product.fiber}`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  {product.badge && (
                    <span className="absolute top-4 left-4 bg-[#F6F2EB]/92 px-3 py-1 text-[10px] uppercase tracking-[0.2em] text-[#1C1917] backdrop-blur-sm">
                      {product.badge}
                    </span>
                  )}

                  <div className="absolute inset-x-4 bottom-4 flex items-center justify-between opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#1C1917]/88 px-4 py-2 text-[11px] uppercase tracking-[0.16em] text-[#F6F2EB] backdrop-blur-sm">
                      <Eye className="h-3.5 w-3.5" strokeWidth={1.5} />
                      Ver Ficha
                    </span>
                  </div>
                </div>

                <div className="mt-4 flex items-start justify-between gap-4">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#6B4C35]">
                      {product.fiber}
                    </p>
                    <h3 className="mt-1 font-serif text-xl text-[#1C1917] group-hover:text-[#6B4C35] transition-colors">
                      {product.name}
                    </h3>
                    <p className="mt-0.5 text-xs text-[#5C534A]">{product.subtitle}</p>
                  </div>
                  <p className="text-sm font-medium text-[#1C1917] whitespace-nowrap">
                    S/ {product.pricePen.toLocaleString('es-PE')}
                  </p>
                </div>
              </article>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="mantari-showcase-pagination mt-10 flex justify-center gap-2" />
      </div>
    </section>
  );
};
