import { useEffect, useRef, useState } from 'react';

/**
 * Trineo de Santa personalizado por discoteca, con su logo en el costado y en un estandarte.
 * Cruza la carta primero pequeño, por DETRÁS de los productos, y luego grande, por ENCIMA. No recibe toques: la carta sigue funcionando igual.
 * Para verlo de inmediato y repetido al probar: añadir ?trineo a la dirección.
 */
interface SantaTheme {
  key: string;
  sheet: string;
  banner: string;
  /** Proporción ancho/alto del estandarte */
  bannerRatio: number;
  logo: string;
  /** Tamaño del logo en el costado del trineo */
  logoSize: [number, number];
  sparkA: string;
  sparkB: string;
  rope: string;
}

const NAV = '/assets/navidad/';
const VUELTABAJERO: SantaTheme = {
  key: 'vueltabajero', sheet: `${NAV}trineo-vueltabajero.webp`, banner: `${NAV}estandarte-vueltabajero.webp`, bannerRatio: 500 / 360,
  logo: '/assets/logos/01_las_delicias_vueltabajero.webp', logoSize: [0.72, 0.56],
  sparkA: 'rgba(255,196,64,.85)', sparkB: 'rgba(120,235,140,.8)', rope: '#f2b830',
};
const THEMES: Record<string, SantaTheme> = {
  'vueltabajero-delicias': VUELTABAJERO,
  'vueltabajero-getsemani': VUELTABAJERO,
  'patiecito-retro': {
    key: 'patiecito', sheet: `${NAV}trineo-patiecito.webp`, banner: `${NAV}estandarte-patiecito.webp`, bannerRatio: 580 / 340,
    logo: '/assets/logos/04_el_patiecito_retro.webp', logoSize: [0.84, 0.5],
    sparkA: 'rgba(255,40,160,.9)', sparkB: 'rgba(20,210,255,.9)', rope: '#ffe14a',
  },
  'mi-hermano-y-yo': {
    key: 'hermano', sheet: `${NAV}trineo-hermano.webp`, banner: `${NAV}estandarte-hermano.webp`, bannerRatio: 500 / 380,
    logo: '/assets/logos/03_mi_hermano_y_yo_original.webp', logoSize: [0.72, 0.56],
    sparkA: 'rgba(255,150,40,.9)', sparkB: 'rgba(255,225,150,.85)', rope: '#f07a12',
  },
};

interface SantaFlybyProps {
  /** id de la sede: define el diseño del trineo */
  venueId: string;
  /** La carta ya está a la vista (terminó el saludo de Navidad) */
  ready: boolean;
  /** Hay una ventana abierta: se espera a que se cierre */
  blocked: boolean;
  waitSeconds?: number;
}

const SHEET = { w: 768, h: 296, cols: 4, frames: 16, fps: 25 };
// Puntos del dibujo, en píxeles de un cuadro de la hoja
const SIDE = { x: 80.6, y: 197.6, ux: 89.1, uy: 4.8, vx: -1.5, vy: -97.5 }; // costado del trineo
const TIE = { x1: 41, y1: 110, x2: 46, y2: 163 }; // de donde se amarra el estandarte
const BANNER = { front: 14, midY: 142, h: 158 };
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

function loadImage(src: string) {
  const img = new Image();
  img.src = src;
  img.decode().catch(() => undefined);
  return img;
}

/** Al cambiar de sede se reinicia con el diseño que corresponde */
export function SantaFlyby(props: SantaFlybyProps) {
  const theme = THEMES[props.venueId];
  return theme ? <Flyby key={theme.key} {...props} theme={theme} /> : null;
}

