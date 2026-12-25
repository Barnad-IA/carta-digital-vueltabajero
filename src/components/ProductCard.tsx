import { useState } from 'react';
import { motion } from 'framer-motion';
import { Wine } from 'lucide-react';
import { formatCOP, type Product } from '../data/products';
import type { Venue } from '../data/venues';

interface ProductCardProps {
  product: Product;
  venue: Venue;
  layoutMode?: 'vertical' | 'horizontal';
  onSelect: (product: Product) => void;
}

export function ProductCard({
  product,
  venue,
  layoutMode = 'vertical',
  onSelect,
}: ProductCardProps) {
  const imageSrc = product.venueImages?.[venue.id] ?? product.image;
  const [imgFailed, setImgFailed] = useState(false);

  if (layoutMode === 'horizontal') {
    return (
      <motion.button
        type="button"
        layout
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.22 }}
        onClick={() => onSelect(product)}
        className="group w-full text-left rounded-2xl p-2.5 sm:p-4 flex items-center gap-2 sm:gap-3.5 bg-white/[0.03] border border-white/[0.06] hover:border-white/18 hover:bg-white/[0.05] transition-colors cursor-pointer"
      >
        <div className="relative w-10 sm:w-20 h-20 sm:h-28 shrink-0 flex items-center justify-center">
          <div
            className="pointer-events-none absolute inset-1 rounded-full blur-xl opacity-35 group-hover:opacity-65 transition-opacity"
            style={{ backgroundColor: venue.theme.glow }}
          />
          {imgFailed ? (
            <Wine className="relative z-10 w-7 h-7 text-white/35" aria-hidden="true" />
          ) : (
            <img
              src={imageSrc}
              alt={product.name}
              loading="lazy"
              decoding="async"
              onError={() => setImgFailed(true)}
              className="relative z-10 max-h-20 sm:max-h-28 w-auto max-w-full object-contain drop-shadow-[0_6px_12px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover:scale-105"
            />
          )}
        </div>

        <div className="min-w-0 flex-1 flex flex-col items-start justify-center gap-1">
          {product.badge && (
            <span
              className="text-[8px] sm:text-[9px] font-extrabold uppercase tracking-wider px-1.5 sm:px-2.5 py-0.5 rounded-full leading-none"
              style={{
                backgroundColor: `${venue.theme.primary}28`,
                color: venue.theme.secondary,
                border: `1px solid ${venue.theme.primary}45`,
              }}
            >
              {product.badge}
            </span>
          )}

          <h3 className="text-[14px] sm:text-[15px] font-extrabold tracking-tight text-white leading-[1.15] line-clamp-3">
            {product.name}
          </h3>

          <p
            className="text-[14px] sm:text-base font-black tabular-nums whitespace-nowrap mt-0.5"
            style={{ color: venue.theme.secondary }}
          >
            {formatCOP(product.price)}
          </p>
        </div>
      </motion.button>
    );
  }

  return (
    <motion.button
      type="button"
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.22 }}
      onClick={() => onSelect(product)}
      className="group w-full text-left rounded-2xl overflow-hidden flex flex-col justify-between bg-white/[0.03] border border-white/[0.06] hover:border-white/18 hover:bg-white/[0.05] transition-colors cursor-pointer"
    >
      <div className="relative pt-4 pb-2 px-3 flex items-center justify-center h-36 sm:h-40 overflow-hidden w-full">
        <div
          className="pointer-events-none absolute inset-x-8 bottom-3 h-14 rounded-full blur-2xl opacity-35 group-hover:opacity-65 transition-opacity"
          style={{ backgroundColor: venue.theme.glow }}
        />

        {product.badge && (
          <span
            className="absolute top-2.5 left-2.5 z-10 text-[9px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full backdrop-blur-md"
            style={{
              backgroundColor: `${venue.theme.primary}28`,
              color: venue.theme.secondary,
              border: `1px solid ${venue.theme.primary}45`,
            }}
          >
            {product.badge}
          </span>
        )}

        {imgFailed ? (
          <Wine className="relative z-10 w-10 h-10 text-white/35" aria-hidden="true" />
        ) : (
          <img
            src={imageSrc}
            alt={product.name}
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="relative z-10 max-h-28 sm:max-h-32 w-auto object-contain drop-shadow-[0_10px_16px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover:scale-105"
          />
        )}
      </div>

      <div className="px-3.5 pb-3.5 pt-1 flex-1 flex flex-col justify-between gap-2 w-full">
        <h3 className="text-[14px] sm:text-[15px] font-extrabold tracking-tight text-white leading-snug line-clamp-2">
          {product.name}
        </h3>

        <p
          className="text-base sm:text-lg font-black tabular-nums whitespace-nowrap"
          style={{ color: venue.theme.secondary }}
        >
          {formatCOP(product.price)}
        </p>
      </div>
    </motion.button>
  );
}
