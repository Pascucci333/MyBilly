import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { BookForm } from '../components/books/BookForm';
import { useBooks } from '../hooks/useBooks';
import { toast } from '../components/ui/Toast';
import { Skeleton } from '../components/ui/Skeleton';
import type { Book } from '../types';
import * as bookService from '../services/bookService';

export default function BookEditPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { updateBook } = useBooks();
  const [book, setBook] = useState<Book | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    bookService.getBook(id).then((b) => {
      setBook(b);
      setLoading(false);
    });
  }, [id]);

  if (loading) {
    return (
      <div className="max-w-2xl mx-auto space-y-4">
        <Skeleton className="h-8 w-48" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  if (!book) {
    return (
      <div className="text-center py-16">
        <p className="text-foreground/60">Libro non trovato</p>
      </div>
    );
  }

  const handleSubmit = async (data: Omit<Book, 'id' | 'addedAt' | 'updatedAt' | 'addedBy'>) => {
    await updateBook(book.id, data);
    toast('Libro aggiornato!');
    navigate('/');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="font-display text-2xl font-bold text-foreground mb-6">Modifica libro</h2>
      <BookForm
        initialData={book}
        onSubmit={handleSubmit}
        onCancel={() => navigate('/')}
        submitLabel="Salva modifiche"
      />
    </div>
  );
}
