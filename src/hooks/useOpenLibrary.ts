import { useState, useRef, useCallback } from 'react';
import { searchOpenLibrary } from '../services/openLibraryApi';
import { searchGoogleBooks } from '../services/googleBooksApi';
import type { BookSearchResult, BookSource, SearchFilters } from '../types';

export function useOpenLibrary() {
  const [results, setResults] = useState<BookSearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const search = useCallback((filters: SearchFilters, source: BookSource) => {
    if (timerRef.current) clearTimeout(timerRef.current);
    if (abortRef.current) abortRef.current.abort();

    const hasAny = Object.values(filters).some((v) => v?.trim());
    if (!hasAny) {
      setResults([]);
      setLoading(false);
      return;
    }

    setLoading(true);
    setError(null);

    timerRef.current = setTimeout(async () => {
      const controller = new AbortController();
      abortRef.current = controller;

      try {
        const searchFn = source === 'openlibrary' ? searchOpenLibrary : searchGoogleBooks;
        const data = await searchFn(filters, controller.signal);
        setResults(data.slice(0, 8));
      } catch (err) {
        if ((err as Error).name !== 'AbortError') {
          setError('Errore nella ricerca');
          console.error(err);
        }
      } finally {
        setLoading(false);
      }
    }, 400);
  }, []);

  const clearResults = useCallback(() => {
    setResults([]);
    setError(null);
  }, []);

  return { results, loading, error, search, clearResults };
}
