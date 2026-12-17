import type { ReadingEntry } from '../../types';
import { Badge } from '../ui/Badge';
import { STATUS_LABELS, STATUS_COLORS } from '../../utils/constants';
import { formatDate } from '../../utils/formatters';
import { Star } from 'lucide-react';

interface ReadingEntryCardProps {
  entry: ReadingEntry;
<<<<<<< HEAD
  onClick: () => void;
=======
  onClick?: () => void;
>>>>>>> master
}

export function ReadingEntryCard({ entry, onClick }: ReadingEntryCardProps) {
  const progress = entry.totalPages && entry.pagesRead
    ? Math.round((entry.pagesRead / entry.totalPages) * 100)
    : null;

<<<<<<< HEAD
  return (
    <article
      onClick={onClick}
      className="flex gap-4 p-4 bg-surface rounded-2xl border border-foreground/5 cursor-pointer transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick()}
=======
  const renderStarIcon = (star: number, current: number) => {
    if (current >= star) return <Star key={star} size={12} className="text-gold fill-gold" />;
    if (current >= star - 0.5) return (
      <span key={star} className="relative inline-flex flex-shrink-0" style={{ width: 12, height: 12 }}>
        <Star size={12} className="text-foreground/20" />
        <span className="absolute inset-0" style={{ clipPath: 'inset(0 50% 0 0)' }}>
          <Star size={12} className="text-gold fill-gold" />
        </span>
      </span>
    );
    return <Star key={star} size={12} className="text-foreground/20" />;
  };

  return (
    <article
      onClick={onClick}
      className={`flex gap-4 p-4 bg-surface rounded-2xl border border-foreground/5 transition-all duration-200 ${
        onClick ? 'cursor-pointer hover:shadow-md hover:-translate-y-0.5' : ''
      }`}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
>>>>>>> master
    >
      <div className="w-12 h-16 rounded-lg overflow-hidden bg-foreground/5 flex-shrink-0">
        {entry.bookCoverUrl ? (
          <img src={entry.bookCoverUrl} alt="" className="w-full h-full object-cover" loading="lazy" />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-lg text-foreground/20">📖</div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-medium text-sm text-foreground line-clamp-1">{entry.bookTitle}</h3>
          <Badge className={STATUS_COLORS[entry.status]}>
            {STATUS_LABELS[entry.status]}
          </Badge>
        </div>
        <p className="text-xs text-foreground/50 mt-0.5">
          {entry.bookAuthors?.join(', ')}
        </p>
        <div className="flex items-center gap-3 mt-2 text-xs text-foreground/50">
          {entry.startDate && <span>{formatDate(entry.startDate)}</span>}
          {entry.endDate && <span>→ {formatDate(entry.endDate)}</span>}
          {entry.rating && entry.rating > 0 && (
<<<<<<< HEAD
            <span className="flex items-center gap-0.5 text-gold">
              <Star size={12} fill="currentColor" /> {entry.rating}/5
=======
            <span className="flex items-center gap-0.5">
              {[1, 2, 3, 4, 5].map((star) => renderStarIcon(star, entry.rating!))}
              <span className="text-foreground/40 text-[10px] ml-0.5">{entry.rating}</span>
>>>>>>> master
            </span>
          )}
        </div>
        {progress !== null && (
          <div className="mt-2">
            <div className="flex justify-between text-[10px] text-foreground/40 mb-0.5">
              <span>{entry.pagesRead}/{entry.totalPages} pagine</span>
              <span>{progress}%</span>
            </div>
            <div className="h-1.5 bg-foreground/5 rounded-full overflow-hidden">
              <div
                className="h-full bg-forest rounded-full transition-all"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
