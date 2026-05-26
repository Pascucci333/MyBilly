import { useState } from 'react';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Dropdown } from '../ui/Dropdown';
import type { ReadingEntry, ReadingStatus, Book } from '../../types';
import { Star } from 'lucide-react';
import { Timestamp } from 'firebase/firestore';
import { dateToInputValue } from '../../utils/formatters';

interface ReadingEntryFormProps {
  books: Book[];
  initialData?: Partial<ReadingEntry>;
  onSubmit: (data: Omit<ReadingEntry, 'id' | 'updatedAt'>) => void;
  onCancel: () => void;
}

const STATUS_OPTIONS = [
  { value: 'da_leggere', label: 'Da leggere' },
  { value: 'in_lettura', label: 'In lettura' },
  { value: 'completato', label: 'Completato' },
  { value: 'abbandonato', label: 'Abbandonato' },
];

export function ReadingEntryForm({ books, initialData, onSubmit, onCancel }: ReadingEntryFormProps) {
  const [bookId, setBookId] = useState(initialData?.bookId ?? '');
  const [status, setStatus] = useState<ReadingStatus>(initialData?.status ?? 'da_leggere');
  const [startDate, setStartDate] = useState(dateToInputValue(initialData?.startDate));
  const [endDate, setEndDate] = useState(dateToInputValue(initialData?.endDate));
  const [pagesRead, setPagesRead] = useState(initialData?.pagesRead?.toString() ?? '');
  const [totalPages, setTotalPages] = useState(initialData?.totalPages?.toString() ?? '');
  const [minutesRead, setMinutesRead] = useState(initialData?.minutesRead?.toString() ?? '');
  const [rating, setRating] = useState(initialData?.rating ?? 0);
  const [notes, setNotes] = useState(initialData?.notes ?? '');

  const selectedBook = books.find((b) => b.id === bookId);

  const handleBookChange = (id: string) => {
    setBookId(id);
    const book = books.find((b) => b.id === id);
    if (book?.pageCount) {
      setTotalPages(book.pageCount.toString());
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const book = books.find((b) => b.id === bookId);
    if (!book && !initialData) return;

    onSubmit({
      bookId,
      bookTitle: book?.title ?? initialData?.bookTitle ?? '',
      bookAuthors: book?.authors ?? initialData?.bookAuthors ?? [],
      bookCoverUrl: book?.coverUrl ?? initialData?.bookCoverUrl,
      status,
      startDate: startDate ? Timestamp.fromDate(new Date(startDate)) : undefined,
      endDate: endDate ? Timestamp.fromDate(new Date(endDate)) : undefined,
      pagesRead: pagesRead ? parseInt(pagesRead) : undefined,
      totalPages: totalPages ? parseInt(totalPages) : undefined,
      minutesRead: minutesRead ? parseInt(minutesRead) : undefined,
      rating: rating || undefined,
      notes: notes.trim() || undefined,
    });
  };

  const bookOptions = books.map((b) => ({ value: b.id, label: `${b.title} — ${b.authors?.[0] ?? ''}` }));

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {!initialData && (
        <Dropdown
          label="Libro *"
          options={bookOptions}
          value={bookId}
          onChange={handleBookChange}
          placeholder="Seleziona un libro dalla libreria"
        />
      )}

      {(selectedBook || initialData) && (
        <>
          <Dropdown
            label="Stato"
            options={STATUS_OPTIONS}
            value={status}
            onChange={(v) => setStatus(v as ReadingStatus)}
          />
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Data inizio"
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
            />
            <Input
              label="Data fine"
              type="date"
              value={endDate}
              onChange={(e) => setEndDate(e.target.value)}
            />
          </div>
          <div className="grid grid-cols-3 gap-4">
            <Input
              label="Pagine lette"
              type="number"
              value={pagesRead}
              onChange={(e) => setPagesRead(e.target.value)}
            />
            <Input
              label="Pagine totali"
              type="number"
              value={totalPages}
              onChange={(e) => setTotalPages(e.target.value)}
            />
            <Input
              label="Minuti letti"
              type="number"
              value={minutesRead}
              onChange={(e) => setMinutesRead(e.target.value)}
            />
          </div>

          <div>
            <span className="text-sm font-medium text-foreground/70">Voto</span>
            <div className="flex items-center gap-1 mt-1.5">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  type="button"
                  onClick={() => setRating(star === rating ? 0 : star)}
                  className="p-1 transition-colors"
                  aria-label={`${star} stelle`}
                >
                  <Star
                    size={24}
                    className={star <= rating ? 'text-gold fill-gold' : 'text-foreground/20'}
                  />
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-foreground/70">Note</label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              rows={3}
              className="mt-1.5 w-full px-4 py-2.5 rounded-xl border border-foreground/10 bg-surface text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-forest/30 resize-none"
              placeholder="Pensieri sul libro..."
            />
          </div>
        </>
      )}

      <div className="flex gap-3 justify-end pt-2">
        <Button type="button" variant="ghost" onClick={onCancel}>Annulla</Button>
        <Button type="submit" disabled={!bookId && !initialData}>Salva</Button>
      </div>
    </form>
  );
}
