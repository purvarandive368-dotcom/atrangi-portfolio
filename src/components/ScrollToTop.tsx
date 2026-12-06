import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useNavbar } from '../context/NavbarContext';

export function ScrollToTop() {
  const { pathname } = useLocation();
  const { setMenuOpen } = useNavbar();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setMenuOpen(false);
  }, [pathname, setMenuOpen]);

  return null;
}
