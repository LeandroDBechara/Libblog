import { Book } from '@/lib/types';
import styles from './book-spine.module.css';

interface BookSpineProps {
  book: Book;
  isSelected: boolean;
  onClick: (book: Book) => void;
}

function variantClassForBook(book: Book) {
  const raw = String(book.id ?? book.title ?? '');
  let acc = 0;
  for (let i = 0; i < raw.length; i++) acc = (acc + raw.charCodeAt(i)) % 4;
  const variant = acc + 1; // 1..4
  return styles[`libro${variant}`];
}
function randomVariantForBook(book: Book) {
  const variants = [styles.libro1, styles.libro2, styles.libro3, styles.libro4];
  return variants[Math.floor(Math.random() * variants.length)];
}

export default function BookSpine({ book, isSelected, onClick }: BookSpineProps) {
  return (
    <button
      type="button"
      className={`${styles.libro} ${randomVariantForBook(book)} ${isSelected ? styles.selected : ''}`}
      onClick={() => onClick(book)}
      title={book.title}
    >
      <span className={styles.bookTitle}></span>
      
    </button>
  );
}
