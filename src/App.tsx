import { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import {
  Building2,
  ChevronDown,
  Instagram,
  MapPin,
  MessageCircle,
  Search,
  X,
  ArrowRight,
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
  type ProductCategory,
} from './data/products';
import type { SpecialEvent } from './data/events';
import { VenueSelectorModal } from './components/VenueSelectorModal';
import { EventsStrip } from './components/EventsStrip';
import { EventModal } from './components/EventModal';
import { ProductCard } from './components/ProductCard';
import { TableBillDrawer, type BillItem } from './components/TableBillDrawer';

export function App() {
  const [venue, setVenue] = useState<Venue | null>(() =>
    getVenueBySlug(window.location.pathname)
  );
  const [venueModalOpen, setVenueModalOpen] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState<SpecialEvent | null>(null);
  const [activeCategory, setActiveCategory] = useState<ProductCategory | 'Todas'>('Todas');
  const [searchQuery, setSearchQuery] = useState('');
  const [billMap, setBillMap] = useState<Record<string, number>>({});
  const [billOpen, setBillOpen] = useState(false);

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

  const billItems = useMemo<BillItem[]>(() => {
    const result: BillItem[] = [];
    for (const [id, quantity] of Object.entries(billMap)) {
      if (quantity <= 0) continue;
      const product = PRODUCTS.find((p) => p.id === id);
      if (product) result.push({ product, quantity });
    }
    return result;
  }, [billMap]);

  const billCount = useMemo(
    () => billItems.reduce((acc, item) => acc + item.quantity, 0),
    [billItems]
  );

  const billTotal = useMemo(
    () => billItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0),
    [billItems]
  );

  const addProduct = (productId: string) => {
    setBillMap((prev) => ({ ...prev, [productId]: (prev[productId] ?? 0) + 1 }));
  };

  const removeProduct = (productId: string) => {
    setBillMap((prev) => {
      const current = prev[productId] ?? 0;
      if (current <= 1) {
        const next = { ...prev };
        delete next[productId];
        return next;
      }
      return { ...prev, [productId]: current - 1 };
    });
  };

  const clearBill = () => {
    setBillMap({});
    setBillOpen(false);
  };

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

  const whatsappReserveUrl = buildWhatsAppUrl(
    `Hola! Estoy viendo la carta digital de ${venue.name} (${venue.subtitle}) y quiero información o hacer una reserva.`
  );

  return (
    <div
      className="min-h-screen text-white transition-colors duration-500 relative pb-24"
      style={{ backgroundColor: venue.theme.bg }}
    >
      {/* Atmósfera nocturna sutil */}
      <div
        className="pointer-events-none fixed inset-0 z-0 transition-all duration-700"
        style={{
          background: `radial-gradient(ellipse 85% 45% at 50% -5%, ${venue.theme.glow}, transparent 68%)`,
        }}
      />

      {/* Topbar de navegación rápida */}
      <header className="relative z-20 max-w-4xl mx-auto px-4 pt-4 pb-3">
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setVenueModalOpen(true)}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold bg-white/8 hover:bg-white/14 border border-white/12 text-white transition-colors cursor-pointer"
          >
            <Building2 className="w-3.5 h-3.5" style={{ color: venue.theme.secondary }} />
            <span>Otras sedes</span>
            <ChevronDown className="w-3.5 h-3.5 text-white/60" />
          </button>

          <div className="flex items-center gap-2">
            <a
              href={venue.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Instagram ${venue.instagramHandle}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold bg-white/8 hover:bg-white/14 border border-white/12 text-white/90"
            >
              <Instagram className="w-3.5 h-3.5" style={{ color: venue.theme.secondary }} />
              <span className="hidden sm:inline">{venue.instagramHandle}</span>
            </a>
            <a
              href={whatsappReserveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-extrabold text-black transition-transform active:scale-95"
              style={{
                background: `linear-gradient(135deg, ${venue.theme.primary}, ${venue.theme.secondary})`,
              }}
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Reservas</span>
            </a>
          </div>
        </div>

        {/* Hero compacto con identidad de la sede */}
        <motion.div
          key={venue.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-4 rounded-3xl p-4 sm:p-5 border relative overflow-hidden"
          style={{
            backgroundColor: venue.theme.surface,
            borderColor: venue.theme.border,
          }}
        >
          <div
            className="pointer-events-none absolute -right-12 -top-12 w-44 h-44 rounded-full blur-3xl opacity-45"
            style={{ backgroundColor: venue.theme.glow }}
          />
          <div className="relative z-10 flex items-center gap-4">
            <div className="w-20 h-20 sm:w-24 sm:h-24 shrink-0 rounded-2xl bg-black/50 border border-white/10 p-2.5 flex items-center justify-center">
              <img
                src={venue.logo}
                alt={`${venue.name} ${venue.subtitle}`}
                className="max-h-full max-w-full object-contain"
              />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2 flex-wrap">
                <span
                  className="text-[10px] font-extrabold uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-full"
                  style={{
                    backgroundColor: `${venue.theme.primary}28`,
                    color: venue.theme.secondary,
                  }}
                >
                  {venue.subtitle}
                  {venue.floorNote ? ` · ${venue.floorNote}` : ''}
                </span>
              </div>
              <h1 className="mt-1.5 text-xl sm:text-2xl font-black tracking-tight text-white">
                {venue.name}
              </h1>
              <p className="text-xs sm:text-sm font-medium text-white/75">{venue.genre}</p>
              <p className="mt-1.5 text-[11px] text-white/50 flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 shrink-0" style={{ color: venue.theme.secondary }} />
                <span className="truncate">{venue.address}</span>
              </p>
            </div>
          </div>
        </motion.div>
      </header>

      {/* Carrusel de Próximos Eventos */}
      <div className="relative z-10 max-w-4xl mx-auto">
        <EventsStrip onSelectEvent={setSelectedEvent} />
      </div>

      {/* Barra sticky: Buscador + Categorías */}
      <div
        className="sticky top-0 z-30 mt-5 backdrop-blur-xl border-y border-white/8"
        style={{ backgroundColor: `${venue.theme.bg}E6` }}
      >
        <div className="max-w-4xl mx-auto px-4 pt-3 pb-2.5 space-y-2.5">
          {/* Buscador */}
          <div className="relative">
            <Search className="w-4 h-4 text-white/45 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar licor, cerveza, whisky, tequila..."
              className="w-full rounded-2xl bg-white/6 border border-white/10 pl-10 pr-10 py-2.5 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-white/30 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label="Limpiar búsqueda"
                className="absolute right-3 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white/12 flex items-center justify-center text-white/80 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          {/* Píldoras de categorías */}
          <div className="flex gap-2 overflow-x-auto no-scrollbar pb-0.5">
            {(['Todas', ...CATEGORIES] as const).map((cat) => {
              const isSelected = activeCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className="shrink-0 px-3.5 py-1.5 rounded-full text-xs font-extrabold transition-all cursor-pointer border"
                  style={
                    isSelected
                      ? {
                          backgroundColor: venue.theme.primary,
                          borderColor: venue.theme.primary,
                          color: '#FFFFFF',
                        }
                      : {
                          backgroundColor: 'rgba(255,255,255,0.05)',
                          borderColor: 'rgba(255,255,255,0.09)',
                          color: 'rgba(255,255,255,0.72)',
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
          <div className="text-center py-14 px-4 rounded-3xl bg-white/4 border border-white/8">
            <p className="text-base font-bold text-white">No encontramos "{searchQuery}"</p>
            <p className="text-xs text-white/55 mt-1">
              Prueba buscando por categoría o limpia el filtro.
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
          <div className="space-y-7">
            {groupedProducts.map(([category, items]) => (
              <section key={category}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2.5">
                    <span
                      className="w-1.5 h-5 rounded-full"
                      style={{ backgroundColor: venue.theme.secondary }}
                    />
                    <h2 className="text-base sm:text-lg font-black tracking-tight text-white">
                      {category}
                    </h2>
                  </div>
                  <span className="text-[11px] font-bold text-white/45">
                    {items.length} {items.length === 1 ? 'opción' : 'opciones'}
                  </span>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {items.map((product) => (
                    <ProductCard
                      key={product.id}
                      product={product}
                      venue={venue}
                      quantity={billMap[product.id] ?? 0}
                      onAdd={() => addProduct(product.id)}
                      onRemove={() => removeProduct(product.id)}
                    />
                  ))}
                </div>
              </section>
            ))}
          </div>
        )}

        {/* Cross-selling entre sedes */}
        <section className="mt-10 rounded-3xl p-5 border border-white/10 bg-white/[0.03]">
          <p
            className="text-[10px] font-extrabold uppercase tracking-[0.16em]"
            style={{ color: venue.theme.secondary }}
          >
            {venue.inTransversal54
              ? 'Complejo Transversal 54 · Mismo punto'
              : 'Grupo Vueltabajero · Cartagena'}
          </p>
          <h3 className="mt-1 text-base font-black text-white">
            {venue.inTransversal54
              ? '¿Cambias de ambiente esta noche?'
              : 'Conoce nuestras otras discotecas'}
          </h3>
          <p className="text-xs text-white/60 mt-1">
            {venue.inTransversal54
              ? 'Sin salir de la Transversal 54 tienes salsa, retro 80/90 y vallenato a pocos pasos.'
              : 'Además de Getsemaní, disfruta nuestras tres discotecas en Las Delicias (Transversal 54).'}
          </p>

          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {siblingVenues.map((other) => (
              <button
                key={other.id}
                type="button"
                onClick={() => handleSelectVenue(other)}
                className="flex items-center gap-3 p-3 rounded-2xl border border-white/10 bg-black/30 hover:bg-white/6 transition-colors text-left cursor-pointer group"
              >
                <div className="w-11 h-11 rounded-xl bg-black/50 p-1.5 flex items-center justify-center shrink-0">
                  <img
                    src={other.logo}
                    alt={other.name}
                    loading="lazy"
                    className="max-h-full max-w-full object-contain"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-extrabold text-white truncate">
                    {other.name} {other.floorNote ? `(${other.floorNote})` : ''}
                  </p>
                  <p className="text-[11px] text-white/55 truncate">{other.genre}</p>
                </div>
                <ArrowRight className="w-4 h-4 text-white/40 group-hover:text-white group-hover:translate-x-0.5 transition-all shrink-0" />
              </button>
            ))}
          </div>
        </section>
      </main>

      {/* Footer con redes, reservas y texto operativo */}
      <footer className="relative z-10 max-w-4xl mx-auto px-4 mt-10 pt-6 pb-8 border-t border-white/10 text-center space-y-3">
        <div className="flex flex-wrap items-center justify-center gap-2.5">
          <a
            href={venue.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold bg-white/6 hover:bg-white/12 border border-white/10 text-white"
          >
            <Instagram className="w-4 h-4" style={{ color: venue.theme.secondary }} />
            {venue.instagramHandle}
          </a>
          <a
            href={whatsappReserveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold bg-white/6 hover:bg-white/12 border border-white/10 text-white"
          >
            <Phone className="w-3.5 h-3.5" style={{ color: venue.theme.secondary }} />
            {PHONES_DISPLAY}
          </a>
        </div>

        <p className="text-xs text-white/50">
          {venue.name} · {venue.subtitle} · Cartagena de Indias
        </p>

        <p className="text-xs font-semibold text-white/65 pt-1">
          La propina es voluntaria.
        </p>
      </footer>

      {/* Modales y Drawer */}
      <VenueSelectorModal
        open={venueModalOpen}
        currentVenue={venue}
        onSelect={handleSelectVenue}
        onClose={() => setVenueModalOpen(false)}
      />

      <EventModal
        event={selectedEvent}
        onClose={() => setSelectedEvent(null)}
      />

      <TableBillDrawer
        open={billOpen}
        items={billItems}
        total={billTotal}
        count={billCount}
        venue={venue}
        onOpen={() => setBillOpen(true)}
        onClose={() => setBillOpen(false)}
        onAdd={addProduct}
        onRemove={removeProduct}
        onClear={clearBill}
      />
    </div>
  );
}

export default App;