function Flyby({ theme, ready, blocked, waitSeconds = 10 }: SantaFlybyProps & { theme: SantaTheme }) {
  const storageKey = `navidad-trineo-${theme.key}`;
  const [flying, setFlying] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const imagesRef = useRef<{ sheet: HTMLImageElement; banner: HTMLImageElement; logo: HTMLImageElement } | null>(null);
  const waitedRef = useRef(0);
  const pausedRef = useRef(true);
  pausedRef.current = !ready || blocked;

  // Cuenta solo el tiempo que la persona está viendo la carta
  useEffect(() => {
    const demo = new URLSearchParams(window.location.search).has('trineo');
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || connection?.saveData) return;
    try {
      if (!demo && sessionStorage.getItem(storageKey) === '1') return;
    } catch {
      // sin sessionStorage: se muestra igual
    }
    if (flying) return;

    const wait = demo ? 2 : waitSeconds;
    const timer = window.setInterval(() => {
      if (pausedRef.current || document.hidden) return;
      waitedRef.current += 0.25;
      if (!imagesRef.current && waitedRef.current >= Math.min(3, wait / 2)) {
        imagesRef.current = { sheet: loadImage(theme.sheet), banner: loadImage(theme.banner), logo: loadImage(theme.logo) };
      }
      const loaded = imagesRef.current && Object.values(imagesRef.current).every((img) => img.complete && img.naturalWidth > 0);
      if (waitedRef.current >= wait && loaded) {
        waitedRef.current = 0;
        try {
          sessionStorage.setItem(storageKey, '1');
        } catch {
          // ignorar
        }
        setFlying(true);
      }
    }, 250);
    return () => window.clearInterval(timer);
  }, [flying, waitSeconds, storageKey, theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    const images = imagesRef.current;
    if (!flying || !canvas || !ctx || !images) return;
    const { sheet, banner, logo } = images;
    const cloth = document.createElement('canvas');
    const cctx = cloth.getContext('2d')!;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const gold = glow(theme.sparkA);
    const snow = glow(theme.sparkB);
    let sparks: Spark[] = [];
    let pass = 0;
    let t = 0;
    let clock = 0;
    let last = performance.now();
    let raf = 0;

    // Tela que ondea: tiras verticales desplazadas, más movimiento hacia la cola
    const drawCloth = (bw: number, bh: number, dir: number) => {
      const pad = bh * 0.14;
      const cw = Math.ceil(bw * dpr);
      const ch = Math.ceil((bh + pad * 2) * dpr);
      if (cloth.width !== cw || cloth.height !== ch) {
        cloth.width = cw;
        cloth.height = ch;
      } else cctx.clearRect(0, 0, cw, ch);
      const n = 56;
      const sw = banner.naturalWidth / n;
      const sh = banner.naturalHeight / 2;
      for (let i = 0; i < n; i++) {
        const back = dir > 0 ? 1 - (i + 0.5) / n : (i + 0.5) / n; // 0 junto al trineo, 1 en la cola
        const phase = back * 7.2 - clock * 9;
        const amp = Math.min(1, back * 1.6);
        const dy = Math.sin(phase) * bh * 0.075 * amp;
        const light = Math.cos(phase) * 0.3 * amp;
        const x0 = Math.floor((i * cw) / n);
        const x1 = Math.floor(((i + 1) * cw) / n);
        cctx.globalCompositeOperation = 'source-over';
        cctx.drawImage(banner, i * sw, dir > 0 ? 0 : sh, sw, sh, x0, (pad + dy) * dpr, x1 - x0, bh * dpr);
        cctx.globalCompositeOperation = 'source-atop';
        cctx.fillStyle = light > 0 ? `rgba(255,255,255,${light * 0.5})` : `rgba(0,0,0,${-light})`;
        cctx.fillRect(x0, 0, x1 - x0, ch);
      }
      return pad;
    };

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
      const k = w / SHEET.w;
      const bh = BANNER.h * k;
      const bw = bh * theme.bannerRatio;
      const seconds = p.seconds * (1 + bw / (vw + w * 1.15));
      const at = (u: number) => {
        const travel = vw + w * 1.15 + bw;
        const x = p.dir > 0 ? -w * 0.575 + travel * u : vw + w * 0.575 - travel * u;
        const y = vh * (p.y0 + (p.y1 - p.y0) * u + p.arc * Math.sin(u * Math.PI * 2)) + h * 0.03 * Math.sin(clock * 3.1);
        return { x, y };
      };
      const u = t / seconds;

      if (u < 1) {
        const a = at(u);
        const b = at(u + 0.01);
        const angle = Math.atan2(b.y - a.y, Math.abs(b.x - a.x)) * 0.7;
        // Polvo mágico que sale de la cola del estandarte
        const reach = w * 0.48 + bw;
        const tail = { x: a.x - p.dir * reach * Math.cos(angle), y: a.y - Math.sin(angle) * reach };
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

        // Desde aquí, coordenadas de un cuadro de la hoja
        ctx.translate(-w / 2, -h / 2);
        ctx.scale(k, k);
        // Logo en el costado, siempre al derecho aunque el trineo vuele hacia la izquierda
        ctx.save();
        ctx.transform(SIDE.ux, SIDE.uy, -SIDE.vx, -SIDE.vy, SIDE.x, SIDE.y);
        ctx.scale(p.dir, 1);
        const [lw, lh] = theme.logoSize;
        const fit = Math.min(lw / logo.naturalWidth, lh / logo.naturalHeight);
        ctx.drawImage(logo, (-logo.naturalWidth * fit) / 2, (-logo.naturalHeight * fit) / 2, logo.naturalWidth * fit, logo.naturalHeight * fit);
        ctx.restore();
        // Cuerdas y estandarte
        const top = BANNER.midY - BANNER.h / 2;
        ctx.strokeStyle = theme.rope;
        ctx.lineWidth = 2.4;
        ctx.beginPath();
        ctx.moveTo(TIE.x1, TIE.y1);
        ctx.lineTo(BANNER.front - 3, top + 5);
        ctx.moveTo(TIE.x2, TIE.y2);
        ctx.lineTo(BANNER.front - 3, top + BANNER.h - 5);
        ctx.stroke();
        const cwU = BANNER.h * theme.bannerRatio;
        const pad = drawCloth(bw, bh, p.dir) / k;
        ctx.translate(BANNER.front - cwU / 2, top - pad);
        ctx.scale(p.dir, 1);
        ctx.drawImage(cloth, -cwU / 2, 0, cwU, BANNER.h + pad * 2);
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

      if (u >= 1 && sparks.length === 0 && t > seconds + GAP_SECONDS) {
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
  }, [flying, theme]);

  if (!flying) return null;
  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', pointerEvents: 'none', zIndex: Number(Z_BEHIND) }}
    />
  );
}
