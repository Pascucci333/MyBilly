import { useState, useEffect, useCallback } from 'react';
import * as bookclubService from '../services/bookclubService';
import type { BookclubEntry, BookclubMemberVote } from '../types';

export function useBookclub() {
  const [entries, setEntries] = useState<BookclubEntry[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchEntries = useCallback(async (showLoading = false) => {
    try {
      if (showLoading) setLoading(true);
      const data = await bookclubService.getBookclubEntries();
      setEntries(data);
    } catch (err) {
      console.error('Errore bookclub:', err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchEntries(true);
  }, [fetchEntries]);

  const addEntry = async (entry: Omit<BookclubEntry, 'id' | 'addedAt' | 'updatedAt'>) => {
    await bookclubService.addBookclubEntry(entry);
    await fetchEntries();
  };

  const updateEntry = async (id: string, data: Partial<BookclubEntry>) => {
    await bookclubService.updateBookclubEntry(id, data);
    await fetchEntries();
  };

  const updateVote = async (entryId: string, vote: BookclubMemberVote) => {
    const entry = entries.find((e) => e.id === entryId);
    if (!entry) return;
    // Strip undefined fields (Firestore rejects them)
    const cleanVote = Object.fromEntries(
      Object.entries(vote).filter(([, v]) => v !== undefined)
    ) as BookclubMemberVote;
    // Optimistically update local state (upsert — replace if found, push if not)
    const idx = entry.memberVotes.findIndex((v) => v.userId === cleanVote.userId);
    const updatedVotes = idx >= 0
      ? entry.memberVotes.map((v, i) => (i === idx ? cleanVote : v))
      : [...entry.memberVotes, cleanVote];
    setEntries((prev) =>
      prev.map((e) => (e.id === entryId ? { ...e, memberVotes: updatedVotes } : e))
    );
    // Persist to Firestore
    try {
      await bookclubService.updateMemberVote(entryId, entry.memberVotes, cleanVote);
    } catch (err) {
      console.error('Errore aggiornamento voto:', err);
      // Rollback on failure
      setEntries((prev) =>
        prev.map((e) => (e.id === entryId ? entry : e))
      );
      throw err;
    }
  };

  const deleteEntry = async (id: string) => {
    setEntries((prev) => prev.filter((e) => e.id !== id));
    await bookclubService.deleteBookclubEntry(id);
  };

  return { entries, loading, addEntry, updateEntry, updateVote, deleteEntry, refetch: fetchEntries };
}
