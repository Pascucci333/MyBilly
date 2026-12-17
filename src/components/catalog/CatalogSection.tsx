import { useState } from 'react';
import { Pencil, Trash2, Plus, X, Check } from 'lucide-react';
import { Input } from '../ui/Input';
import { Button } from '../ui/Button';
import { Modal } from '../ui/Modal';
import { Skeleton } from '../ui/Skeleton';
import { toast } from '../ui/Toast';
import type { CatalogItem } from '../../types';

interface CatalogSectionProps {
  title: string;
  items: CatalogItem[];
  loading: boolean;
  onAdd: (name: string) => Promise<void>;
  onUpdate: (id: string, name: string) => Promise<void>;
  onDelete: (id: string) => Promise<void>;
}

/** Sezione riutilizzabile per gestire un elenco (generi o editori): aggiunta, modifica inline, cancellazione */
export function CatalogSection({ title, items, loading, onAdd, onUpdate, onDelete }: CatalogSectionProps) {
  const [newName, setNewName] = useState('');
  const [adding, setAdding] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState('');
  const [savingEdit, setSavingEdit] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<CatalogItem | null>(null);
  const [deleting, setDeleting] = useState(false);

  const isDuplicate = (name: string, excludeId?: string) =>
    items.some((it) => it.id !== excludeId && it.name.trim().toLowerCase() === name.trim().toLowerCase());

  const handleAdd = async () => {
    const trimmed = newName.trim();
    if (!trimmed) return;
    if (isDuplicate(trimmed)) {
      toast(`"${trimmed}" esiste già`, 'error');
      return;
    }
    setAdding(true);
    try {
      await onAdd(trimmed);
      setNewName('');
      toast('Voce aggiunta');
    } catch (err) {
      console.error(err);
      toast('Errore durante l\'aggiunta', 'error');
    } finally {
      setAdding(false);
    }
  };

  const startEdit = (item: CatalogItem) => {
    setEditingId(item.id);
    setEditingName(item.name);
  };

  const cancelEdit = () => {
    setEditingId(null);
    setEditingName('');
  };

  const saveEdit = async () => {
    if (!editingId) return;
    const trimmed = editingName.trim();
    if (!trimmed) return;
    if (isDuplicate(trimmed, editingId)) {
      toast(`"${trimmed}" esiste già`, 'error');
      return;
    }
    setSavingEdit(true);
    try {
      await onUpdate(editingId, trimmed);
      toast('Voce aggiornata');
      cancelEdit();
    } catch (err) {
      console.error(err);
      toast('Errore durante l\'aggiornamento', 'error');
    } finally {
      setSavingEdit(false);
    }
  };

  const confirmDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await onDelete(deleteTarget.id);
      toast('Voce eliminata');
      setDeleteTarget(null);
    } catch (err) {
      console.error(err);
      toast('Errore durante l\'eliminazione', 'error');
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="bg-surface rounded-2xl border border-foreground/5 p-5">
      <h2 className="font-display text-lg font-semibold text-foreground mb-4">{title}</h2>

      <div className="flex gap-2 mb-4">
        <Input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
          placeholder={`Nuovo elemento in ${title.toLowerCase()}...`}
          className="flex-1"
        />
        <Button size="md" onClick={handleAdd} disabled={adding || !newName.trim()}>
          <Plus size={16} />
          Aggiungi
        </Button>
      </div>

      {loading ? (
        <div className="space-y-2">
          {Array.from({ length: 4 }).map((_, i) => (
            <Skeleton key={i} className="h-11 w-full" />
          ))}
        </div>
      ) : items.length === 0 ? (
        <p className="text-sm text-foreground/50 py-6 text-center">Nessun elemento presente</p>
      ) : (
        <ul className="space-y-1.5 max-h-[28rem] overflow-y-auto pr-1">
          {items.map((item) => (
            <li
              key={item.id}
              className="flex items-center gap-2 px-3 py-2 rounded-xl hover:bg-foreground/5 transition-colors"
            >
              {editingId === item.id ? (
                <>
                  <input
                    autoFocus
                    value={editingName}
                    onChange={(e) => setEditingName(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') saveEdit();
                      if (e.key === 'Escape') cancelEdit();
                    }}
                    className="flex-1 px-3 py-1.5 rounded-lg border border-forest/40 bg-background text-foreground text-sm focus:outline-none focus:ring-2 focus:ring-forest/30"
                  />
                  <button
                    onClick={saveEdit}
                    disabled={savingEdit || !editingName.trim()}
                    className="p-1.5 rounded-lg text-forest hover:bg-forest/10 transition-colors disabled:opacity-50"
                    aria-label="Salva"
                  >
                    <Check size={16} />
                  </button>
                  <button
                    onClick={cancelEdit}
                    className="p-1.5 rounded-lg text-foreground/50 hover:bg-foreground/10 transition-colors"
                    aria-label="Annulla"
                  >
                    <X size={16} />
                  </button>
                </>
              ) : (
                <>
                  <span className="flex-1 text-sm text-foreground truncate">{item.name}</span>
                  <button
                    onClick={() => startEdit(item)}
                    className="p-1.5 rounded-lg text-foreground/50 hover:text-foreground hover:bg-foreground/10 transition-colors"
                    aria-label={`Modifica ${item.name}`}
                  >
                    <Pencil size={15} />
                  </button>
                  <button
                    onClick={() => setDeleteTarget(item)}
                    className="p-1.5 rounded-lg text-foreground/50 hover:text-red-500 hover:bg-red-500/10 transition-colors"
                    aria-label={`Elimina ${item.name}`}
                  >
                    <Trash2 size={15} />
                  </button>
                </>
              )}
            </li>
          ))}
        </ul>
      )}

      <Modal open={!!deleteTarget} onClose={() => setDeleteTarget(null)} title="Conferma eliminazione">
        <p className="text-sm text-foreground/70 mb-4">
          Sei sicuro di voler eliminare <strong>{deleteTarget?.name}</strong>? I libri che la usano già non verranno modificati.
        </p>
        <div className="flex gap-3 justify-end">
          <Button variant="ghost" size="sm" onClick={() => setDeleteTarget(null)}>Annulla</Button>
          <Button variant="danger" size="sm" onClick={confirmDelete} disabled={deleting}>Elimina</Button>
        </div>
      </Modal>
    </div>
  );
}
