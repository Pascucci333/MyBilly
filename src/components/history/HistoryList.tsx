import { useState } from 'react';
import type { ReadingEntry, ReadingStatus } from '../../types';
import { ReadingEntryCard } from './ReadingEntryCard';
import { Skeleton } from '../ui/Skeleton';
import { STATUS_LABELS } from '../../utils/constants';

interface HistoryListProps {
  entries: ReadingEntry[];
  loading: boolean;
<<<<<<< HEAD
  onEntryClick: (entry: ReadingEntry) => void;
=======
  onEntryClick?: (entry: ReadingEntry) => void;
>>>>>>> master
}

export function HistoryList({ entries, loading, onEntryClick }: HistoryListProps) {
  const [filter, setFilter] = useState<ReadingStatus | 'all'>('all');

  const filtered = filter === 'all' ? entries : entries.filter((e) => e.status === filter);

  const filters: { value: ReadingStatus | 'all'; label: string }[] = [
    { value: 'all', label: 'Tutti' },
    { value: 'in_lettura', label: 'In lettura' },
    { value: 'completato', label: 'Completati' },
    { value: 'da_leggere', label: 'Da leggere' },
    { value: 'abbandonato', label: 'Abbandonati' },
  ];

  if (loading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 4 }).map((_, i) => (
          <Skeleton key={i} className="h-24 w-full" />
        ))}
      </div>
    );
  }

  return (
    <div>
      <div className="flex gap-2 overflow-x-auto pb-2 mb-4 scrollbar-hide">
        {filters.map((f) => {
          const count = f.value === 'all'
            ? entries.length
            : entries.filter((e) => e.status === f.value).length;
          return (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`flex-shrink-0 px-3 py-1.5 text-xs rounded-lg font-medium transition-colors ${
                filter === f.value
                  ? 'bg-forest text-white'
                  : 'bg-foreground/5 text-foreground/60 hover:bg-foreground/10'
              }`}
            >
              {f.label} ({count})
            </button>
          );
        })}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-12">
          <p className="text-4xl mb-4">📖</p>
          <p className="text-foreground/60 font-medium">Nessuna lettura trovata</p>
          <p className="text-foreground/40 text-sm mt-1">
            {filter === 'all'
              ? 'Inizia a tracciare le tue letture!'
              : `Nessun libro con stato "${STATUS_LABELS[filter]}"`}
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((entry) => (
<<<<<<< HEAD
            <ReadingEntryCard key={entry.id} entry={entry} onClick={() => onEntryClick(entry)} />
=======
            <ReadingEntryCard key={entry.id} entry={entry} onClick={onEntryClick ? () => onEntryClick(entry) : undefined} />
>>>>>>> master
          ))}
        </div>
      )}
    </div>
  );
}
