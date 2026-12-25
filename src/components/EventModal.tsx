import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Check, MapPin, MessageCircle, X, Flame } from 'lucide-react';
import type { SpecialEvent } from '../data/events';
import { buildWhatsAppUrl, PHONES_DISPLAY } from '../data/venues';

interface EventModalProps {
  event: SpecialEvent | null;
  onClose: () => void;
}

export function EventModal({ event, onClose }: EventModalProps) {
  return (
    <AnimatePresence>
      {event && (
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
            className="w-full sm:max-w-lg bg-[#0D1017] border-t sm:border border-white/12 rounded-t-3xl sm:rounded-3xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            <div
              className="p-5 pb-4 relative overflow-hidden border-b border-white/10"
              style={{
                background: `linear-gradient(135deg, ${event.accent}28 0%, ${event.accentSecondary}18 55%, rgba(13,16,23,0.95) 100%)`,
              }}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span
                    className="inline-flex items-center gap-1.5 text-[10px] font-extrabold tracking-[0.14em] uppercase px-2.5 py-1 rounded-full"
                    style={{
                      backgroundColor: `${event.accent}28`,
                      color: event.accent,
                      border: `1px solid ${event.accent}55`,
                    }}
                  >
                    <Flame className="w-3 h-3" />
                    {event.tag}
                  </span>
                  <h2 className="mt-2.5 text-xl font-black text-white leading-tight">
                    {event.title}
                  </h2>
                  <p className="text-xs text-white/75 mt-1">{event.subtitle}</p>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Cerrar detalle del evento"
                  className="w-9 h-9 rounded-full bg-black/40 hover:bg-black/65 flex items-center justify-center text-white/80 shrink-0 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            <div className="p-5 space-y-4 overflow-y-auto">
              <div className="grid grid-cols-1 gap-2.5 text-xs">
                <div className="flex items-center gap-2.5 text-white/85 bg-white/4 rounded-xl px-3.5 py-2.5 border border-white/8">
                  <Calendar className="w-4 h-4 shrink-0" style={{ color: event.accent }} />
                  <span className="font-semibold">{event.dateLabel}</span>
                </div>
                <div className="flex items-center gap-2.5 text-white/85 bg-white/4 rounded-xl px-3.5 py-2.5 border border-white/8">
                  <MapPin className="w-4 h-4 shrink-0" style={{ color: event.accent }} />
                  <span>{event.location}</span>
                </div>
              </div>

              <p className="text-sm text-white/80 leading-relaxed">{event.summary}</p>

              <div className="rounded-2xl bg-white/4 border border-white/10 p-4">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-white/55 mb-2.5">
                  {event.isExpectation ? 'Qué puedes esperar' : 'Detalles y boletería'}
                </p>
                <ul className="space-y-2">
                  {event.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs text-white/85 leading-relaxed">
                      <Check
                        className="w-4 h-4 shrink-0 mt-0.5"
                        style={{ color: event.accent }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="p-4 pt-3 border-t border-white/10 bg-[#0A0C12]">
              <a
                href={buildWhatsAppUrl(event.whatsappMessage)}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3.5 px-4 rounded-2xl font-extrabold text-sm text-black flex items-center justify-center gap-2 transition-transform active:scale-[0.98]"
                style={{
                  background: `linear-gradient(135deg, ${event.accent}, ${event.accentSecondary})`,
                }}
              >
                <MessageCircle className="w-4 h-4" />
                {event.ctaLabel}
              </a>
              <p className="text-center text-[11px] text-white/45 mt-2">
                Reservas oficiales: {PHONES_DISPLAY}
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
