import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check } from 'lucide-react';
import { CATEGORIES, PRODUCTS, type ProductCategory } from '../data/products';
import type { Venue } from '../data/venues';

export type CategoryFilter = ProductCategory | 'Todas' | 'Licores';

export const LIQUOR_CATEGORIES: ProductCategory[] = [
  'Aguardiente',
  'Ron',
  'Whisky',
  'Tequila',
  'Vodka',
];

interface CategoryPickerModalProps {
  open: boolean;
  activeFilter: CategoryFilter;
  venue: Venue;
  onSelect: (filter: CategoryFilter) => void;
  onClose: () => void;
}

export function CategoryPickerModal({
  open,
  activeFilter,
  venue,
  onSelect,
  onClose,
}: CategoryPickerModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const options: Array<{ id: CategoryFilter; label: string; count: number }> = [
    { id: 'Todas', label: 'Todas', count: PRODUCTS.length },
    {
      id: 'Licores',
      label: 'Todos los licores',
      count: PRODUCTS.filter((p) => LIQUOR_CATEGORIES.includes(p.category)).length,
    },
    ...CATEGORIES.map((cat) => ({
      id: cat as CategoryFilter,
      label: cat,
      count: PRODUCTS.filter((p) => p.category === cat).length,
    })),
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="category-picker-title"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-md bg-[#0D1017] border-t sm:border border-white/12 rounded-t-3xl sm:rounded-3xl p-5 max-h-[85vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/45">
                  Categorías
                </p>
                <h2
                  id="category-picker-title"
                  className="text-xl font-black text-white mt-0.5"
                >
                  ¿Qué quieres tomar?
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar selector de categorías"
                className="w-10 h-10 rounded-full bg-white/8 hover:bg-white/15 flex items-center justify-center text-white/85 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {options.map((opt) => {
                const isSelected = activeFilter === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => onSelect(opt.id)}
                    className="rounded-2xl px-3.5 py-3 text-left border transition-all flex items-center justify-between gap-2 cursor-pointer min-h-[52px]"
                    style={
                      isSelected
                        ? {
                            backgroundColor: venue.theme.activePillBg,
                            borderColor: venue.theme.activePillBg,
                            color: venue.theme.activePillText,
                          }
                        : {
                            backgroundColor: 'rgba(255,255,255,0.04)',
                            borderColor: 'rgba(255,255,255,0.09)',
                            color: '#FFFFFF',
                          }
                    }
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-extrabold leading-tight truncate">
                        {opt.label}
                      </p>
                      <p
                        className="text-[11px] font-semibold mt-0.5"
                        style={{
                          opacity: isSelected ? 0.8 : 0.5,
                        }}
                      >
                        {opt.count} {opt.count === 1 ? 'opción' : 'opciones'}
                      </p>
                    </div>
                    {isSelected && <Check className="w-4 h-4 shrink-0" />}
                  </button>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
