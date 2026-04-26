'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ThemeName } from '@/lib/types';

/** Tema context */
interface ThemeContextType {
  theme: ThemeName;
  setTheme: (theme: ThemeName) => void;
  themes: { name: ThemeName; label: string; icon: string }[];
}

const themeOptions = [
  { name: 'light' as ThemeName, label: 'Claro', icon: '☀️' },
  { name: 'dark' as ThemeName, label: 'Oscuro', icon: '🌙' },
  { name: 'halloween' as ThemeName, label: 'Halloween', icon: '🎃' },
  { name: 'christmas' as ThemeName, label: 'Navidad', icon: '🎄' },
];

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

/** Provider del theme */
export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeName>('light');
  const [mounted, setMounted] = useState(false);

  // Leer tema desde localStorage al mount
  useEffect(() => {
    const saved = localStorage.getItem('libblog-theme') as ThemeName;
    if (saved && themeOptions.some(t => t.name === saved)) {
      setThemeState(saved);
    }
    setMounted(true);
  }, []);

  // Guardar y aplicar tema cuando cambie
  useEffect(() => {
    if (!mounted) return;
    localStorage.setItem('libblog-theme', theme);
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme, mounted]);

  const setTheme = (newTheme: ThemeName) => {
    setThemeState(newTheme);
  };

  return (
    <ThemeContext.Provider value={{ theme, setTheme, themes: themeOptions }}>
      {children}
    </ThemeContext.Provider>
  );
}

/** Hook para usar el theme */
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}