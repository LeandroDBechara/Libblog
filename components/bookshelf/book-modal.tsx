import { Book } from '@/lib/types';
import styles from './book-modal.module.css';

interface BookModalProps {
  book: Book | null;
  isOpen: boolean;
  onClose: () => void;
}

export default function BookModal({ book, isOpen, onClose }: BookModalProps) {
  if (!book || !isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose} role="presentation">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="book-modal-title"
        className={`${styles.modal} ${isOpen ? styles.open : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          className={styles.closeButton}
          onClick={onClose}
          aria-label="Cerrar"
        >
          ✕
        </button>

        <div className={styles.bookBoards}>
        <div className={styles.pagesBack} >
          <div className={styles.pageBack1} >
          <div className={styles.openBook}>
            
            <div className={styles.pageLeft}>
              <div className={styles.pageTexture} aria-hidden="true" />
              <div className={styles.pageInner}>
                <p className={styles.pageLabel}>Ficha del libro</p>
                <div className={styles.detailsGrid}>
                  {book.author && (
                    <div className={styles.detailItem}>
                      <span className={styles.label}>Autor</span>
                      <span className={styles.value}>{book.author}</span>
                    </div>
                  )}

                  {book.year != null && (
                    <div className={styles.detailItem}>
                      <span className={styles.label}>Año</span>
                      <span className={styles.value}>{book.year}</span>
                    </div>
                  )}

                  {book.publisher && (
                    <div className={styles.detailItem}>
                      <span className={styles.label}>Editorial</span>
                      <span className={styles.value}>{book.publisher}</span>
                    </div>
                  )}

                  {book.genre && (
                    <div className={styles.detailItem}>
                      <span className={styles.label}>Género</span>
                      <span className={styles.value}>{book.genre}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            <div className={styles.pageRight}>
              <div className={styles.pageTexture} aria-hidden="true" />
              <div className={styles.pageInner}>
                <h2 id="book-modal-title" className={styles.bookTitle}>
                  {book.title}
                </h2>

                {book.description && (
                  <div className={styles.description}>
                    <h3 className={styles.descriptionTitle}>Descripción</h3>
                    <p>{book.description}</p>
                  </div>
                )}
                </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
