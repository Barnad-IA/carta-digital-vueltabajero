import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Check, ChevronLeft, ChevronRight, MapPin, MessageCircle, X, Flame } from 'lucide-react';
import type { SpecialEvent } from '../data/events';
import { buildWhatsAppUrl, PHONES_DISPLAY } from '../data/venues';

interface EventModalProps {
  open: boolean;
  events: SpecialEvent[];
  initialEventId?: string;
  onClose: () => void;
}

export function EventModal({
  open,
  events,
  initialEventId,
  onClose,
}: EventModalProps) {
  const [activeId, setActiveId] = useState<string>(initialEventId ?? events[0]?.id ?? '');
  const [flyerIndex, setFlyerIndex] = useState(0);

  useEffect(() => {
    if (open && initialEventId) {
      setActiveId(initialEventId);
      setFlyerIndex(0);
    }
  }, [open, initialEventId]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (events.length === 0) return null;

  const event: SpecialEvent = events.find((e) => e.id === activeId) ?? events[0];
  const flyers = event.flyers ?? [];

  const handleSelectEventTab = (id: string) => {
    setActiveId(id);
    setFlyerIndex(0);
  };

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
            aria-labelledby="event-modal-title"
            initial={{ y: 48, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 48, opacity: 0 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full sm:max-w-lg bg-[#0D1017] border-t sm:border border-white/12 rounded-t-3xl sm:rounded-3xl overflow-hidden max-h-[92vh] flex flex-col"
          >
            {/* Tabs para cambiar entre eventos */}
            <div className="px-4 pt-4 pb-2.5 flex items-center justify-between gap-2 border-b border-white/8">
              <div className="flex gap-1.5 overflow-x-auto no-scrollbar">
                {events.map((item) => {
                  const selected = item.id === event.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={selected}
                      onClick={() => handleSelectEventTab(item.id)}
                      className="shrink-0 px-3 py-2 rounded-full text-[11px] font-extrabold transition-colors cursor-pointer border"
                      style={
                        selected
                          ? {
                              backgroundColor: `${item.accent}24`,
                              borderColor: `${item.accent}70`,
                              color: item.accent,
                            }
                          : {
                              backgroundColor: 'rgba(255,255,255,0.04)',
                              borderColor: 'rgba(255,255,255,0.08)',
                              color: 'rgba(255,255,255,0.65)',
                            }
                      }
                    >
                      {item.tag.split('·')[0].trim()}
                    </button>
                  );
                })}
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar eventos"
                className="w-10 h-10 rounded-full bg-white/8 hover:bg-white/15 flex items-center justify-center text-white/85 shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-y-auto flex-1">
              {flyers.length > 0 ? (
                <div className="relative bg-black/50 border-b border-white/8">
                  <div className="relative w-full max-h-[360px] flex items-center justify-center overflow-hidden p-3">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={flyers[flyerIndex]}
                        src={flyers[flyerIndex]}
                        alt={event.title}
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.2 }}
                        className="max-h-[336px] w-auto max-w-full object-contain rounded-2xl shadow-2xl"
                      />
                    </AnimatePresence>

                    {flyers.length > 1 && (
                      <>
                        <button
                          type="button"
                          onClick={() =>
                            setFlyerIndex((prev) => (prev - 1 + flyers.length) % flyers.length)
                          }
                          aria-label="Flyer anterior"
                          className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 hover:bg-black/85 border border-white/15 flex items-center justify-center text-white cursor-pointer"
                        >
                          <ChevronLeft className="w-5 h-5" />
                        </button>
                        <button
                          type="button"
                          onClick={() => setFlyerIndex((prev) => (prev + 1) % flyers.length)}
                          aria-label="Siguiente flyer"
                          className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-black/65 hover:bg-black/85 border border-white/15 flex items-center justify-center text-white cursor-pointer"
                        >
                          <ChevronRight className="w-5 h-5" />
                        </button>
                      </>
                    )}
                  </div>

                  {flyers.length > 1 && (
                    <div className="flex items-center justify-center gap-1.5 pb-3">
                      {flyers.map((src, i) => (
                        <button
                          key={src}
                          type="button"
                          onClick={() => setFlyerIndex(i)}
                          aria-label={`Ver imagen ${i + 1}`}
                          className="h-2 rounded-full transition-all cursor-pointer"
                          style={{
                            width: i === flyerIndex ? 22 : 8,
                            backgroundColor:
                              i === flyerIndex ? event.accent : 'rgba(255,255,255,0.28)',
                          }}
                        />
                      ))}
                    </div>
                  )}
                </div>
              ) : (
                <div
                  className="p-5 pb-4 border-b border-white/8"
                  style={{
                    background: `linear-gradient(135deg, ${event.accent}24 0%, ${event.accentSecondary}12 55%, rgba(13,16,23,0.96) 100%)`,
                  }}
                >
                  <span
                    className="inline-flex items-center gap-1.5 text-[10px] font-extrabold tracking-[0.14em] uppercase px-2.5 py-0.5 rounded-full"
                    style={{
                      backgroundColor: `${event.accent}28`,
                      color: event.accent,
                    }}
                  >
                    <Flame className="w-3 h-3" />
                    {event.tag}
                  </span>
                  <h2
                    id="event-modal-title"
                    className="mt-2 text-xl font-black text-white leading-tight"
                  >
                    {event.title}
                  </h2>
                  <p className="text-xs text-white/75 mt-1">{event.subtitle}</p>
                </div>
              )}

              <div className="p-5 space-y-4">
                {flyers.length > 0 && (
                  <div>
                    <span
                      className="inline-flex items-center gap-1.5 text-[10px] font-extrabold tracking-[0.14em] uppercase px-2.5 py-0.5 rounded-full"
                      style={{
                        backgroundColor: `${event.accent}24`,
                        color: event.accent,
                      }}
                    >
                      <Flame className="w-3 h-3" />
                      {event.tag}
                    </span>
                    <h2
                      id="event-modal-title"
                      className="mt-1.5 text-lg font-black text-white leading-tight"
                    >
                      {event.title}
                    </h2>
                    <p className="text-xs text-white/65 mt-0.5">{event.subtitle}</p>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-2 text-xs">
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
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs text-white/85 leading-relaxed"
                      >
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
