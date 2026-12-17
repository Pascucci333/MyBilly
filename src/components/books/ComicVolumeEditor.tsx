import { useState } from 'react';
import { Plus, Trash2, ChevronDown, ChevronUp, ImageOff } from 'lucide-react';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { BookSearch } from './BookSearch';
import type { ComicVolume, BookSearchResult } from '../../types';

interface ComicVolumeEditorProps {
  volumes: ComicVolume[];
  onChange: (volumes: ComicVolume[]) => void;
  seriesTitle?: string;
  maxVolumes?: number;
}

/** Titolo del volume: quello personalizzato, altrimenti "Nome serie - Vol. N" (solo nome serie se è l'unico volume) */
function getVolumeLabel(vol: ComicVolume, seriesTitle: string | undefined, totalVolumes: number): string {
  if (vol.title?.trim()) return vol.title.trim();
  if (!seriesTitle?.trim()) return `Vol. ${vol.volumeNumber}`;
  return totalVolumes === 1 ? seriesTitle.trim() : `${seriesTitle.trim()} - Vol. ${vol.volumeNumber}`;
}

export function ComicVolumeEditor({ volumes, onChange, seriesTitle, maxVolumes }: ComicVolumeEditorProps) {
  const [expandedVolumes, setExpandedVolumes] = useState<Set<number>>(new Set());
  const atMaxVolumes = maxVolumes != null && volumes.length >= maxVolumes;

  const toggleExpand = (volNum: number) => {
    const newSet = new Set(expandedVolumes);
    if (newSet.has(volNum)) {
      newSet.delete(volNum);
    } else {
      newSet.add(volNum);
    }
    setExpandedVolumes(newSet);
  };

  const updateVolume = (index: number, field: keyof ComicVolume, value: string | number) => {
    const updated = [...volumes];
    updated[index] = { ...updated[index], [field]: value };
    onChange(updated);
  };

  const removeVolume = (index: number) => {
    onChange(volumes.filter((_, i) => i !== index));
  };

  const addVolume = () => {
    if (atMaxVolumes) return;
    const nextNum = volumes.length > 0 ? Math.max(...volumes.map(v => v.volumeNumber)) + 1 : 1;
    onChange([...volumes, { volumeNumber: nextNum }]);
  };

  const handleVolumeSearch = (index: number, result: BookSearchResult) => {
    const updated = [...volumes];
    updated[index] = {
      ...updated[index],
      title: result.title || updated[index].title,
      isbn13: result.isbn13 ?? result.isbn10 ?? updated[index].isbn13,
      coverUrl: result.coverUrl ?? updated[index].coverUrl,
      pageCount: result.pageCount ?? updated[index].pageCount,
      publishDate: result.publishDate ?? updated[index].publishDate,
    };
    onChange(updated);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-foreground/70">
          Volumi ({volumes.length})
        </p>
        <Button type="button" variant="ghost" size="sm" onClick={addVolume} disabled={atMaxVolumes}>
          <Plus size={16} className="mr-1" />
          Aggiungi volume
        </Button>
      </div>

      <div className="space-y-2 max-h-96 overflow-y-auto">
        {volumes.map((vol, idx) => {
          const isExpanded = expandedVolumes.has(vol.volumeNumber);
          return (
            <div
              key={idx}
              className="border border-foreground/10 rounded-xl overflow-hidden bg-surface"
            >
              {/* Header collapsabile */}
              <button
                type="button"
                onClick={() => toggleExpand(vol.volumeNumber)}
                className="w-full flex items-center justify-between px-4 py-3 hover:bg-foreground/3 transition-colors"
              >
                <div className="flex items-center gap-3 min-w-0">
                  {vol.coverUrl ? (
                    <img
                      src={vol.coverUrl}
                      alt=""
                      className="w-8 h-11 rounded-md object-cover shadow-sm flex-shrink-0"
                    />
                  ) : (
                    <div className="w-8 h-11 rounded-md bg-foreground/5 flex items-center justify-center flex-shrink-0">
                      <ImageOff size={14} className="text-foreground/25" />
                    </div>
                  )}
                  <span className="text-sm font-medium text-foreground truncate">
                    {getVolumeLabel(vol, seriesTitle, volumes.length)}
                  </span>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      removeVolume(idx);
                    }}
                    className="p-1.5 rounded-lg hover:bg-red-500/10 text-red-500 transition-colors"
                    aria-label="Rimuovi volume"
                  >
                    <Trash2 size={16} />
                  </button>
                  {isExpanded ? <ChevronUp size={18} /> : <ChevronDown size={18} />}
                </div>
              </button>

              {/* Dettagli espansi */}
              {isExpanded && (
                <div className="px-4 pb-4 space-y-3 border-t border-foreground/5">
                  <div className="bg-foreground/3 rounded-lg p-3 mt-3">
                    <p className="text-xs font-medium text-foreground/60 mb-2">
                      Cerca dati volume (ISBN, titolo o autore)
                    </p>
                    <BookSearch onSelect={(result) => handleVolumeSearch(idx, result)} />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <Input
                      label="Numero volume"
                      type="number"
                      value={vol.volumeNumber.toString()}
                      onChange={(e) =>
                        updateVolume(idx, 'volumeNumber', parseInt(e.target.value) || 1)
                      }
                      required
                    />
                    <Input
                      label="Titolo volume"
                      value={vol.title ?? ''}
                      onChange={(e) => updateVolume(idx, 'title', e.target.value)}
                      placeholder="Es: Il principe"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <Input
                      label="ISBN"
                      value={vol.isbn13 ?? ''}
                      onChange={(e) => updateVolume(idx, 'isbn13', e.target.value)}
                      placeholder="Opzionale"
                    />
                    <Input
                      label="Pagine"
                      type="number"
                      value={vol.pageCount?.toString() ?? ''}
                      onChange={(e) => {
                        const val = parseInt(e.target.value);
                        updateVolume(idx, 'pageCount', isNaN(val) ? 0 : val);
                      }}
                      placeholder="Opzionale"
                    />
                  </div>
                  <div className="flex gap-3 items-end">
                    <div className="flex-1">
                      <Input
                        label="URL Copertina"
                        value={vol.coverUrl ?? ''}
                        onChange={(e) => updateVolume(idx, 'coverUrl', e.target.value)}
                        placeholder="https://..."
                      />
                    </div>
                    {vol.coverUrl && (
                      <img
                        src={vol.coverUrl}
                        alt={`Anteprima volume ${vol.volumeNumber}`}
                        className="w-11 h-16 rounded-lg object-cover shadow-sm flex-shrink-0"
                      />
                    )}
                  </div>
                  <Input
                    label="Anno pubblicazione"
                    value={vol.publishDate ?? ''}
                    onChange={(e) => updateVolume(idx, 'publishDate', e.target.value)}
                    placeholder="Es: 2020"
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>

      {volumes.length === 0 && (
        <div className="text-center py-8 text-foreground/40 text-sm">
          Nessun volume aggiunto. Clicca "Aggiungi volume" per iniziare.
        </div>
      )}
      {maxVolumes != null && (
        <p className="text-xs text-foreground/40">
          Volume singolo: puoi aggiungere al massimo {maxVolumes} volume.
        </p>
      )}
    </div>
  );
}
