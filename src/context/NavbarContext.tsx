import React, { createContext, useCallback, useContext, useState } from 'react';

interface NavbarState {
  label: string;
  progress: number;
  showProgress: boolean;
}

interface NavbarContextValue extends NavbarState {
  menuOpen: boolean;
  setMenuOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setNavbarState: (next: Partial<NavbarState>) => void;
}

const NavbarContext = createContext<NavbarContextValue | null>(null);

export function NavbarProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<NavbarState>({
    label: 'PORTFOLIO',
    progress: 0,
    showProgress: false,
  });
  const [menuOpen, setMenuOpen] = useState(false);

  const setNavbarState = useCallback((next: Partial<NavbarState>) => {
    setState((prev) => {
      const label = next.label ?? prev.label;
      const progress = next.progress ?? prev.progress;
      const showProgress = next.showProgress ?? prev.showProgress;
      if (
        prev.label === label &&
        Math.abs(prev.progress - progress) < 0.001 &&
        prev.showProgress === showProgress
      ) {
        return prev;
      }
      return { label, progress, showProgress };
    });
  }, []);

  return (
    <NavbarContext.Provider value={{ ...state, menuOpen, setMenuOpen, setNavbarState }}>
      {children}
    </NavbarContext.Provider>
  );
}

export function useNavbar() {
  const ctx = useContext(NavbarContext);
  if (!ctx) throw new Error('useNavbar must be used inside NavbarProvider');
  return ctx;
}
