/* eslint-disable react-hooks/exhaustive-deps */
'use client';

import BookSpine from './book-spine';
import { Book } from '@/lib/types';
import styles from './bookshelf.module.css';
import { useEffect, useMemo, useRef, useState } from 'react';

interface BookshelfProps {
  books: Book[];
  selectedBookId: Book | null;
  onSpineClick: (book: Book) => void;
}

const baseEstante = 12;
const MIN_SPINE_PX = 16;
const SPINE_GAP_PX = 2;

export default function Bookshelf({ books, selectedBookId, onSpineClick }: BookshelfProps) {
  const estanteriaRef = useRef<HTMLElement | null>(null);
  const [shelfWidthPx, setShelfWidthPx] = useState<number>(0);

  useEffect(() => {
    const root = estanteriaRef.current;
    if (!root) return;

    const pickShelfWidth = () => {
      const firstShelf = root.querySelector<HTMLElement>(`[data-bookshelf-shelf="true"]`);
      if (!firstShelf) return;
      const w = Math.floor(firstShelf.getBoundingClientRect().width);
      if (w > 0) setShelfWidthPx(w);
    };

    pickShelfWidth();

    const ro = new ResizeObserver(() => pickShelfWidth());
    ro.observe(root);
    return () => ro.disconnect();
  }, []);

  const booksPerShelf = useMemo(() => {
    if (shelfWidthPx <= 0) return 17; // fallback parecido al comportamiento actual
    const per = Math.floor(shelfWidthPx / (MIN_SPINE_PX + SPINE_GAP_PX));
    return Math.max(1, per);
  }, [shelfWidthPx]);

  const shelfCount = useMemo(() => {
    const needed = Math.ceil(books.length / booksPerShelf);
    return Math.max(baseEstante, needed);
  }, [books.length, booksPerShelf]);

  return (
    <section ref={estanteriaRef} className={styles.estanteria}>
      {Array.from({ length: shelfCount }).map((_, index) => (
        <div className={styles.estante} data-bookshelf-shelf="true" key={index}>
          {books.slice(index * booksPerShelf, (index + 1) * booksPerShelf).map((book) => (
            <BookSpine key={book.id} book={book} isSelected={selectedBookId?.id === book.id} onClick={onSpineClick} />
          ))}
        </div>
      ))}
    </section>
  );
}
