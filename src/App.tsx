/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar, type AppRoute } from './components/Navbar';
import { OfficeLocationMap } from './components/OfficeLocationMap';
import type { OccupancyType, UmrahPackage } from './data/umrahPackages';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PackagesPage } from './pages/PackagesPage';
import { TicketsPage } from './pages/TicketsPage';
import type { TicketSearchCriteria } from './utils/ticketingLogic';

function normalizeRoute(pathname: string): AppRoute {
  if (pathname === '/packages') return '/packages';
  if (pathname === '/tickets') return '/tickets';
  if (pathname === '/about') return '/about';
  if (pathname === '/contact') return '/contact';
  return '/';
}

export default function App() {
  const [currentRoute, setCurrentRoute] = useState<AppRoute>(() =>
    typeof window !== 'undefined' ? normalizeRoute(window.location.pathname) : '/'
  );

  const [selectedPackageId, setSelectedPackageId] =
    useState<UmrahPackage['id']>('umrah-21-days');
  const [prefillOccupancy, setPrefillOccupancy] = useState<OccupancyType>('quad');
  const [prefillTravelersCount, setPrefillTravelersCount] = useState<number>(2);

  const [ticketCriteria, setTicketCriteria] = useState<TicketSearchCriteria | undefined>(
    undefined
  );
  const [ticketFlightId, setTicketFlightId] = useState<string | undefined>(undefined);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  const navigate = useCallback((route: AppRoute) => {
    setCurrentRoute(route);
    if (window.location.pathname !== route) {
      window.history.pushState({}, '', route);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onPopState = () => {
      setCurrentRoute(normalizeRoute(window.location.pathname));
    };
    const onQuotaExceeded = () => {
      setMapsQuotaExceeded(true);
    };
    window.addEventListener('popstate', onPopState);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => {
      window.removeEventListener('popstate', onPopState);
      window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
    };
  }, []);

  const handleInspectPackage = useCallback(
    (packageId: UmrahPackage['id']) => {
      setSelectedPackageId(packageId);
      navigate('/packages');
    },
    [navigate]
  );

  const handleReservePackage = useCallback(
    (
      packageId: UmrahPackage['id'],
      occupancy: OccupancyType,
      travelersCount = 2
    ) => {
      setSelectedPackageId(packageId);
      setPrefillOccupancy(occupancy);
      setPrefillTravelersCount(travelersCount);
      navigate('/contact');
    },
    [navigate]
  );

  const handleHomeReserveIntent = useCallback(
    (packageId: UmrahPackage['id'], occupancy: OccupancyType) => {
      setSelectedPackageId(packageId);
      setPrefillOccupancy(occupancy);
      setPrefillTravelersCount(2);
    },
    []
  );

  const handleSearchTickets = useCallback(
    (criteria: TicketSearchCriteria, selectedFlightId?: string) => {
      setTicketCriteria(criteria);
      setTicketFlightId(selectedFlightId);
      navigate('/tickets');
    },
    [navigate]
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F7F2] text-[#1C2220]">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar currentRoute={currentRoute} onNavigate={navigate} />

      <main className="flex-1">
        {currentRoute === '/' && (
          <HomePage
            onNavigate={navigate}
            onInspectPackage={handleInspectPackage}
            onReservePackage={handleHomeReserveIntent}
            onSearchTickets={handleSearchTickets}
          />
        )}
        {currentRoute === '/packages' && (
          <PackagesPage
            selectedPackageId={selectedPackageId}
            onSelectPackage={setSelectedPackageId}
            onReservePackage={handleReservePackage}
          />
        )}
        {currentRoute === '/tickets' && (
          <TicketsPage
            initialCriteria={ticketCriteria}
            initialFlightId={ticketFlightId}
          />
        )}
        {currentRoute === '/about' && <AboutPage onNavigate={navigate} />}
        {currentRoute === '/contact' && (
          <ContactPage
            prefillPackageId={selectedPackageId}
            prefillOccupancy={prefillOccupancy}
            prefillTravelersCount={prefillTravelersCount}
          />
        )}
      </main>

      <OfficeLocationMap />
      <Footer onNavigate={navigate} />
    </div>
  );
}
