export interface SpecialEvent {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  dateLabel: string;
  location: string;
  priceHighlight: string;
  isExpectation?: boolean;
  /** Fecha límite en hora de Cartagena (-05:00) tras la cual el evento deja de mostrarse */
  expiresAt?: string;
  accent: string;
  accentSecondary: string;
  flyers?: string[];
  summary: string;
  highlights: string[];
  notes?: string[];
  whatsappMessage: string;
  ctaLabel: string;
}

export const EVENTS: SpecialEvent[] = [
  {
    id: 'fin-de-ano-bovedas',
    tag: '31 DIC · PREVENTA',
    title: 'Fin de Año en Las Bóvedas',
    subtitle: '¡La fiesta de las familias cartageneras!',
    dateLabel: '31 de diciembre de 2026',
    location: 'Explanada de las Bóvedas · Murallas de Cartagena',
    priceHighlight: 'Individual $150.000 · Mesa (10 pers.) $1.500.000',
    expiresAt: '2027-01-01T06:00:00-05:00',
    accent: '#E5B84B',
    accentSecondary: '#1FA34A',
    flyers: [
      '/assets/eventos/bovedas_01_portada.jpg',
      '/assets/eventos/bovedas_02_precios.jpg',
      '/assets/eventos/bovedas_03_comfenalco.jpg',
    ],
    summary:
      'Despide el 2026 y recibe el 2027 en familia sobre las murallas de Cartagena con música en vivo, DJs, pantallas, animación y spot de fotos.',
    highlights: [
      'Mesa para 10 personas ($1.500.000): incluye botella de Smirnoff Tamarindo 750 ml + gaseosa 1,25 L',
      'Cupo individual: $150.000 (mesa compartida, no incluye botella ni gaseosa)',
      'Puedes traer tu propia cena para compartir en familia',
      'Niños menores de 8 años entran gratis',
      '10% de descuento para afiliados a Comfenalco',
      'Posibilidad de apartar y pagar por cuotas (primera etapa: 40 mesas)',
    ],
    whatsappMessage:
      'Hola! Vi en la carta digital el evento de Fin de Año en la Explanada de las Bóvedas (31 dic) y quiero información para apartar mesa/cupos.',
    ctaLabel: 'Apartar mesa por WhatsApp',
  },
  {
    id: 'vueltabajero-en-la-calle-2027',
    tag: '1 ENE · 5:00 P.M.',
    title: 'Vueltabajero en la Calle',
    subtitle: 'La Clave en Concierto · "El primero, lo primero"',
    dateLabel: '1 de enero de 2027 · 5:00 p.m.',
    location: 'Vueltabajero Delicias · Cartagena',
    priceHighlight: 'Cover en preventa: $20.000',
    expiresAt: '2027-01-02T06:00:00-05:00',
    accent: '#1FA34A',
    accentSecondary: '#FFD31A',
    flyers: ['/assets/eventos/calle_2027_la_clave.jpg'],
    summary:
      'La tradición salsera más esperada de cada año para arrancar el 2027 como nos gusta: en la calle, con La Clave en Concierto.',
    highlights: [
      'Show principal: La Clave en Concierto',
      'Cover en preventa: $20.000 COP',
      'Hora de inicio: 5:00 p.m. en Vueltabajero Delicias',
      'Patrocina: Smirnoff Spicy Tamarind',
    ],
    whatsappMessage:
      'Hola! Vi en la carta digital el evento Vueltabajero en la Calle (1 de enero con La Clave en Concierto) y quiero información de preventa.',
    ctaLabel: 'Reservar preventa por WhatsApp',
  },
  {
    id: 'castillo-san-felipe',
    tag: 'MUY PRONTO',
    title: 'Castillo de San Felipe',
    subtitle: '5 días de fiesta en Cartagena',
    dateLabel: 'Próximamente · Fechas por anunciar',
    location: 'Castillo de San Felipe de Barajas · Cartagena',
    priceHighlight: '5 días continuos de fiesta',
    isExpectation: true,
    accent: '#FF8A1F',
    accentSecondary: '#E6157E',
    summary:
      'Se vienen 5 días históricos de rumba en el Castillo de San Felipe organizados por el Grupo Vueltabajero. Muy pronto revelamos fechas y boletería.',
    highlights: [
      '5 días de fiesta en un escenario icónico de Cartagena',
      'Producción Grupo Vueltabajero',
      'Escríbenos para enterarte primero cuando salga la preventa',
    ],
    whatsappMessage:
      'Hola! Vi en la carta digital la expectativa de los 5 días de fiesta en el Castillo de San Felipe. Quiero que me avisen apenas salgan fechas y boletas.',
    ctaLabel: 'Quiero que me avisen primero',
  },
];

export function getActiveEvents(now = new Date()): SpecialEvent[] {
  const ts = now.getTime();
  return EVENTS.filter((ev) => {
    if (!ev.expiresAt) return true;
    const end = Date.parse(ev.expiresAt);
    return Number.isNaN(end) || ts < end;
  });
}
