import { motion } from 'framer-motion';
import { Calendar, ChevronRight, Flame } from 'lucide-react';
import { EVENTS, type SpecialEvent } from '../data/events';

interface EventsStripProps {
  onSelectEvent: (event: SpecialEvent) => void;
}

export function EventsStrip({ onSelectEvent }: EventsStripProps) {
  return (
    <section className="mt-4">
      <div className="flex items-center justify-between px-4 mb-2.5">
        <div className="flex items-center gap-2">
          <Flame className="w-4 h-4 text-[#E5B84B]" />
          <h2 className="text-xs font-extrabold uppercase tracking-[0.16em] text-white/80">
            Próximos Eventos
          </h2>
        </div>
        <span className="text-[11px] text-white/45">Toca para ver detalles</span>
      </div>

      <div className="flex gap-3 overflow-x-auto no-scrollbar px-4 pb-1 snap-x snap-mandatory">
        {EVENTS.map((ev, index) => (
          <motion.button
            key={ev.id}
            type="button"
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.35, delay: index * 0.06 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onSelectEvent(ev)}
            className="snap-start shrink-0 w-[82vw] max-w-[310px] text-left rounded-2xl p-4 border relative overflow-hidden cursor-pointer group"
            style={{
              background: `linear-gradient(135deg, ${ev.accent}22 0%, rgba(16, 19, 27, 0.96) 65%)`,
              borderColor: `${ev.accent}48`,
            }}
          >
            <div
              className="pointer-events-none absolute -right-8 -bottom-8 w-28 h-28 rounded-full blur-2xl opacity-35 group-hover:opacity-60 transition-opacity"
              style={{ backgroundColor: ev.accent }}
            />
            <div className="relative z-10 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full"
                    style={{
                      backgroundColor: `${ev.accent}25`,
                      color: ev.accent,
                    }}
                  >
                    {ev.tag}
                  </span>
                  <ChevronRight className="w-4 h-4 text-white/45 group-hover:text-white group-hover:translate-x-0.5 transition-all" />
                </div>

                <h3 className="mt-2 text-sm font-black text-white leading-snug">
                  {ev.title}
                </h3>
                <p className="text-[11px] text-white/65 mt-0.5 line-clamp-1">
                  {ev.subtitle}
                </p>
              </div>

              <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold text-white/90 truncate flex items-center gap-1.5">
                  <Calendar className="w-3 h-3 shrink-0" style={{ color: ev.accent }} />
                  <span className="truncate">{ev.priceHighlight}</span>
                </span>
              </div>
            </div>
          </motion.button>
        ))}
      </div>
    </section>
  );
}
