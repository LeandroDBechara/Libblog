'use client';

import { useTheme } from '@/lib/hooks/use-theme';
import styles from './theme-selector.module.css';

export function ThemeSelector() {
  const { theme, setTheme, themes } = useTheme();

  return (
    <div className={styles.selector}>
      <button
        className={styles.trigger}
        onClick={() => {
          const currentIndex = themes.findIndex(t => t.name === theme);
          const nextIndex = (currentIndex + 1) % themes.length;
          setTheme(themes[nextIndex].name);
        }}
        aria-label={`Tema actual: ${theme}. Click para cambiar.`}
      >
        <span className={styles.icon}>
          {themes.find(t => t.name === theme)?.icon}
        </span>
        <span className={styles.label}>
          {themes.find(t => t.name === theme)?.label}
        </span>
      </button>
      
      <div className={styles.dropdown}>
        {themes.map(t => (
          <button
            key={t.name}
            className={`${styles.option} ${theme === t.name ? styles.active : ''}`}
            onClick={() => setTheme(t.name)}
          >
            <span>{t.icon}</span>
            <span>{t.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}