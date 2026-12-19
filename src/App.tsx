import { useCallback, useEffect, useState } from 'react';
import { Check } from 'lucide-react';
import { PageRoute, Vehicle } from './data/fleetData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { VehicleDetailModal } from './components/VehicleDetailModal';
import { HomePage } from './pages/HomePage';
import { FleetPage } from './pages/FleetPage';
import { OffersPage } from './pages/OffersPage';
import { ServicesPage } from './pages/ServicesPage';
import { ContactPage } from './pages/ContactPage';

const VALID_ROUTES: PageRoute[] = ['home', 'fleet', 'offers', 'services', 'contact'];

function getRouteFromHash(): PageRoute {
  const raw = window.location.hash.replace('#', '').toLowerCase() as PageRoute;
  return VALID_ROUTES.includes(raw) ? raw : 'home';
}

export default function App() {
  const [route, setRoute] = useState<PageRoute>(() => getRouteFromHash());
  const [modalVehicle, setModalVehicle] = useState<Vehicle | null>(null);
  const [modalPromo, setModalPromo] = useState<string>('');

  const [bookingVehicleId, setBookingVehicleId] = useState<string | undefined>(undefined);
  const [bookingPromoCode, setBookingPromoCode] = useState<string | undefined>(undefined);
  const [searchCriteria, setSearchCriteria] = useState<{
    location: string;
    pickupDate: string;
    returnDate: string;
  } | null>(null);

  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setRoute(getRouteFromHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((target: PageRoute) => {
    setRoute(target);
    if (window.location.hash !== `#${target}`) {
      window.location.hash = target;
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleReserveVehicle = useCallback(
    (vehicleId: string, promoCode?: string) => {
      setModalVehicle(null);
      setBookingVehicleId(vehicleId);
      setBookingPromoCode(promoCode ?? '');
      navigate('contact');
    },
    [navigate]
  );

  const handleProceedFromModal = useCallback(
    (vehicleId: string, promoCode?: string, days?: number) => {
      setModalVehicle(null);
      setBookingVehicleId(vehicleId);
      setBookingPromoCode(promoCode ?? '');
      if (days && days > 0) {
        const start = new Date();
        start.setDate(start.getDate() + 1);
        const end = new Date(start);
        end.setDate(start.getDate() + days);
        setSearchCriteria((prev) => ({
          location: prev?.location ?? 'main-city',
          pickupDate: start.toISOString().split('T')[0],
          returnDate: end.toISOString().split('T')[0],
        }));
      }
      navigate('contact');
    },
    [navigate]
  );

  const handleQuickSearch = useCallback(
    (criteria: { location: string; pickupDate: string; returnDate: string }) => {
      setSearchCriteria(criteria);
      navigate('fleet');
    },
    [navigate]
  );

  const handleCopyPromo = useCallback((code: string) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).catch(() => {});
    }
    setCopiedCode(code);
    window.setTimeout(() => {
      setCopiedCode((prev) => (prev === code ? null : prev));
    }, 2400);
  }, []);

  const handleViewVehicle = useCallback((vehicle: Vehicle, promoCode?: string) => {
    setModalPromo(promoCode || vehicle.promoCode || '');
    setModalVehicle(vehicle);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F8FA] text-[#0B1220]">
      <Header
        currentRoute={route}
        onNavigate={navigate}
        onOpenBooking={() => navigate('contact')}
      />

      <main className="flex-1">
        {route === 'home' && (
          <HomePage
            onNavigate={navigate}
            onViewVehicle={handleViewVehicle}
            onReserveVehicle={handleReserveVehicle}
            onQuickSearch={handleQuickSearch}
            onCopyPromo={handleCopyPromo}
            copiedCode={copiedCode}
          />
        )}

        {route === 'fleet' && (
          <FleetPage
            onViewVehicle={(v) => handleViewVehicle(v)}
            onReserveVehicle={handleReserveVehicle}
            searchCriteria={searchCriteria}
          />
        )}

        {route === 'offers' && (
          <OffersPage
            onReserveWithOffer={handleReserveVehicle}
            onCopyPromo={handleCopyPromo}
            copiedCode={copiedCode}
          />
        )}

        {route === 'services' && <ServicesPage onNavigate={navigate} />}

        {route === 'contact' && (
          <ContactPage
            initialVehicleId={bookingVehicleId}
            initialPromoCode={bookingPromoCode}
            initialSearch={searchCriteria}
          />
        )}
      </main>

      <Footer onNavigate={navigate} />

      <VehicleDetailModal
        vehicle={modalVehicle}
        initialPromoCode={modalPromo}
        onClose={() => setModalVehicle(null)}
        onProceedToBooking={handleProceedFromModal}
      />

      {/* Promo copied toast */}
      {copiedCode && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 inline-flex items-center gap-2 rounded-md bg-slate-950 px-4 py-2.5 text-sm font-medium text-white shadow-lg"
        >
          <Check className="h-4 w-4 text-blue-400" />
          Promo code <span className="font-mono">{copiedCode}</span> copied
        </div>
      )}
    </div>
  );
}
