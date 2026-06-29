'use client';

import { useState, useEffect } from 'react';
import { Book } from '@/lib/types';
import BookSpine from '@/components/bookshelf/book-spine';
import BookModal from '@/components/bookshelf/book-modal';
import styles from './page.module.css';
import Bookshelf from '@/components/bookshelf/bookshelf';
import { books } from '@/lib/data/books';


const BOOKSHELF_KEY = 'libblog-bookshelf';

export default function MiBiblioteca() {
  const [myBooks, setMyBooks] = useState<Book[]>(books);

  const [selectedBook, setSelectedBook] = useState<Book | null>(null);


  // Load bookshelf from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(BOOKSHELF_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Book[];
        setMyBooks(parsed);
      }
    } catch (error) {
      console.error('Error loading bookshelf:', error);
      setMyBooks([]);
    }
  }, []);

  // Save bookshelf to localStorage when it changes
  useEffect(() => {
    try {
      localStorage.setItem(BOOKSHELF_KEY, JSON.stringify(myBooks));
    } catch (error) {
      console.error('Error saving bookshelf:', error);
    }
  }, [myBooks]);

  const handleSpineClick = (book: Book) => {
    setSelectedBook(book);
  };

  const handleCloseModal = () => {
    setSelectedBook(null);
  };

  return (
    <section className={styles.bookshelfSection}>
      <div className={styles.container}>

        {myBooks.length === 0 ? (
          <div className={styles.emptyState}>
            <p>Tu estantería está vacía</p>
            <p className={styles.emptyHint}>Agrega libros desde la lista principal</p>
          </div>
        ) : (
          <Bookshelf books={myBooks} selectedBookId={selectedBook} onSpineClick={handleSpineClick} />
        )}

        {selectedBook && (
          <BookModal
            book={selectedBook}
            isOpen={!!selectedBook}
            onClose={handleCloseModal}
          />
        )}
      </div>
    </section>
  );
}
