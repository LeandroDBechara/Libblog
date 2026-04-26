import { Book } from '@/lib/types';
import styles from './book-card.module.css';

interface BookCardProps {
  book: Book;
}

export function BookCard({ book }: BookCardProps) {
  return (
    <article className={styles.card}>
      <div className={styles.cover}>
        <span className={styles.coverPlaceholder}>📖</span>
      </div>
      <div className={styles.content}>
        <span className={styles.genre}>{book.genre}</span>
        <h3 className={styles.title}>{book.title}</h3>
        <p className={styles.author}>{book.author}</p>
        {book.description && (
          <p className={styles.description}>{book.description}</p>
        )}
        <div className={styles.footer}>
          <span className={styles.price}>${book.price.toFixed(2)}</span>
          <button className={styles.addButton}>Añadir</button>
        </div>
      </div>
    </article>
  );
}