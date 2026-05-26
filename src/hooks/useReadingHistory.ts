import { useState, useEffect, useCallback } from 'react';
import * as historyService from '../services/historyService';
import type { ReadingEntry } from '../types';

export function useReadingHistory(userId: string | undefined) {
  const [entries, setEntries] = useState<ReadingEntry[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchEntries = useCallback(async () => {
    if (!userId) return;
    try {
      setLoading(true);
      setError(null);
      const data = await historyService.getReadingEntries(userId);
      setEntries(data);
    } catch (err) {
      setError('Errore nel caricamento della cronologia');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    fetchEntries();
  }, [fetchEntries]);

  const addEntry = async (entry: Omit<ReadingEntry, 'id' | 'updatedAt'>) => {
    if (!userId) return;
    await historyService.addReadingEntry(userId, entry);
    await fetchEntries();
  };

  const updateEntry = async (entryId: string, data: Partial<ReadingEntry>) => {
    if (!userId) return;
    await historyService.updateReadingEntry(userId, entryId, data);
    await fetchEntries();
  };

  const deleteEntry = async (entryId: string) => {
    if (!userId) return;
    setEntries((prev) => prev.filter((e) => e.id !== entryId));
    await historyService.deleteReadingEntry(userId, entryId);
  };

  return { entries, loading, error, fetchEntries, addEntry, updateEntry, deleteEntry };
}
