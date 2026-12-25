export type VenueId =
  | 'vueltabajero-delicias'
  | 'vueltabajero-getsemani'
  | 'patiecito-retro'
  | 'mi-hermano-y-yo';

export interface Venue {
  id: VenueId;
  slug: string;
  name: string;
  shortName: string;
  subtitle: string;
  genre: string;
  address: string;
  floorNote?: string;
  logo: string;
  instagramHandle: string;
  instagramUrl: string;
  facebookHandle?: string;
  inTransversal54: boolean;
  theme: {
    primary: string;
    secondary: string;
    bg: string;
    surface: string;
    border: string;
    glow: string;
    /** Colores con contraste >= 4.5:1 para la píldora de categoría activa */
    activePillBg: string;
    activePillText: string;
  };
}

export const WHATSAPP_PRIMARY = '573015492798';
export const WHATSAPP_SECONDARY = '573017306660';
export const PHONE_PRIMARY_DISPLAY = '301 549 2798';
export const PHONE_SECONDARY_DISPLAY = '301 730 6660';
export const PHONES_DISPLAY = `${PHONE_PRIMARY_DISPLAY} · ${PHONE_SECONDARY_DISPLAY}`;

export const VENUES: Venue[] = [
  {
    id: 'vueltabajero-delicias',
    slug: 'vueltabajero-delicias',
    name: 'Vueltabajero',
    shortName: 'VB Delicias',
    subtitle: 'Sede Las Delicias',
    genre: 'Salsa 100% · Pista y tradición',
    address: 'Transversal 54 #30-266 · Urb. Las Delicias',
    floorNote: '2.º piso',
    logo: '/assets/logos/01_las_delicias_vueltabajero.webp',
    instagramHandle: '@vueltabajero',
    instagramUrl: 'https://www.instagram.com/vueltabajero/',
    facebookHandle: '@Vueltabajero.Salsa 100%',
    inTransversal54: true,
    theme: {
      primary: '#1FA34A',
      secondary: '#E5B84B',
      bg: '#060E09',
      surface: '#0C1A11',
      border: 'rgba(31, 163, 74, 0.28)',
      glow: 'rgba(31, 163, 74, 0.22)',
      activePillBg: '#22B153',
      activePillText: '#041208',
    },
  },
  {
    id: 'vueltabajero-getsemani',
    slug: 'vueltabajero-getsemani',
    name: 'Vueltabajero',
    shortName: 'VB Getsemaní',
    subtitle: 'Sede Getsemaní',
    genre: 'Salsa 100% · Centro Histórico',
    address: 'Calle de la Media Luna (Calle 30), entre La Sierpe y Guerrero',
    logo: '/assets/logos/02_el_centro_vueltabajero.webp',
    instagramHandle: '@vueltabajero',
    instagramUrl: 'https://www.instagram.com/vueltabajero/',
    facebookHandle: '@Vueltabajero.Salsa 100%',
    inTransversal54: false,
    theme: {
      primary: '#22B153',
      secondary: '#F0C35E',
      bg: '#060D0A',
      surface: '#0C1812',
      border: 'rgba(240, 195, 94, 0.28)',
      glow: 'rgba(240, 195, 94, 0.18)',
      activePillBg: '#22B153',
      activePillText: '#041208',
    },
  },
  {
    id: 'patiecito-retro',
    slug: 'patiecito-retro',
    name: 'El Patiecito Retro',
    shortName: 'Patiecito Retro',
    subtitle: 'Sede Las Delicias',
    genre: 'Clásicos 80/90 · Plancha y Karaoke',
    address: 'Transversal 54 #30-266 · Debajo de Vueltabajero',
    floorNote: '1.er piso',
    logo: '/assets/logos/04_el_patiecito_retro.webp',
    instagramHandle: '@elpatiecitoretro',
    instagramUrl: 'https://www.instagram.com/elpatiecitoretro/',
    inTransversal54: true,
    theme: {
      primary: '#E6157E',
      secondary: '#18B7E8',
      bg: '#0A0612',
      surface: '#140D22',
      border: 'rgba(230, 21, 126, 0.30)',
      glow: 'rgba(230, 21, 126, 0.22)',
      activePillBg: '#C4106B',
      activePillText: '#FFFFFF',
    },
  },
  {
    id: 'mi-hermano-y-yo',
    slug: 'mi-hermano-y-yo',
    name: 'Mi Hermano y Yo',
    shortName: 'Mi Hermano y Yo',
    subtitle: 'Sede Las Delicias',
    genre: 'Vallenato y Parranda Costeña',
    address: 'Transversal 54, Urb. Las Delicias · Al lado de Vueltabajero',
    logo: '/assets/logos/03_mi_hermano_y_yo_blanco.webp',
    instagramHandle: '@mihermanoyyo_vallenato',
    instagramUrl: 'https://www.instagram.com/mihermanoyyo_vallenato/',
    inTransversal54: true,
    theme: {
      primary: '#FF8A1F',
      secondary: '#FFD31A',
      bg: '#110A05',
      surface: '#1C120A',
      border: 'rgba(255, 138, 31, 0.30)',
      glow: 'rgba(255, 138, 31, 0.22)',
      activePillBg: '#FF8A1F',
      activePillText: '#140B03',
    },
  },
];

export function getVenueBySlug(pathname: string): Venue | null {
  const clean = pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
  if (!clean) return null;
  return VENUES.find((v) => v.slug === clean) ?? null;
}

export function buildWhatsAppUrl(message: string, phone = WHATSAPP_PRIMARY): string {
  return `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
}
