<<<<<<< HEAD
import { useState } from 'react';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Dropdown } from '../ui/Dropdown';
=======
import { useState, useRef } from 'react';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Dropdown } from '../ui/Dropdown';
import { SearchableDropdown } from '../ui/SearchableDropdown';
>>>>>>> master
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

<<<<<<< HEAD
=======
const MINUTES_PER_PAGE = 1.5;
const MINUTES_PER_COMIC_VOLUME = 20; // ~20 min per volume fumetto

>>>>>>> master
export function ReadingEntryForm({ books, initialData, onSubmit, onCancel }: ReadingEntryFormProps) {
  const [bookId, setBookId] = useState(initialData?.bookId ?? '');
  const [status, setStatus] = useState<ReadingStatus>(initialData?.status ?? 'da_leggere');
  const [startDate, setStartDate] = useState(dateToInputValue(initialData?.startDate));
  const [endDate, setEndDate] = useState(dateToInputValue(initialData?.endDate));
  const [pagesRead, setPagesRead] = useState(initialData?.pagesRead?.toString() ?? '');
  const [totalPages, setTotalPages] = useState(initialData?.totalPages?.toString() ?? '');
<<<<<<< HEAD
=======
  const [volumesRead, setVolumesRead] = useState(initialData?.volumesRead?.toString() ?? '');
  const [totalVolumesField, setTotalVolumesField] = useState(initialData?.totalVolumes?.toString() ?? '');
>>>>>>> master
  const [minutesRead, setMinutesRead] = useState(initialData?.minutesRead?.toString() ?? '');
  const [rating, setRating] = useState(initialData?.rating ?? 0);
  const [notes, setNotes] = useState(initialData?.notes ?? '');

  const selectedBook = books.find((b) => b.id === bookId);
<<<<<<< HEAD
=======
  const isComic = selectedBook?.type === 'comic' || (initialData && (initialData as any).volumesRead != null);

  // ref per gestire tocco stelle
  const starsRef = useRef<HTMLDivElement>(null);
>>>>>>> master

  const handleBookChange = (id: string) => {
    setBookId(id);
    const book = books.find((b) => b.id === id);
    if (book?.pageCount) {
      setTotalPages(book.pageCount.toString());
    }
<<<<<<< HEAD
=======
    // Se è un fumetto, setta i volumi totali
    if (book?.type === 'comic' && book.volumes?.length) {
      setTotalVolumesField(book.volumes.length.toString());
    }
  };

  const handleStatusChange = (v: string) => {
    const newStatus = v as ReadingStatus;
    setStatus(newStatus);
    if (newStatus === 'completato') {
      if (isComic && totalVolumesField) {
        setVolumesRead(totalVolumesField);
        const vols = parseInt(totalVolumesField);
        if (!isNaN(vols) && vols > 0) {
          setMinutesRead(Math.round(vols * MINUTES_PER_COMIC_VOLUME).toString());
        }
      } else if (totalPages) {
        const pages = parseInt(totalPages);
        if (!isNaN(pages) && pages > 0) {
          setPagesRead(totalPages);
          setMinutesRead(Math.round(pages * MINUTES_PER_PAGE).toString());
        }
      }
    }
  };

  const handlePagesReadChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setPagesRead(val);
    if (!isComic) {
      const pages = parseInt(val);
      if (!isNaN(pages) && pages > 0) {
        setMinutesRead(Math.round(pages * MINUTES_PER_PAGE).toString());
      }
    }
  };

  const handleVolumesReadChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setVolumesRead(val);
    const vols = parseInt(val);
    if (!isNaN(vols) && vols > 0) {
      setMinutesRead(Math.round(vols * MINUTES_PER_COMIC_VOLUME).toString());
    }
  };

  // — Stars: calcola rating dal tocco/click su barra stelle —
  const getRatingFromEvent = (clientX: number, container: HTMLElement): number => {
    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left;
    const starWidth = rect.width / 5;
    const starIndex = Math.floor(x / starWidth);
    const withinStar = (x % starWidth) / starWidth;
    const value = starIndex + (withinStar < 0.5 ? 0.5 : 1);
    return Math.max(0.5, Math.min(5, value));
  };

  const handleStarInteraction = (clientX: number) => {
    if (!starsRef.current) return;
    const v = getRatingFromEvent(clientX, starsRef.current);
    setRating(v === rating ? 0 : v);
  };

  const renderStarIcon = (star: number, current: number, size: number) => {
    if (current >= star) return <Star key={star} size={size} className="text-gold fill-gold" />;
    if (current >= star - 0.5) return (
      <span key={star} className="relative inline-flex flex-shrink-0" style={{ width: size, height: size }}>
        <Star size={size} className="text-foreground/20" />
        <span className="absolute inset-0" style={{ clipPath: 'inset(0 50% 0 0)' }}>
          <Star size={size} className="text-gold fill-gold" />
        </span>
      </span>
    );
    return <Star key={star} size={size} className="text-foreground/20" />;
>>>>>>> master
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
<<<<<<< HEAD
=======
      volumesRead: volumesRead ? parseInt(volumesRead) : undefined,
      totalVolumes: totalVolumesField ? parseInt(totalVolumesField) : undefined,
>>>>>>> master
      minutesRead: minutesRead ? parseInt(minutesRead) : undefined,
      rating: rating || undefined,
      notes: notes.trim() || undefined,
    });
  };

