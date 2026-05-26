import { useState } from 'react';
import { useReadingHistory } from '../hooks/useReadingHistory';
import { useBooks } from '../hooks/useBooks';
import { useUserStore } from '../stores/userStore';
import { HistoryList } from '../components/history/HistoryList';
import { ReadingEntryForm } from '../components/history/ReadingEntryForm';
import { Modal } from '../components/ui/Modal';
import { Button } from '../components/ui/Button';
import { toast } from '../components/ui/Toast';
import type { ReadingEntry } from '../types';
import { Plus, Trash2 } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { STATUS_LABELS, STATUS_COLORS } from '../utils/constants';

export default function HistoryPage() {
  const currentUser = useUserStore((s) => s.currentUser);
  const { entries, loading, addEntry, updateEntry, deleteEntry } = useReadingHistory(currentUser?.id);
  const { books } = useBooks();
  const [showAdd, setShowAdd] = useState(false);
  const [editEntry, setEditEntry] = useState<ReadingEntry | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);

  const handleAdd = async (data: Omit<ReadingEntry, 'id' | 'updatedAt'>) => {
    await addEntry(data);
    toast('Lettura aggiunta!');
    setShowAdd(false);
  };

  const handleUpdate = async (data: Omit<ReadingEntry, 'id' | 'updatedAt'>) => {
    if (!editEntry) return;
    await updateEntry(editEntry.id, data);
    toast('Lettura aggiornata!');
    setEditEntry(null);
  };

  const handleDelete = async (id: string) => {
    await deleteEntry(id);
    toast('Lettura eliminata');
    setDeleteConfirm(null);
  };

  const handleEntryClick = (entry: ReadingEntry) => {
    setEditEntry(entry);
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="font-display text-2xl font-bold text-foreground">Cronologia letture</h2>
        <Button onClick={() => setShowAdd(true)} size="sm">
          <Plus size={16} /> Nuova lettura
        </Button>
      </div>

      <HistoryList entries={entries} loading={loading} onEntryClick={handleEntryClick} />

      <Modal open={showAdd} onClose={() => setShowAdd(false)} title="Nuova lettura">
        <ReadingEntryForm books={books} onSubmit={handleAdd} onCancel={() => setShowAdd(false)} />
      </Modal>

      <Modal open={!!editEntry} onClose={() => setEditEntry(null)} title="Modifica lettura">
        {editEntry && (
          <div className="space-y-4">
            <div className="flex items-center gap-3 pb-3 border-b border-foreground/5">
              {editEntry.bookCoverUrl && (
                <img src={editEntry.bookCoverUrl} alt="" className="w-10 h-14 rounded object-cover" />
              )}
              <div>
                <p className="font-medium text-sm">{editEntry.bookTitle}</p>
                <Badge className={STATUS_COLORS[editEntry.status]}>
                  {STATUS_LABELS[editEntry.status]}
                </Badge>
              </div>
            </div>
            <ReadingEntryForm
              books={books}
              initialData={editEntry}
              onSubmit={handleUpdate}
              onCancel={() => setEditEntry(null)}
            />
            <div className="pt-2 border-t border-foreground/5">
              <Button
                variant="danger"
                size="sm"
                onClick={() => {
                  setEditEntry(null);
                  setDeleteConfirm(editEntry.id);
                }}
              >
                <Trash2 size={14} /> Elimina lettura
              </Button>
            </div>
          </div>
        )}
      </Modal>

      <Modal open={!!deleteConfirm} onClose={() => setDeleteConfirm(null)} title="Conferma eliminazione">
        <p className="text-sm text-foreground/70 mb-4">Sei sicuro di voler eliminare questa lettura?</p>
        <div className="flex gap-3 justify-end">
          <Button variant="ghost" size="sm" onClick={() => setDeleteConfirm(null)}>Annulla</Button>
          <Button variant="danger" size="sm" onClick={() => deleteConfirm && handleDelete(deleteConfirm)}>Elimina</Button>
        </div>
      </Modal>
    </div>
  );
}
