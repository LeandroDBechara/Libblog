import { books } from '@/lib/data/books';
import { BookCard } from '@/components/books/book-card';
import { SpotifyPlayer } from '@/components/music/spotify-player';
import styles from './page.module.css';

// Playlist URI de Spotify para el demo
const PLAYLIST_URI = 'https://open.spotify.com/embed/playlist/5qShDaMx58pmuhEjRlv1ug';

export default function Home() {
  const featuredBooks = books.filter(b => b.isFeatured);
  const allBooks = books;

  return (
    <div className={styles.page}>
      {/* Hero Section */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <span className={styles.heroIcon}>☕ 📖</span>
          <h1 className={styles.heroTitle}>
            Bienvenido a LibBlog
          </h1>
          <p className={styles.heroSubtitle}>
            Un espacio cozy donde los libros y el café se encuentran. 
            Explora nuestra colección y disfruta de una taza mientras lees.
          </p>
        </div>
        <div className={styles.heroDecoration} />
      </section>

      {/* Featured Books */}
      {featuredBooks.length > 0 && (
        <section className={styles.section}>
          <div className={styles.container}>
            <h2 className={styles.sectionTitle}>✨ Destacados</h2>
            <div className={styles.grid}>
              {featuredBooks.map((book, index) => (
                <div 
                  key={book.id} 
                  className={styles.gridItem}
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <BookCard book={book} />
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* All Books */}
      <section className={styles.section}>
        <div className={styles.container}>
          <h2 className={styles.sectionTitle}>Todos los libros</h2>
          <div className={styles.grid}>
            {allBooks.map((book, index) => (
              <div 
                key={book.id} 
                className={styles.gridItem}
                style={{ animationDelay: `${(featuredBooks.length + index) * 0.1}s` }}
              >
                <BookCard book={book} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Music Section */}
      <SpotifyPlayer playlistUri={PLAYLIST_URI} />
    </div>
  );
}