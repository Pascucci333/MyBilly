import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooks } from '../hooks/useBooks';
import { useUiStore } from '../stores/uiStore';
import { BookGrid } from '../components/books/BookGrid';
import { BookDetail } from '../components/books/BookDetail';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { toast } from '../components/ui/Toast';
import type { Book } from '../types';
import { Plus, Search } from 'lucide-react';

export default function LibraryPage() {
  const { books, loading, deleteBook } = useBooks();
  const { sortOption, setSortOption } = useUiStore();
  const navigate = useNavigate();
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

  const filteredBooks = useMemo(() => {
    let result = books;

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.authors?.some((a) => a.toLowerCase().includes(q)) ||
          b.language?.toLowerCase().includes(q)
      );
    }

    result = [...result].sort((a, b) => {
      switch (sortOption) {
        case 'title':
          return a.title.localeCompare(b.title, 'it');
        case 'author':
          return (a.authors?.[0] ?? '').localeCompare(b.authors?.[0] ?? '', 'it');
        case 'addedAt':
        default:
          return (b.addedAt?.seconds ?? 0) - (a.addedAt?.seconds ?? 0);
      }
    });

    return result;
  }, [books, searchQuery, sortOption]);

  const handleDelete = async () => {
    if (!selectedBook) return;
    await deleteBook(selectedBook.id);
    toast('Libro eliminato');
    setSelectedBook(null);
    setShowDeleteConfirm(false);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display text-2xl font-bold text-foreground">Libreria</h2>
        <Button onClick={() => navigate('/book/add')} size="sm">
          <Plus size={16} /> Aggiungi libro
        </Button>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cerca per titolo, autore, lingua..."
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-foreground/10 bg-surface text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-forest/30"
            aria-label="Cerca nella libreria"
          />
        </div>
        <div className="flex gap-2">
          <select
            value={sortOption}
            onChange={(e) => setSortOption(e.target.value as typeof sortOption)}
            className="px-3 py-2 rounded-xl border border-foreground/10 bg-surface text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-forest/30"
            aria-label="Ordina per"
          >
            <option value="addedAt">Più recenti</option>
            <option value="title">Titolo</option>
            <option value="author">Autore</option>
          </select>
        </div>
      </div>

      <BookGrid books={filteredBooks} loading={loading} onBookClick={setSelectedBook} />

      <Modal open={!!selectedBook} onClose={() => setSelectedBook(null)}>
        {selectedBook && (
          <BookDetail
            book={selectedBook}
            onEdit={() => {
              navigate(`/book/${selectedBook.id}/edit`);
              setSelectedBook(null);
            }}
            onDelete={() => setShowDeleteConfirm(true)}
            onClose={() => setSelectedBook(null)}
          />
        )}
      </Modal>

      <Modal open={showDeleteConfirm} onClose={() => setShowDeleteConfirm(false)} title="Conferma eliminazione">
        <p className="text-sm text-foreground/70 mb-4">
          Sei sicuro di voler eliminare <strong>{selectedBook?.title}</strong> dalla libreria?
        </p>
        <div className="flex gap-3 justify-end">
          <Button variant="ghost" size="sm" onClick={() => setShowDeleteConfirm(false)}>Annulla</Button>
          <Button variant="danger" size="sm" onClick={handleDelete}>Elimina</Button>
        </div>
      </Modal>
    </div>
  );
}
