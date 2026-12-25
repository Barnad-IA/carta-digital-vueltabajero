import { useEffect, useRef, useState } from 'react';

/**
 * Trineo de Santa que cruza la carta: primero pequeño, por DETRÁS de los productos,
 * y luego grande, por ENCIMA. No recibe toques: la carta sigue funcionando igual.
 * Para verlo de inmediato y repetido al probar: añadir ?trineo a la dirección.
 */
interface SantaFlybyProps {
  /** La carta ya está a la vista (terminó el saludo de Navidad) */
  ready: boolean;
  /** Hay una ventana abierta: se espera a que se cierre */
  blocked: boolean;
  waitSeconds?: number;
}

const SHEET = { src: '/assets/navidad/trineo-santa.webp', w: 768, h: 296, cols: 4, frames: 16, fps: 25 };
const STORAGE_KEY = 'navidad-trineo';
const Z_BEHIND = '5'; // entre el fondo (0) y los productos (10)
const Z_FRONT = '40'; // sobre la carta, debajo de las ventanas (50)

const PASSES = [
  { z: Z_BEHIND, dir: -1, seconds: 4.4, y0: 0.6, y1: 0.42, arc: 0.035, alpha: 0.7, size: (vw: number) => Math.min(Math.max(vw * 0.62, 250), 430) },
  { z: Z_FRONT, dir: 1, seconds: 5.2, y0: 0.5, y1: 0.26, arc: 0.04, alpha: 1, size: (vw: number) => Math.min(Math.max(vw * 1.12, 430), 820) },
];
const GAP_SECONDS = 0.5;

interface Spark { x: number; y: number; vx: number; vy: number; age: number; life: number; r: number; gold: boolean; phase: number }

function glow(color: string) {
  const c = document.createElement('canvas');
  c.width = c.height = 32;
  const g = c.getContext('2d')!;
  const grad = g.createRadialGradient(16, 16, 0, 16, 16, 16);
  grad.addColorStop(0, '#fff');
  grad.addColorStop(0.25, color);
  grad.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = grad;
  g.fillRect(0, 0, 32, 32);
  return c;
}

export function SantaFlyby({ ready, blocked, waitSeconds = 10 }: SantaFlybyProps) {
  const [flying, setFlying] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const sheetRef = useRef<HTMLImageElement | null>(null);
  const waitedRef = useRef(0);
  const pausedRef = useRef(true);
  pausedRef.current = !ready || blocked;

  // Cuenta solo el tiempo que la persona está viendo la carta
  useEffect(() => {
    const demo = new URLSearchParams(window.location.search).has('trineo');
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || connection?.saveData) return;
    try {
      if (!demo && sessionStorage.getItem(STORAGE_KEY) === '1') return;
    } catch {
      // sin sessionStorage: se muestra igual
    }
    if (flying) return;

    const wait = demo ? 2 : waitSeconds;
    const timer = window.setInterval(() => {
      if (pausedRef.current || document.hidden) return;
      waitedRef.current += 0.25;
      if (!sheetRef.current && waitedRef.current >= Math.min(3, wait / 2)) {
        const img = new Image();
        img.src = SHEET.src;
        sheetRef.current = img;
        img.decode().catch(() => undefined);
      }
      const img = sheetRef.current;
      if (waitedRef.current >= wait && img?.complete && img.naturalWidth > 0) {
        waitedRef.current = 0;
        try {
          sessionStorage.setItem(STORAGE_KEY, '1');
        } catch {
          // ignorar
        }
        setFlying(true);
      }
    }, 250);
    return () => window.clearInterval(timer);
  }, [flying, waitSeconds]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const sheet = sheetRef.current;
    if (!flying || !canvas || !ctx || !sheet) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const gold = glow('rgba(255,196,64,.85)');
    const snow = glow('rgba(190,220,255,.8)');
    let sparks: Spark[] = [];
    let pass = 0;
    let t = 0;
    let clock = 0;
    let last = performance.now();
    let raf = 0;

    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.1);
      last = now;
      t += dt;
      clock += dt;
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      if (canvas.width !== Math.round(vw * dpr) || canvas.height !== Math.round(vh * dpr)) {
        canvas.width = Math.round(vw * dpr);
        canvas.height = Math.round(vh * dpr);
      }
      const p = PASSES[pass];
      canvas.style.zIndex = p.z;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, vw, vh);

      const w = p.size(vw);
      const h = (w * SHEET.h) / SHEET.w;
      const at = (u: number) => {
        const travel = vw + w * 1.15;
        const x = p.dir > 0 ? -w * 0.575 + travel * u : vw + w * 0.575 - travel * u;
        const y = vh * (p.y0 + (p.y1 - p.y0) * u + p.arc * Math.sin(u * Math.PI * 2)) + h * 0.03 * Math.sin(clock * 3.1);
        return { x, y };
      };
      const u = t / p.seconds;

      if (u < 1) {
        const a = at(u);
        const b = at(u + 0.01);
        const angle = Math.atan2(b.y - a.y, Math.abs(b.x - a.x)) * 0.7;
        // Polvo mágico que sale de la parte trasera del trineo
        const tail = { x: a.x - p.dir * w * 0.44, y: a.y + h * 0.3 - Math.sin(angle) * w * 0.44 };
        for (let n = dt * 110; n > 0; n--) {
          if (Math.random() > n) break;
          sparks.push({
            x: tail.x + (Math.random() - 0.3) * w * 0.12 * p.dir,
            y: tail.y + (Math.random() - 0.5) * h * 0.26,
            vx: -p.dir * (10 + Math.random() * 45),
            vy: -12 + Math.random() * 40,
            age: 0,
            life: 0.8 + Math.random() * 1.5,
            r: (0.009 + Math.random() * 0.02) * w,
            gold: Math.random() < 0.72,
            phase: Math.random() * 6.28,
          });
        }
        const f = Math.floor(clock * SHEET.fps) % SHEET.frames;
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(a.x, a.y);
        ctx.scale(p.dir, 1);
        ctx.rotate(angle);
        ctx.drawImage(sheet, (f % SHEET.cols) * SHEET.w, Math.floor(f / SHEET.cols) * SHEET.h, SHEET.w, SHEET.h, -w / 2, -h / 2, w, h);
        ctx.restore();
      }

      ctx.globalCompositeOperation = 'lighter';
      sparks = sparks.filter((s) => (s.age += dt) < s.life);
      for (const s of sparks) {
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.vy += 26 * dt;
        const k = 1 - s.age / s.life;
        ctx.globalAlpha = k * (0.6 + 0.4 * Math.sin(clock * 14 + s.phase));
        const r = s.r * (0.5 + k * 0.5);
        ctx.drawImage(s.gold ? gold : snow, s.x - r, s.y - r, r * 2, r * 2);
      }
      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';

      if (u >= 1 && sparks.length === 0 && t > p.seconds + GAP_SECONDS) {
        pass += 1;
        t = 0;
        if (pass >= PASSES.length) {
          setFlying(false);
          return;
        }
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [flying]);

  if (!flying) return null;
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: Number(Z_BEHIND) }}
    />
  );
}
