import { useState } from 'react';
<<<<<<< HEAD
=======
import { Layers } from 'lucide-react';
>>>>>>> master
import type { Book } from '../../types';
import { LANGUAGE_FLAGS } from '../../utils/constants';
import { USERS } from '../../utils/constants';

interface BookCardProps {
  book: Book;
  onClick?: () => void;
}

export function BookCard({ book, onClick }: BookCardProps) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const addedByUser = USERS.find((u) => u.id === book.addedBy);
<<<<<<< HEAD
=======
  const isSeries = book.type === 'comic' && book.volumes && book.volumes.length > 0;
  const volumeCount = isSeries ? book.volumes!.length : 0;
>>>>>>> master

  return (
    <article
      onClick={onClick}
      className="group bg-surface rounded-2xl border border-foreground/5 overflow-hidden cursor-pointer transition-all duration-200 hover:shadow-lg hover:-translate-y-0.5"
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onClick?.()}
    >
      <div className="relative aspect-[2/3] bg-foreground/5 overflow-hidden">
        {book.coverUrl ? (
          <>
            {!imgLoaded && (
              <div className="absolute inset-0 animate-pulse bg-foreground/10" />
            )}
            <img
              src={book.coverUrl}
              alt={`Copertina di ${book.title}`}
              className={`w-full h-full object-cover transition-opacity duration-300 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
              loading="lazy"
              onLoad={() => setImgLoaded(true)}
            />
          </>
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-forest/5">
            <span className="font-display text-2xl text-forest/30">{book.title[0]}</span>
          </div>
        )}
<<<<<<< HEAD
=======
        
        {/* Badge lingua */}
>>>>>>> master
        {book.language && (
          <span className="absolute top-2 right-2 text-sm bg-surface/90 backdrop-blur-sm rounded-full px-2 py-0.5">
            {LANGUAGE_FLAGS[book.language] ?? '🌐'}
          </span>
        )}
<<<<<<< HEAD
      </div>
      <div className="p-3">
        <h3 className="font-medium text-sm text-foreground line-clamp-2 leading-tight">{book.title}</h3>
=======
        
        {/* Badge volumi (per serie) */}
        {isSeries && (
          <span className="absolute bottom-2 left-2 inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-forest text-white text-xs font-semibold shadow-md">
            <Layers size={12} />
            {volumeCount} {volumeCount === 1 ? 'vol' : 'vol'}
          </span>
        )}
      </div>
      <div className="p-3">
        <h3 className="font-medium text-sm text-foreground line-clamp-2 leading-tight">
          {book.seriesTitle ?? book.title}
        </h3>
>>>>>>> master
        <p className="text-xs text-foreground/60 mt-1 line-clamp-1">
          {book.authors?.join(', ') || 'Autore sconosciuto'}
        </p>
        {addedByUser && (
          <div className="flex items-center gap-1.5 mt-2">
            <div
              className="w-4 h-4 rounded-full flex items-center justify-center text-[8px] text-white font-bold"
              style={{ backgroundColor: addedByUser.avatarColor }}
            >
              {addedByUser.name[0]}
            </div>
            <span className="text-[10px] text-foreground/40">{addedByUser.name}</span>
          </div>
        )}
      </div>
    </article>
  );
}
