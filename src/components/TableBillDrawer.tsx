import { motion, AnimatePresence } from 'framer-motion';
import { Minus, Plus, Receipt, Trash2, X } from 'lucide-react';
import { formatCOP, type Product } from '../data/products';
import type { Venue } from '../data/venues';

export interface BillItem {
  product: Product;
  quantity: number;
}

interface TableBillDrawerProps {
  open: boolean;
  items: BillItem[];
  total: number;
  count: number;
  venue: Venue;
  onOpen: () => void;
  onClose: () => void;
  onAdd: (productId: string) => void;
  onRemove: (productId: string) => void;
  onClear: () => void;
}

export function TableBillDrawer({
  open,
  items,
  total,
  count,
  venue,
  onOpen,
  onClose,
  onAdd,
  onRemove,
  onClear,
}: TableBillDrawerProps) {
  if (count === 0) return null;

  return (
    <>
      {/* Barra flotante inferior */}
      <motion.div
        initial={{ y: 80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 80, opacity: 0 }}
        className="fixed bottom-4 inset-x-0 z-40 px-4 pointer-events-none"
      >
        <button
          type="button"
          onClick={onOpen}
          className="pointer-events-auto max-w-md mx-auto w-full rounded-2xl px-4 py-3.5 shadow-2xl flex items-center justify-between gap-3 border cursor-pointer transition-transform active:scale-[0.98]"
          style={{
            backgroundColor: '#0E121B',
            borderColor: venue.theme.primary,
            boxShadow: `0 12px 32px -8px ${venue.theme.glow}, 0 8px 24px rgba(0,0,0,0.75)`,
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="w-9 h-9 rounded-xl flex items-center justify-center text-black font-black text-sm"
              style={{ backgroundColor: venue.theme.secondary }}
            >
              {count}
            </div>
            <div className="text-left">
              <p className="text-xs font-extrabold text-white flex items-center gap-1.5">
                <Receipt className="w-3.5 h-3.5" style={{ color: venue.theme.secondary }} />
                Mi cuenta en mesa
              </p>
              <p className="text-[11px] text-white/55">Toca para mostrar al mesero</p>
            </div>
          </div>
          <span className="text-base font-black text-white tabular-nums">
            {formatCOP(total)}
          </span>
        </button>
      </motion.div>

      {/* Drawer expandido */}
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
              initial={{ y: 48, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 48, opacity: 0 }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full sm:max-w-md bg-[#0D1017] border-t sm:border border-white/12 rounded-t-3xl sm:rounded-3xl overflow-hidden max-h-[85vh] flex flex-col"
            >
              <div className="p-5 pb-3.5 border-b border-white/10 flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-white/50">
                    {venue.name} · {venue.subtitle}
                  </p>
                  <h2 className="text-lg font-black text-white">Mi cuenta en mesa</h2>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={onClear}
                    aria-label="Limpiar cuenta"
                    className="w-9 h-9 rounded-full bg-white/6 hover:bg-red-500/20 text-white/65 hover:text-red-300 flex items-center justify-center cursor-pointer"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Cerrar cuenta"
                    className="w-9 h-9 rounded-full bg-white/8 hover:bg-white/15 text-white/80 flex items-center justify-center cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <div className="p-4 space-y-2.5 overflow-y-auto flex-1">
                {items.map(({ product, quantity }) => (
                  <div
                    key={product.id}
                    className="flex items-center gap-3 bg-white/4 border border-white/8 rounded-2xl p-2.5"
                  >
                    <div className="w-12 h-12 rounded-xl bg-black/40 p-1.5 flex items-center justify-center shrink-0">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="max-h-full max-w-full object-contain"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-bold text-white truncate">{product.name}</p>
                      <p className="text-xs font-extrabold text-white/75 tabular-nums mt-0.5">
                        {formatCOP(product.price * quantity)}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        className="w-7 h-7 rounded-full bg-white/10 flex items-center justify-center text-white cursor-pointer"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="text-xs font-black min-w-[18px] text-center tabular-nums">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => onAdd(product.id)}
                        className="w-7 h-7 rounded-full flex items-center justify-center text-black cursor-pointer"
                        style={{ backgroundColor: venue.theme.secondary }}
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="p-5 pt-4 border-t border-white/10 bg-[#0A0C12]">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-white/75">Total estimado</span>
                  <span className="text-2xl font-black text-white tabular-nums">
                    {formatCOP(total)}
                  </span>
                </div>
                <p className="text-[11px] text-white/45 mt-2">
                  Muestra esta lista a tu mesero para agilizar el pedido. La propina es voluntaria.
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
