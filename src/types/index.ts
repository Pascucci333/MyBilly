import type { Timestamp } from 'firebase/firestore';

export interface UserProfile {
  id: string;
  name: string;
  avatarColor: string;
}

<<<<<<< HEAD
=======
/** Volume di una serie di fumetti */
export interface ComicVolume {
  volumeNumber: number;
  title?: string;
  isbn13?: string;
  isbn10?: string;
  coverUrl?: string;
  pageCount?: number;
  publishDate?: string;
}

>>>>>>> master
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
<<<<<<< HEAD
=======
  
  // Campi per gestire serie di fumetti (manga, comics, manhwa, ecc.)
  type?: 'book' | 'comic';           // default: 'book'
  seriesTitle?: string;               // nome della serie, es: "One Piece"
  volumeNumber?: number;              // numero del volume (per ricerca/singoli)
  volumes?: ComicVolume[];            // array volumi posseduti (solo per serie aggregate)
  totalVolumes?: number;              // numero totale volumi nella serie (se noto)
  seriesStatus?: 'in_corso' | 'concluso' | 'concluso_non_acquistato' | 'volume_singolo'; // visibile solo nel dettaglio
>>>>>>> master
}

export interface WishlistBook extends Book {
  priority?: 'alta' | 'media' | 'bassa';
  notes?: string;
}

<<<<<<< HEAD
=======
/** Voce del catalogo generi/editori, gestibile da Alessio */
export interface CatalogItem {
  id: string;
  name: string;
}

>>>>>>> master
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
<<<<<<< HEAD
=======
  volumesRead?: number;       // per fumetti: numero di volumi letti
  totalVolumes?: number;      // per fumetti: volumi totali nella serie
>>>>>>> master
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
<<<<<<< HEAD
=======

/** Stato lettura di un singolo membro per un libro del Bookclub */
export type BookclubMemberStatus = 'in_lettura' | 'completato' | 'abbandonato' | 'non_iniziato';

/** Voti di un singolo membro per un libro del Bookclub */
export interface BookclubMemberVote {
  userId: string;
  status: BookclubMemberStatus;
  ratings?: Record<string, number>; // chiave = categoria voto, valore = voto 1-5
  completedDate?: Timestamp;
}

/** Entry di un libro nel Bookclub */
export interface BookclubEntry {
  id: string;
  bookId: string;
  bookTitle: string;
  bookAuthors: string[];
  bookCoverUrl?: string;
  chosenBy: string;           // userId di chi ha scelto il libro
  startDate?: Timestamp;
  endDate?: Timestamp;
  memberVotes: BookclubMemberVote[];
  ratingSchemaVersion?: 2;
  addedAt: Timestamp;
  updatedAt: Timestamp;
}
>>>>>>> master
