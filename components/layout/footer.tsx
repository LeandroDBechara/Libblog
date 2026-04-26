import styles from './footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.brand}>
            <span className={styles.logo}>📚 LibBlog</span>
            <p className={styles.tagline}>
              Donde cada libro encuentra su lector y cada lector su taza.
            </p>
          </div>
          
          <div className={styles.links}>
            <div className={styles.column}>
              <h4>Explorar</h4>
              <a href="/">Libros</a>
              <a href="/cafe">Cafetería</a>
              <a href="/events">Eventos</a>
            </div>
            <div className={styles.column}>
              <h4>Legal</h4>
              <a href="/privacy">Privacidad</a>
              <a href="/terms">Términos</a>
            </div>
          </div>
        </div>
        
        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} LibBlog. Todos los derechos reservados.</p>
          <p>Hecho con ☕ y 📖</p>
        </div>
      </div>
    </footer>
  );
}