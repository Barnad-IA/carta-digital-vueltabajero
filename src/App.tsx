import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Instagram,
  MessageCircle,
  Plus,
  Search,
  X,
  Phone,
} from 'lucide-react';
import {
  VENUES,
  WHATSAPP_PRIMARY,
  WHATSAPP_SECONDARY,
  PHONE_PRIMARY_DISPLAY,
  PHONE_SECONDARY_DISPLAY,
  buildWhatsAppUrl,
  getVenueBySlug,
  type Venue,
} from './data/venues';
import {
  CATEGORIES,
  PRODUCTS,
  type Product,
  type ProductCategory,
} from './data/products';
import { getActiveEvents } from './data/events';
import { VenueSelectorModal } from './components/VenueSelectorModal';
import { EventBanner } from './components/EventBanner';
import { EventModal } from './components/EventModal';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { ChristmasSplash, type ChristmasIntroConfig } from './components/ChristmasSplash';
import { SantaFlyby } from './components/SantaFlyby';
import {
  CategoryPickerModal,
  LIQUOR_CATEGORIES,
  type CategoryFilter,
} from './components/CategoryPickerModal';

type ActiveModal = 'none' | 'venue' | 'event' | 'product' | 'category';

function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

const VUELTABAJERO_INTRO: ChristmasIntroConfig = {
  videoSrc: '/assets/navidad/navidad-intro.mp4',
  fallbackSrc: '/assets/navidad/navidad-final.webp',
  bgColor: '#123a14',
  alt: 'Vueltabajero, Salsa 100%, con gorrito de Navidad',
  storageKey: 'vb_navidad_visto',
};

const PATIECITO_INTRO: ChristmasIntroConfig = {
  videoSrc: '/assets/navidad/patiecito-navidad-intro.mp4',
  fallbackSrc: '/assets/navidad/patiecito-navidad-final.webp',
  bgColor: '#2c0e45',
  alt: 'El Patiecito Retro, con gorrito de Navidad',
  storageKey: 'navidad-patiecito',
};

const HERMANO_INTRO: ChristmasIntroConfig = {
  videoSrc: '/assets/navidad/hermano-navidad-intro.mp4',
  fallbackSrc: '/assets/navidad/hermano-navidad-final.webp',
  bgColor: '#f7e3c6',
  textColor: '#1a120c',
  isLightBg: true,
  alt: 'Mi Hermano y Yo, con gorrito de Navidad',
  storageKey: 'navidad-hermano',
};

function getChristmasIntroConfig(v: Venue | null): ChristmasIntroConfig | null {
  if (!v) return null;
  if (v.id === 'vueltabajero-delicias' || v.id === 'vueltabajero-getsemani') {
    return VUELTABAJERO_INTRO;
  }
  if (v.id === 'patiecito-retro') {
    return PATIECITO_INTRO;
  }
  if (v.id === 'mi-hermano-y-yo') {
    return HERMANO_INTRO;
  }
  return null;
}

function shouldShowChristmasIntro(v: Venue | null): boolean {
  const cfg = getChristmasIntroConfig(v);
  if (!cfg) return false;
  try {
    return sessionStorage.getItem(cfg.storageKey) !== '1';
  } catch {
    return true;
  }
}

