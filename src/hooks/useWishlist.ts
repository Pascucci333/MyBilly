import { useState, useEffect, useCallback } from 'react';
import * as wishlistService from '../services/wishlistService';
import type { WishlistBook } from '../types';

export function useWishlist(userId: string | undefined) {
  const [books, setBooks] = useState<WishlistBook[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchBooks = useCallback(async () => {
    if (!userId) return;
    try {
      setLoading(true);
      setError(null);
      const data = await wishlistService.getWishlistBooks(userId);
      setBooks(data);
    } catch (err) {
      setError('Errore nel caricamento della wishlist');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  const addBook = async (book: Omit<WishlistBook, 'id' | 'addedAt' | 'updatedAt'>) => {
    if (!userId) return;
    await wishlistService.addWishlistBook(userId, book);
    await fetchBooks();
  };

  const updateBook = async (bookId: string, data: Partial<WishlistBook>) => {
    if (!userId) return;
    await wishlistService.updateWishlistBook(userId, bookId, data);
    await fetchBooks();
  };

  const deleteBook = async (bookId: string) => {
    if (!userId) return;
    setBooks((prev) => prev.filter((b) => b.id !== bookId));
    await wishlistService.deleteWishlistBook(userId, bookId);
  };

  return { books, loading, error, fetchBooks, addBook, updateBook, deleteBook };
}
