import { Outlet, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import RouteSEO from "@/components/RouteSEO";
import images from "@/constants/images";

const PublicLayout = () => {
  const location = useLocation();
  const [isMobile, setIsMobile] = useState(false);

  // Detect screen size (mobile vs desktop)
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    handleResize(); // initial check
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Background map (desktop vs mobile)
  const backgroundMap: Record<string, { desktop: string; mobile: string }> = {
    "/": { desktop: images.fluidWaves, mobile: images.fluidWaves },
    "/auth": { desktop: images.universal, mobile: images.universalMobile },
    "/login": { desktop: images.universal, mobile: images.universalMobile },
    "/signup": { desktop: images.universal, mobile: images.universalMobile },
    "/about": { desktop: images.fluidWaves, mobile: images.fluidWaves },
    "/artificial-intelligence": { desktop: images.universal, mobile: images.universalMobile },
    "/robotics-systems": { desktop: images.universal, mobile: images.universalMobile },
    "/space-projects": { desktop: images.universal, mobile: images.universalMobile },
    "/web-development": { desktop: images.universal, mobile: images.universalMobile },
    "/internships": { desktop: images.universal, mobile: images.universalMobile },
    "/portfolio": { desktop: images.universal, mobile: images.universalMobile },
    "/dev-lab": { desktop: images.universal, mobile: images.universalMobile },
    "/dev-team": { desktop: images.universal, mobile: images.universalMobile },
  };

  // Get current background
  const isOpensource = location.pathname.startsWith('/opensource');
  const isBlackwall = location.pathname.startsWith('/blackwall');
  const isKinet = /^\/blackwall\/kinet\/?$/.test(location.pathname);
  const isAegis = /^\/aegis(\/|$)/.test(location.pathname);
  const isIntern = location.pathname.startsWith('/intern');
  const isLab = location.pathname.startsWith('/lab');
  const isAbout = location.pathname.startsWith('/about/');
  const isResearch = location.pathname.startsWith('/research')
    || location.pathname.startsWith('/read')
    || location.pathname === '/view-in-journal'
    || location.pathname === '/strategic-kpis';

  // Legal pages draw their own background in code (LegalBackground).
  const isLegal = /^\/(privacy|terms|cookies|support)(\/|$)/.test(location.pathname);

  // /contact draws its own full-page background.
  const currentBg = isLegal || isOpensource || location.pathname.replace(/\/+$/, '') === '/contact'
    ? null
    : isLab
    ? null
    : isKinet
    ? { desktop: images.kinet, mobile: images.kinet }
    : isAegis
    ? { desktop: images.aegis, mobile: images.aegis }
    : isBlackwall
    ? { desktop: images.blackwall, mobile: images.blackwall }
    : isIntern
    ? { desktop: images.intern, mobile: images.intern }
    : isResearch
    ? { desktop: images.research, mobile: images.research }
    : isAbout
    ? { desktop: images.fluidWaves, mobile: images.fluidWaves }
    : backgroundMap[location.pathname] || { desktop: images.universal, mobile: images.universalMobile };


  const isAuthPage = ['/auth', '/login', '/signup'].includes(location.pathname);
  const isPaymentPage = location.pathname.startsWith('/payment');
  const isVerifyPage = location.pathname === '/intern/verify' || location.pathname === '/verify';
  const isProfilePage = location.pathname === '/ceo'
    || (location.pathname.startsWith('/people/') && location.pathname !== '/people')
    || (location.pathname.startsWith('/faculty/') && location.pathname.split('/').filter(Boolean).length >= 3)
    || (location.pathname.startsWith('/intern/') && location.pathname !== '/intern')
    || location.pathname.startsWith('/read/');
  const isProjectDetail = location.pathname === '/opensource/blackwall'
    || location.pathname.startsWith('/opensource/blackwall/')
    || location.pathname === '/opensource/authenticator'
    || location.pathname.startsWith('/opensource/authenticator/')
    || location.pathname === '/opensource/lynx'
    || location.pathname.startsWith('/opensource/lynx/');
  // The whole /lab section renders its own navigation and footer. Paths are
  // compared without the trailing slash because the site serves "/lab/".
  const labPath = location.pathname.replace(/\/+$/, '') || '/';
  const isLabSection = labPath === '/lab' || labPath.startsWith('/lab/');
  // The contact page is a full-bleed experience with its own home link.
  const isContactPage = labPath === '/contact';
  const hideNavAndFooter = isAuthPage || isPaymentPage || isProfilePage || isVerifyPage || isProjectDetail || isLabSection || isContactPage;

  return (
    <div className="min-h-screen relative">
      {/* Fixed Background */}
      {currentBg && (
        <div 
          className="fixed inset-0 bg-cover bg-center bg-no-repeat z-0"
          style={{
            backgroundImage: `url("${isMobile ? currentBg.mobile : currentBg.desktop}")`,
          }}
        />
      )}

      {/* Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        <RouteSEO />
        {!hideNavAndFooter && <Navigation />}
        <main className="flex-1">
          <Outlet />
        </main>
        {!hideNavAndFooter && <Footer />}
      </div>
    </div>
  );
};

export default PublicLayout;
