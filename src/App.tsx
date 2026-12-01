/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */
import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { Navbar, type AppRoute } from './components/Navbar';
import type { OccupancyType, UmrahPackage } from './data/umrahPackages';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { PackagesPage } from './pages/PackagesPage';

function normalizeRoute(pathname: string): AppRoute {
  if (pathname === '/packages') return '/packages';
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
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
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

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F7F2] text-[#1C2220]">
      <Navbar currentRoute={currentRoute} onNavigate={navigate} />

      <main className="flex-1">
        {currentRoute === '/' && (
          <HomePage
            onNavigate={navigate}
            onInspectPackage={handleInspectPackage}
            onReservePackage={(pkgId, occ) => handleReservePackage(pkgId, occ, 2)}
          />
        )}
        {currentRoute === '/packages' && (
          <PackagesPage
            selectedPackageId={selectedPackageId}
            onSelectPackage={setSelectedPackageId}
            onReservePackage={handleReservePackage}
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

      <Footer onNavigate={navigate} />
    </div>
  );
}
