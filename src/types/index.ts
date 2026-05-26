import type { Timestamp } from 'firebase/firestore';

export interface UserProfile {
  id: string;
  name: string;
  avatarColor: string;
}

export interface Book {
  id: string;
  title: string;
  authors: string[];
  publisher?: string;
  publishDate?: string;
  isbn10?: string;
  isbn13?: string;
  language: string;
  pageCount?: number;
  coverUrl?: string;
  subjects?: string[];
  openLibraryKey?: string;
  addedBy: string;
  addedAt: Timestamp;
  updatedAt: Timestamp;
}

export interface WishlistBook extends Book {
  priority?: 'alta' | 'media' | 'bassa';
  notes?: string;
}

export interface ReadingEntry {
  id: string;
  bookId: string;
  bookTitle: string;
  bookAuthors: string[];
  bookCoverUrl?: string;
  status: 'da_leggere' | 'in_lettura' | 'completato' | 'abbandonato';
  startDate?: Timestamp;
  endDate?: Timestamp;
  pagesRead?: number;
  totalPages?: number;
  minutesRead?: number;
  rating?: number;
  notes?: string;
  updatedAt: Timestamp;
}

export interface OpenLibraryResult {
  key: string;
  title: string;
  author_name?: string[];
  publisher?: string[];
  first_publish_year?: number;
  isbn?: string[];
  number_of_pages_median?: number;
  cover_i?: number;
  language?: string[];
  subject?: string[];
}

/** Fonte da cui proviene il risultato di ricerca */
export type BookSource = 'openlibrary' | 'googlebooks';

/** Risultato normalizzato — indipendente dalla fonte */
export interface BookSearchResult {
  sourceId: string;
  source: BookSource;
  title: string;
  authors?: string[];
  publisher?: string;
  publishDate?: string;       // anno come stringa, es. "2001"
  isbn13?: string;
  isbn10?: string;
  pageCount?: number;
  language?: string;          // ISO 639-1 a 2 lettere, es. 'it', 'en'
  coverUrl?: string;          // dimensione media (~180px) per l'anteprima nel form
  coverUrlSmall?: string;     // dimensione piccola (~80px) per il dropdown
  subjects?: string[];
  openLibraryKey?: string;    // solo per risultati OpenLibrary
}

/** Filtri cumulativi per la ricerca. language usa ISO 639-1 a 2 lettere (es. 'it', 'en'). */
export interface SearchFilters {
  title?: string;
  author?: string;
  publisher?: string;
  /** Codice ISO 639-2 a 3 lettere, es. 'ita', 'eng', 'fre' */
  language?: string;
  isbn?: string;
}

export type SearchMode = 'isbn' | 'title' | 'author' | 'publisher';
export type ReadingStatus = 'da_leggere' | 'in_lettura' | 'completato' | 'abbandonato';
export type Priority = 'alta' | 'media' | 'bassa';
export type ViewMode = 'grid' | 'list';
export type SortOption = 'addedAt' | 'title' | 'author';
