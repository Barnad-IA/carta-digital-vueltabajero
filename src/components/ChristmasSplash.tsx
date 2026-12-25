import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface ChristmasSplashProps {
  visible: boolean;
  onFinish: () => void;
}

const EDGE_MASK_STYLE: React.CSSProperties = {
  WebkitMaskImage:
    'linear-gradient(#0000, #000 4%, #000 96%, #0000), linear-gradient(90deg, #0000, #000 3%, #000 97%, #0000)',
  WebkitMaskComposite: 'source-in',
  maskImage:
    'linear-gradient(#0000, #000 4%, #000 96%, #0000), linear-gradient(90deg, #0000, #000 3%, #000 97%, #0000)',
  maskComposite: 'intersect',
};

export function ChristmasSplash({ visible, onFinish }: ChristmasSplashProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    if (!visible) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let fallbackCloseTimer: number | undefined;
    let loadTimeout: number | undefined;
    let maxSafetyTimer: number | undefined;

    const triggerFallback = () => {
      setUseFallback(true);
      if (!fallbackCloseTimer) {
        fallbackCloseTimer = window.setTimeout(() => {
          onFinish();
        }, 1800);
      }
    };

    if (prefersReduced) {
      triggerFallback();
      return () => {
        if (fallbackCloseTimer) window.clearTimeout(fallbackCloseTimer);
      };
    }

    const video = videoRef.current;
    if (!video) return;

    // Garantizar muted real en DOM (fix Safari iOS + React)
    video.muted = true;
    video.defaultMuted = true;

    const handlePlaying = () => {
      if (loadTimeout) window.clearTimeout(loadTimeout);
      try {
        sessionStorage.setItem('vb_navidad_visto', '1');
      } catch {
        // ignore storage errors
      }
    };

    const handleEnded = () => {
      // Pausa brevísima en el cuadro final con el gorro puesto antes del fade-out
      fallbackCloseTimer = window.setTimeout(() => {
        onFinish();
      }, 450);
    };

    const handleError = () => {
      if (loadTimeout) window.clearTimeout(loadTimeout);
      triggerFallback();
    };

    video.addEventListener('playing', handlePlaying, { once: true });
    video.addEventListener('ended', handleEnded, { once: true });
    video.addEventListener('error', handleError, { once: true });

    // Si en 3.8s no ha arrancado (red lenta), mostrar respaldo sin dejar hueco vacío
    loadTimeout = window.setTimeout(triggerFallback, 3800);
    // Seguro máximo para no quedarse bloqueado jamás
    maxSafetyTimer = window.setTimeout(onFinish, 7200);

    video.play().catch(triggerFallback);

    return () => {
      video.removeEventListener('playing', handlePlaying);
      video.removeEventListener('ended', handleEnded);
      video.removeEventListener('error', handleError);
      if (loadTimeout) window.clearTimeout(loadTimeout);
      if (fallbackCloseTimer) window.clearTimeout(fallbackCloseTimer);
      if (maxSafetyTimer) window.clearTimeout(maxSafetyTimer);
    };
  }, [visible, onFinish]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: 'easeOut' } }}
          onClick={onFinish}
          role="button"
          tabIndex={0}
          aria-label="Cerrar saludo de Feliz Navidad"
          className="fixed inset-0 z-50 flex flex-col items-center justify-center px-5 cursor-pointer select-none"
          style={{
            backgroundColor: '#123a14',
            paddingTop: 'env(safe-area-inset-top)',
            paddingBottom: 'env(safe-area-inset-bottom)',
          }}
        >
          <div
            className="relative"
            style={{
              width: 'min(92vw, 460px, 58svh)',
              aspectRatio: '1 / 1',
            }}
          >
            <video
              ref={videoRef}
              src="/assets/navidad/navidad-intro.mp4"
              width={1080}
              height={1080}
              muted
              playsInline
              preload="auto"
              disablePictureInPicture
              aria-hidden="true"
              tabIndex={-1}
              hidden={useFallback}
              className="absolute inset-0 w-full h-full block"
              style={EDGE_MASK_STYLE}
            />
            <img
              src="/assets/navidad/navidad-final.webp"
              width={1080}
              height={1080}
              alt="Vueltabajero, Salsa 100%, con gorrito de Navidad"
              hidden={!useFallback}
              className="absolute inset-0 w-full h-full block"
              style={EDGE_MASK_STYLE}
            />
          </div>

          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.45, duration: 0.45 }}
            className="mt-2 text-center"
          >
            <p
              className="font-black tracking-tight text-white"
              style={{ fontSize: 'clamp(1.75rem, 7vw, 2.5rem)' }}
            >
              ¡Feliz Navidad!
            </p>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.55 }}
            transition={{ delay: 1.2, duration: 0.4 }}
            className="absolute bottom-7 text-[11px] font-medium text-white/70"
          >
            Toca para ir a la carta
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
