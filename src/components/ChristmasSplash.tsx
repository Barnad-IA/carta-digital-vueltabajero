import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ChristmasSplashProps {
  visible: boolean;
  logo: string;
  venueSubtitle: string;
  onFinish: () => void;
}

const SNOWFLAKES = [
  { left: '8%', size: 5, delay: 0, duration: 3.4 },
  { left: '18%', size: 7, delay: 0.4, duration: 4.1 },
  { left: '29%', size: 4, delay: 0.8, duration: 3.2 },
  { left: '41%', size: 6, delay: 0.2, duration: 3.8 },
  { left: '53%', size: 5, delay: 0.6, duration: 3.5 },
  { left: '66%', size: 7, delay: 0.1, duration: 4.0 },
  { left: '77%', size: 4, delay: 0.7, duration: 3.1 },
  { left: '88%', size: 6, delay: 0.3, duration: 3.7 },
  { left: '94%', size: 5, delay: 0.9, duration: 3.3 },
];

export function ChristmasSplash({
  visible,
  logo,
  venueSubtitle,
  onFinish,
}: ChristmasSplashProps) {
  useEffect(() => {
    if (!visible) return;
    const timer = window.setTimeout(onFinish, 2700);
    return () => window.clearTimeout(timer);
  }, [visible, onFinish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: 'easeOut' } }}
          onClick={onFinish}
          role="button"
          tabIndex={0}
          aria-label="Cerrar saludo de Feliz Navidad"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center px-6 overflow-hidden cursor-pointer select-none"
          style={{
            background:
              'radial-gradient(circle at 50% 40%, rgba(31,163,74,0.28) 0%, rgba(15,28,19,0.96) 52%, #050B07 100%)',
          }}
        >
          {/* Copos de nieve suaves */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            {SNOWFLAKES.map((flake, i) => (
              <motion.span
                key={i}
                initial={{ y: -20, opacity: 0 }}
                animate={{
                  y: ['0vh', '105vh'],
                  opacity: [0, 0.75, 0.5, 0],
                  x: [0, i % 2 === 0 ? 14 : -14, 0],
                }}
                transition={{
                  duration: flake.duration,
                  delay: flake.delay,
                  repeat: Infinity,
                  ease: 'linear',
                }}
                className="absolute rounded-full bg-white/80 blur-[0.5px]"
                style={{
                  left: flake.left,
                  width: flake.size,
                  height: flake.size,
                }}
              />
            ))}
          </div>

          {/* Logo + Gorrito navideño animado */}
          <div className="relative flex flex-col items-center">
            <motion.div
              initial={{ scale: 0.72, opacity: 0, y: 18 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              transition={{ type: 'spring', stiffness: 210, damping: 18 }}
              className="relative w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center"
            >
              {/* Resplandor detrás del logo */}
              <div
                className="absolute inset-4 rounded-full blur-3xl opacity-55"
                style={{ backgroundColor: 'rgba(229, 184, 75, 0.35)' }}
              />

              {/* Gorrito de Navidad cayendo y posándose sobre el logo */}
              <motion.svg
                viewBox="0 0 180 140"
                initial={{ y: -110, rotate: -26, scale: 0.8, opacity: 0 }}
                animate={{ y: 0, rotate: 14, scale: 1, opacity: 1 }}
                transition={{
                  delay: 0.32,
                  type: 'spring',
                  stiffness: 240,
                  damping: 14,
                }}
                className="absolute -top-9 -right-3 w-28 h-24 sm:w-32 sm:h-28 z-20 drop-shadow-[0_10px_16px_rgba(0,0,0,0.65)] pointer-events-none"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="santaRed" x1="0" y1="0" x2="1" y2="1">
                    <stop offset="0%" stopColor="#E11D2E" />
                    <stop offset="65%" stopColor="#B91020" />
                    <stop offset="100%" stopColor="#8A0A17" />
                  </linearGradient>
                  <linearGradient id="santaTrim" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#FFFFFF" />
                    <stop offset="100%" stopColor="#E6E9EF" />
                  </linearGradient>
                </defs>
                {/* Cuerpo rojo del gorro */}
                <path
                  d="M28 96 C40 34, 96 14, 146 50 C156 57, 160 72, 152 78 C142 84, 134 68, 122 66 C112 76, 114 88, 118 96 Z"
                  fill="url(#santaRed)"
                />
                {/* Brillo sutil del gorro */}
                <path
                  d="M46 86 C56 46, 94 30, 128 48"
                  fill="none"
                  stroke="rgba(255,255,255,0.22)"
                  strokeWidth="6"
                  strokeLinecap="round"
                />
                {/* Pompón blanco */}
                <circle cx="155" cy="76" r="15" fill="url(#santaTrim)" />
                {/* Borde blanco afelpado */}
                <rect x="18" y="88" width="112" height="24" rx="12" fill="url(#santaTrim)" />
              </motion.svg>

              {/* Logo Vueltabajero */}
              <img
                src={logo}
                alt="Vueltabajero"
                className="relative z-10 w-full h-full object-contain drop-shadow-[0_14px_28px_rgba(0,0,0,0.7)]"
              />
            </motion.div>

            {/* Mensaje Feliz Navidad */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.65, duration: 0.45 }}
              className="mt-4 text-center"
            >
              <h1
                className="text-3xl sm:text-4xl font-black tracking-tight"
                style={{
                  background: 'linear-gradient(135deg, #FFF3C4 0%, #E5B84B 55%, #F6D57A 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                ¡Feliz Navidad!
              </h1>
              <p className="mt-1.5 text-xs sm:text-sm font-semibold text-white/75 tracking-wide">
                Te desea Vueltabajero · {venueSubtitle}
              </p>
            </motion.div>
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.5 }}
            transition={{ delay: 1.1, duration: 0.4 }}
            className="absolute bottom-8 text-[11px] font-medium text-white/60"
          >
            Toca para ver la carta
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