<<<<<<< HEAD
  const bookOptions = books.map((b) => ({ value: b.id, label: `${b.title} — ${b.authors?.[0] ?? ''}` }));
=======
  const bookOptions = books.map((b) => ({
    value: b.id,
    label: `${b.type === 'comic' ? '📚 ' : ''}${b.seriesTitle ?? b.title} — ${b.authors?.[0] ?? ''}`
  }));
>>>>>>> master

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {!initialData && (
<<<<<<< HEAD
        <Dropdown
=======
        <SearchableDropdown
>>>>>>> master
          label="Libro *"
          options={bookOptions}
          value={bookId}
          onChange={handleBookChange}
<<<<<<< HEAD
          placeholder="Seleziona un libro dalla libreria"
=======
          placeholder="Cerca un libro dalla libreria..."
>>>>>>> master
        />
      )}

      {(selectedBook || initialData) && (
        <>
          <Dropdown
            label="Stato"
            options={STATUS_OPTIONS}
            value={status}
<<<<<<< HEAD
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
=======
            onChange={handleStatusChange}
          />

          {/* Date — usiamo input nativi type="date" per piena compatibilità mobile */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-foreground/70">Data inizio</label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="mt-1.5 w-full px-4 py-3 rounded-xl border border-foreground/10 bg-surface text-foreground focus:outline-none focus:ring-2 focus:ring-forest/30 text-base appearance-none"
              />
            </div>
            <div>
              <label className="text-sm font-medium text-foreground/70">Data fine</label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="mt-1.5 w-full px-4 py-3 rounded-xl border border-foreground/10 bg-surface text-foreground focus:outline-none focus:ring-2 focus:ring-forest/30 text-base appearance-none"
              />
            </div>
          </div>

          {/* Volumi (solo per fumetti) */}
          {isComic && (
            <div className="grid grid-cols-2 gap-4">
              <Input
                label="Volumi letti"
                type="number"
                value={volumesRead}
                onChange={handleVolumesReadChange}
                min="0"
              />
              <Input
                label="Volumi totali"
                type="number"
                value={totalVolumesField}
                onChange={(e) => setTotalVolumesField(e.target.value)}
                min="0"
              />
            </div>
          )}

          {/* Pagine + minuti */}
          <div className={`grid ${isComic ? 'grid-cols-2' : 'grid-cols-3'} gap-4`}>
            {!isComic && (
              <Input
                label="Pagine lette"
                type="number"
                value={pagesRead}
                onChange={handlePagesReadChange}
              />
            )}
            {!isComic && (
              <Input
                label="Pagine totali"
                type="number"
                value={totalPages}
                onChange={(e) => setTotalPages(e.target.value)}
              />
            )}
>>>>>>> master
            <Input
              label="Minuti letti"
              type="number"
              value={minutesRead}
              onChange={(e) => setMinutesRead(e.target.value)}
            />
<<<<<<< HEAD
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
=======
            {isComic && (
              <div className="flex items-end">
                <p className="text-[11px] text-foreground/40 pb-3">~{MINUTES_PER_COMIC_VOLUME} min/vol</p>
              </div>
            )}
          </div>

          {/* Voto con stelle — tap-friendly per mobile */}
          <div>
            <span className="text-sm font-medium text-foreground/70">Voto</span>
            <div className="flex items-center gap-2 mt-2">
              <div
                ref={starsRef}
                className="flex items-center touch-none select-none cursor-pointer py-2"
                onClick={(e) => handleStarInteraction(e.clientX)}
                onTouchEnd={(e) => {
                  e.preventDefault();
                  const touch = e.changedTouches[0];
                  if (touch) handleStarInteraction(touch.clientX);
                }}
              >
                {[1, 2, 3, 4, 5].map((star) => (
                  <span key={star} className="px-1">
                    {renderStarIcon(star, rating, 32)}
                  </span>
                ))}
              </div>
              {rating > 0 && (
                <span className="text-sm text-foreground/50 tabular-nums">{rating}/5</span>
              )}
              {rating > 0 && (
                <button
                  type="button"
                  onClick={() => setRating(0)}
                  className="text-xs text-foreground/40 hover:text-foreground/60 ml-1"
                >
                  Reset
                </button>
              )}
>>>>>>> master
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
