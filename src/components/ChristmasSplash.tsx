import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export interface ChristmasIntroConfig {
  videoSrc: string;
  fallbackSrc: string;
  bgColor: string;
  textColor?: string;
  isLightBg?: boolean;
  alt: string;
  storageKey: string;
}

interface ChristmasSplashProps {
  visible: boolean;
  config: ChristmasIntroConfig | null;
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

export function ChristmasSplash({ visible, config, onFinish }: ChristmasSplashProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const onFinishRef = useRef(onFinish);
  onFinishRef.current = onFinish;

  const [useFallback, setUseFallback] = useState(false);

  useEffect(() => {
    setUseFallback(false);
  }, [config?.videoSrc]);

  useEffect(() => {
    if (!visible || !config) return;

    const finishOnce = (() => {
      let called = false;
      return () => {
        if (called) return;
        called = true;
        onFinishRef.current();
      };
    })();

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const saveData =
      typeof navigator !== 'undefined' &&
      Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);

    let fallbackCloseTimer: number | undefined;
    let loadTimeout: number | undefined;
    let maxSafetyTimer: number | undefined;

    const triggerFallback = () => {
      setUseFallback(true);
      if (!fallbackCloseTimer) {
        fallbackCloseTimer = window.setTimeout(finishOnce, 1800);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') finishOnce();
    };
    window.addEventListener('keydown', onKeyDown);

    if (prefersReduced || saveData) {
      triggerFallback();
      return () => {
        window.removeEventListener('keydown', onKeyDown);
        if (fallbackCloseTimer) window.clearTimeout(fallbackCloseTimer);
      };
    }

    const video = videoRef.current;
    if (!video) {
      return () => window.removeEventListener('keydown', onKeyDown);
    }

    // Garantizar muted real en DOM (fix Safari iOS + React)
    video.muted = true;
    video.defaultMuted = true;

    const handlePlaying = () => {
      if (loadTimeout) window.clearTimeout(loadTimeout);
      try {
        sessionStorage.setItem(config.storageKey, '1');
      } catch {
        // ignore storage errors
      }
    };

    const handleEnded = () => {
      fallbackCloseTimer = window.setTimeout(finishOnce, 450);
    };

    const handleError = () => {
      if (loadTimeout) window.clearTimeout(loadTimeout);
      triggerFallback();
    };

    video.addEventListener('playing', handlePlaying, { once: true });
    video.addEventListener('ended', handleEnded, { once: true });
    video.addEventListener('error', handleError, { once: true });

    // Si en 3.8s no arranca (red lenta), mostrar respaldo sin hueco vacío
    loadTimeout = window.setTimeout(triggerFallback, 3800);
    // Seguro absoluto desde la apertura inicial
    maxSafetyTimer = window.setTimeout(finishOnce, 7200);

    video.play().catch(triggerFallback);

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      video.removeEventListener('playing', handlePlaying);
      video.removeEventListener('ended', handleEnded);
      video.removeEventListener('error', handleError);
      if (loadTimeout) window.clearTimeout(loadTimeout);
      if (fallbackCloseTimer) window.clearTimeout(fallbackCloseTimer);
      if (maxSafetyTimer) window.clearTimeout(maxSafetyTimer);
    };
  }, [visible, config]);

  return (
    <AnimatePresence>
      {visible && config && (
        <motion.div
          key={config.storageKey}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.55, ease: 'easeOut' } }}
          onClick={onFinish}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center px-5 select-none"
          style={{
            backgroundColor: config.bgColor,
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
              src={config.videoSrc}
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
              src={config.fallbackSrc}
              width={1080}
              height={1080}
              alt={config.alt}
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
              className="font-black tracking-tight"
              style={{
                fontSize: 'clamp(1.75rem, 7vw, 2.5rem)',
                color: config.textColor ?? '#FFFFFF',
              }}
            >
              ¡Feliz Navidad!
            </p>
          </motion.div>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onFinish();
            }}
            className={
              config.isLightBg
                ? 'absolute bottom-7 px-5 py-2.5 rounded-full text-xs font-extrabold text-[#1a120c] bg-[#1a120c]/10 hover:bg-[#1a120c]/18 border border-[#1a120c]/20 cursor-pointer min-h-[40px]'
                : 'absolute bottom-7 px-5 py-2.5 rounded-full text-xs font-bold text-white/90 bg-white/12 hover:bg-white/20 border border-white/20 cursor-pointer min-h-[40px]'
            }
          >
            Ver carta
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
