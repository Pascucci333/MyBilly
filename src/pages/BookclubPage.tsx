import { useState, useEffect, useMemo } from 'react';
import { useBookclub } from '../hooks/useBookclub';
import { useUserStore } from '../stores/userStore';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { Dropdown } from '../components/ui/Dropdown';
import { SearchableDropdown } from '../components/ui/SearchableDropdown';
import { toast } from '../components/ui/Toast';
import { BOOKCLUB_RATING_CATEGORIES, USERS } from '../utils/constants';
import { Plus, Trash2, Users, Filter, Calendar, Star, Check } from 'lucide-react';
import { Timestamp } from 'firebase/firestore';
import * as bookService from '../services/bookService';
import type { Book, BookclubEntry, BookclubMemberVote, BookclubMemberStatus } from '../types';

function timestampToDateInput(ts?: Timestamp): string {
  if (!ts) return '';
  const d = ts.toDate();
  return d.toISOString().slice(0, 10);
}

function getUserAvgRating(ratings?: Record<string, number>): number | null {
  if (!ratings) return null;
  const values = BOOKCLUB_RATING_CATEGORIES
    .map((c) => ratings[c.key])
    .filter((v): v is number => v != null && v > 0);
  if (values.length === 0) return null;
  return values.reduce((a, b) => a + b, 0) / values.length;
}

function getBookAvgRating(memberVotes: BookclubMemberVote[]): number | null {
  const avgs = memberVotes.map((v) => getUserAvgRating(v.ratings)).filter((v): v is number => v !== null);
  if (avgs.length === 0) return null;
  return avgs.reduce((a, b) => a + b, 0) / avgs.length;
}

/** Compact half-star control; 0 is the persisted "not rated" sentinel. */
function RatingInput({ value, onChange }: { value?: number; onChange: (v: number) => void }) {
  const [hovered, setHovered] = useState<number | null>(null);
  const display = hovered ?? value ?? 0;
  const isUnrated = value == null || value === 0;

  return (
    <div
      className="grid grid-cols-[2.75rem_minmax(0,1fr)_5.5rem] items-center gap-1.5 w-full sm:w-[19.25rem] touch-manipulation"
      onMouseLeave={() => setHovered(null)}
      role="group"
      aria-label="Valutazione da 0 a 5 stelle"
    >
      <button
        type="button"
        aria-label="Nessun voto"
        title="Nessun voto"
        aria-pressed={isUnrated}
        onMouseEnter={() => setHovered(0)}
        onClick={() => onChange(0)}
        className={`w-11 h-11 rounded-xl border text-xl font-medium leading-none transition-colors active:scale-95 ${
          isUnrated
            ? 'border-forest/30 bg-forest text-white'
            : 'border-foreground/10 bg-surface text-foreground/55 hover:border-forest/25 hover:text-forest'
        }`}
      >
        ×
      </button>
      <div className="grid grid-cols-5 items-center gap-0.5 min-w-0">
        {[1, 2, 3, 4, 5].map((n) => {
          const isFull = display >= n;
          const isHalf = !isFull && display >= n - 0.5;
          return (
            <div key={n} className="relative h-11 cursor-pointer min-w-0">
              <button
                type="button"
                aria-label={`${n - 0.5} stelle`}
                aria-pressed={value === n - 0.5}
                className="absolute left-0 top-0 w-1/2 h-full z-10 rounded-l-md focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                onMouseEnter={() => setHovered(n - 0.5)}
                onFocus={() => setHovered(n - 0.5)}
                onBlur={() => setHovered(null)}
                onClick={() => onChange(n - 0.5)}
              />
              <button
                type="button"
                aria-label={`${n} stelle`}
                aria-pressed={value === n}
                className="absolute right-0 top-0 w-1/2 h-full z-10 rounded-r-md focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                onMouseEnter={() => setHovered(n)}
                onFocus={() => setHovered(n)}
                onBlur={() => setHovered(null)}
                onClick={() => onChange(n)}
              />
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                {isFull ? (
                  <Star size={28} className="fill-gold text-gold" />
                ) : isHalf ? (
                  <>
                    <Star size={28} className="fill-none text-foreground/20" />
                    <div className="absolute inset-y-0 left-0 overflow-hidden flex items-center" style={{ width: '50%' }}>
                      <Star size={28} className="fill-gold text-gold max-w-none" />
                    </div>
                  </>
                ) : (
                  <Star size={28} className="fill-none text-foreground/20 transition-colors" />
                )}
              </div>
            </div>
          );
        })}
      </div>
      <span className="w-[5.5rem] text-sm font-bold text-foreground/60 tabular-nums text-right whitespace-nowrap" aria-live="polite">
        {isUnrated ? 'Nessun voto' : `${value!.toLocaleString('it-IT')} / 5`}
      </span>
    </div>
  );
}

