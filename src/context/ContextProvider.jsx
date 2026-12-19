import React, { createContext, useContext, useState, useMemo, useEffect } from 'react';
import { ACCENT_PRESETS } from '../data/dummy';

const StateContext = createContext();

export const ContextProvider = ({ children }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('themeMode') === 'Dark');
  const [accent, setAccentState] = useState(() => {
    const savedName = localStorage.getItem('accentName');
    return ACCENT_PRESETS.find((p) => p.name === savedName) || ACCENT_PRESETS[1];
  });

  const setDarkModePersist = (value) => {
    setDarkMode(value);
    localStorage.setItem('themeMode', value ? 'Dark' : 'Light');
  };

  const setAccent = (preset) => {
    setAccentState(preset);
    localStorage.setItem('accentName', preset.name);
  };

  const themeStyles = useMemo(() => {
    const isLight = !darkMode;
    return {
      '--background': isLight ? '0 0% 98%' : '240 10% 3.9%',
      '--foreground': isLight ? '240 10% 3.9%' : '0 0% 98%',
      '--card': isLight ? '0 0% 100%' : '240 10% 6%',
      '--card-foreground': isLight ? '240 10% 3.9%' : '0 0% 98%',
      '--popover': isLight ? '0 0% 100%' : '240 10% 6%',
      '--primary': accent.hsl,
      '--primary-foreground': '0 0% 98%',
      '--secondary': isLight ? '240 4.8% 95.9%' : '240 3.7% 15.9%',
      '--secondary-foreground': isLight ? '240 5.9% 10%' : '0 0% 98%',
      '--muted': isLight ? '240 4.8% 95.9%' : '240 3.7% 15.9%',
      '--muted-foreground': isLight ? '240 3.8% 46.1%' : '240 5% 64.9%',
      '--accent': isLight ? '240 4.8% 95.9%' : '240 3.7% 15.9%',
      '--accent-foreground': isLight ? '240 5.9% 10%' : '0 0% 98%',
      '--border': isLight ? '240 5.9% 90%' : '240 3.7% 15.9%',
      '--input': isLight ? '240 5.9% 90%' : '240 3.7% 15.9%',
      '--ring': accent.hsl,
      '--radius': '0.75rem'
    };
  }, [darkMode, accent]);

  // Applied to <html> (not a React-rendered div) so portaled content —
  // Radix Select/Sheet/Dialog, which teleport to document.body — still
  // inherits these custom properties regardless of where it mounts.
  useEffect(() => {
    const root = document.documentElement;
    Object.entries(themeStyles).forEach(([key, value]) => {
      root.style.setProperty(key, value);
    });
  }, [themeStyles]);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode);
  }, [darkMode]);

  return (
    <StateContext.Provider
      value={{
        sidebarOpen, setSidebarOpen,
        mobileMenuOpen, setMobileMenuOpen,
        darkMode, setDarkMode: setDarkModePersist,
        accent, setAccent
      }}
    >
      {children}
    </StateContext.Provider>
  );
};

export const useStateContext = () => useContext(StateContext);
