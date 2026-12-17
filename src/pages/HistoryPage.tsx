<<<<<<< HEAD
import { useState } from 'react';
=======
import { useState, useMemo } from 'react';
>>>>>>> master
import { useReadingHistory } from '../hooks/useReadingHistory';
import { useBooks } from '../hooks/useBooks';
import { useUserStore } from '../stores/userStore';
import { HistoryList } from '../components/history/HistoryList';
import { ReadingEntryForm } from '../components/history/ReadingEntryForm';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
<<<<<<< HEAD
=======
import { FilterBar } from '../components/ui/FilterBar';
import { Pagination } from '../components/ui/Pagination';
>>>>>>> master
import { toast } from '../components/ui/Toast';
import type { ReadingEntry } from '../types';
import { Plus, Trash2 } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
<<<<<<< HEAD
import { STATUS_LABELS, STATUS_COLORS } from '../utils/constants';

export default function HistoryPage() {
  const currentUser = useUserStore((s) => s.currentUser);
  const { entries, loading, addEntry, updateEntry, deleteEntry } = useReadingHistory(currentUser?.id);
  const { books } = useBooks();
=======
import { STATUS_LABELS, STATUS_COLORS, USERS } from '../utils/constants';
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

export default function HistoryPage() {
  const currentUser = useUserStore((s) => s.currentUser);
  const [viewUserId, setViewUserId] = useState(currentUser?.id ?? 'giulia');
  const { entries, loading, addEntry, updateEntry, deleteEntry } = useReadingHistory(viewUserId);
  const { books } = useBooks(currentUser?.id);
>>>>>>> master
  const [showAdd, setShowAdd] = useState(false);
  const [editEntry, setEditEntry] = useState<ReadingEntry | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

<<<<<<< HEAD
=======
  // Filters
  const [filterType, setFilterType] = useState('');
  const [filterGenre, setFilterGenre] = useState('');
  const [filterPublisher, setFilterPublisher] = useState('');
  const [filterDateFrom, setFilterDateFrom] = useState('');
  const [filterDateTo, setFilterDateTo] = useState('');

  const isOwnHistory = currentUser?.id === viewUserId;
  const trackedBookIds = new Set(entries.map((e) => e.bookId));
  const availableBooks = books.filter((b) => !trackedBookIds.has(b.id));

  // Map bookId → Book for filtering by genre/publisher/type
  const bookMap = useMemo(() => {
    const map = new Map<string, typeof books[0]>();
    books.forEach((b) => map.set(b.id, b));
    return map;
  }, [books]);

  // Extract unique genres and publishers from the history entries' books (normalized)
  const genreOptions = useMemo(() => {
    const genres = new Map<string, number>();
    entries.forEach((e) => {
      const book = bookMap.get(e.bookId);
      book?.subjects?.forEach((s) => {
        const g = normalizeGenre(s);
        if (g) genres.set(g, (genres.get(g) ?? 0) + 1);
      });
    });
    return [...genres.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 30)
      .map(([g, count]) => ({ value: g, label: g, count }));
  }, [entries, bookMap]);

  const publisherOptions = useMemo(() => {
    const pubs = new Map<string, number>();
    entries.forEach((e) => {
      const book = bookMap.get(e.bookId);
      if (book?.publisher) {
        const p = normalizePublisherName(book.publisher);
        pubs.set(p, (pubs.get(p) ?? 0) + 1);
      }
    });
    return [...pubs.entries()]
      .sort((a, b) => b[1] - a[1])
      .slice(0, 30)
      .map(([p, count]) => ({ value: p, label: p, count }));
  }, [entries, bookMap]);

  // Filtered entries
  const filteredEntries = useMemo(() => {
    let result = entries;

    if (filterType) {
      result = result.filter((e) => {
        const book = bookMap.get(e.bookId);
        return (book?.type ?? 'book') === filterType;
      });
    }

    if (filterGenre) {
      result = result.filter((e) => {
        const book = bookMap.get(e.bookId);
        return book?.subjects?.some((s) => normalizeGenre(s) === filterGenre);
      });
    }

    if (filterPublisher) {
      result = result.filter((e) => {
        const book = bookMap.get(e.bookId);
        return book?.publisher && normalizePublisherName(book.publisher) === filterPublisher;
      });
    }

    if (filterDateFrom) {
      const from = new Date(filterDateFrom).getTime() / 1000;
      result = result.filter((e) => {
        const d = e.startDate?.seconds ?? e.endDate?.seconds;
        return d && d >= from;
      });
    }

    if (filterDateTo) {
      const to = new Date(filterDateTo).getTime() / 1000 + 86400; // end of day
      result = result.filter((e) => {
        const d = e.endDate?.seconds ?? e.startDate?.seconds;
        return d && d <= to;
      });
    }

    return result;
  }, [entries, bookMap, filterType, filterGenre, filterPublisher, filterDateFrom, filterDateTo]);

  const hasActiveFilters = !!(filterType || filterGenre || filterPublisher || filterDateFrom || filterDateTo);
  const resetFilters = () => { setFilterType(''); setFilterGenre(''); setFilterPublisher(''); setFilterDateFrom(''); setFilterDateTo(''); };

  const pagination = usePagination(filteredEntries, {
    pageSize: 25,
    resetDeps: [filterType, filterGenre, filterPublisher, filterDateFrom, filterDateTo, viewUserId],
  });

>>>>>>> master
  const handleAdd = async (data: Omit<ReadingEntry, 'id' | 'updatedAt'>) => {
    await addEntry(data);
    toast('Lettura aggiunta!');
    setShowAdd(false);
  };

  const handleUpdate = async (data: Omit<ReadingEntry, 'id' | 'updatedAt'>) => {
    if (!editEntry) return;
    await updateEntry(editEntry.id, data);
    toast('Lettura aggiornata!');
    setEditEntry(null);
  };

  const handleDelete = async (id: string) => {
    await deleteEntry(id);
    toast('Lettura eliminata');
    setDeleteConfirm(null);
  };

  const handleEntryClick = (entry: ReadingEntry) => {
    setEditEntry(entry);
  };

  return (
    <div>
<<<<<<< HEAD
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display text-2xl font-bold text-foreground">Cronologia letture</h2>
        <Button onClick={() => setShowAdd(true)} size="sm">
          <Plus size={16} /> Nuova lettura
        </Button>
      </div>

      <HistoryList entries={entries} loading={loading} onEntryClick={handleEntryClick} />

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Nuova lettura">
        <ReadingEntryForm books={books} onSubmit={handleAdd} onCancel={() => setShowAdd(false)} />
=======
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-6">
        <div className="flex items-center gap-2 flex-wrap">
          {USERS.map((u) => (
            <button
              key={u.id}
              onClick={() => setViewUserId(u.id)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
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
              <span className="hidden sm:inline">{u.name}</span>
            </button>
          ))}
        </div>
        {isOwnHistory && (
          <Button onClick={() => setShowAdd(true)} size="sm">
            <Plus size={16} /> Nuova lettura
          </Button>
        )}
      </div>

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
          hasActiveFilters={hasActiveFilters}
          onResetAll={resetFilters}
        >
          {/* Date range - exclusive to history */}
          <div className="flex flex-col gap-1 w-full sm:w-auto">
            <label className="text-[11px] font-medium text-foreground/50 uppercase tracking-wide">Dal</label>
            <input
              type="date"
              value={filterDateFrom}
              onChange={(e) => setFilterDateFrom(e.target.value)}
              className={`px-3 py-2 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-forest/30 w-full sm:w-auto ${
                filterDateFrom ? 'border-forest/30 bg-forest/5 text-forest font-medium' : 'border-foreground/10 bg-background text-foreground/70'
              }`}
            />
          </div>
          <div className="flex flex-col gap-1 w-full sm:w-auto">
            <label className="text-[11px] font-medium text-foreground/50 uppercase tracking-wide">Al</label>
            <input
              type="date"
              value={filterDateTo}
              onChange={(e) => setFilterDateTo(e.target.value)}
              className={`px-3 py-2 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-forest/30 w-full sm:w-auto ${
                filterDateTo ? 'border-forest/30 bg-forest/5 text-forest font-medium' : 'border-foreground/10 bg-background text-foreground/70'
              }`}
            />
          </div>
        </FilterBar>
      </div>

      <HistoryList entries={pagination.paginatedItems} loading={loading} onEntryClick={isOwnHistory ? handleEntryClick : undefined} />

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

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Nuova lettura">
        <ReadingEntryForm books={availableBooks} onSubmit={handleAdd} onCancel={() => setShowAdd(false)} />
>>>>>>> master
      </Modal>

      <Modal open={!!editEntry} onClose={() => setEditEntry(null)} title="Modifica lettura">
        {editEntry && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 pb-3 border-b border-foreground/5">
              {editEntry.bookCoverUrl && (
                <img src={editEntry.bookCoverUrl} alt="" className="w-10 h-14 rounded object-cover" />
              )}
              <div>
                <p className="font-medium text-sm">{editEntry.bookTitle}</p>
                <Badge className={STATUS_COLORS[editEntry.status]}>
                  {STATUS_LABELS[editEntry.status]}
                </Badge>
              </div>
            </div>
            <ReadingEntryForm
              books={books}
              initialData={editEntry}
              onSubmit={handleUpdate}
              onCancel={() => setEditEntry(null)}
            />
            <div className="pt-2 border-t border-foreground/5">
              <Button
                variant="danger"
                size="sm"
                onClick={() => {
                  setEditEntry(null);
                  setDeleteConfirm(editEntry.id);
                }}
              >
                <Trash2 size={14} /> Elimina lettura
              </Button>
            </div>
          </div>
        )}
      </Modal>

      <Modal open={!!deleteConfirm} onClose={() => setDeleteConfirm(null)} title="Conferma eliminazione">
        <p className="text-sm text-foreground/70 mb-4">Sei sicuro di voler eliminare questa lettura?</p>
        <div className="flex gap-3 justify-end">
          <Button variant="ghost" size="sm" onClick={() => setDeleteConfirm(null)}>Annulla</Button>
          <Button variant="danger" size="sm" onClick={() => deleteConfirm && handleDelete(deleteConfirm)}>Elimina</Button>
        </div>
      </Modal>
    </div>
  );
}
