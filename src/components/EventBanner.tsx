import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import type { SpecialEvent } from '../data/events';

interface EventBannerProps {
  events: SpecialEvent[];
  paused: boolean;
  accentColor: string;
  onOpenEvent: (eventId: string) => void;
}

export function EventBanner({
  events,
  paused,
  accentColor,
  onOpenEvent,
}: EventBannerProps) {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (paused || events.length <= 1) return;
    const interval = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % events.length);
    }, 4500);
    return () => window.clearInterval(interval);
  }, [paused, events.length]);

  if (events.length === 0) return null;

  const current = events[index % events.length];

  return (
    <button
      type="button"
      onClick={() => onOpenEvent(current.id)}
      className="mt-3.5 w-full rounded-xl px-3 py-2.5 border flex items-center justify-between gap-2 text-left transition-colors hover:bg-white/[0.06] cursor-pointer overflow-hidden min-h-[44px]"
      style={{
        backgroundColor: 'rgba(229, 184, 75, 0.07)',
        borderColor: 'rgba(229, 184, 75, 0.24)',
      }}
    >
      <AnimatePresence mode="wait">
        <motion.div
          key={current.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.25 }}
          className="flex flex-wrap items-center gap-x-2 gap-y-1 min-w-0 flex-1"
        >
          <span
            className="shrink-0 text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md"
            style={{
              backgroundColor: `${current.accent}26`,
              color: current.accent,
            }}
          >
            {current.tag}
          </span>
          <span className="text-xs font-bold text-white/95 leading-snug">
            {current.title}
          </span>
        </motion.div>
      </AnimatePresence>

      <span
        className="shrink-0 text-[11px] font-extrabold flex items-center gap-0.5"
        style={{ color: accentColor }}
      >
        Ver detalles
        <ChevronRight className="w-3.5 h-3.5" />
      </span>
    </button>
  );
}
