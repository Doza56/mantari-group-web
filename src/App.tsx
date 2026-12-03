import { useCallback, useEffect, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import { PRODUCTS } from './data/catalog';
import { Product, QuoteItem } from './types';
import { Navbar } from './components/Navbar';
import { HeroEditorial } from './components/HeroEditorial';
import { BrandManifesto } from './components/BrandManifesto';
import { CollectionShowcase } from './components/CollectionShowcase';
import { CatalogSection } from './components/CatalogSection';
import { MaterialsMacro } from './components/MaterialsMacro';
import { AtelierCraftsmanship } from './components/AtelierCraftsmanship';
import { SustainabilityAndes } from './components/SustainabilityAndes';
import { LookbookGallery } from './components/LookbookGallery';
import { ProductModal } from './components/ProductModal';
import { ContactAndQuoteDrawer } from './components/ContactAndQuoteDrawer';
import { Footer } from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

const STORAGE_KEY = 'mantari_quote_items_v2';

export function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved) as QuoteItem[];
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(quoteItems));
    } catch {
      // Ignore storage errors
    }
  }, [quoteItems]);

  // Lenis smooth scrolling + GSAP ScrollTrigger sync
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    lenis.on('scroll', ScrollTrigger.update);

    const tickerCallback = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerCallback);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCallback);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: -64 });
    } else {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleAddToQuote = useCallback(
    (product: Product, color?: string, size?: string) => {
      const chosenColor = color || product.colors[0]?.name || 'Natural';
      const chosenSize = size || product.sizes[0] || 'M';

      setQuoteItems((prev) => {
        const idx = prev.findIndex(
          (item) =>
            item.product.sku === product.sku &&
            item.selectedColor === chosenColor &&
            item.selectedSize === chosenSize
        );
        if (idx >= 0) {
          const updated = [...prev];
          updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + 1 };
          return updated;
        }
        return [
          ...prev,
          { product, selectedColor: chosenColor, selectedSize: chosenSize, quantity: 1 },
        ];
      });
    },
    []
  );

  const handleUpdateQty = useCallback(
    (sku: string, color: string, size: string, delta: number) => {
      setQuoteItems((prev) =>
        prev
          .map((item) =>
            item.product.sku === sku &&
            item.selectedColor === color &&
            item.selectedSize === size
              ? { ...item, quantity: item.quantity + delta }
              : item
          )
          .filter((item) => item.quantity > 0)
      );
    },
    []
  );

  const handleRemoveItem = useCallback((sku: string, color: string, size: string) => {
    setQuoteItems((prev) =>
      prev.filter(
        (item) =>
          !(
            item.product.sku === sku &&
            item.selectedColor === color &&
            item.selectedSize === size
          )
      )
    );
  }, []);

  const quoteCount = quoteItems.reduce((acc, item) => acc + item.quantity, 0);

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F6F2EB] text-[#1C1917]">
        <Navbar
          quoteCount={quoteCount}
          onOpenQuote={() => setIsDrawerOpen(true)}
          onNavigate={handleNavigate}
        />

        <main>
          <HeroEditorial
            onExploreCatalog={() => handleNavigate('catalogo')}
            onExploreAtelier={() => handleNavigate('atelier')}
          />

          <BrandManifesto />

          <CollectionShowcase
            products={PRODUCTS}
            onSelectProduct={setSelectedProduct}
          />

          <CatalogSection
            products={PRODUCTS}
            onSelectProduct={setSelectedProduct}
            onQuickAddQuote={(p) => handleAddToQuote(p)}
          />

          <MaterialsMacro />

          <AtelierCraftsmanship />

          <SustainabilityAndes />

          <LookbookGallery />

          <ContactAndQuoteDrawer
            quoteItems={quoteItems}
            isDrawerOpen={isDrawerOpen}
            onCloseDrawer={() => setIsDrawerOpen(false)}
            onUpdateQty={handleUpdateQty}
            onRemoveItem={handleRemoveItem}
            onClearQuote={() => setQuoteItems([])}
          />
        </main>

        <Footer onNavigate={handleNavigate} />

        <ProductModal
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToQuote={(p, c, s) => handleAddToQuote(p, c, s)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
