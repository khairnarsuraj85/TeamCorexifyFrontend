// src/hooks/useNavigation.js
import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const HEADER_OFFSET = 80;

export function useNavigation(setIsMobileMenuOpen) {
  const location = useLocation();
  const navigate = useNavigate();

  const scrollToId = useCallback((id) => {
    const el = document.getElementById(id);
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET;
    window.scrollTo({ top: y, behavior: "smooth" });
  }, []);

  const handleNavClick = (id) => {
    if (location.pathname !== "/") {
      navigate(`/#${id}`);
      return;
    }
    scrollToId(id);
    if (setIsMobileMenuOpen) setIsMobileMenuOpen(false);
  };

  return { handleNavClick };
}
