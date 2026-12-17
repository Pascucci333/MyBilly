<<<<<<< HEAD
import type { Book } from '../../types';
import { BookCard } from './BookCard';
=======
import type { Book, ViewMode } from '../../types';
import { BookCard } from './BookCard';
import { BookListItem } from './BookListItem';
>>>>>>> master
import { BookCardSkeleton } from '../ui/Skeleton';

interface BookGridProps {
  books: Book[];
  loading?: boolean;
  onBookClick: (book: Book) => void;
<<<<<<< HEAD
}

export function BookGrid({ books, loading, onBookClick }: BookGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
=======
  viewMode?: ViewMode;
}

export function BookGrid({ books, loading, onBookClick, viewMode = 'list' }: BookGridProps) {
  if (loading) {
    return (
      <div className={viewMode === 'grid'
        ? "grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
        : "flex flex-col gap-2"
      }>
>>>>>>> master
        {Array.from({ length: 8 }).map((_, i) => (
          <BookCardSkeleton key={i} />
        ))}
      </div>
    );
  }

  if (books.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-4xl mb-4">📚</p>
        <p className="text-foreground/60 font-medium">Nessun libro trovato</p>
        <p className="text-foreground/40 text-sm mt-1">Aggiungi il primo libro alla libreria!</p>
      </div>
    );
  }

<<<<<<< HEAD
=======
  if (viewMode === 'list') {
    return (
      <div className="flex flex-col gap-2">
        {books.map((book) => (
          <BookListItem key={book.id} book={book} onClick={() => onBookClick(book)} />
        ))}
      </div>
    );
  }

>>>>>>> master
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {books.map((book) => (
        <BookCard key={book.id} book={book} onClick={() => onBookClick(book)} />
      ))}
    </div>
  );
}
