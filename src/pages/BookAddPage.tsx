import { useNavigate } from 'react-router-dom';
import { BookForm } from '../components/books/BookForm';
import { useBooks } from '../hooks/useBooks';
import { useUserStore } from '../stores/userStore';
import { toast } from '../components/ui/Toast';
import type { Book } from '../types';

export default function BookAddPage() {
  const navigate = useNavigate();
  const { addBook } = useBooks();
  const currentUser = useUserStore((s) => s.currentUser);

  const handleSubmit = async (data: Omit<Book, 'id' | 'addedAt' | 'updatedAt' | 'addedBy'>) => {
    await addBook({ ...data, addedBy: currentUser!.id });
    toast('Libro aggiunto alla libreria!');
    navigate('/');
  };

  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="font-display text-2xl font-bold text-foreground mb-6">Aggiungi libro</h2>
      <BookForm onSubmit={handleSubmit} onCancel={() => navigate('/')} submitLabel="Aggiungi alla libreria" />
    </div>
  );
}
