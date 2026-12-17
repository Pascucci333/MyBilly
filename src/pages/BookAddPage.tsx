<<<<<<< HEAD
=======
import { useState } from 'react';
>>>>>>> master
import { useNavigate } from 'react-router-dom';
import { BookForm } from '../components/books/BookForm';
import { useBooks } from '../hooks/useBooks';
import { useUserStore } from '../stores/userStore';
import { toast } from '../components/ui/Toast';
<<<<<<< HEAD
=======
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
>>>>>>> master
import type { Book } from '../types';

export default function BookAddPage() {
  const navigate = useNavigate();
<<<<<<< HEAD
  const { addBook } = useBooks();
  const currentUser = useUserStore((s) => s.currentUser);

  const handleSubmit = async (data: Omit<Book, 'id' | 'addedAt' | 'updatedAt' | 'addedBy'>) => {
=======
  const { books, addBook } = useBooks();
  const currentUser = useUserStore((s) => s.currentUser);
  const [duplicateWarning, setDuplicateWarning] = useState<{ existing: Book; pending: Omit<Book, 'id' | 'addedAt' | 'updatedAt' | 'addedBy'> } | null>(null);

  const findDuplicate = (data: Omit<Book, 'id' | 'addedAt' | 'updatedAt' | 'addedBy'>): Book | undefined => {
    return books.find((b) => {
      const titleMatch = b.title.toLowerCase().trim() === data.title.toLowerCase().trim()
        || (b.seriesTitle && data.seriesTitle && b.seriesTitle.toLowerCase().trim() === data.seriesTitle.toLowerCase().trim());
      // Title alone is enough to flag as potential duplicate
      return titleMatch;
    });
  };

  const handleSubmit = async (data: Omit<Book, 'id' | 'addedAt' | 'updatedAt' | 'addedBy'>) => {
    const duplicate = findDuplicate(data);
    if (duplicate) {
      setDuplicateWarning({ existing: duplicate, pending: data });
      return;
    }
>>>>>>> master
    await addBook({ ...data, addedBy: currentUser!.id });
    toast('Libro aggiunto alla libreria!');
    navigate('/');
  };

<<<<<<< HEAD
=======
  const confirmAdd = async () => {
    if (!duplicateWarning) return;
    await addBook({ ...duplicateWarning.pending, addedBy: currentUser!.id });
    toast('Libro aggiunto alla libreria!');
    setDuplicateWarning(null);
    navigate('/');
  };

>>>>>>> master
  return (
    <div className="max-w-2xl mx-auto">
      <h2 className="font-display text-2xl font-bold text-foreground mb-6">Aggiungi libro</h2>
      <BookForm onSubmit={handleSubmit} onCancel={() => navigate('/')} submitLabel="Aggiungi alla libreria" />
<<<<<<< HEAD
=======

      <Modal open={!!duplicateWarning} onClose={() => setDuplicateWarning(null)} title="⚠️ Possibile duplicato">
        {duplicateWarning && (
          <div className="space-y-4">
            <p className="text-sm text-foreground/70">
              Un libro con lo stesso titolo e la stessa edizione sembra già presente in libreria:
            </p>
            <div className="flex items-center gap-3 p-3 rounded-xl bg-foreground/5 border border-foreground/10">
              {duplicateWarning.existing.coverUrl && (
                <img src={duplicateWarning.existing.coverUrl} alt="" className="w-10 h-14 rounded object-cover" />
              )}
              <div>
                <p className="font-medium text-sm text-foreground">{duplicateWarning.existing.seriesTitle ?? duplicateWarning.existing.title}</p>
                <p className="text-xs text-foreground/50">{duplicateWarning.existing.authors?.join(', ')}</p>
                {duplicateWarning.existing.publisher && (
                  <p className="text-xs text-foreground/40 mt-0.5">{duplicateWarning.existing.publisher}</p>
                )}
              </div>
            </div>
            <p className="text-sm text-foreground/60">Vuoi aggiungerlo comunque?</p>
            <div className="flex gap-3 justify-end">
              <Button variant="ghost" size="sm" onClick={() => setDuplicateWarning(null)}>Annulla</Button>
              <Button size="sm" onClick={confirmAdd}>Aggiungi comunque</Button>
            </div>
          </div>
        )}
      </Modal>
>>>>>>> master
    </div>
  );
}