const MEMBER_STATUS_OPTIONS = [
  { value: 'non_iniziato', label: 'Non iniziato' },
  { value: 'in_lettura', label: 'In lettura' },
  { value: 'completato', label: 'Completato' },
  { value: 'abbandonato', label: 'Abbandonato' },
];

/** Pill grid to toggle which users participate in a Bookclub read */
function ParticipantPicker({
  selectedIds,
  onToggle,
  onSelectAll,
}: {
  selectedIds: string[];
  onToggle: (userId: string) => void;
  onSelectAll: () => void;
}) {
  const allSelected = selectedIds.length === USERS.length;

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <span className="text-xs text-foreground/45 tabular-nums">{selectedIds.length}/{USERS.length} selezionati</span>
        <button
          type="button"
          onClick={onSelectAll}
          disabled={allSelected}
          className="inline-flex min-h-9 items-center gap-1.5 px-3 py-1.5 rounded-lg bg-forest/10 text-forest text-sm font-semibold transition-all hover:bg-forest/15 active:scale-95 disabled:opacity-55 disabled:pointer-events-none"
        >
          <Check size={15} />
          {allSelected ? 'Tutti selezionati' : 'Seleziona tutti'}
        </button>
      </div>
      <div className="grid grid-cols-2 sm:flex sm:flex-wrap gap-2">
        {USERS.map((user) => {
          const active = selectedIds.includes(user.id);
          return (
            <button
              type="button"
              key={user.id}
              onClick={() => onToggle(user.id)}
              aria-pressed={active}
              className={`flex min-h-11 items-center justify-start gap-2 pl-2 pr-3 py-2 rounded-full text-sm font-medium border transition-all active:scale-95 ${
                active ? 'border-transparent text-white shadow-sm' : 'border-foreground/10 bg-surface text-foreground/65 hover:border-foreground/20 hover:bg-foreground/3'
              }`}
              style={active ? { backgroundColor: user.avatarColor } : undefined}
            >
              <span
                className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0"
                style={{ backgroundColor: active ? 'rgba(255,255,255,0.25)' : user.avatarColor }}
              >
                {user.name[0]}
              </span>
              {user.name}
            </button>
          );
        })}
      </div>
    </div>
  );
}

const MEMBER_STATUS_COLORS: Record<string, string> = {
  non_iniziato: 'bg-foreground/10 text-foreground/60',
  in_lettura: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-300',
  completato: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-300',
  abbandonato: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-300',
};

