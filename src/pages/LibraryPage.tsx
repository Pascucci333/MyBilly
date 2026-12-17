import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooks } from '../hooks/useBooks';
import { useUiStore } from '../stores/uiStore';
<<<<<<< HEAD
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
=======
import { useUserStore } from '../stores/userStore';
import { BookGrid } from '../components/books/BookGrid';
import { BookDetail } from '../components/books/BookDetail';
import { SeriesDetailModal } from '../components/books/SeriesDetailModal';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { FilterBar } from '../components/ui/FilterBar';
import { Pagination } from '../components/ui/Pagination';
import { toast } from '../components/ui/Toast';
import type { Book } from '../types';
import { Plus, Search, LayoutGrid, List } from 'lucide-react';
import { GENRE_NORMALIZATION, PUBLISHER_NORMALIZATION, GENRES, PUBLISHERS } from '../utils/genrePublisherData';
import { usePagination } from '../hooks/usePagination';

function normalizeGenre(raw: string): string {
  const lower = raw.trim().toLowerCase();
  if (GENRE_NORMALIZATION[lower]) return GENRE_NORMALIZATION[lower];
  const match = GENRES.find((g) => g.toLowerCase() === lower);
  return match ?? raw.trim();
}

function normalizePublisherName(raw: string): string {
  const lower = raw.trim().toLowerCase();
  if (PUBLISHER_NORMALIZATION[lower]) return PUBLISHER_NORMALIZATION[lower];
  const match = PUBLISHERS.find((p) => p.toLowerCase() === lower);
  return match ?? raw.trim();
}

export default function LibraryPage() {
  const currentUser = useUserStore((s) => s.currentUser);
  const { books, loading, deleteBook } = useBooks(currentUser?.id);
  const { sortOption, setSortOption, viewMode, setViewMode } = useUiStore();
>>>>>>> master
  const navigate = useNavigate();
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
<<<<<<< HEAD
=======
  const [filterType, setFilterType] = useState('');
  const [filterGenre, setFilterGenre] = useState('');
  const [filterPublisher, setFilterPublisher] = useState('');

  // Determina se il libro selezionato è una serie
  const isSeries = selectedBook?.type === 'comic' && selectedBook?.volumes && selectedBook.volumes.length > 0;

  // Extract unique genres and publishers for filter options (normalized)
  const genreOptions = useMemo(() => {
    const genres = new Map<string, number>();
    books.forEach((b) => b.subjects?.forEach((s) => {
      const g = normalizeGenre(s);
      if (g) genres.set(g, (genres.get(g) ?? 0) + 1);
    }));
    return [...genres.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 30)
      .map(([g, count]) => ({ value: g, label: g, count }));
  }, [books]);

  const publisherOptions = useMemo(() => {
    const pubs = new Map<string, number>();
    books.forEach((b) => {
      if (b.publisher) {
        const p = normalizePublisherName(b.publisher);
        pubs.set(p, (pubs.get(p) ?? 0) + 1);
      }
    });
    return [...pubs.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 30)
      .map(([p, count]) => ({ value: p, label: p, count }));
  }, [books]);
>>>>>>> master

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

<<<<<<< HEAD
=======
    if (filterType) {
      result = result.filter((b) => (b.type ?? 'book') === filterType);
    }

    if (filterGenre) {
      result = result.filter((b) => b.subjects?.some((s) => normalizeGenre(s) === filterGenre));
    }

    if (filterPublisher) {
      result = result.filter((b) => b.publisher && normalizePublisherName(b.publisher) === filterPublisher);
    }

>>>>>>> master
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
<<<<<<< HEAD
  }, [books, searchQuery, sortOption]);
=======
  }, [books, searchQuery, sortOption, filterType, filterGenre, filterPublisher]);
>>>>>>> master

  const handleDelete = async () => {
    if (!selectedBook) return;
    await deleteBook(selectedBook.id);
    toast('Libro eliminato');
    setSelectedBook(null);
    setShowDeleteConfirm(false);
  };

<<<<<<< HEAD
=======
  const pagination = usePagination(filteredBooks, {
    pageSize: 24,
    resetDeps: [searchQuery, filterType, filterGenre, filterPublisher, sortOption, viewMode],
  });

>>>>>>> master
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
<<<<<<< HEAD
=======
          <div className="flex rounded-xl border border-foreground/10 overflow-hidden">
            <button
              onClick={() => setViewMode('list')}
              className={`p-2.5 transition-colors ${
                viewMode === 'list'
                  ? 'bg-forest text-white'
                  : 'bg-surface text-foreground/50 hover:text-foreground/70'
              }`}
              aria-label="Vista lista"
            >
              <List size={16} />
            </button>
            <button
              onClick={() => setViewMode('grid')}
              className={`p-2.5 transition-colors ${
                viewMode === 'grid'
                  ? 'bg-forest text-white'
                  : 'bg-surface text-foreground/50 hover:text-foreground/70'
              }`}
              aria-label="Vista griglia"
            >
              <LayoutGrid size={16} />
            </button>
          </div>
>>>>>>> master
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

<<<<<<< HEAD
      <BookGrid books={filteredBooks} loading={loading} onBookClick={setSelectedBook} />

      <Modal open={!!selectedBook} onClose={() => setSelectedBook(null)}>
        {selectedBook && (
=======
      <div className="mb-6">
        <FilterBar
          filters={[
            {
              id: 'type',
              label: 'Tipo',
              options: [
                { value: 'book', label: 'Libro' },
                { value: 'comic', label: 'Fumetto' },
              ],
              value: filterType,
              onChange: setFilterType,
            },
            {
              id: 'genre',
              label: 'Genere',
              options: genreOptions,
              value: filterGenre,
              onChange: setFilterGenre,
            },
            {
              id: 'publisher',
              label: 'Editore',
              options: publisherOptions,
              value: filterPublisher,
              onChange: setFilterPublisher,
            },
          ]}
          hasActiveFilters={!!(filterType || filterGenre || filterPublisher)}
          onResetAll={() => { setFilterType(''); setFilterGenre(''); setFilterPublisher(''); }}
        />
      </div>

      <BookGrid books={pagination.paginatedItems} loading={loading} onBookClick={setSelectedBook} viewMode={viewMode} />

      {!loading && (
        <Pagination
          page={pagination.page}
          totalPages={pagination.totalPages}
          totalItems={pagination.totalItems}
          startIndex={pagination.startIndex}
          endIndex={pagination.endIndex}
          onPageChange={pagination.setPage}
        />
      )}

      {/* Modale dettaglio serie (per fumetti con volumi) */}
      {selectedBook && isSeries && (
        <SeriesDetailModal
          series={selectedBook}
          onClose={() => setSelectedBook(null)}
          onEdit={() => {
            navigate(`/book/${selectedBook.id}/edit`);
            setSelectedBook(null);
          }}
          onDelete={() => setShowDeleteConfirm(true)}
        />
      )}

      {/* Modale dettaglio libro (per libri singoli) */}
      <Modal open={!!selectedBook && !isSeries} onClose={() => setSelectedBook(null)}>
        {selectedBook && !isSeries && (
>>>>>>> master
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
