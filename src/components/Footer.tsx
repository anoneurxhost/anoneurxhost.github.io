import { Link, useLocation } from "react-router-dom";
import { BrandSection } from "@/components/BrandSection";
import { openCookieSettings } from "@/lib/cookieConsent";

const Footer = () => {
  const location = useLocation();
  const isBlackwall = location.pathname.startsWith('/blackwall');
  const isAegis = /^\/aegis(\/|$)/.test(location.pathname);
  const isOpensource = location.pathname.startsWith('/opensource');
  const isLab = location.pathname.startsWith('/lab');



  const blackwallLinks = [
    {
      title: "Editions",
      links: [
        { name: "Black Wall OS", path: "/blackwall/download" },
        { name: "Black Wall Server", path: "/blackwall/server" },
        { name: "Black Wall Kinet", path: "/blackwall/kinet" },
      ]
    },
    {
      title: "System",
      links: [
        { name: "Features", path: "/blackwall/features" },
        { name: "Architecture", path: "/blackwall/architecture" },
        { name: "Security", path: "/blackwall/security" },
        { name: "Performance", path: "/blackwall/performance" },
      ]
    },
    {
      title: "Resources",
      links: [
        { name: "Documentation", path: "/docs/blackwall" },
        { name: "FAQ", path: "/blackwall/faq" },
        { name: "Bug Report", path: "/reportbug/blackwall" },
        { name: "Screenshots", path: "/blackwall/screenshots" },
      ]
    },
    {
      title: "Company",
      links: [
        { name: "About Us", path: "/blackwall/about" },
        { name: "Anoneurx", path: "/" },
        { name: "Contact", path: "/contact" },
      ]
    }
  ];

  

  const opensourceLinks = [
    {
      title: "Ecosystem",
      links: [
        { name: "Projects", path: "/opensource/projects" },
        { name: "Organizations", path: "/opensource/organizations" },
        { name: "Libraries", path: "/opensource/libraries" },
        { name: "Packages", path: "/opensource/packages" },
      ]
    },
    {
      title: "Tools & Showcase",
      links: [
        { name: "Templates", path: "/opensource/templates" },
        { name: "VS Code Extensions", path: "/opensource/vscode-extensions" },
        { name: "Showcase", path: "/opensource/showcase" },
        { name: "Blog", path: "/blogs" },
      ]
    },
    {
      title: "Community",
      links: [
        { name: "Events", path: "/community/events" },
        { name: "Community Hub", path: "/community" },
        { name: "Sponsors", path: "/sponsors" },
        { name: "Contributors", path: "/contributors" },
      ]
    }
  ];

  const labLinks = [
    {
      title: "Research",
      links: [
        { name: "Research Lab", path: "/lab" },
        { name: "Open Problems", path: "/lab/problems" },
        { name: "Research Areas", path: "/lab/areas" },
        { name: "Projects", path: "/lab/projects" },
      ]
    },
    {
      title: "Participate",
      links: [
        { name: "Join the Lab", path: "/lab/apply" },
        { name: "Research Guide", path: "/lab/guide" },
        { name: "For Students", path: "/lab/apply" },
        { name: "For Researchers", path: "/lab/areas" },
        { name: "FAQ", path: "/lab/faq" },
      ]
    },
    {
      title: "Anoneurx",
      links: [
        { name: "About Anoneurx", path: "/about" },
        { name: "Open Source", path: "/opensource" },
        { name: "Black Wall", path: "/blackwall" },
      ]
    },
    {
      title: "Connect",
      links: [
        { name: "GitHub", path: "https://github.com/anoneurx" },
        { name: "LinkedIn", path: "https://linkedin.com/company/anoneurx" },
        { name: "Contact", path: "/contact" },
      ]
    }
  ];

  const globalLinks = [
    {
      title: "Quick Links",
      links: [
        { name: "Career Hub", path: "/careers" },
        { name: "Interns", path: "/intern" },
        { name: "Collaboration", path: "/collaboration" },
        { name: "Black Link", path: "/blacklink" },
        // { name: "Verify Credentials", path: "/verify" },
      ]
    },
    {
      title: "Technologies",
      links: [
        // { name: "Robotics", path: "/robotics-systems" },
        { name: "Blockchain", path: "/blockchain-systems" },
        { name: "Operating Systems", path: "/operating-systems" },
        { name: "Artificial Intelligence", path: "/artificial-intelligence" },
      ]
    },
    {
      title: "Education",
      links: [
        { name: "University", path: "/university" },
        { name: "Research", path: "/research" },
        { name: "Professors", path: "/faculty" },
        // { name: "Courses", path: "/courses" },
      ]
    },
    {
      title: "Company",
      links: [
        // { name: "About Us", path: "/about" },
        { name: "People", path: "/people" },
        { name: "Our Blogs", path: "/blogs" },
        { name: "Open Source", path: "/opensource" },
      ]
    }
  ];


  const aegisLinks = [
    {
      title: "Aegis",
      links: [
        { name: "Overview", path: "/aegis" },
        { name: "How it works", path: "/aegis/how-it-works" },
        { name: "Early access", path: "/aegis/early-access" },
      ]
    },
    {
      title: "Trust",
      links: [
        { name: "Trust & privacy", path: "/aegis/trust" },
        { name: "Report a vulnerability", path: "/aegis/trust" },
        { name: "FAQ", path: "/aegis/faq" },
      ]
    },
    {
      title: "Company",
      links: [
        { name: "About Aegis", path: "/aegis/about" },
        { name: "Anoneurx", path: "/" },
        { name: "Contact", path: "/contact" },
      ]
    },
    {
      title: "Legal",
      links: [
        { name: "Privacy Policy", path: "/privacy/aegis" },
        { name: "Terms", path: "/terms/aegis" },
        { name: "Cookies", path: "/cookies/aegis" },
      ]
    }
  ];

  // Aegis has its own policies at /privacy/aegis, /terms/aegis and /cookies/aegis.
  const policySuffix = isAegis ? "/aegis" : "";

  const activeLinks = isAegis
    ? aegisLinks
    : isBlackwall
    ? blackwallLinks
    : isOpensource
    ? opensourceLinks
    : isLab
    ? labLinks
    : globalLinks;

  return (
    <footer className="relative mt-20 border-t border-white/5 bg-black/40 backdrop-blur-md pt-16 pb-8">
      <div className="container-responsive">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-24 mb-12">
          <BrandSection />

          {/* Links Grid */}
          <div className="flex-2 grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-10 lg:gap-x-12">
            {activeLinks.map((section, idx) => (
              <div key={idx} className="space-y-4">
                <h4 className="text-sm font-semibold text-white tracking-widest uppercase">
                  {section.title}
                </h4>
                <ul className="space-y-2">
                  {section.links.map((link, lIdx) => (
                    <li key={lIdx}>
                      <Link 
                        to={link.path} 
                        className="text-gray-400 text-sm hover:text-white transition-colors duration-300 flex items-center group"
                      >
                        <span className="w-0 overflow-hidden transition-all duration-300 mr-0">›</span>
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-xs tracking-wide">
            <span className="font-brand">A N O N E U R X</span>. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            <Link to={`/privacy${policySuffix}`} className="text-gray-500 text-xs hover:text-white transition-colors">Privacy Policy</Link>
            <Link to={`/terms${policySuffix}`} className="text-gray-500 text-xs hover:text-white transition-colors">Terms of Service</Link>
            <Link to={`/cookies${policySuffix}`} className="text-gray-500 text-xs hover:text-white transition-colors">Cookies</Link>
            <button type="button" onClick={openCookieSettings} className="text-gray-500 text-xs hover:text-white transition-colors">Cookie settings</button>
            <Link to="/support" className="text-gray-500 text-xs hover:text-white transition-colors">Support</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
