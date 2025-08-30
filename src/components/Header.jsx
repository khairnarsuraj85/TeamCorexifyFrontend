import React, { useState, useEffect, useCallback, useRef } from "react";
import { Menu, X } from "lucide-react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const HEADER_OFFSET = 80; // Height of header

const navItems = [
  { id: "hero", label: "Home" },
  { id: "services", label: "Services" },
  { id: "about", label: "About" },
  { id: "team", label: "Team" },
  { id: "contact", label: "Contact" },
];

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeNav, setActiveNav] = useState("hero");

  const location = useLocation();
  const navigate = useNavigate();
  const mobileMenuRef = useRef(null);

  const scrollToId = useCallback(
    (id) => {
      const el = document.getElementById(id);
      if (!el) return;

      const y = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
      window.scrollTo({ top: y, behavior: "smooth" });
      setActiveNav(id);
      setIsMobileMenuOpen(false);
    },
    []
  );

  const handleNavClick = (id) => {
    if (location.pathname !== "/") {
      navigate(`/#${id}`);
      setTimeout(() => scrollToId(id), 50);
      return;
    }
    scrollToId(id);
  };

  // Track active section & header scroll state
  useEffect(() => {
    const onScroll = () => {
      setIsScrolled(window.scrollY > 50);
      const scrollPosition = window.scrollY + HEADER_OFFSET + 10;

      for (const item of navItems) {
        const section = document.getElementById(item.id);
        if (!section) continue;

        const sectionTop = section.offsetTop;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
          setActiveNav(item.id);
          break;
        }
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Handle hash navigation on page load
  useEffect(() => {
    if (location.pathname === "/") {
      const hash = location.hash?.replace("#", "");
      if (hash && navItems.some((item) => item.id === hash)) {
        setTimeout(() => scrollToId(hash), 100);
      }
    }
  }, [location, scrollToId]);

  // Prevent body scroll when mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  // Close mobile menu on resize
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 768) setIsMobileMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <>
      {/* Spacer to prevent content overlap */}
      <div className="h-[80px]" />

      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? "bg-gray-900/95 backdrop-blur-md border-b border-purple-500/20 shadow-lg"
            : "bg-gray-900/60 backdrop-blur-sm"
        }`}
      >
        <nav className="container mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link
            to="/"
            className="flex items-center space-x-2 transition-transform hover:scale-105"
            onClick={() => {
              if (location.pathname === "/") {
                window.scrollTo({ top: 0, behavior: "smooth" });
                setActiveNav("hero");
              }
            }}
          >
            <div className="w-8 h-8 bg-gradient-to-r from-pink-500 to-purple-600 rounded-lg flex items-center justify-center shadow-md" />
            <span className="text-xl font-bold bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 bg-clip-text text-transparent">
              Corexify
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-6 lg:space-x-8">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`group relative py-2 px-1 text-gray-300 hover:text-white transition-colors font-medium ${
                  activeNav === item.id ? "text-white" : ""
                }`}
                aria-current={activeNav === item.id ? "page" : undefined}
              >
                <span className="relative z-10">{item.label}</span>
                <span
                  className={`absolute bottom-0 left-0 w-full h-0.5 bg-gradient-to-r from-pink-500 via-purple-500 to-blue-500 transition-all duration-300 rounded-full ${
                    activeNav === item.id
                      ? "opacity-100"
                      : "opacity-0 group-hover:opacity-100"
                  }`}
                />
              </button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden inline-flex items-center justify-center p-2 rounded-lg hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-colors z-50"
            onClick={() => setIsMobileMenuOpen((v) => !v)}
            aria-controls="mobile-menu"
            aria-expanded={isMobileMenuOpen}
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? (
              <X size={24} className="text-white" />
            ) : (
              <Menu size={24} className="text-gray-300" />
            )}
          </button>
        </nav>

        {/* Mobile Menu */}
        <div
          id="mobile-menu"
          ref={mobileMenuRef}
          className={`fixed top-0 left-0 right-0 z-40 bg-gray-900/95 backdrop-blur-lg md:hidden transform transition-transform duration-300 ease-in-out ${
            isMobileMenuOpen ? "translate-y-0" : "-translate-y-full"
          }`}
          style={{ height: "100vh", paddingTop: "80px" }}
        >
          <div className="container mx-auto px-4 sm:px-6 py-4">
            <div className="flex flex-col space-y-6">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => handleNavClick(item.id)}
                  className={`text-left py-3 px-4 rounded-lg transition-colors flex items-center justify-between ${
                    activeNav === item.id
                      ? "bg-gradient-to-r from-purple-900/30 to-pink-900/30 text-white font-semibold"
                      : "text-gray-300 hover:text-white hover:bg-gray-800/50"
                  }`}
                  aria-current={activeNav === item.id ? "page" : undefined}
                >
                  <span className="text-lg">{item.label}</span>
                  {activeNav === item.id && (
                    <div className="w-2 h-2 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full"></div>
                  )}
                </button>
              ))}
            </div>

            <div className="mt-12 pt-6 border-t border-gray-800">
              <p className="text-center text-gray-500 text-sm">
                Corexify © {new Date().getFullYear()}
              </p>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
