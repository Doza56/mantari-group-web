import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, Mail, MapPin, Minus, Phone, Plus, Send, Trash2, X } from 'lucide-react';
import { QuoteItem } from '../types';

interface ContactAndQuoteDrawerProps {
  quoteItems: QuoteItem[];
  isDrawerOpen: boolean;
  onCloseDrawer: () => void;
  onUpdateQty: (sku: string, color: string, size: string, delta: number) => void;
  onRemoveItem: (sku: string, color: string, size: string) => void;
  onClearQuote: () => void;
}

export const ContactAndQuoteDrawer: React.FC<ContactAndQuoteDrawerProps> = ({
  quoteItems,
  isDrawerOpen,
  onCloseDrawer,
  onUpdateQty,
  onRemoveItem,
  onClearQuote,
}) => {
  const [formState, setFormState] = useState({
    name: '',
    company: '',
    email: '',
    inquiryType: 'Exportación B2B / Private Label',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const totalEstimated = quoteItems.reduce(
    (sum, item) => sum + item.product.pricePen * item.quantity,
    0
  );

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    window.setTimeout(() => {
      setSubmitted(false);
      setFormState({
        name: '',
        company: '',
        email: '',
        inquiryType: 'Exportación B2B / Private Label',
        message: '',
      });
    }, 4500);
  };

  return (
    <>
      {/* Corporate Contact & Showroom Section */}
      <section id="contacto" className="bg-[#EFE9DF] py-20 lg:py-28 hairline-t">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            {/* Left Info */}
            <div className="lg:col-span-5 space-y-8">
              <div>
                <p className="text-[11px] uppercase tracking-[0.26em] text-[#6B4C35]">
                  Atención Corporativa &amp; Showrooms
                </p>
                <h2 className="mt-3 font-serif text-4xl sm:text-5xl font-light text-[#1C1917]">
                  Conecte con Mantari Group S.A.C.
                </h2>
                <p className="mt-4 text-sm font-light leading-relaxed text-[#5C534A]">
                  MANTARI GROUP S.A.C. es una empresa dedicada a la fabricación de prendas de vestir
                  en Huancayo, región Junín. Atendemos pedidos mayoristas, producción de colecciones y
                  citas en nuestra sede principal.
                </p>
              </div>

              <div className="space-y-5 pt-4 hairline-t text-sm text-[#5C534A]">
                <div className="flex items-start gap-3.5">
                  <MapPin className="h-4 w-4 text-[#6B4C35] mt-1 shrink-0" strokeWidth={1.5} />
                  <div>
                    <p className="font-medium text-[#1C1917]">Planta de Fabricación &amp; Sede Principal</p>
                    <p>Av. Mártir José Olaya Nro. 290 · Huancayo, Región Junín, Perú</p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <MapPin className="h-4 w-4 text-[#6B4C35] mt-1 shrink-0" strokeWidth={1.5} />
                  <div>
                    <p className="font-medium text-[#1C1917]">Valle del Mantaro</p>
                    <p>Confección textil andina y atención a distribuidores nacionales</p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5">
                  <Mail className="h-4 w-4 text-[#6B4C35] shrink-0" strokeWidth={1.5} />
                  <a
                    href="mailto:comercial@mantarigroup.pe"
                    className="hover:text-[#6B4C35] transition-colors"
                  >
                    comercial@mantarigroup.pe
                  </a>
                </div>

                <div className="flex items-center gap-3.5">
                  <Phone className="h-4 w-4 text-[#6B4C35] shrink-0" strokeWidth={1.5} />
                  <span>Atención Comercial · Huancayo, Junín (Lunes a Sábado)</span>
                </div>
              </div>
            </div>

            {/* Right Inquiry Form */}
            <div className="lg:col-span-7 bg-[#F6F2EB] p-7 sm:p-10 hairline-all shadow-sm">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-16 text-center space-y-4"
                >
                  <CheckCircle2
                    className="h-12 w-12 text-[#6B4C35] mx-auto"
                    strokeWidth={1.25}
                  />
                  <h3 className="font-serif text-3xl text-[#1C1917]">
                    Solicitud recibida con éxito
                  </h3>
                  <p className="max-w-md mx-auto text-sm font-light text-[#5C534A]">
                    Nuestro equipo comercial de MANTARI GROUP S.A.C. responderá en menos de 24 horas
                    hábiles con las fichas técnicas solicitadas.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[10px] uppercase tracking-[0.2em] text-[#6B4C35] mb-2"
                      >
                        Nombre completo *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        placeholder="Ej. Valeria Mendoza"
                        className="w-full border-b border-[#1C1917]/20 bg-transparent py-2.5 text-sm text-[#1C1917] placeholder:text-[#5C534A]/50 focus:border-[#6B4C35] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-company"
                        className="block text-[10px] uppercase tracking-[0.2em] text-[#6B4C35] mb-2"
                      >
                        Empresa / Boutique
                      </label>
                      <input
                        id="contact-company"
                        type="text"
                        value={formState.company}
                        onChange={(e) => setFormState({ ...formState, company: e.target.value })}
                        placeholder="Ej. Casa Andina Paris"
                        className="w-full border-b border-[#1C1917]/20 bg-transparent py-2.5 text-sm text-[#1C1917] placeholder:text-[#5C534A]/50 focus:border-[#6B4C35] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[10px] uppercase tracking-[0.2em] text-[#6B4C35] mb-2"
                      >
                        Correo electrónico *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        placeholder="nombre@empresa.com"
                        className="w-full border-b border-[#1C1917]/20 bg-transparent py-2.5 text-sm text-[#1C1917] placeholder:text-[#5C534A]/50 focus:border-[#6B4C35] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-type"
                        className="block text-[10px] uppercase tracking-[0.2em] text-[#6B4C35] mb-2"
                      >
                        Tipo de requerimiento
                      </label>
                      <select
                        id="contact-type"
                        value={formState.inquiryType}
                        onChange={(e) =>
                          setFormState({ ...formState, inquiryType: e.target.value })
                        }
                        className="w-full border-b border-[#1C1917]/20 bg-transparent py-2.5 text-sm text-[#1C1917] focus:border-[#6B4C35] focus:outline-none cursor-pointer"
                      >
                        <option>Exportación B2B / Private Label</option>
                        <option>Compra de Colección Boutique</option>
                        <option>Muestrario de Hilados &amp; Fibras</option>
                        <option>Cita en Planta / Showroom Huancayo</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[10px] uppercase tracking-[0.2em] text-[#6B4C35] mb-2"
                    >
                      Detalles del proyecto o referencias de interés *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={3}
                      required
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      placeholder="Indíquenos volúmenes estimados, fibras de interés o mercado de destino..."
                      className="w-full border-b border-[#1C1917]/20 bg-transparent py-2.5 text-sm text-[#1C1917] placeholder:text-[#5C534A]/50 focus:border-[#6B4C35] focus:outline-none resize-none"
                    />
                  </div>

                  <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <span className="text-[11px] text-[#5C534A]">
                      {quoteItems.length > 0
                        ? `Se adjuntarán ${quoteItems.length} prenda(s) de tu lista de selección.`
                        : 'Respuesta garantizada en 24 h hábiles.'}
                    </span>

                    <motion.button
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      type="submit"
                      className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#1C1917] px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-[#F6F2EB] hover:bg-[#6B4C35] transition-colors cursor-pointer"
                    >
                      <span>Enviar Solicitud</span>
                      <Send className="h-3.5 w-3.5" strokeWidth={1.5} />
                    </motion.button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Slide-over Quote List Drawer */}
      <AnimatePresence>
        {isDrawerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onCloseDrawer}
            className="fixed inset-0 z-50 flex justify-end bg-[#1C1917]/65 backdrop-blur-sm"
          >
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              aria-label="Lista de solicitud de cotización"
              className="flex h-full w-full max-w-md flex-col justify-between bg-[#F6F2EB] text-[#1C1917] shadow-2xl"
            >
              <div className="flex items-center justify-between px-6 py-5 hairline-b">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.24em] text-[#6B4C35]">
                    MANTARI GROUP S.A.C.
                  </p>
                  <h3 className="font-serif text-2xl">Lista de Cotización</h3>
                </div>
                <button
                  type="button"
                  onClick={onCloseDrawer}
                  className="p-2 rounded-full hover:bg-[#EFE9DF] transition-colors cursor-pointer"
                  aria-label="Cerrar lista"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-6 space-y-5">
                {quoteItems.length === 0 ? (
                  <div className="py-16 text-center space-y-3">
                    <p className="font-serif text-2xl text-[#1C1917]">Tu selección está vacía</p>
                    <p className="text-xs text-[#5C534A] max-w-xs mx-auto">
                      Explora el catálogo y agrega prendas para solicitar fichas técnicas, muestras
                      de color o cotización FOB.
                    </p>
                  </div>
                ) : (
                  quoteItems.map((item) => (
                    <div
                      key={`${item.product.sku}-${item.selectedColor}-${item.selectedSize}`}
                      className="flex gap-4 pb-5 hairline-b"
                    >
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="h-24 w-18 object-cover bg-[#E6DDD0]"
                      />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between gap-2">
                            <h4 className="font-serif text-lg leading-snug">
                              {item.product.name}
                            </h4>
                            <button
                              type="button"
                              onClick={() =>
                                onRemoveItem(
                                  item.product.sku,
                                  item.selectedColor,
                                  item.selectedSize
                                )
                              }
                              className="text-[#5C534A] hover:text-[#1C1917] cursor-pointer"
                              aria-label="Eliminar referencia"
                            >
                              <Trash2 className="h-4 w-4" strokeWidth={1.5} />
                            </button>
                          </div>
                          <p className="text-[11px] text-[#5C534A]">
                            {item.selectedColor} · Talla {item.selectedSize}
                          </p>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="flex items-center border border-[#1C1917]/20 rounded-full">
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQty(
                                  item.product.sku,
                                  item.selectedColor,
                                  item.selectedSize,
                                  -1
                                )
                              }
                              className="p-1.5 hover:text-[#6B4C35] cursor-pointer"
                              aria-label="Reducir cantidad"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="px-3 text-xs">{item.quantity}</span>
                            <button
                              type="button"
                              onClick={() =>
                                onUpdateQty(
                                  item.product.sku,
                                  item.selectedColor,
                                  item.selectedSize,
                                  1
                                )
                              }
                              className="p-1.5 hover:text-[#6B4C35] cursor-pointer"
                              aria-label="Aumentar cantidad"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>

                          <span className="text-xs font-medium">
                            S/ {(item.product.pricePen * item.quantity).toLocaleString('es-PE')}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>

              {quoteItems.length > 0 && (
                <div className="p-6 bg-[#EFE9DF] hairline-t space-y-4">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs uppercase tracking-[0.18em] text-[#5C534A]">
                      Estimado referencial
                    </span>
                    <span className="font-serif text-2xl text-[#1C1917]">
                      S/ {totalEstimated.toLocaleString('es-PE')}
                    </span>
                  </div>
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={onClearQuote}
                      className="rounded-full border border-[#1C1917]/20 px-4 py-3 text-[11px] uppercase tracking-[0.16em] text-[#5C534A] hover:text-[#1C1917] cursor-pointer"
                    >
                      Limpiar
                    </button>
                    <a
                      href="#contacto"
                      onClick={onCloseDrawer}
                      className="flex-1 text-center rounded-full bg-[#1C1917] py-3 text-[11px] uppercase tracking-[0.2em] text-[#F6F2EB] hover:bg-[#6B4C35] transition-colors"
                    >
                      Continuar al Formulario
                    </a>
                  </div>
                </div>
              )}
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
