import { BookOpen, Edit3, Trash2 } from 'lucide-react';
import { Modal } from '../ui/Modal';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { SERIES_STATUS_LABELS, SERIES_STATUS_COLORS } from '../../utils/constants';
import type { Book, ComicVolume } from '../../types';

interface SeriesDetailModalProps {
  series: Book;
  onClose: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

/** Titolo del volume: quello personalizzato, altrimenti "Nome serie - Vol. N" (solo nome serie se è l'unico volume) */
function getVolumeLabel(vol: ComicVolume, seriesTitle: string, totalVolumes: number): string {
  if (vol.title?.trim()) return vol.title.trim();
  return totalVolumes === 1 ? seriesTitle : `${seriesTitle} - Vol. ${vol.volumeNumber}`;
}

export function SeriesDetailModal({ series, onClose, onEdit, onDelete }: SeriesDetailModalProps) {
  const volumes = series.volumes ?? [];
  const seriesTitle = series.seriesTitle ?? series.title;

  return (
    <Modal open onClose={onClose} title={series.seriesTitle ?? series.title}>
      <div className="space-y-4">
        {/* Info serie */}
        <div className="bg-foreground/3 rounded-xl p-4 space-y-2">
          <div className="flex items-start gap-4">
            {series.coverUrl && (
              <img
                src={series.coverUrl}
                alt={series.title}
                className="w-20 h-28 rounded-lg object-cover shadow-md flex-shrink-0"
              />
            )}
            <div className="flex-1 min-w-0">
              <h3 className="font-semibold text-foreground text-lg mb-1">
                {series.seriesTitle ?? series.title}
              </h3>
              {series.authors && series.authors.length > 0 && (
                <p className="text-sm text-foreground/70 mb-1">
                  {series.authors.join(', ')}
                </p>
              )}
              {series.publisher && (
                <p className="text-xs text-foreground/50">{series.publisher}</p>
              )}
              <div className="mt-2 flex items-center flex-wrap gap-2">
                <span className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-forest/10 text-forest text-xs font-medium">
                  <BookOpen size={12} />
                  {volumes.length} {volumes.length === 1 ? 'volume' : 'volumi'}
                </span>
                {series.seriesStatus && (
                  <Badge className={SERIES_STATUS_COLORS[series.seriesStatus]}>
                    {SERIES_STATUS_LABELS[series.seriesStatus]}
                  </Badge>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Lista volumi */}
        <div>
          <h4 className="text-sm font-medium text-foreground/70 mb-3">Volumi posseduti</h4>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {volumes
              .sort((a, b) => a.volumeNumber - b.volumeNumber)
              .map((vol, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-3 p-3 rounded-xl bg-surface border border-foreground/5 hover:border-foreground/10 transition-colors"
                >
                  {vol.coverUrl ? (
                    <img
                      src={vol.coverUrl}
                      alt={`Volume ${vol.volumeNumber}`}
                      className="w-12 h-16 rounded object-cover shadow-sm flex-shrink-0"
                    />
                  ) : (
                    <div className="w-12 h-16 rounded bg-foreground/5 flex items-center justify-center flex-shrink-0">
                      <BookOpen size={20} className="text-foreground/30" />
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-semibold text-foreground truncate">
                        {getVolumeLabel(vol, seriesTitle, volumes.length)}
                      </span>
                    </div>
                    <div className="flex gap-3 text-xs text-foreground/50">
                      {vol.pageCount && <span>{vol.pageCount} pag.</span>}
                      {vol.publishDate && <span>{vol.publishDate}</span>}
                      {vol.isbn13 && <span className="truncate">ISBN: {vol.isbn13}</span>}
                    </div>
                  </div>
                </div>
              ))}
          </div>
        </div>

        {/* Footer */}
        <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3 pt-2 border-t border-foreground/5">
          <div className="flex gap-3">
            {onEdit && (
              <Button variant="secondary" size="sm" onClick={onEdit}>
                <Edit3 size={14} /> Modifica
              </Button>
            )}
            {onDelete && (
              <Button variant="danger" size="sm" onClick={onDelete}>
                <Trash2 size={14} /> Elimina
              </Button>
            )}
          </div>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-foreground/5 hover:bg-foreground/10 text-foreground font-medium transition-colors"
          >
            Chiudi
          </button>
        </div>
      </div>
    </Modal>
  );
}
