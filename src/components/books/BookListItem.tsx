import { Layers } from 'lucide-react';
import type { Book } from '../../types';
import { LANGUAGE_FLAGS, USERS } from '../../utils/constants';

interface BookListItemProps {
  book: Book;
  onClick?: () => void;
}

export function BookListItem({ book, onClick }: BookListItemProps) {
  const addedByUser = USERS.find((u) => u.id === book.addedBy);
  const isSeries = book.type === 'comic' && book.volumes && book.volumes.length > 0;
  const volumeCount = isSeries ? book.volumes!.length : 0;

  return (
    <article
      onClick={onClick}
      className="group flex items-center gap-4 px-4 py-3 bg-surface rounded-2xl border border-foreground/5 cursor-pointer transition-all duration-200 hover:shadow-md hover:-translate-y-0.5"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick?.()}
    >
      {/* Cover thumbnail */}
      <div className="w-12 h-16 rounded-lg overflow-hidden bg-foreground/5 flex-shrink-0">
        {book.coverUrl ? (
          <img
            src={book.coverUrl}
            alt={`Copertina di ${book.title}`}
            className="w-full h-full object-cover"
            loading="lazy"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-forest/5">
            <span className="font-display text-lg text-forest/30">{book.title[0]}</span>
          </div>
        )}
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <h3 className="font-medium text-sm text-foreground truncate">
            {book.seriesTitle ?? book.title}
          </h3>
          {isSeries && (
            <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-forest/10 text-forest text-[10px] font-semibold flex-shrink-0">
              <Layers size={10} />
              {volumeCount}
            </span>
          )}
        </div>
        <p className="text-xs text-foreground/60 mt-0.5 truncate">
          {book.authors?.join(', ') || 'Autore sconosciuto'}
        </p>
      </div>

      {/* Right side meta */}
      <div className="flex items-center gap-3 flex-shrink-0">
        {book.language && (
          <span className="text-sm">{LANGUAGE_FLAGS[book.language] ?? '🌐'}</span>
        )}
        {addedByUser && (
          <div
            className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] text-white font-bold"
            style={{ backgroundColor: addedByUser.avatarColor }}
            title={addedByUser.name}
          >
            {addedByUser.name[0]}
          </div>
        )}
      </div>
    </article>
  );
}
