import type { VenueId } from './venues';

export type ProductCategory =
  | 'Cervezas'
  | 'Aguardiente'
  | 'Ron'
  | 'Whisky'
  | 'Tequila'
  | 'Vodka'
  | 'Bebidas y Otros';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: number;
  image: string;
  venueImages?: Partial<Record<VenueId, string>>;
  badge?: string;
  description: string;
  pairings?: string[];
}

export const CATEGORIES: ProductCategory[] = [
  'Cervezas',
  'Aguardiente',
  'Ron',
  'Whisky',
  'Tequila',
  'Vodka',
  'Bebidas y Otros',
];

export const PRODUCTS: Product[] = [
  // Cervezas y Combos
  {
    id: 'aguila-light-x4',
    name: 'Águila Light X4',
    category: 'Cervezas',
    price: 30000,
    image: '/assets/productos/02_aguila_light.webp',
    venueImages: {
      'patiecito-retro': '/assets/productos/cubetazo_light_patiecito.webp',
      'mi-hermano-y-yo': '/assets/productos/cubetazo_light_mihermano.webp',
    },
    badge: 'Combo x4',
    description:
      'Cubetazo bien frío con 4 cervezas Águila Light en hielo. Ligera, refrescante y pensada para compartir en mesa.',
    pairings: ['michelada', 'crispeta-familiar'],
  },
  {
    id: 'aguila-original-x4',
    name: 'Águila Original X4',
    category: 'Cervezas',
    price: 30000,
    image: '/assets/productos/03_aguila_original.webp',
    venueImages: {
      'patiecito-retro': '/assets/productos/cubetazo_original_patiecito.webp',
      'mi-hermano-y-yo': '/assets/productos/cubetazo_original_mihermano.webp',
    },
    badge: 'Combo x4',
    description:
      'Cubetazo en hielo con 4 cervezas Águila Original. Sabor clásico costeño, bien fría y lista para disfrutar en grupo.',
    pairings: ['michelada', 'crispeta-familiar'],
  },
  {
    id: 'club-colombia',
    name: 'Club Colombia',
    category: 'Cervezas',
    price: 10000,
    image: '/assets/productos/04_club_colombia.webp',
    description:
      'Cerveza lager colombiana de sabor equilibrado, cuerpo suave y notas ligeras de malta tostada.',
    pairings: ['michelada', 'crispeta-familiar'],
  },
  {
    id: 'corona-355',
    name: 'Corona 355 Ml',
    category: 'Cervezas',
    price: 12000,
    image: '/assets/productos/01_corona.webp',
    description:
      'Cerveza mexicana clara, ligera y refrescante, perfecta para disfrutar bien fría con un toque de limón.',
    pairings: ['michelada', 'crispeta-familiar'],
  },
  {
    id: 'stella-artois',
    name: 'Stella Artois',
    category: 'Cervezas',
    price: 15000,
    image: '/assets/productos/05_stella_artois.webp',
    description:
      'Lager premium de origen belga con amargor fino, espuma cremosa y final seco y refrescante.',
    pairings: ['michelada', 'crispeta-familiar'],
  },
  {
    id: 'michelada',
    name: 'Michelada',
    category: 'Cervezas',
    price: 5000,
    image: '/assets/productos/06_michelada.webp',
    badge: 'Adicional',
    description:
      'Vaso frío escarchado con sal y pimienta negra, limón fresco y hielo, listo para servir con tu cerveza favorita.',
    pairings: ['corona-355', 'club-colombia', 'stella-artois'],
  },

  // Aguardiente
  {
    id: 'antioqueno-azul',
    name: 'Antioqueño Azul',
    category: 'Aguardiente',
    price: 200000,
    image: '/assets/productos/15_aguardiente_antioqueno_azul.webp',
    description:
      'Aguardiente colombiano sin azúcar añadida, de paso suave, limpio y aroma clásico a anís.',
    pairings: ['agua', 'gaseosa', 'crispeta-familiar'],
  },
  {
    id: 'antioqueno-verde',
    name: 'Antioqueño Verde',
    category: 'Aguardiente',
    price: 200000,
    image: '/assets/productos/16_aguardiente_antioqueno_verde.webp',
    description:
      'Aguardiente sin azúcar de perfil más ligero (24°), refrescante y suave para disfrutar toda la noche.',
    pairings: ['agua', 'soda', 'crispeta-familiar'],
  },
  {
    id: 'amarillo-manzanares',
    name: 'Amarillo de Manzanares',
    category: 'Aguardiente',
    price: 220000,
    image: '/assets/productos/17_aguardiente_amarillo_manzanares.webp',
    badge: 'Favorito',
    description:
      'Aguardiente artesanal tradicional de Caldas, de tono dorado y notas cálidas de anís y caña de azúcar.',
    pairings: ['agua', 'soda', 'crispeta-familiar'],
  },

  // Ron
  {
    id: 'ron-viejo-caldas',
    name: 'Ron Viejo de Caldas',
    category: 'Ron',
    price: 220000,
    image: '/assets/productos/07_ron_viejo_de_caldas.webp',
    description:
      'Ron colombiano añejado en barricas de roble blanco, con notas suaves de vainilla, caramelo y madera.',
    pairings: ['gaseosa', 'agua', 'ginger'],
  },
  {
    id: 'ron-medellin-5',
    name: 'Ron Medellín 5 Años',
    category: 'Ron',
    price: 220000,
    image: '/assets/productos/08_ron_medellin_5.webp',
    description:
      'Ron añejo 5 años sin azúcar añadida, equilibrado y amable en boca con toques suaves de roble.',
    pairings: ['gaseosa', 'agua', 'ginger'],
  },
  {
    id: 'ron-medellin-8',
    name: 'Ron Medellín 8 Años',
    category: 'Ron',
    price: 260000,
    image: '/assets/productos/09_ron_medellin_8.webp',
    description:
      'Añejamiento natural de 8 años en roble americano; aroma intenso, cuerpo medio y final limpio.',
    pairings: ['gaseosa', 'agua', 'soda'],
  },
  {
    id: 'ron-caldas-8',
    name: 'Ron Caldas 8 Años',
    category: 'Ron',
    price: 260000,
    image: '/assets/productos/12_ron_caldas_8.webp',
    description:
      'Ron Carta de Oro añejado 8 años en altura, con notas cálidas de frutos secos, caramelo y roble.',
    pairings: ['agua', 'gaseosa', 'ginger'],
  },
  {
    id: 'zacapa-ambar',
    name: 'Zacapa Ámbar',
    category: 'Ron',
    price: 260000,
    image: '/assets/productos/13_zacapa_ambar.webp',
    description:
      'Ron guatemalteco elaborado por sistema solera con miel virgen de caña, notas tostadas de vainilla y caramelo.',
    pairings: ['agua', 'soda', 'ginger'],
  },
  {
    id: 'ron-medellin-12',
    name: 'Ron Medellín 12 Años',
    category: 'Ron',
    price: 300000,
    image: '/assets/productos/10_ron_medellin_12.webp',
    description:
      'Ron extra añejo de 12 años sin azúcar añadida, de textura sedosa y notas profundas de madera y cacao.',
    pairings: ['agua', 'soda', 'gaseosa'],
  },
  {
    id: 'ron-medellin-19',
    name: 'Ron Medellín 19 Años',
    category: 'Ron',
    price: 600000,
    image: '/assets/productos/11_ron_medellin_19.webp',
    badge: 'Reserva',
    description:
      'Gran Reserva añejada 19 años en roble; complejo, elegante y persistente, ideal para tomar solo o en las rocas.',
    pairings: ['agua', 'soda'],
  },
  {
    id: 'zacapa-23',
    name: 'Zacapa 23 Años',
    category: 'Ron',
    price: 600000,
    image: '/assets/productos/14_zacapa_23.webp',
    badge: 'Reserva',
    description:
      'Mezcla de rones añejados entre 6 y 23 años por sistema solera en las montañas de Guatemala. Notas de miel, chocolate y especias.',
    pairings: ['agua', 'soda'],
  },

  // Whisky
  {
    id: 'black-and-white',
    name: 'Black and White 700 Ml',
    category: 'Whisky',
    price: 200000,
    image: '/assets/productos/24_whisky_black_and_white.webp',
    description:
      'Whisky escocés blended ligero y suave, con notas frescas de cereal y un final delicado ideal para mezclar.',
    pairings: ['agua', 'soda', 'ginger'],
  },
  {
    id: 'buchanans-deluxe-375',
    name: "Buchanan's Deluxe 375 Ml",
    category: 'Whisky',
    price: 240000,
    image: '/assets/productos/25_buchanans_deluxe_375.webp',
    description:
      'Whisky escocés 12 años en presentación media (375 ml). Suave y frutal con notas de naranja y chocolate.',
    pairings: ['agua', 'soda', 'redbull'],
  },
  {
    id: 'sello-rojo',
    name: 'Sello Rojo 700 Ml',
    category: 'Whisky',
    price: 240000,
    image: '/assets/productos/26_sello_rojo.webp',
    description:
      'Johnnie Walker Red Label: whisky escocés vibrante, ligeramente especiado y ahumado, perfecto con soda o ginger.',
    pairings: ['soda', 'ginger', 'agua'],
  },
  {
    id: 'sello-negro',
    name: 'Sello Negro 700 Ml',
    category: 'Whisky',
    price: 340000,
    image: '/assets/productos/27_sello_negro.webp',
    description:
      'Johnnie Walker Black Label 12 años: icónico blend escocés de perfil balanceado con vainilla dulce y humo elegante.',
    pairings: ['agua', 'soda', 'ginger'],
  },
  {
    id: 'old-parr-750',
    name: 'Old Parr 750 Ml',
    category: 'Whisky',
    price: 340000,
    image: '/assets/productos/28_old_parr.webp',
    badge: 'Clásico',
    description:
      'Whisky escocés 12 años de gran tradición en la costa Caribe: suave, envolvente y con notas cálidas de fruta madura.',
    pairings: ['agua', 'soda', 'redbull'],
  },
  {
    id: 'buchanans-750',
    name: "Buchanan's 750 Ml",
    category: 'Whisky',
    price: 340000,
    image: '/assets/productos/29_buchanans_750.webp',
    description:
      "Buchanan's Deluxe 12 años (750 ml): whisky escocés suave y accesible con toques cítricos de naranja, miel y madera.",
    pairings: ['agua', 'soda', 'redbull'],
  },
  {
    id: 'buchanans-master',
    name: "Buchanan's Master",
    category: 'Whisky',
    price: 380000,
    image: '/assets/productos/30_buchanans_master.webp',
    description:
      'Blend de maltas seleccionadas de distintas regiones de Escocia, con frescura herbal, mandarina y final suave.',
    pairings: ['agua', 'soda', 'ginger'],
  },
  {
    id: 'double-black',
    name: 'Double Black',
    category: 'Whisky',
    price: 380000,
    image: '/assets/productos/31_double_black.webp',
    description:
      'Johnnie Walker Double Black: intensidad ahumada superior madurada en barricas fuertemente tostadas, con notas de vainilla y especias.',
    pairings: ['agua', 'soda'],
  },
  {
    id: 'buchanans-two-souls',
    name: "Buchanan's Two Souls",
    category: 'Whisky',
    price: 480000,
    image: '/assets/productos/32_buchanans_two_souls.webp',
    description:
      'Whisky escocés terminado en barricas de tequila Don Julio, uniendo la suavidad de la malta con notas dulces de agave.',
    pairings: ['agua', 'soda', 'ginger'],
  },
  {
    id: 'buchanans-18',
    name: "Buchanan's 18 Años",
    category: 'Whisky',
    price: 750000,
    image: '/assets/productos/33_buchanans_18.webp',
    badge: 'Reserva',
    description:
      'Special Reserve añejado 18 años en barricas de roble europeo: sedoso, profundo y con notas de ciruela, chocolate y nuez.',
    pairings: ['agua', 'soda'],
  },

  // Tequila
  {
    id: 'jose-cuervo-tradicional',
    name: 'José Cuervo Tradicional',
    category: 'Tequila',
    price: 270000,
    image: '/assets/productos/18_tequila_jose_cuervo_tradicional.webp',
    description:
      'Tequila mexicano 100% agave azul reposado en roble, de sabor suave, herbáceo y final limpio.',
    pairings: ['soda', 'agua', 'electrolit'],
  },
  {
    id: 'don-julio-70',
    name: 'Don Julio 70',
    category: 'Tequila',
    price: 600000,
    image: '/assets/productos/43_tequila_don_julio_70.webp',
    badge: 'Cristalino',
    description:
      'Tequila añejo cristalino 100% agave azul, madurado 18 meses y filtrado en carbón para unir suavidad compleja y frescura.',
    pairings: ['agua', 'soda', 'electrolit'],
  },
  {
    id: 'don-julio-reposado',
    name: 'Don Julio Reposado',
    category: 'Tequila',
    price: 650000,
    image: '/assets/productos/19_tequila_don_julio_reposado.webp',
    badge: 'Reserva',
    description:
      'Tequila 100% agave azul reposado 8 meses en barricas de roble blanco americano, con notas suaves de miel, vainilla y cacao.',
    pairings: ['agua', 'soda', 'electrolit'],
  },

  // Vodka
  {
    id: 'smirnoff-ice',
    name: 'Smirnoff Ice',
    category: 'Vodka',
    price: 20000,
    image: '/assets/productos/21_smirnoff_ice.webp',
    description:
      'Bebida lista a base de vodka con sabor cítrico a limón, burbujeante, ligera y bien fría.',
    pairings: ['crispeta-familiar'],
  },
  {
    id: 'vodka-lulo-700',
    name: 'Vodka Lulo 700',
    category: 'Vodka',
    price: 250000,
    image: '/assets/productos/22_vodka_lulo.webp',
    description:
      'Vodka infusionado con el toque ácido y tropical del lulo colombiano, refrescante y fácil de mezclar.',
    pairings: ['soda', 'gaseosa', 'redbull'],
  },
  {
    id: 'smirnoff-tamarindo',
    name: 'Smirnoff Tamarindo',
    category: 'Vodka',
    price: 250000,
    image: '/assets/productos/23_smirnoff_tamarindo.webp',
    description:
      'Vodka con sabor a tamarindo dulce y un toque picante suave, ideal para shots bien fríos o mezclado con soda.',
    pairings: ['soda', 'gaseosa', 'gatorade'],
  },
  {
    id: 'vodka-smirnoff',
    name: 'Vodka Smirnoff',
    category: 'Vodka',
    price: 280000,
    image: '/assets/productos/20_vodka_smirnoff.webp',
    description:
      'Vodka clásico triple destilado y filtrado 10 veces: neutro, limpio y perfecto para cualquier mezcla en mesa.',
    pairings: ['redbull', 'soda', 'gatorade'],
  },

  // Bebidas y Otros
  {
    id: 'agua',
    name: 'Agua',
    category: 'Bebidas y Otros',
    price: 7000,
    image: '/assets/productos/34_agua.webp',
    description:
      'Agua natural sin gas bien fría, indispensable para hidratarse o acompañar tu botella en mesa.',
  },
  {
    id: 'agua-tonica',
    name: 'Agua Tónica',
    category: 'Bebidas y Otros',
    price: 7000,
    image: '/assets/productos/35_agua_tonica.webp',
    description:
      'Agua tónica burbujeante con toque cítrico y amargor fino, ideal como mezclador o bebida refrescante.',
  },
  {
    id: 'gaseosa',
    name: 'Gaseosa',
    category: 'Bebidas y Otros',
    price: 7000,
    image: '/assets/productos/42_gaseosa.webp',
    description:
      'Gaseosa bien fría en presentación personal para disfrutar sola o acompañar ron, aguardiente o vodka.',
  },
  {
    id: 'soda',
    name: 'Soda',
    category: 'Bebidas y Otros',
    price: 7000,
    image: '/assets/productos/36_soda.webp',
    description:
      'Agua carbonatada bien fría, el mezclador clásico para whisky, tequila, ron o vodka sin alterar su sabor.',
  },
  {
    id: 'ginger',
    name: 'Ginger',
    category: 'Bebidas y Otros',
    price: 7000,
    image: '/assets/productos/37_ginger.webp',
    description:
      'Ginger Ale refrescante con notas suaves de jengibre, excelente compañera para whisky y ron.',
  },
  {
    id: 'gatorade',
    name: 'Gatorade',
    category: 'Bebidas y Otros',
    price: 10000,
    image: '/assets/productos/38_gatorade.webp',
    description:
      'Bebida hidratante con electrolitos bien fría, ideal para recargar energía o mezclar con vodka.',
  },
  {
    id: 'electrolit',
    name: 'Electrolit / Hidratao',
    category: 'Bebidas y Otros',
    price: 15000,
    image: '/assets/productos/39_electrolit.webp',
    description:
      'Suero oral hidratante bien frío para mantenerte fresco durante toda la rumba.',
  },
  {
    id: 'redbull',
    name: 'Redbull',
    category: 'Bebidas y Otros',
    price: 20000,
    image: '/assets/productos/40_redbull.webp',
    description:
      'Bebida energizante bien fría, perfecta para tomar sola o combinar con vodka o whisky.',
  },
  {
    id: 'crispeta-familiar',
    name: 'Crispeta Familiar',
    category: 'Bebidas y Otros',
    price: 15000,
    image: '/assets/productos/41_crispeta.webp',
    venueImages: {
      'patiecito-retro': '/assets/productos/crispeta_patiecito.webp',
      'mi-hermano-y-yo': '/assets/productos/crispeta_mihermano.webp',
    },
    description:
      'Balde tamaño familiar de crispetas recién hechas, crocantes y perfectas para compartir en mesa toda la noche.',
    pairings: ['aguila-original-x4', 'aguila-light-x4'],
  },
];

export function formatCOP(value: number): string {
  return `$ ${value.toLocaleString('es-CO')}`;
}