export function App() {
  const [venue, setVenue] = useState<Venue | null>(() =>
    getVenueBySlug(window.location.pathname)
  );
  const [activeModal, setActiveModal] = useState<ActiveModal>('none');
  const [openedEventId, setOpenedEventId] = useState<string | undefined>(undefined);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('Todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [showChristmasSplash, setShowChristmasSplash] = useState<boolean>(() =>
    shouldShowChristmasIntro(getVenueBySlug(window.location.pathname))
  );

  const activeModalRef = useRef<ActiveModal>('none');
  activeModalRef.current = activeModal;

  const activeEvents = useMemo(() => getActiveEvents(), []);

  // B2: Abrir modales registrando entrada en historial para que "Atrás" cierre el modal sin cambiar de sede
  const openModalWithHistory = useCallback((modal: Exclude<ActiveModal, 'none'>) => {
    if (activeModalRef.current === 'none') {
      window.history.pushState({ modal }, '', window.location.pathname);
    }
    setActiveModal(modal);
  }, []);

  const closeModal = useCallback(() => {
    if (activeModalRef.current === 'none') return;
    setActiveModal('none');
    setSelectedProduct(null);
    if (window.history.state && (window.history.state as { modal?: string }).modal) {
      window.history.back();
    }
  }, []);

  const handleOpenProduct = useCallback(
    (product: Product) => {
      setSelectedProduct(product);
      openModalWithHistory('product');
    },
    [openModalWithHistory]
  );

  const handleOpenEvent = useCallback(
    (eventId: string) => {
      setOpenedEventId(eventId);
      openModalWithHistory('event');
    },
    [openModalWithHistory]
  );

  const handleOpenVenueSelector = useCallback(() => {
    openModalWithHistory('venue');
  }, [openModalWithHistory]);

  const handleOpenCategoryPicker = useCallback(() => {
    openModalWithHistory('category');
  }, [openModalWithHistory]);

  const handleSelectCategoryFromModal = useCallback(
    (nextFilter: CategoryFilter) => {
      setActiveCategory(nextFilter);
      closeModal();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [closeModal]
  );

  // Sincronizar botón atrás/adelante del navegador (B2)
  useEffect(() => {
    const onPopState = () => {
      if (activeModalRef.current !== 'none') {
        setActiveModal('none');
        setSelectedProduct(null);
        return;
      }
      setVenue(getVenueBySlug(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Actualizar título y theme-color según sede
  useEffect(() => {
    if (!venue) {
      document.title = 'Carta Digital · Grupo Vueltabajero Cartagena';
      return;
    }
    document.title = `${venue.name} (${venue.subtitle}) · Carta Digital`;
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', venue.theme.bg);
    }
  }, [venue]);

  const handleSelectVenue = useCallback((nextVenue: Venue) => {
    setVenue(nextVenue);
    setActiveModal('none');
    setSelectedProduct(null);
    if (shouldShowChristmasIntro(nextVenue)) {
      setShowChristmasSplash(true);
    }
    const targetPath = `/${nextVenue.slug}`;
    if (window.history.state && (window.history.state as { modal?: string }).modal) {
      window.history.replaceState({}, '', targetPath);
    } else if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const currentChristmasConfig = useMemo(() => getChristmasIntroConfig(venue), [venue]);

  const handleFinishChristmasSplash = useCallback(() => {
    if (currentChristmasConfig) {
      try {
        sessionStorage.setItem(currentChristmasConfig.storageKey, '1');
      } catch {
        // ignore
      }
    }
    setShowChristmasSplash(false);
  }, [currentChristmasConfig]);

  // B1: Búsqueda normalizada (sin tildes ni mayúsculas)
  const normalizedQuery = useMemo(() => normalizeText(searchQuery), [searchQuery]);

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((product) => {
      const matchesCat =
        activeCategory === 'Todas'
          ? true
          : activeCategory === 'Licores'
            ? LIQUOR_CATEGORIES.includes(product.category)
            : product.category === activeCategory;
      if (!matchesCat) return false;
      if (!normalizedQuery) return true;
      const haystack = normalizeText(
        `${product.name} ${product.category} ${product.badge ?? ''} ${product.description}`
      );
      return haystack.includes(normalizedQuery);
    });
  }, [activeCategory, normalizedQuery]);

  const groupedProducts = useMemo(() => {
    const map = new Map<ProductCategory, Product[]>();
    for (const cat of CATEGORIES) {
      const list = filteredProducts.filter((p) => p.category === cat);
      if (list.length > 0) {
        map.set(cat, list);
      }
    }
    return Array.from(map.entries());
  }, [filteredProducts]);

  if (!venue) {
    return (
      <VenueSelectorModal
        open={true}
        currentVenue={null}
        onSelect={handleSelectVenue}
        isLanding={true}
      />
    );
  }

  const siblingVenues = VENUES.filter((v) =>
    venue.inTransversal54 ? v.inTransversal54 && v.id !== venue.id : v.id !== venue.id
  );

  const reserveMessage = `¡Hola! Estoy viendo la carta digital de ${venue.name} (${venue.subtitle}) y quiero hacer una reserva. ¿Me podrías dar más información, por favor?`;
  const whatsappPrimaryUrl = buildWhatsAppUrl(reserveMessage, WHATSAPP_PRIMARY);
  const whatsappSecondaryUrl = buildWhatsAppUrl(reserveMessage, WHATSAPP_SECONDARY);

  return (
    <div
      className="min-h-screen text-white transition-colors duration-500 relative pb-10"
      style={{ backgroundColor: venue.theme.bg }}
    >
      {/* Intro animado Feliz Navidad 3D (Vueltabajero y El Patiecito Retro) */}
      <ChristmasSplash
        visible={showChristmasSplash && Boolean(currentChristmasConfig)}
        config={currentChristmasConfig}
        onFinish={handleFinishChristmasSplash}
      />

      {/* Trineo de Santa de cada sede: cruza la carta a los 10 s, sin bloquear toques */}
      <SantaFlyby venueId={venue.id} ready={!showChristmasSplash} blocked={activeModal !== 'none'} />

      {/* Atmósfera nocturna sutil */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-all duration-700"
        style={{
          background: `radial-gradient(ellipse 85% 40% at 50% -5%, ${venue.theme.glow}, transparent 65%)`,
        }}
      />

      {/* Header compacto limpio */}
      <header className="relative z-20 max-w-4xl mx-auto px-4 pt-4 pb-2">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleOpenVenueSelector}
            className="flex items-center gap-2.5 sm:gap-3 min-w-0 text-left cursor-pointer group"
          >
            <div className="w-12 h-12 sm:w-16 sm:h-16 shrink-0 flex items-center justify-center">
              <img
                src={venue.logo}
                alt={`${venue.name} ${venue.subtitle}`}
                className="max-h-full max-w-full object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.75)]"
              />
            </div>

            <div className="min-w-0">
              <h1 className="text-base sm:text-xl font-black tracking-tight text-white leading-[1.15] line-clamp-2">
                {venue.name}
              </h1>
              <p className="text-[11px] sm:text-xs text-white/65 truncate mt-0.5">
                {venue.genre}
              </p>
            </div>
          </button>

          <div className="flex items-center gap-1 shrink-0">
            <a
              href={whatsappPrimaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-2.5 rounded-full text-xs font-extrabold text-black transition-transform active:scale-95 min-h-[40px]"
              style={{ backgroundColor: venue.theme.secondary }}
            >
              <MessageCircle className="w-3.5 h-3.5 shrink-0" />
              <span>Reservas</span>
            </a>

            <button
              type="button"
              onClick={handleOpenVenueSelector}
              aria-label="Cambiar de sede"
              className="w-10 h-10 rounded-full flex items-center justify-center text-white/75 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <ChevronDown className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Franja compacta aislada para Eventos (B6, B7, B9) */}
        <EventBanner
          events={activeEvents}
          paused={activeModal === 'event'}
          accentColor={venue.theme.secondary}
          onOpenEvent={handleOpenEvent}
        />
      </header>

      {/* Barra sticky: Buscador + Categorías */}
      <div
        className="sticky top-0 z-30 mt-2 backdrop-blur-xl border-b border-white/[0.07]"
        style={{ backgroundColor: `${venue.theme.bg}EB` }}
      >
        <div className="max-w-4xl mx-auto px-4 pt-2.5 pb-3 space-y-2.5">
          {/* Buscador 16px para evitar zoom automático en iPhone */}
          <div className="relative">
            <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar licor, cerveza, whisky..."
              aria-label="Buscar productos en la carta"
              className="w-full rounded-xl bg-white/[0.05] border border-white/10 pl-10 pr-11 py-2.5 text-base sm:text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/25 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpiar búsqueda"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/85 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Filtros simplificados: Todas, Cervezas, Licores + botón "+" para ver todas las categorías */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {(['Todas', 'Cervezas', 'Licores'] as const).map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveCategory(cat)}
                  className="shrink-0 px-4 py-2 rounded-full text-xs font-extrabold transition-all cursor-pointer border min-h-[38px]"
                  style={
                    isSelected
                      ? {
                          backgroundColor: venue.theme.activePillBg,
                          borderColor: venue.theme.activePillBg,
                          color: venue.theme.activePillText,
                        }
                      : {
                          backgroundColor: 'rgba(255,255,255,0.04)',
                          borderColor: 'rgba(255,255,255,0.10)',
                          color: 'rgba(255,255,255,0.80)',
                        }
                  }
                >
                  {cat}
                </button>
              );
            })}

            {activeCategory !== 'Todas' &&
              activeCategory !== 'Cervezas' &&
              activeCategory !== 'Licores' && (
                <button
                  type="button"
                  aria-pressed={true}
                  onClick={handleOpenCategoryPicker}
                  className="shrink-0 px-3.5 py-2 rounded-full text-xs font-extrabold transition-all cursor-pointer border min-h-[38px]"
                  style={{
                    backgroundColor: venue.theme.activePillBg,
                    borderColor: venue.theme.activePillBg,
                    color: venue.theme.activePillText,
                  }}
                >
                  {activeCategory}
                </button>
              )}

            <button
              type="button"
              onClick={handleOpenCategoryPicker}
              aria-label="Más categorías: ¿Qué quieres tomar?"
              className="shrink-0 w-10 h-[38px] rounded-full flex items-center justify-center border border-white/15 bg-white/[0.06] hover:bg-white/14 text-white transition-colors cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Listado de productos */}
      <main className="relative z-10 max-w-4xl mx-auto px-4 pt-5">
        {groupedProducts.length === 0 ? (
          <div className="text-center py-14 px-4">
            <p className="text-base font-bold text-white [overflow-wrap:anywhere]">
              {searchQuery.trim()
                ? `No encontramos "${searchQuery.trim()}"${activeCategory !== 'Todas' ? ` en ${activeCategory}` : ''}`
                : 'Sin productos disponibles en esta categoría'}
            </p>
            <p className="text-xs text-white/55 mt-1">
              {activeCategory !== 'Todas' && searchQuery.trim()
                ? 'Prueba buscando el mismo término en toda la carta.'
                : 'Prueba buscando otro producto o limpia el filtro.'}
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
              {activeCategory !== 'Todas' && searchQuery.trim() && (
                <button
                  type="button"
                  onClick={() => setActiveCategory('Todas')}
                  className="px-4 py-2.5 rounded-full text-xs font-extrabold text-black cursor-pointer min-h-[40px]"
                  style={{ backgroundColor: venue.theme.secondary }}
                >
                  Buscar en todas las categorías
                </button>
              )}
              <button
                type="button"
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('Todas');
                }}
                className="px-4 py-2.5 rounded-full text-xs font-extrabold cursor-pointer min-h-[40px] border border-white/15 bg-white/8 text-white"
              >
                Ver toda la carta
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            {groupedProducts.map(([category, items]) => (
              <section key={category}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-1 h-4 rounded-full"
                      style={{ backgroundColor: venue.theme.secondary }}
                    />
                    <h2 className="text-base font-black tracking-tight text-white">
                      {category}
                    </h2>
                  </div>
                  <span className="text-[11px] font-semibold text-white/40">
                    {items.length}
                  </span>
                </div>

                <div className="space-y-2.5">
                  {(() => {
                    const featuredVerticalIds = new Set([
                      'aguila-light-x4',
                      'aguila-original-x4',
                    ]);
                    const verticalItems = items.filter((p) =>
                      featuredVerticalIds.has(p.id)
                    );
                    const horizontalItems = items.filter(
                      (p) => !featuredVerticalIds.has(p.id)
                    );

                    return (
                      <>
                        {verticalItems.length > 0 && (
                          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                            {verticalItems.map((product) => (
                              <ProductCard
                                key={product.id}
                                product={product}
                                venue={venue}
                                layoutMode="vertical"
                                onSelect={handleOpenProduct}
                              />
                            ))}
                          </div>
                        )}
                        {horizontalItems.length > 0 && (
                          <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
                            {horizontalItems.map((product) => (
                              <ProductCard
                                key={product.id}
                                product={product}
                                venue={venue}
                                layoutMode="horizontal"
                                onSelect={handleOpenProduct}
                              />
                            ))}
                          </div>
                        )}
                      </>
                    );
                  })()}
                </div>
              </section>
            ))}
          </div>
        )}

        {/* Bloque ligero de otras sedes */}
        <section className="mt-10 pt-6 border-t border-white/10">
          <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/45 mb-3">
            {venue.inTransversal54
              ? 'También en Transversal 54'
              : 'Otras sedes del Grupo Vueltabajero'}
          </p>
          <div className="flex gap-2.5 overflow-x-auto no-scrollbar pb-1">
            {siblingVenues.map((other) => (
              <button
                key={other.id}
                type="button"
                onClick={() => handleSelectVenue(other)}
                className="shrink-0 flex items-center gap-2.5 px-3 py-2 rounded-full border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] transition-colors cursor-pointer min-h-[42px]"
              >
                <img
                  src={other.logo}
                  alt={other.name}
                  loading="lazy"
                  className="w-6 h-6 object-contain"
                />
                <span className="text-xs font-bold text-white/90 whitespace-nowrap">
                  {other.shortName}
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-white/40" />
              </button>
            ))}
          </div>
        </section>
      </main>

      {/* Footer limpio con redes, dos enlaces independientes de WhatsApp (B5) y texto operativo */}
      <footer className="relative z-10 max-w-4xl mx-auto px-4 mt-8 pt-6 pb-6 border-t border-white/10 text-center space-y-3">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <a
            href={venue.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold bg-white/[0.05] hover:bg-white/10 border border-white/10 text-white min-h-[38px]"
          >
            <Instagram className="w-3.5 h-3.5" style={{ color: venue.theme.secondary }} />
            {venue.instagramHandle}
          </a>
          <a
            href={whatsappPrimaryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold bg-white/[0.05] hover:bg-white/10 border border-white/10 text-white min-h-[38px]"
          >
            <Phone className="w-3.5 h-3.5" style={{ color: venue.theme.secondary }} />
            {PHONE_PRIMARY_DISPLAY}
          </a>
          <a
            href={whatsappSecondaryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-bold bg-white/[0.05] hover:bg-white/10 border border-white/10 text-white min-h-[38px]"
          >
            <Phone className="w-3.5 h-3.5" style={{ color: venue.theme.secondary }} />
            {PHONE_SECONDARY_DISPLAY}
          </a>
        </div>

        <p className="text-[11px] text-white/45">
          {venue.address} · Cartagena
        </p>

        <p className="text-xs font-semibold text-white/65">
          La propina es voluntaria.
        </p>
      </footer>

      {/* Modales sincronizados con historial (B2) y Escape (B3) */}
      <VenueSelectorModal
        open={activeModal === 'venue'}
        currentVenue={venue}
        onSelect={handleSelectVenue}
        onClose={closeModal}
      />

      <EventModal
        open={activeModal === 'event'}
        events={activeEvents}
        initialEventId={openedEventId}
        onClose={closeModal}
      />

      <ProductModal
        product={activeModal === 'product' ? selectedProduct : null}
        venue={venue}
        onSelectProduct={setSelectedProduct}
        onClose={closeModal}
      />

      <CategoryPickerModal
        open={activeModal === 'category'}
        activeFilter={activeCategory}
        venue={venue}
        onSelect={handleSelectCategoryFromModal}
        onClose={closeModal}
      />
    </div>
  );
}

export default App;
