import { motion } from 'framer-motion';
import { Minus, Plus } from 'lucide-react';
import { formatCOP, type Product } from '../data/products';
import type { Venue } from '../data/venues';

interface ProductCardProps {
  product: Product;
  venue: Venue;
  quantity: number;
  onAdd: () => void;
  onRemove: () => void;
}

export function ProductCard({
  product,
  venue,
  quantity,
  onAdd,
  onRemove,
}: ProductCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.25 }}
      className="group rounded-2xl border overflow-hidden flex flex-col justify-between transition-colors"
      style={{
        backgroundColor: venue.theme.surface,
        borderColor: quantity > 0 ? venue.theme.primary : 'rgba(255,255,255,0.08)',
      }}
    >
      <div className="relative pt-4 pb-2 px-3 flex items-center justify-center h-36 sm:h-40 overflow-hidden bg-black/25">
        <div
          className="pointer-events-none absolute inset-x-6 bottom-2 h-16 rounded-full blur-2xl opacity-45 group-hover:opacity-75 transition-opacity"
          style={{ backgroundColor: venue.theme.glow }}
        />

        {product.badge && (
          <span
            className="absolute top-2.5 left-2.5 z-10 text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full backdrop-blur-md"
            style={{
              backgroundColor: `${venue.theme.primary}30`,
              color: venue.theme.secondary,
              border: `1px solid ${venue.theme.primary}55`,
            }}
          >
            {product.badge}
          </span>
        )}

        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="relative z-10 max-h-28 sm:max-h-32 w-auto object-contain drop-shadow-[0_10px_18px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="p-3 flex-1 flex flex-col justify-between gap-2.5">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-wider text-white/45">
            {product.category}
          </p>
          <h3 className="text-[13px] sm:text-sm font-bold text-white leading-snug mt-0.5 line-clamp-2">
            {product.name}
          </h3>
        </div>

        <div className="flex items-center justify-between gap-2 pt-1">
          <span className="text-sm sm:text-base font-black text-white tabular-nums">
            {formatCOP(product.price)}
          </span>

          {quantity === 0 ? (
            <button
              type="button"
              onClick={onAdd}
              aria-label={`Agregar ${product.name} a mi cuenta`}
              className="w-8 h-8 rounded-full flex items-center justify-center border border-white/15 bg-white/8 hover:bg-white/15 text-white transition-transform active:scale-90 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          ) : (
            <div
              className="flex items-center gap-1 rounded-full p-0.5 border"
              style={{
                backgroundColor: `${venue.theme.primary}22`,
                borderColor: venue.theme.primary,
              }}
            >
              <button
                type="button"
                onClick={onRemove}
                aria-label={`Quitar uno de ${product.name}`}
                className="w-6 h-6 rounded-full bg-black/40 flex items-center justify-center text-white cursor-pointer"
              >
                <Minus className="w-3.5 h-3.5" />
              </button>
              <span className="text-xs font-extrabold text-white min-w-[18px] text-center tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={onAdd}
                aria-label={`Sumar uno de ${product.name}`}
                className="w-6 h-6 rounded-full flex items-center justify-center text-black cursor-pointer"
                style={{ backgroundColor: venue.theme.secondary }}
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
}
