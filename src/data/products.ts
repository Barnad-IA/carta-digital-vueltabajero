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
    image: '/assets/productos/02_aguila_light.png',
    venueImages: {
      'patiecito-retro': '/assets/productos/cubetazo_light_patiecito.png',
      'mi-hermano-y-yo': '/assets/productos/cubetazo_light_mihermano.png',
    },
    badge: 'Combo x4',
  },
  {
    id: 'aguila-original-x4',
    name: 'Águila Original X4',
    category: 'Cervezas',
    price: 30000,
    image: '/assets/productos/03_aguila_original.png',
    venueImages: {
      'patiecito-retro': '/assets/productos/cubetazo_original_patiecito.png',
      'mi-hermano-y-yo': '/assets/productos/cubetazo_original_mihermano.png',
    },
    badge: 'Combo x4',
  },
  {
    id: 'club-colombia',
    name: 'Club Colombia',
    category: 'Cervezas',
    price: 10000,
    image: '/assets/productos/04_club_colombia.png',
  },
  {
    id: 'corona-355',
    name: 'Corona 355 Ml',
    category: 'Cervezas',
    price: 12000,
    image: '/assets/productos/01_corona.png',
  },
  {
    id: 'stella-artois',
    name: 'Stella Artois',
    category: 'Cervezas',
    price: 15000,
    image: '/assets/productos/05_stella_artois.png',
  },
  {
    id: 'michelada',
    name: 'Michelada',
    category: 'Cervezas',
    price: 5000,
    image: '/assets/productos/06_michelada.png',
    badge: 'Adicional',
  },

  // Aguardiente
  {
    id: 'antioqueno-azul',
    name: 'Antioqueño Azul',
    category: 'Aguardiente',
    price: 200000,
    image: '/assets/productos/15_aguardiente_antioqueno_azul.png',
  },
  {
    id: 'antioqueno-verde',
    name: 'Antioqueño Verde',
    category: 'Aguardiente',
    price: 200000,
    image: '/assets/productos/16_aguardiente_antioqueno_verde.png',
  },
  {
    id: 'amarillo-manzanares',
    name: 'Amarillo de Manzanares',
    category: 'Aguardiente',
    price: 220000,
    image: '/assets/productos/17_aguardiente_amarillo_manzanares.png',
    badge: 'Favorito',
  },

  // Ron
  {
    id: 'ron-viejo-caldas',
    name: 'Ron Viejo de Caldas',
    category: 'Ron',
    price: 220000,
    image: '/assets/productos/07_ron_viejo_de_caldas.png',
  },
  {
    id: 'ron-medellin-5',
    name: 'Ron Medellín 5 Años',
    category: 'Ron',
    price: 220000,
    image: '/assets/productos/08_ron_medellin_5.png',
  },
  {
    id: 'ron-medellin-8',
    name: 'Ron Medellín 8 Años',
    category: 'Ron',
    price: 260000,
    image: '/assets/productos/09_ron_medellin_8.png',
  },
  {
    id: 'ron-caldas-8',
    name: 'Ron Caldas 8 Años',
    category: 'Ron',
    price: 260000,
    image: '/assets/productos/12_ron_caldas_8.png',
  },
  {
    id: 'zacapa-ambar',
    name: 'Zacapa Ámbar',
    category: 'Ron',
    price: 260000,
    image: '/assets/productos/13_zacapa_ambar.png',
  },
  {
    id: 'ron-medellin-12',
    name: 'Ron Medellín 12 Años',
    category: 'Ron',
    price: 300000,
    image: '/assets/productos/10_ron_medellin_12.png',
  },
  {
    id: 'ron-medellin-19',
    name: 'Ron Medellín 19 Años',
    category: 'Ron',
    price: 600000,
    image: '/assets/productos/11_ron_medellin_19.png',
    badge: 'Reserva',
  },
  {
    id: 'zacapa-23',
    name: 'Zacapa 23 Años',
    category: 'Ron',
    price: 600000,
    image: '/assets/productos/14_zacapa_23.png',
    badge: 'Reserva',
  },

  // Whisky
  {
    id: 'black-and-white',
    name: 'Black and White 700 Ml',
    category: 'Whisky',
    price: 200000,
    image: '/assets/productos/24_whisky_black_and_white.png',
  },
  {
    id: 'buchanans-deluxe-375',
    name: "Buchanan's Deluxe 375 Ml",
    category: 'Whisky',
    price: 240000,
    image: '/assets/productos/25_buchanans_deluxe_375.png',
  },
  {
    id: 'sello-rojo',
    name: 'Sello Rojo 700 Ml',
    category: 'Whisky',
    price: 240000,
    image: '/assets/productos/26_sello_rojo.png',
  },
  {
    id: 'sello-negro',
    name: 'Sello Negro 700 Ml',
    category: 'Whisky',
    price: 340000,
    image: '/assets/productos/27_sello_negro.png',
  },
  {
    id: 'old-parr-750',
    name: 'Old Parr 750 Ml',
    category: 'Whisky',
    price: 340000,
    image: '/assets/productos/28_old_parr.png',
    badge: 'Clásico',
  },
  {
    id: 'buchanans-750',
    name: "Buchanan's 750 Ml",
    category: 'Whisky',
    price: 340000,
    image: '/assets/productos/29_buchanans_750.png',
  },
  {
    id: 'buchanans-master',
    name: "Buchanan's Master",
    category: 'Whisky',
    price: 380000,
    image: '/assets/productos/30_buchanans_master.png',
  },
  {
    id: 'double-black',
    name: 'Double Black',
    category: 'Whisky',
    price: 380000,
    image: '/assets/productos/31_double_black.png',
  },
  {
    id: 'buchanans-two-souls',
    name: "Buchanan's Two Souls",
    category: 'Whisky',
    price: 480000,
    image: '/assets/productos/32_buchanans_two_souls.png',
  },
  {
    id: 'buchanans-18',
    name: "Buchanan's 18 Años",
    category: 'Whisky',
    price: 750000,
    image: '/assets/productos/33_buchanans_18.png',
    badge: 'Reserva',
  },

  // Tequila
  {
    id: 'jose-cuervo-tradicional',
    name: 'José Cuervo Tradicional',
    category: 'Tequila',
    price: 270000,
    image: '/assets/productos/18_tequila_jose_cuervo_tradicional.png',
  },
  {
    id: 'don-julio-70',
    name: 'Don Julio 70',
    category: 'Tequila',
    price: 600000,
    image: '/assets/productos/43_tequila_don_julio_70.png',
    badge: 'Cristalino',
  },
  {
    id: 'don-julio-reposado',
    name: 'Don Julio Reposado',
    category: 'Tequila',
    price: 650000,
    image: '/assets/productos/19_tequila_don_julio_reposado.png',
    badge: 'Reserva',
  },

  // Vodka
  {
    id: 'smirnoff-ice',
    name: 'Smirnoff Ice',
    category: 'Vodka',
    price: 20000,
    image: '/assets/productos/21_smirnoff_ice.png',
  },
  {
    id: 'vodka-lulo-700',
    name: 'Vodka Lulo 700',
    category: 'Vodka',
    price: 250000,
    image: '/assets/productos/22_vodka_lulo.png',
  },
  {
    id: 'smirnoff-tamarindo',
    name: 'Smirnoff Tamarindo',
    category: 'Vodka',
    price: 250000,
    image: '/assets/productos/23_smirnoff_tamarindo.png',
  },
  {
    id: 'vodka-smirnoff',
    name: 'Vodka Smirnoff',
    category: 'Vodka',
    price: 280000,
    image: '/assets/productos/20_vodka_smirnoff.png',
  },

  // Bebidas y Otros
  {
    id: 'agua',
    name: 'Agua',
    category: 'Bebidas y Otros',
    price: 7000,
    image: '/assets/productos/34_agua.png',
  },
  {
    id: 'agua-tonica',
    name: 'Agua Tónica',
    category: 'Bebidas y Otros',
    price: 7000,
    image: '/assets/productos/35_agua_tonica.png',
  },
  {
    id: 'gaseosa',
    name: 'Gaseosa',
    category: 'Bebidas y Otros',
    price: 7000,
    image: '/assets/productos/42_gaseosa.webp',
  },
  {
    id: 'soda',
    name: 'Soda',
    category: 'Bebidas y Otros',
    price: 7000,
    image: '/assets/productos/36_soda.png',
  },
  {
    id: 'ginger',
    name: 'Ginger',
    category: 'Bebidas y Otros',
    price: 7000,
    image: '/assets/productos/37_ginger.png',
  },
  {
    id: 'gatorade',
    name: 'Gatorade',
    category: 'Bebidas y Otros',
    price: 10000,
    image: '/assets/productos/38_gatorade.png',
  },
  {
    id: 'electrolit',
    name: 'Electrolit / Hidratao',
    category: 'Bebidas y Otros',
    price: 15000,
    image: '/assets/productos/39_electrolit.png',
  },
  {
    id: 'redbull',
    name: 'Redbull',
    category: 'Bebidas y Otros',
    price: 20000,
    image: '/assets/productos/40_redbull.png',
  },
  {
    id: 'crispeta-familiar',
    name: 'Crispeta Familiar',
    category: 'Bebidas y Otros',
    price: 15000,
    image: '/assets/productos/41_crispeta.png',
    venueImages: {
      'patiecito-retro': '/assets/productos/crispeta_patiecito.png',
      'mi-hermano-y-yo': '/assets/productos/crispeta_mihermano.png',
    },
  },
];

export function formatCOP(value: number): string {
  return `$ ${value.toLocaleString('es-CO')}`;
}
