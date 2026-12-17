import { useState, useEffect, useCallback } from 'react';
import * as bookService from '../services/bookService';
import type { Book } from '../types';

<<<<<<< HEAD
export function useBooks() {
=======
export function useBooks(userId?: string) {
>>>>>>> master
  const [books, setBooks] = useState<Book[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBooks = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
<<<<<<< HEAD
      const data = await bookService.getBooks();
=======
      const data = await bookService.getBooks(userId);
>>>>>>> master
      setBooks(data);
    } catch (err) {
      setError('Errore nel caricamento dei libri');
      console.error(err);
    } finally {
      setLoading(false);
    }
<<<<<<< HEAD
  }, []);
=======
  }, [userId]);
>>>>>>> master

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const addBook = async (book: Omit<Book, 'id' | 'addedAt' | 'updatedAt'>) => {
    const id = await bookService.addBook(book);
    await fetchBooks();
    return id;
  };

  const updateBook = async (id: string, data: Partial<Book>) => {
    await bookService.updateBook(id, data);
    await fetchBooks();
  };

  const deleteBook = async (id: string) => {
    setBooks((prev) => prev.filter((b) => b.id !== id));
    await bookService.deleteBook(id);
  };

  return { books, loading, error, fetchBooks, addBook, updateBook, deleteBook };
}
