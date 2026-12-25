import fs from 'node:fs';
import path from 'node:path';
import QRCode from 'qrcode';

const baseUrl = (process.argv[2] || '').replace(/\/+$/, '');
if (!baseUrl) {
  console.error('Uso: node scripts/generate-qr.mjs https://tu-dominio.vercel.app');
  process.exit(1);
}

const outDir = path.resolve(process.cwd(), '..', 'qr');
fs.mkdirSync(outDir, { recursive: true });

const venues = [
  { slug: 'vueltabajero-delicias', label: '01_vueltabajero_las_delicias', color: '#0C5A2A' },
  { slug: 'vueltabajero-getsemani', label: '02_vueltabajero_getsemani', color: '#0C5A2A' },
  { slug: 'patiecito-retro', label: '03_el_patiecito_retro', color: '#9E0B57' },
  { slug: 'mi-hermano-y-yo', label: '04_mi_hermano_y_yo', color: '#B35300' },
];

for (const v of venues) {
  const url = `${baseUrl}/${v.slug}`;
  const pngPath = path.join(outDir, `${v.label}.png`);
  const svgPath = path.join(outDir, `${v.label}.svg`);

  await QRCode.toFile(pngPath, url, {
    width: 1200,
    margin: 2,
    errorCorrectionLevel: 'H',
    color: {
      dark: '#0A0D14',
      light: '#FFFFFF',
    },
  });

  const svg = await QRCode.toString(url, {
    type: 'svg',
    margin: 2,
    errorCorrectionLevel: 'H',
    color: {
      dark: '#0A0D14',
      light: '#FFFFFF',
    },
  });
  fs.writeFileSync(svgPath, svg, 'utf8');
  console.log(`QR generado: ${v.label} -> ${url}`);
}
