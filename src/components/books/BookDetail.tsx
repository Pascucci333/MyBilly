import type { Book } from '../../types';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { LANGUAGE_FLAGS, USERS } from '../../utils/constants';
import { formatDate } from '../../utils/formatters';
import { Edit3, Trash2, X } from 'lucide-react';

interface BookDetailProps {
  book: Book;
  onEdit: () => void;
  onDelete: () => void;
  onClose: () => void;
}

export function BookDetail({ book, onEdit, onDelete, onClose }: BookDetailProps) {
  const addedByUser = USERS.find((u) => u.id === book.addedBy);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-start">
        <div className="flex gap-4">
          {book.coverUrl ? (
            <img
              src={book.coverUrl}
              alt={`Copertina di ${book.title}`}
              className="w-24 h-36 object-cover rounded-xl shadow-md"
            />
          ) : (
            <div className="w-24 h-36 rounded-xl bg-forest/5 flex items-center justify-center">
              <span className="font-display text-3xl text-forest/30">{book.title[0]}</span>
            </div>
          )}
          <div className="flex-1">
            <h2 className="font-display text-xl font-semibold text-foreground">{book.title}</h2>
            <p className="text-sm text-foreground/60 mt-1">{book.authors?.join(', ')}</p>
            <div className="flex flex-wrap gap-2 mt-3">
              {book.language && (
                <Badge className="bg-foreground/5 text-foreground/70">
                  {LANGUAGE_FLAGS[book.language]} {book.language.toUpperCase()}
                </Badge>
              )}
              {book.pageCount && (
                <Badge className="bg-foreground/5 text-foreground/70">
                  {book.pageCount} pagine
                </Badge>
              )}
            </div>
          </div>
        </div>
        <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-foreground/5" aria-label="Chiudi">
          <X size={20} />
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 text-sm">
        {book.publisher && (
          <div>
            <span className="text-foreground/50">Editore</span>
            <p className="font-medium">{book.publisher}</p>
          </div>
        )}
        {book.publishDate && (
          <div>
            <span className="text-foreground/50">Anno</span>
            <p className="font-medium">{book.publishDate}</p>
          </div>
        )}
        {book.isbn13 && (
          <div>
            <span className="text-foreground/50">ISBN</span>
            <p className="font-medium">{book.isbn13}</p>
          </div>
        )}
        {addedByUser && (
          <div>
            <span className="text-foreground/50">Aggiunto da</span>
            <div className="flex items-center gap-1.5 mt-0.5">
              <div
                className="w-5 h-5 rounded-full flex items-center justify-center text-[9px] text-white font-bold"
                style={{ backgroundColor: addedByUser.avatarColor }}
              >
                {addedByUser.name[0]}
              </div>
              <span className="font-medium">{addedByUser.name}</span>
            </div>
          </div>
        )}
        {book.addedAt && (
          <div>
            <span className="text-foreground/50">Data aggiunta</span>
            <p className="font-medium">{formatDate(book.addedAt)}</p>
          </div>
        )}
      </div>

      {book.subjects && book.subjects.length > 0 && (
        <div>
          <span className="text-sm text-foreground/50">Argomenti</span>
          <div className="flex flex-wrap gap-1.5 mt-1.5">
            {book.subjects.map((s) => (
              <Badge key={s} className="bg-forest/5 text-forest text-xs">{s}</Badge>
            ))}
          </div>
        </div>
      )}

      <div className="flex gap-3 pt-2 border-t border-foreground/5">
        <Button variant="secondary" size="sm" onClick={onEdit}>
          <Edit3 size={14} /> Modifica
        </Button>
        <Button variant="danger" size="sm" onClick={onDelete}>
          <Trash2 size={14} /> Elimina
        </Button>
      </div>
    </div>
  );
}
