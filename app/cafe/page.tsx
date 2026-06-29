'use client';

import { useState, useEffect } from 'react';
import { Book } from '@/lib/types';
import styles from './page.module.css';
import Bookshelf from '@/components/bookshelf/bookshelf';
import { books } from '@/lib/data/books';


const BOOKSHELF_KEY = 'libblog-bookshelf';

export default function MiBiblioteca() {
  const estantes = 16;
  const [bookshelf, setBookshelf] = useState<Book[]>(books);
  
  return (
    <Bookshelf books={bookshelf} selectedBookId={null} onSpineClick={() => {}} />
  );
}
