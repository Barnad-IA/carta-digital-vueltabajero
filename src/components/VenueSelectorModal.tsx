import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, X, ChevronRight, Music } from 'lucide-react';
import { VENUES, type Venue } from '../data/venues';

interface VenueSelectorModalProps {
  open: boolean;
  currentVenue: Venue | null;
  onSelect: (venue: Venue) => void;
  onClose?: () => void;
  isLanding?: boolean;
}

export function VenueSelectorModal({
  open,
  currentVenue,
  onSelect,
  onClose,
  isLanding = false,
}: VenueSelectorModalProps) {
  useEffect(() => {
    if (!open || isLanding || !onClose) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, isLanding, onClose]);
  if (isLanding) {
    return (
      <div className="min-h-screen bg-[#07090D] text-white flex flex-col justify-between relative overflow-hidden">
        <div
          className="pointer-events-none fixed inset-0 opacity-60"
          style={{
            background:
              'radial-gradient(circle at 20% 10%, rgba(31,163,74,0.18), transparent 45%), radial-gradient(circle at 85% 25%, rgba(230,21,126,0.14), transparent 45%), radial-gradient(circle at 50% 95%, rgba(255,138,31,0.14), transparent 50%)',
          }}
        />

        <main className="relative z-10 max-w-2xl w-full mx-auto px-4 pt-10 pb-12">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="text-center mb-8"
          >
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[11px] font-bold tracking-[0.18em] uppercase bg-white/8 border border-white/15 text-white/85">
              <Music className="w-3.5 h-3.5 text-[#E5B84B]" />
              Carta Digital Oficial · Cartagena
            </span>
            <h1 className="mt-4 text-3xl sm:text-4xl font-black tracking-tight">
              Elige tu discoteca
            </h1>
            <p className="mt-2 text-sm text-white/65 max-w-md mx-auto">
              Selecciona la sede en la que te encuentras para ver la carta, próximos eventos y promociones.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {VENUES.map((venue, idx) => (
              <motion.button
                key={venue.id}
                type="button"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelect(venue)}
                className="group text-left rounded-2xl p-4 border transition-all duration-300 relative overflow-hidden cursor-pointer"
                style={{
                  backgroundColor: venue.theme.surface,
                  borderColor: venue.theme.border,
                }}
              >
                <div
                  className="pointer-events-none absolute -right-10 -top-10 w-36 h-36 rounded-full blur-2xl opacity-45 group-hover:opacity-75 transition-opacity"
                  style={{ backgroundColor: venue.theme.glow }}
                />
                <div className="relative z-10 flex items-center gap-3.5">
                  <div className="w-16 h-16 shrink-0 flex items-center justify-center">
                    <img
                      src={venue.logo}
                      alt={venue.name}
                      className="max-h-full max-w-full object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.75)]"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <span
                        className="text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-full"
                        style={{
                          backgroundColor: `${venue.theme.primary}26`,
                          color: venue.theme.secondary,
                        }}
                      >
                        {venue.subtitle}
                      </span>
                    </div>
                    <h2 className="mt-1 text-base font-extrabold text-white truncate">
                      {venue.name}
                    </h2>
                    <p className="text-xs text-white/65 truncate">{venue.genre}</p>
                    <p className="mt-1.5 text-[11px] text-white/45 flex items-center gap-1 truncate">
                      <MapPin className="w-3 h-3 shrink-0" />
                      <span className="truncate">{venue.address}</span>
                    </p>
                  </div>
                  <ChevronRight className="w-5 h-5 text-white/40 group-hover:text-white group-hover:translate-x-0.5 transition-all shrink-0" />
                </div>
              </motion.button>
            ))}
          </div>
        </main>

        <footer className="relative z-10 text-center py-6 px-4 text-xs text-white/45 border-t border-white/8">
          <p>Grupo Vueltabajero · Cartagena de Indias</p>
          <p className="mt-1 text-white/35">La propina es voluntaria.</p>
        </footer>
      </div>
    );
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={onClose}
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="venue-modal-title"
            initial={{ y: 40, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 40, opacity: 0 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-lg bg-[#0D1017] border-t sm:border border-white/12 rounded-t-3xl sm:rounded-3xl p-5 max-h-[88vh] overflow-y-auto"
          >
            <div className="flex items-center justify-between mb-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.16em] font-bold text-white/50">
                  Grupo Vueltabajero
                </p>
                <h2 id="venue-modal-title" className="text-lg font-extrabold text-white">
                  Nuestras 4 sedes en Cartagena
                </h2>
              </div>
              {onClose && (
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Cerrar selector de sedes"
                  className="w-10 h-10 rounded-full bg-white/8 hover:bg-white/15 flex items-center justify-center text-white/85 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            <div className="space-y-2.5">
              {VENUES.map((venue) => {
                const isActive = currentVenue?.id === venue.id;
                return (
                  <button
                    key={venue.id}
                    type="button"
                    onClick={() => onSelect(venue)}
                    className="w-full text-left rounded-2xl p-3.5 border transition-all flex items-center gap-3.5 cursor-pointer"
                    style={{
                      backgroundColor: isActive ? venue.theme.surface : 'rgba(255,255,255,0.03)',
                      borderColor: isActive ? venue.theme.primary : 'rgba(255,255,255,0.08)',
                    }}
                  >
                    <div className="w-14 h-14 shrink-0 flex items-center justify-center">
                      <img
                        src={venue.logo}
                        alt={venue.name}
                        className="max-h-full max-w-full object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.75)]"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 flex-wrap">
                        <span className="font-extrabold text-sm text-white">{venue.name}</span>
                        <span
                          className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                          style={{
                            backgroundColor: `${venue.theme.primary}25`,
                            color: venue.theme.secondary,
                          }}
                        >
                          {venue.subtitle}
                        </span>
                        {isActive && (
                          <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/15 text-white">
                            Estás aquí
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-white/65 mt-0.5">{venue.genre}</p>
                      <p className="text-[11px] text-white/45 mt-1 flex items-center gap-1 truncate">
                        <MapPin className="w-3 h-3 shrink-0" />
                        <span className="truncate">{venue.address}</span>
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-white/40 shrink-0" />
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
