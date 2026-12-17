import { useState, useEffect, useCallback } from 'react';
import * as catalogService from '../services/catalogService';
import type { CatalogItem } from '../types';

export function useCatalog() {
  const [genres, setGenres] = useState<CatalogItem[]>([]);
  const [publishers, setPublishers] = useState<CatalogItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchAll = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const [g, p] = await Promise.all([catalogService.getGenres(), catalogService.getPublishers()]);
      setGenres(g);
      setPublishers(p);
    } catch (err) {
      setError('Errore nel caricamento del catalogo');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAll();
  }, [fetchAll]);

  const addGenre = async (name: string) => {
    await catalogService.addGenre(name);
    await fetchAll();
  };
  const updateGenre = async (id: string, name: string) => {
    await catalogService.updateGenre(id, name);
    await fetchAll();
  };
  const deleteGenre = async (id: string) => {
    await catalogService.deleteGenre(id);
    await fetchAll();
  };

  const addPublisher = async (name: string) => {
    await catalogService.addPublisher(name);
    await fetchAll();
  };
  const updatePublisher = async (id: string, name: string) => {
    await catalogService.updatePublisher(id, name);
    await fetchAll();
  };
  const deletePublisher = async (id: string) => {
    await catalogService.deletePublisher(id);
    await fetchAll();
  };

  return {
    genres,
    publishers,
    loading,
    error,
    addGenre,
    updateGenre,
    deleteGenre,
    addPublisher,
    updatePublisher,
    deletePublisher,
  };
}