export default function BookclubPage() {
  const currentUser = useUserStore((s) => s.currentUser);
  const { entries, loading, addEntry, updateEntry, updateVote, deleteEntry } = useBookclub();
  const [showAdd, setShowAdd] = useState(false);
  const [selectedEntry, setSelectedEntry] = useState<BookclubEntry | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  const [sharedBooks, setSharedBooks] = useState<Book[]>([]);
  const [filterChosenBy, setFilterChosenBy] = useState('');
  const [editStartDate, setEditStartDate] = useState('');
  const [editEndDate, setEditEndDate] = useState('');

  useEffect(() => {
    bookService.getSharedLibraryBooks().then(setSharedBooks);
  }, []);

  // Keep selectedEntry in sync with entries after optimistic updates
  useEffect(() => {
    if (selectedEntry) {
      const fresh = entries.find((e) => e.id === selectedEntry.id);
      if (fresh && fresh !== selectedEntry) {
        setSelectedEntry(fresh);
      }
    }
  }, [entries, selectedEntry]);

  // Sync date inputs when selectedEntry changes
  useEffect(() => {
    if (selectedEntry) {
      setEditStartDate(timestampToDateInput(selectedEntry.startDate));
      setEditEndDate(timestampToDateInput(selectedEntry.endDate));
    }
  }, [selectedEntry?.id]); // eslint-disable-line react-hooks/exhaustive-deps

  const filteredEntries = useMemo(() => {
    if (!filterChosenBy) return entries;
    return entries.filter((e) => e.chosenBy === filterChosenBy);
  }, [entries, filterChosenBy]);

  // Users actually participating in the selected entry, in roster order
  const participantUsers = useMemo(() => {
    if (!selectedEntry) return [];
    return USERS.filter((u) => selectedEntry.memberVotes.some((v) => v.userId === u.id));
  }, [selectedEntry]);

  // --- Add form state ---
  const [addBookId, setAddBookId] = useState('');
  const [addChosenBy, setAddChosenBy] = useState(currentUser?.id ?? '');
  const [addStartDate, setAddStartDate] = useState('');
  const [addEndDate, setAddEndDate] = useState('');
  const [addParticipants, setAddParticipants] = useState<string[]>([]);

  const toggleAddParticipant = (userId: string) => {
    setAddParticipants((prev) =>
      prev.includes(userId) ? prev.filter((id) => id !== userId) : [...prev, userId]
    );
  };

  const selectAllAddParticipants = () => {
    setAddParticipants(USERS.map((user) => user.id));
  };

  const bookOptions = sharedBooks
    .filter((b) => !entries.some((e) => e.bookId === b.id))
    .map((b) => ({ value: b.id, label: `${b.seriesTitle ?? b.title} — ${b.authors?.[0] ?? ''}` }));

  const userOptions = USERS.map((u) => ({ value: u.id, label: u.name }));

  const handleAdd = async () => {
    const book = sharedBooks.find((b) => b.id === addBookId);
    if (!book || addParticipants.length === 0) return;
    await addEntry({
      bookId: book.id,
      bookTitle: book.seriesTitle ?? book.title,
      bookAuthors: book.authors ?? [],
      bookCoverUrl: book.coverUrl,
      chosenBy: addChosenBy,
      startDate: addStartDate ? Timestamp.fromDate(new Date(addStartDate)) : undefined,
      endDate: addEndDate ? Timestamp.fromDate(new Date(addEndDate)) : undefined,
      memberVotes: addParticipants.map((id) => ({ userId: id, status: 'non_iniziato' as BookclubMemberStatus })),
    });
    toast('Libro aggiunto al Bookclub!');
    setShowAdd(false);
    setAddBookId('');
    setAddStartDate('');
    setAddEndDate('');
    setAddParticipants([]);
  };

  const handleToggleParticipant = async (entryId: string, userId: string) => {
    const entry = entries.find((e) => e.id === entryId);
    if (!entry) return;
    const isParticipant = entry.memberVotes.some((v) => v.userId === userId);
    const updatedVotes = isParticipant
      ? entry.memberVotes.filter((v) => v.userId !== userId)
      : [...entry.memberVotes, { userId, status: 'non_iniziato' as BookclubMemberStatus }];
    await updateEntry(entryId, { memberVotes: updatedVotes });
  };

  const handleSelectAllParticipants = async (entryId: string) => {
    const entry = entries.find((e) => e.id === entryId);
    if (!entry) return;
    const participantIds = new Set(entry.memberVotes.map((vote) => vote.userId));
    const newVotes = USERS
      .filter((user) => !participantIds.has(user.id))
      .map((user) => ({ userId: user.id, status: 'non_iniziato' as BookclubMemberStatus }));
    if (newVotes.length > 0) {
      await updateEntry(entryId, { memberVotes: [...entry.memberVotes, ...newVotes] });
    }
  };

  const handleStatusChange = async (entryId: string, userId: string, newStatus: BookclubMemberStatus) => {
    const entry = entries.find((e) => e.id === entryId);
    if (!entry) return;
    const existingVote = entry.memberVotes.find((v) => v.userId === userId);
    const vote: BookclubMemberVote = {
      ...(existingVote ?? { userId, status: 'non_iniziato' }),
      userId,
      status: newStatus,
      completedDate: newStatus === 'completato' ? Timestamp.now() : undefined,
    };
    await updateVote(entryId, vote);
  };

  const handleDateChange = async (field: 'startDate' | 'endDate', value: string) => {
    if (!selectedEntry) return;
    if (field === 'startDate') setEditStartDate(value);
    else setEditEndDate(value);
    const update: Partial<BookclubEntry> = {
      [field]: value ? Timestamp.fromDate(new Date(value)) : undefined,
    };
    await updateEntry(selectedEntry.id, update);
  };

  const handleRatingChange = async (entryId: string, userId: string, category: string, value: number) => {
    const entry = entries.find((e) => e.id === entryId);
    if (!entry) return;
    const existingVote = entry.memberVotes.find((v) => v.userId === userId);
    const currentRatings = existingVote?.ratings ?? {};
    const vote: BookclubMemberVote = {
      ...(existingVote ?? { userId, status: 'non_iniziato' as BookclubMemberStatus }),
      userId,
      status: existingVote?.status ?? 'non_iniziato',
      ratings: { ...currentRatings, [category]: value },
    };
    await updateVote(entryId, vote);
  };

  const handleDelete = async (id: string) => {
    await deleteEntry(id);
    toast('Libro rimosso dal Bookclub');
    setDeleteConfirm(null);
    setSelectedEntry(null);
  };

  // Stats
  const totalBooks = entries.length;
  const completedByAll = entries.filter((e) =>
    e.memberVotes.length > 0 && e.memberVotes.every((v) => v.status === 'completato' || v.status === 'abbandonato')
  ).length;
  const avgCompletionRate = entries.length > 0
    ? Math.round(
        entries.reduce((acc, e) => {
          if (e.memberVotes.length === 0) return acc;
          const completed = e.memberVotes.filter((v) => v.status === 'completato').length;
          return acc + (completed / e.memberVotes.length) * 100;
        }, 0) / entries.length
      )
    : 0;

  if (loading) {
    return (
      <div className="space-y-4">
        <div className="h-8 w-48 bg-foreground/10 animate-pulse rounded-xl" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 bg-foreground/5 animate-pulse rounded-2xl" />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-7 page-enter">
      {/* Header */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-2xl bg-forest flex items-center justify-center shadow-sm ring-4 ring-forest/10">
            <Users size={20} className="text-white" />
          </div>
          <h2 className="font-display text-2xl font-bold text-foreground">Bookclub</h2>
        </div>
        <Button onClick={() => setShowAdd(true)} size="sm" className="shrink-0">
          <Plus size={16} /> Aggiungi libro
        </Button>
      </div>

      {/* Stats strip */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3">
        <div className="bg-surface rounded-3xl border border-foreground/5 p-4 sm:p-5 text-center hover-lift">
          <p className="text-2xl sm:text-3xl font-bold text-foreground">{totalBooks}</p>
          <p className="text-xs sm:text-sm text-foreground/55 mt-1">Libri totali</p>
        </div>
        <div className="bg-surface rounded-3xl border border-foreground/5 p-4 sm:p-5 text-center hover-lift">
          <p className="text-2xl sm:text-3xl font-bold text-forest">{completedByAll}</p>
          <p className="text-xs sm:text-sm text-foreground/55 mt-1">Conclusi da tutti</p>
        </div>
        <div className="bg-surface rounded-3xl border border-foreground/5 p-4 sm:p-5 text-center hover-lift">
          <p className="text-2xl sm:text-3xl font-bold text-gold">{avgCompletionRate}%</p>
          <p className="text-xs sm:text-sm text-foreground/55 mt-1">% lettura media</p>
        </div>
      </div>

      {/* Filter bar */}
      <div className="flex items-center gap-3">
        <Filter size={14} className="text-foreground/40 flex-shrink-0" />
        <select
          value={filterChosenBy}
          onChange={(e) => setFilterChosenBy(e.target.value)}
          className="px-3 py-2 rounded-xl border border-foreground/10 bg-surface text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-forest/30"
        >
          <option value="">Tutti</option>
          {USERS.map((u) => (
            <option key={u.id} value={u.id}>Scelto da {u.name}</option>
          ))}
        </select>
        {filterChosenBy && (
          <button
            onClick={() => setFilterChosenBy('')}
            className="text-xs text-foreground/50 hover:text-foreground/70 underline"
          >
            Reset
          </button>
        )}
      </div>

      {/* Book list */}
      {filteredEntries.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-4xl mb-4">📖</p>
          <p className="text-foreground/60 font-medium">Nessun libro nel Bookclub</p>
          <p className="text-foreground/40 text-sm mt-1">Aggiungi il primo libro per iniziare!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filteredEntries.map((entry, index) => {
            const chosenByUser = USERS.find((u) => u.id === entry.chosenBy);
            const completedCount = entry.memberVotes.filter((v) => v.status === 'completato').length;
            const bookAvg = getBookAvgRating(entry.memberVotes);

            return (
              <article
                key={entry.id}
                onClick={() => setSelectedEntry(entry)}
                className="stagger-card flex items-center gap-3 sm:gap-4 p-4 sm:p-5 bg-surface rounded-3xl border border-foreground/5 cursor-pointer transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
                style={{ animationDelay: `${Math.min(index, 6) * 45}ms` }}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && setSelectedEntry(entry)}
              >
                {/* Cover */}
                <div className="w-12 h-16 rounded-lg overflow-hidden bg-foreground/5 flex-shrink-0">
                  {entry.bookCoverUrl ? (
                    <img src={entry.bookCoverUrl} alt="" className="w-full h-full object-cover" loading="lazy" />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-lg text-foreground/20">📖</div>
                  )}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-base text-foreground truncate">{entry.bookTitle}</h3>
                  <p className="text-sm text-foreground/55 mt-0.5 truncate">
                    {entry.bookAuthors?.join(', ')}
                  </p>
                  <div className="flex items-center gap-2 mt-1.5">
                    {chosenByUser && (
                      <span className="text-xs text-foreground/45">
                        Scelto da <span className="font-medium" style={{ color: chosenByUser.avatarColor }}>{chosenByUser.name}</span>
                      </span>
                    )}
                  </div>
                </div>

                {/* Status dots */}
                <div className="flex items-center gap-1 flex-shrink-0">
                  {entry.memberVotes.map((vote) => {
                    const user = USERS.find((u) => u.id === vote.userId);
                    const dotColor = vote.status === 'completato'
                      ? 'bg-emerald-500'
                      : vote.status === 'in_lettura'
                      ? 'bg-blue-500'
                      : vote.status === 'abbandonato'
                      ? 'bg-red-400'
                      : 'bg-foreground/20';
                    return (
                      <div
                        key={vote.userId}
                        className={`w-3 h-3 rounded-full ${dotColor}`}
                        title={`${user?.name}: ${vote.status.replace('_', ' ')}`}
                      />
                    );
                  })}
                </div>

                {/* Completion fraction + rating */}
                <div className="flex flex-col items-end gap-0.5 flex-shrink-0">
                  <span className="text-xs text-foreground/40 tabular-nums">
                    {completedCount}/{entry.memberVotes.length}
                  </span>
                  {bookAvg !== null && (
                    <span className="text-[10px] text-gold font-semibold tabular-nums flex items-center gap-0.5">
                      <Star size={10} className="fill-gold text-gold" /> {bookAvg.toFixed(1)}
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}

      {/* Add Modal */}
      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Aggiungi libro al Bookclub">
        <div className="space-y-4">
          <SearchableDropdown
            label="Libro (dalla libreria condivisa) *"
            options={bookOptions}
            value={addBookId}
            onChange={setAddBookId}
            placeholder="Cerca un libro..."
          />
          <Dropdown
            label="Scelto da"
            options={userOptions}
            value={addChosenBy}
            onChange={setAddChosenBy}
          />
          <div>
            <label className="text-sm font-medium text-foreground/70 mb-2 block">Chi partecipa alla lettura? *</label>
            <ParticipantPicker
              selectedIds={addParticipants}
              onToggle={toggleAddParticipant}
              onSelectAll={selectAllAddParticipants}
            />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground/70">Data inizio</label>
              <input
                type="date"
                value={addStartDate}
                onChange={(e) => setAddStartDate(e.target.value)}
                className="mt-1.5 w-full px-4 py-3 rounded-xl border border-foreground/10 bg-surface text-foreground focus:outline-none focus:ring-2 focus:ring-forest/30 text-base"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground/70">Data fine</label>
              <input
                type="date"
                value={addEndDate}
                onChange={(e) => setAddEndDate(e.target.value)}
                className="mt-1.5 w-full px-4 py-3 rounded-xl border border-foreground/10 bg-surface text-foreground focus:outline-none focus:ring-2 focus:ring-forest/30 text-base"
              />
            </div>
          </div>
          <div className="flex gap-3 justify-end pt-2">
            <Button variant="ghost" onClick={() => setShowAdd(false)}>Annulla</Button>
            <Button onClick={handleAdd} disabled={!addBookId || addParticipants.length === 0}>Aggiungi</Button>
          </div>
        </div>
      </Modal>

      {/* Detail Modal */}
      <Modal open={!!selectedEntry} onClose={() => setSelectedEntry(null)} title={selectedEntry?.bookTitle ?? ''}>
        {selectedEntry && (
          <div className="space-y-5">
            {/* Book info header */}
            <div className="flex items-center gap-4">
              {selectedEntry.bookCoverUrl && (
                <img src={selectedEntry.bookCoverUrl} alt="" className="w-14 h-20 rounded-lg object-cover shadow-sm" />
              )}
              <div>
                <p className="font-medium text-foreground">{selectedEntry.bookTitle}</p>
                <p className="text-sm text-foreground/50">{selectedEntry.bookAuthors?.join(', ')}</p>
                {selectedEntry.chosenBy && (
                  <p className="text-xs text-foreground/40 mt-1">
                    Scelto da {USERS.find((u) => u.id === selectedEntry.chosenBy)?.name}
                  </p>
                )}
              </div>
            </div>

            {/* Date lettura */}
            <div className="bg-foreground/3 rounded-xl p-4">
              <div className="flex items-center gap-2 mb-3">
                <Calendar size={14} className="text-forest" />
                <h4 className="text-sm font-medium text-foreground/70">Date lettura</h4>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-foreground/50 mb-1 block">Inizio</label>
                  <input
                    type="date"
                    value={editStartDate}
                    onChange={(e) => handleDateChange('startDate', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-foreground/10 bg-surface text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-forest/30"
                  />
                </div>
                <div>
                  <label className="text-xs text-foreground/50 mb-1 block">Fine</label>
                  <input
                    type="date"
                    value={editEndDate}
                    onChange={(e) => handleDateChange('endDate', e.target.value)}
                    className="w-full px-3 py-2 rounded-lg border border-foreground/10 bg-surface text-sm text-foreground focus:outline-none focus:ring-2 focus:ring-forest/30"
                  />
                </div>
              </div>
            </div>

            {/* Participants */}
            <div>
              <h4 className="text-sm font-medium text-foreground/70 mb-3 flex items-center gap-2">
                <Users size={14} /> Partecipanti
              </h4>
              <ParticipantPicker
                selectedIds={selectedEntry.memberVotes.map((v) => v.userId)}
                onToggle={(userId) => handleToggleParticipant(selectedEntry.id, userId)}
                onSelectAll={() => handleSelectAllParticipants(selectedEntry.id)}
              />
              <p className="text-[11px] text-foreground/40 mt-2">
                Seleziona chi sta leggendo il libro prima di indicare stato e voti.
              </p>
            </div>

            {/* Member statuses */}
            <div>
              <h4 className="text-sm font-medium text-foreground/70 mb-3 flex items-center gap-2">
                <Users size={14} /> Stato dei membri
              </h4>
              {participantUsers.length === 0 ? (
                <p className="text-xs text-foreground/40 italic">Nessun partecipante selezionato.</p>
              ) : (
              <div className="space-y-2">
                {participantUsers.map((user) => {
                  const vote = selectedEntry.memberVotes.find((v) => v.userId === user.id);
                  const currentStatus = vote?.status ?? 'non_iniziato';
                  return (
                    <div key={user.id} className="flex items-center justify-between gap-3 py-2 px-3 rounded-xl bg-foreground/3">
                      <div className="flex items-center gap-2">
                        <div
                          className="w-6 h-6 rounded-full flex items-center justify-center text-[10px] text-white font-bold"
                          style={{ backgroundColor: user.avatarColor }}
                        >
                          {user.name[0]}
                        </div>
                        <span className="text-sm font-medium text-foreground">{user.name}</span>
                      </div>
                      <select
                        value={currentStatus}
                        onChange={(e) => handleStatusChange(selectedEntry.id, user.id, e.target.value as BookclubMemberStatus)}
                        className={`text-xs px-2.5 py-1.5 rounded-lg font-medium border-0 focus:ring-2 focus:ring-forest/30 cursor-pointer ${MEMBER_STATUS_COLORS[currentStatus]}`}
                      >
                        {MEMBER_STATUS_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>{opt.label}</option>
                        ))}
                      </select>
                    </div>
                  );
                })}
              </div>
              )}
            </div>

            {/* Voti per categoria */}
            <div>
              <div className="flex items-center justify-between mb-3">
                <h4 className="text-sm font-medium text-foreground/70 flex items-center gap-2">
                  <Star size={14} className="text-gold" /> Voti per categoria
                </h4>
                {(() => {
                  const bookAvg = getBookAvgRating(selectedEntry.memberVotes);
                  return bookAvg !== null ? (
                    <span className="text-sm font-bold text-gold">{bookAvg.toFixed(1)} / 5</span>
                  ) : null;
                })()}
              </div>
              {participantUsers.length === 0 ? (
                <p className="text-xs text-foreground/40 italic">Nessun partecipante selezionato.</p>
              ) : (
              <div className="space-y-4">
                {participantUsers.map((user) => {
                  const vote = selectedEntry.memberVotes.find((v) => v.userId === user.id);
                  const ratings = vote?.ratings ?? {};
                  const userAvg = getUserAvgRating(ratings);
                  return (
                    <div key={user.id} className="rounded-2xl bg-foreground/3 p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <div
                            className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] text-white font-bold"
                            style={{ backgroundColor: user.avatarColor }}
                          >
                            {user.name[0]}
                          </div>
                          <span className="text-sm font-medium text-foreground">{user.name}</span>
                        </div>
                        {userAvg !== null && (
                          <span className="text-xs font-semibold text-gold tabular-nums">{userAvg.toFixed(1)}</span>
                        )}
                      </div>
                      <div className="grid grid-cols-1 gap-2.5">
                        {BOOKCLUB_RATING_CATEGORIES.map((cat) => (
                          <div key={cat.key} className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-3">
                            <span className="text-sm text-foreground/60 min-w-[110px]">{cat.label}</span>
                            <RatingInput
                              value={ratings[cat.key]}
                              onChange={(v) => handleRatingChange(selectedEntry.id, user.id, cat.key, v)}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
              )}
            </div>

            {/* Delete */}
            <div className="pt-2 border-t border-foreground/5">
              <Button
                variant="danger"
                size="sm"
                onClick={() => {
                  setSelectedEntry(null);
                  setDeleteConfirm(selectedEntry.id);
                }}
              >
                <Trash2 size={14} /> Rimuovi dal Bookclub
              </Button>
            </div>
          </div>
        )}
      </Modal>

      {/* Delete confirm */}
      <Modal open={!!deleteConfirm} onClose={() => setDeleteConfirm(null)} title="Conferma eliminazione">
        <p className="text-sm text-foreground/70 mb-4">Sei sicuro di voler rimuovere questo libro dal Bookclub?</p>
        <div className="flex gap-3 justify-end">
          <Button variant="ghost" size="sm" onClick={() => setDeleteConfirm(null)}>Annulla</Button>
          <Button variant="danger" size="sm" onClick={() => deleteConfirm && handleDelete(deleteConfirm)}>Rimuovi</Button>
        </div>
      </Modal>
    </div>
  );
}
