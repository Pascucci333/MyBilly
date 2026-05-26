import { useState } from 'react';
import { useWishlist } from '../../hooks/useWishlist';
import { useUserStore } from '../../stores/userStore';
import { BookCard } from '../books/BookCard';
import { BookCardSkeleton } from '../ui/Skeleton';
import { BookForm } from '../books/BookForm';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { toast } from '../ui/Toast';
import { USERS, PRIORITY_LABELS, PRIORITY_COLORS } from '../../utils/constants';
import type { WishlistBook, Book } from '../../types';
import { Plus, Trash2 } from 'lucide-react';

export function WishlistView() {
  const currentUser = useUserStore((s) => s.currentUser);
  const [viewUserId, setViewUserId] = useState(currentUser?.id ?? 'giulia');
  const { books, loading, addBook, deleteBook } = useWishlist(viewUserId);
  const [showAdd, setShowAdd] = useState(false);
  const [selectedBook, setSelectedBook] = useState<WishlistBook | null>(null);
  const [showConfirmDelete, setShowConfirmDelete] = useState<string | null>(null);

  const isOwnWishlist = currentUser?.id === viewUserId;

  const handleAdd = async (data: Omit<Book, 'id' | 'addedAt' | 'updatedAt' | 'addedBy'>) => {
    await addBook({ ...data, addedBy: currentUser!.id, priority: 'media' });
    toast('Libro aggiunto alla wishlist!');
    setShowAdd(false);
  };

  const handleDelete = async (id: string) => {
    await deleteBook(id);
    toast('Libro rimosso dalla wishlist');
    setShowConfirmDelete(null);
    setSelectedBook(null);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          {USERS.map((u) => (
            <button
              key={u.id}
              onClick={() => setViewUserId(u.id)}
              className={`flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                viewUserId === u.id
                  ? 'bg-forest text-white shadow-sm'
                  : 'bg-foreground/5 text-foreground/60 hover:bg-foreground/10'
              }`}
            >
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] text-white font-bold"
                style={{ backgroundColor: u.avatarColor }}
              >
                {u.name[0]}
              </div>
              {u.name}
            </button>
          ))}
        </div>
        {isOwnWishlist && (
          <Button onClick={() => setShowAdd(true)} size="sm">
            <Plus size={16} /> Aggiungi
          </Button>
        )}
      </div>

      {loading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <BookCardSkeleton key={i} />
          ))}
        </div>
      ) : books.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-4xl mb-4">💫</p>
          <p className="text-foreground/60 font-medium">Wishlist vuota</p>
          <p className="text-foreground/40 text-sm mt-1">
            {isOwnWishlist ? 'Aggiungi i libri che desideri!' : `${USERS.find(u => u.id === viewUserId)?.name} non ha ancora aggiunto libri.`}
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {books.map((book) => (
            <div key={book.id} className="relative">
              <BookCard book={book} onClick={() => setSelectedBook(book)} />
              {book.priority && (
                <Badge className={`absolute top-2 left-2 ${PRIORITY_COLORS[book.priority]}`}>
                  {PRIORITY_LABELS[book.priority]}
                </Badge>
              )}
            </div>
          ))}
        </div>
      )}

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Aggiungi alla Wishlist">
        <BookForm
          onSubmit={handleAdd}
          onCancel={() => setShowAdd(false)}
          submitLabel="Aggiungi alla Wishlist"
        />
      </Modal>

      <Modal open={!!selectedBook} onClose={() => setSelectedBook(null)} title={selectedBook?.title}>
        {selectedBook && (
          <div className="space-y-4">
            <div className="flex gap-4">
              {selectedBook.coverUrl && (
                <img src={selectedBook.coverUrl} alt="" className="w-20 h-28 object-cover rounded-lg" />
              )}
              <div>
                <p className="text-sm text-foreground/60">{selectedBook.authors?.join(', ')}</p>
                {selectedBook.priority && (
                  <Badge className={`mt-2 ${PRIORITY_COLORS[selectedBook.priority]}`}>
                    Priorità: {PRIORITY_LABELS[selectedBook.priority]}
                  </Badge>
                )}
                {selectedBook.notes && (
                  <p className="text-sm text-foreground/70 mt-2">{selectedBook.notes}</p>
                )}
              </div>
            </div>
            {isOwnWishlist && (
              <Button variant="danger" size="sm" onClick={() => setShowConfirmDelete(selectedBook.id)}>
                <Trash2 size={14} /> Rimuovi
              </Button>
            )}
          </div>
        )}
      </Modal>

      <Modal open={!!showConfirmDelete} onClose={() => setShowConfirmDelete(null)} title="Conferma eliminazione">
        <p className="text-sm text-foreground/70 mb-4">Sei sicuro di voler rimuovere questo libro dalla wishlist?</p>
        <div className="flex gap-3 justify-end">
          <Button variant="ghost" size="sm" onClick={() => setShowConfirmDelete(null)}>Annulla</Button>
          <Button variant="danger" size="sm" onClick={() => showConfirmDelete && handleDelete(showConfirmDelete)}>Elimina</Button>
        </div>
      </Modal>
    </div>
  );
}
