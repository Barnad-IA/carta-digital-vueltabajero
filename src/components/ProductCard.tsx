import { motion } from 'framer-motion';
import { formatCOP, type Product } from '../data/products';
import type { Venue } from '../data/venues';

interface ProductCardProps {
  product: Product;
  venue: Venue;
}

export function ProductCard({ product, venue }: ProductCardProps) {
  const imageSrc = product.venueImages?.[venue.id] ?? product.image;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.22 }}
      className="group rounded-2xl overflow-hidden flex flex-col justify-between bg-white/[0.03] border border-white/[0.06] hover:border-white/15 transition-colors"
    >
      <div className="relative pt-4 pb-2 px-3 flex items-center justify-center h-36 sm:h-40 overflow-hidden">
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

        <img
          src={imageSrc}
          alt={product.name}
          loading="lazy"
          decoding="async"
          className="relative z-10 max-h-28 sm:max-h-32 w-auto object-contain drop-shadow-[0_10px_16px_rgba(0,0,0,0.65)] transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="px-3.5 pb-3.5 pt-1 flex-1 flex flex-col justify-between gap-2">
        <h3 className="text-[13px] sm:text-sm font-bold text-white/95 leading-snug line-clamp-2">
          {product.name}
        </h3>

        <p
          className="text-base sm:text-lg font-black tabular-nums whitespace-nowrap"
          style={{ color: venue.theme.secondary }}
        >
          {formatCOP(product.price)}
        </p>
      </div>
    </motion.article>
  );
}
