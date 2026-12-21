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
    "/portfolio": { desktop: images.universal, mobile: images.universalMobile },
    "/dev-lab": { desktop: images.universal, mobile: images.universalMobile },
    "/dev-team": { desktop: images.universal, mobile: images.universalMobile },
  };

  // Get current background
  const isAbout = location.pathname.startsWith('/about/');

  // Legal pages draw their own background in code (LegalBackground).
  const isLegal = /^\/(privacy|terms|cookies)(\/|$)/.test(location.pathname);

  // /contact draws its own full-page background.
  const currentBg = isLegal || location.pathname.replace(/\/+$/, '') === '/contact'
    ? null
    : isAbout
    ? { desktop: images.fluidWaves, mobile: images.fluidWaves }
    : backgroundMap[location.pathname] || { desktop: images.universal, mobile: images.universalMobile };


  const isAuthPage = ['/auth', '/login', '/signup'].includes(location.pathname);
  const isVerifyPage = location.pathname === '/intern/verify' || location.pathname === '/verify';
  const isProfilePage = location.pathname === '/ceo'
    || (location.pathname.startsWith('/people/') && location.pathname !== '/people')
;
  const path = location.pathname.replace(/\/+$/, '') || '/';
  // The contact page is a full-bleed experience with its own home link.
  const isContactPage = path === '/contact';
  const hideNavAndFooter = isAuthPage || isProfilePage || isVerifyPage || isContactPage;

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
