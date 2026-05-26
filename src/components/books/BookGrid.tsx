import type { Book } from '../../types';
import { BookCard } from './BookCard';
import { BookCardSkeleton } from '../ui/Skeleton';

interface BookGridProps {
  books: Book[];
  loading?: boolean;
  onBookClick: (book: Book) => void;
}

export function BookGrid({ books, loading, onBookClick }: BookGridProps) {
  if (loading) {
    return (
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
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

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
      {books.map((book) => (
        <BookCard key={book.id} book={book} onClick={() => onBookClick(book)} />
      ))}
    </div>
  );
}
