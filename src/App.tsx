import { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  ChevronRight,
  Instagram,
  MessageCircle,
  Search,
  X,
  Phone,
} from 'lucide-react';
import {
  VENUES,
  buildWhatsAppUrl,
  getVenueBySlug,
  PHONES_DISPLAY,
  type Venue,
} from './data/venues';
import {
  CATEGORIES,
  PRODUCTS,
  type Product,
  type ProductCategory,
} from './data/products';
import { EVENTS } from './data/events';
import { VenueSelectorModal } from './components/VenueSelectorModal';
import { EventModal } from './components/EventModal';
import { ProductCard } from './components/ProductCard';
import { ProductModal } from './components/ProductModal';
import { ChristmasSplash } from './components/ChristmasSplash';

function isVueltabajeroVenue(v: Venue | null): boolean {
  return v?.id === 'vueltabajero-delicias' || v?.id === 'vueltabajero-getsemani';
}

function shouldShowChristmasIntro(v: Venue | null): boolean {
  if (!isVueltabajeroVenue(v)) return false;
  try {
    return sessionStorage.getItem('vb_navidad_visto') !== '1';
  } catch {
    return true;
  }
}

export function App() {
  const [venue, setVenue] = useState<Venue | null>(() =>
    getVenueBySlug(window.location.pathname)
  );
  const [venueModalOpen, setVenueModalOpen] = useState(false);
  const [eventModalOpen, setEventModalOpen] = useState(false);
  const [openedEventId, setOpenedEventId] = useState<string>(EVENTS[0].id);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [eventBannerIndex, setEventBannerIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'Todas'>('Todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [showChristmasSplash, setShowChristmasSplash] = useState<boolean>(() =>
    shouldShowChristmasIntro(getVenueBySlug(window.location.pathname))
  );

  // Rotar suavemente la franja compacta de eventos cada 4.5 s (se pausa mientras el modal está abierto)
  useEffect(() => {
    if (eventModalOpen) return;
    const interval = window.setInterval(() => {
      setEventBannerIndex((prev) => (prev + 1) % EVENTS.length);
    }, 4500);
    return () => window.clearInterval(interval);
  }, [eventModalOpen]);

  // Sincronizar botón atrás/adelante del navegador
  useEffect(() => {
    const onPopState = () => {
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

  const handleSelectVenue = (nextVenue: Venue) => {
    setVenue(nextVenue);
    setVenueModalOpen(false);
    if (shouldShowChristmasIntro(nextVenue)) {
      setShowChristmasSplash(true);
    }
    const targetPath = `/${nextVenue.slug}`;
    if (window.location.pathname !== targetPath) {
      window.history.pushState({}, '', targetPath);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((product) => {
      const matchesCat = activeCategory === 'Todas' || product.category === activeCategory;
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q) ||
        (product.badge && product.badge.toLowerCase().includes(q))
      );
    });
  }, [activeCategory, searchQuery]);

  const groupedProducts = useMemo(() => {
    const map = new Map<ProductCategory, typeof PRODUCTS>();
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

  const currentBannerEvent = EVENTS[eventBannerIndex];

  const siblingVenues = VENUES.filter((v) =>
    venue.inTransversal54 ? v.inTransversal54 && v.id !== venue.id : v.id !== venue.id
  );

  const whatsappReserveUrl = buildWhatsAppUrl(
    `¡Hola! Estoy viendo la carta digital de ${venue.name} (${venue.subtitle}) y quiero hacer una reserva. ¿Me podrías dar más información, por favor?`
  );

  return (
    <div
      className="min-h-screen text-white transition-colors duration-500 relative pb-10"
      style={{ backgroundColor: venue.theme.bg }}
    >
      {/* Intro animado Feliz Navidad 3D (Vueltabajero Las Delicias y Getsemaní) */}
      <ChristmasSplash
        visible={showChristmasSplash && isVueltabajeroVenue(venue)}
        onFinish={() => {
          try {
            sessionStorage.setItem('vb_navidad_visto', '1');
          } catch {
            // ignore
          }
          setShowChristmasSplash(false);
        }}
      />

      {/* Atmósfera nocturna sutil */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-all duration-700"
        style={{
          background: `radial-gradient(ellipse 85% 40% at 50% -5%, ${venue.theme.glow}, transparent 65%)`,
        }}
      />

      {/* Header compacto limpio (1 sola fila, sin tarjeta recargada) */}
      <header className="relative z-20 max-w-4xl mx-auto px-4 pt-4 pb-2">
        <div className="flex items-center justify-between gap-2.5">
          <button
            type="button"
            onClick={() => setVenueModalOpen(true)}
            className="flex items-center gap-3 min-w-0 text-left cursor-pointer group"
          >
            <div className="w-14 h-14 sm:w-16 sm:h-16 shrink-0 flex items-center justify-center">
              <img
                src={venue.logo}
                alt={`${venue.name} ${venue.subtitle}`}
                className="max-h-full max-w-full object-contain drop-shadow-[0_6px_14px_rgba(0,0,0,0.75)]"
              />
            </div>

            <div className="min-w-0">
              <h1 className="text-lg sm:text-xl font-black tracking-tight text-white leading-tight truncate">
                {venue.name}
              </h1>
              <p className="text-xs text-white/65 truncate mt-0.5">{venue.genre}</p>
            </div>
          </button>

          <div className="flex items-center gap-1.5 shrink-0">
            <a
              href={whatsappReserveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-extrabold text-black transition-transform active:scale-95"
              style={{ backgroundColor: venue.theme.secondary }}
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Reservas</span>
            </a>

            <button
              type="button"
              onClick={() => setVenueModalOpen(true)}
              aria-label="Cambiar de sede"
              className="w-8 h-8 rounded-full flex items-center justify-center text-white/70 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
            >
              <ChevronDown className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Franja compacta de 1 sola línea para Eventos */}
        <button
          type="button"
          onClick={() => {
            setOpenedEventId(currentBannerEvent.id);
            setEventModalOpen(true);
          }}
          className="mt-3.5 w-full rounded-xl px-3 py-2.5 border flex items-center justify-between gap-2 text-left transition-colors hover:bg-white/[0.06] cursor-pointer overflow-hidden"
          style={{
            backgroundColor: 'rgba(229, 184, 75, 0.07)',
            borderColor: 'rgba(229, 184, 75, 0.24)',
          }}
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={currentBannerEvent.id}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.25 }}
              className="flex items-center gap-2 min-w-0 flex-1"
            >
              <span
                className="shrink-0 text-[10px] font-extrabold uppercase tracking-wider px-2 py-0.5 rounded-md"
                style={{
                  backgroundColor: `${currentBannerEvent.accent}26`,
                  color: currentBannerEvent.accent,
                }}
              >
                {currentBannerEvent.tag}
              </span>
              <span className="text-xs font-bold text-white/95 truncate">
                {currentBannerEvent.title}
              </span>
            </motion.div>
          </AnimatePresence>

          <span
            className="shrink-0 text-[11px] font-extrabold flex items-center gap-0.5"
            style={{ color: venue.theme.secondary }}
          >
            Ver detalles
            <ChevronRight className="w-3.5 h-3.5" />
          </span>
        </button>
      </header>

      {/* Barra sticky: Buscador + Categorías */}
      <div
        className="sticky top-0 z-30 mt-2 backdrop-blur-xl border-b border-white/[0.07]"
        style={{ backgroundColor: `${venue.theme.bg}EB` }}
      >
        <div className="max-w-4xl mx-auto px-4 pt-2.5 pb-3 space-y-2.5">
          {/* Buscador */}
          <div className="relative">
            <Search className="w-4 h-4 text-white/40 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar licor, cerveza, whisky..."
              className="w-full rounded-xl bg-white/[0.05] border border-white/10 pl-10 pr-9 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/25 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpiar búsqueda"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white/12 flex items-center justify-center text-white/80 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Filtros de categorías */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            {(['Todas', ...CATEGORIES] as const).map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className="shrink-0 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border"
                  style={
                    isSelected
                      ? {
                          backgroundColor: venue.theme.primary,
                          borderColor: venue.theme.primary,
                          color: '#FFFFFF',
                        }
                      : {
                          backgroundColor: 'rgba(255,255,255,0.04)',
                          borderColor: 'rgba(255,255,255,0.10)',
                          color: 'rgba(255,255,255,0.75)',
                        }
                  }
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Listado de productos */}
      <main className="relative z-10 max-w-4xl mx-auto px-4 pt-5">
        {groupedProducts.length === 0 ? (
          <div className="text-center py-14 px-4">
            <p className="text-base font-bold text-white">No encontramos "{searchQuery}"</p>
            <p className="text-xs text-white/55 mt-1">
              Prueba buscando otro producto o limpia el filtro.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setActiveCategory('Todas');
              }}
              className="mt-4 px-4 py-2 rounded-full text-xs font-extrabold text-black cursor-pointer"
              style={{ backgroundColor: venue.theme.secondary }}
            >
              Ver toda la carta
            </button>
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
                                onSelect={setSelectedProduct}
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
                                onSelect={setSelectedProduct}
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
                className="shrink-0 flex items-center gap-2.5 px-3 py-2 rounded-full border border-white/10 bg-white/[0.04] hover:bg-white/[0.08] transition-colors cursor-pointer"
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

      {/* Footer limpio con redes, reservas y texto operativo */}
      <footer className="relative z-10 max-w-4xl mx-auto px-4 mt-8 pt-6 pb-6 border-t border-white/10 text-center space-y-3">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <a
            href={venue.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-white/[0.05] hover:bg-white/10 border border-white/10 text-white"
          >
            <Instagram className="w-3.5 h-3.5" style={{ color: venue.theme.secondary }} />
            {venue.instagramHandle}
          </a>
          <a
            href={whatsappReserveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold bg-white/[0.05] hover:bg-white/10 border border-white/10 text-white"
          >
            <Phone className="w-3.5 h-3.5" style={{ color: venue.theme.secondary }} />
            {PHONES_DISPLAY}
          </a>
        </div>

        <p className="text-[11px] text-white/45">
          {venue.address} · Cartagena
        </p>

        <p className="text-xs font-semibold text-white/65">
          La propina es voluntaria.
        </p>
      </footer>

      {/* Modales */}
      <VenueSelectorModal
        open={venueModalOpen}
        currentVenue={venue}
        onSelect={handleSelectVenue}
        onClose={() => setVenueModalOpen(false)}
      />

      <EventModal
        open={eventModalOpen}
        initialEventId={openedEventId}
        onClose={() => setEventModalOpen(false)}
      />

      <ProductModal
        product={selectedProduct}
        venue={venue}
        onSelectProduct={setSelectedProduct}
        onClose={() => setSelectedProduct(null)}
      />
    </div>
  );
}

export default App;
