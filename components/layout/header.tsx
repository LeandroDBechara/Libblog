import Link from 'next/link';
import { ThemeSelector } from '@/components/ui/theme-selector';
import styles from './header.module.css';

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link href="/" className={styles.logo}>
          <span className={styles.logoIcon}>📚</span>
          <span className={styles.logoText}>LibBlog</span>
        </Link>
        
        <nav className={styles.nav}>
          <Link href="/" className={styles.navLink}>Libros</Link>
          <Link href="/cafe" className={styles.navLink}>Cafetería</Link>
          <Link href="/about" className={styles.navLink}>Nosotros</Link>
          <Link href="/mi-biblioteca" className={styles.navLink}>
            <span>📚</span> Mi Biblioteca
          </Link>
        </nav>
        
        <ThemeSelector />
      </div>
    </header>
  );
}