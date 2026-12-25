import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight, Wine, X } from 'lucide-react';
import { formatCOP, PRODUCTS, type Product } from '../data/products';
import type { Venue } from '../data/venues';

interface ProductModalProps {
  product: Product | null;
  venue: Venue;
  onSelectProduct: (product: Product) => void;
  onClose: () => void;
}

export function ProductModal({
  product,
  venue,
  onSelectProduct,
  onClose,
}: ProductModalProps) {
  const [heroFailed, setHeroFailed] = useState(false);

  useEffect(() => {
    setHeroFailed(false);
  }, [product?.id, venue.id]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  const imageSrc = product
    ? (product.venueImages?.[venue.id] ?? product.image)
    : '';

  const suggestedProducts = product?.pairings
    ? product.pairings
        .map((id) => PRODUCTS.find((p) => p.id === id))
        .filter((p): p is Product => Boolean(p))
    : [];

  return (
    <AnimatePresence>
      {product && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={onClose}
        >
          <motion.div
            key={product.id}
            role="dialog"
            aria-modal="true"
            aria-labelledby="product-modal-title"
            initial={{ y: 44, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 44, opacity: 0 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-md bg-[#0D1017] border-t sm:border border-white/12 rounded-t-3xl sm:rounded-3xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            {/* Imagen protagonista */}
            <div
              className="relative pt-7 pb-5 px-6 flex items-center justify-center overflow-hidden border-b border-white/[0.07]"
              style={{
                background: `radial-gradient(circle at 50% 60%, ${venue.theme.glow}, rgba(13,16,23,0.96) 72%)`,
              }}
            >
              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar detalle del producto"
                className="absolute top-3.5 right-3.5 z-20 w-10 h-10 rounded-full bg-black/55 hover:bg-black/80 border border-white/15 flex items-center justify-center text-white/90 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              {product.badge && (
                <span
                  className="absolute top-4 left-4 z-20 text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full backdrop-blur-md"
                  style={{
                    backgroundColor: `${venue.theme.primary}30`,
                    color: venue.theme.secondary,
                    border: `1px solid ${venue.theme.primary}55`,
                  }}
                >
                  {product.badge}
                </span>
              )}

              {heroFailed ? (
                <div className="h-44 flex items-center justify-center">
                  <Wine className="w-16 h-16 text-white/30" aria-hidden="true" />
                </div>
              ) : (
                <motion.img
                  key={imageSrc}
                  src={imageSrc}
                  alt={product.name}
                  onError={() => setHeroFailed(true)}
                  initial={{ scale: 0.92, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.25 }}
                  className="relative z-10 h-52 sm:h-56 w-auto max-w-full object-contain drop-shadow-[0_18px_28px_rgba(0,0,0,0.75)]"
                />
              )}
            </div>

            {/* Contenido */}
            <div className="p-5 overflow-y-auto space-y-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/45">
                  {product.category}
                </p>
                <div className="mt-1 flex items-baseline justify-between gap-3">
                  <h2
                    id="product-modal-title"
                    className="text-xl font-black text-white leading-tight"
                  >
                    {product.name}
                  </h2>
                  <span
                    className="text-xl font-black tabular-nums whitespace-nowrap shrink-0"
                    style={{ color: venue.theme.secondary }}
                  >
                    {formatCOP(product.price)}
                  </span>
                </div>
              </div>

              <p className="text-sm text-white/75 leading-relaxed">
                {product.description}
              </p>

              {/* Sugerencias limpias */}
              {suggestedProducts.length > 0 && (
                <div className="pt-2 border-t border-white/[0.08]">
                  <p className="text-[11px] font-extrabold uppercase tracking-[0.14em] text-white/50 mb-2.5">
                    Acompáñalo con
                  </p>
                  <div className="space-y-2">
                    {suggestedProducts.map((item) => {
                      const thumb = item.venueImages?.[venue.id] ?? item.image;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => onSelectProduct(item)}
                          className="w-full flex items-center gap-3 p-2.5 rounded-2xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.07] transition-colors text-left cursor-pointer group"
                        >
                          <div className="w-10 h-11 shrink-0 flex items-center justify-center">
                            <img
                              src={thumb}
                              alt={item.name}
                              loading="lazy"
                              onError={(e) => {
                                e.currentTarget.style.display = 'none';
                              }}
                              className="max-h-full max-w-full object-contain drop-shadow-[0_4px_8px_rgba(0,0,0,0.6)]"
                            />
                          </div>
                          <div className="min-w-0 flex-1">
                            <p className="text-xs font-extrabold text-white truncate">
                              {item.name}
                            </p>
                            <p
                              className="text-xs font-black tabular-nums mt-0.5"
                              style={{ color: venue.theme.secondary }}
                            >
                              {formatCOP(item.price)}
                            </p>
                          </div>
                          <ChevronRight className="w-4 h-4 text-white/35 group-hover:text-white/80 shrink-0" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              <p className="text-center text-[11px] text-white/40 pt-1">
                Pídelo directamente a tu mesero.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
