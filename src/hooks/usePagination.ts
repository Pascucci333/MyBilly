import { useEffect, useMemo, useState } from 'react';

export interface UsePaginationOptions {
  pageSize?: number;
  /** When any value in this array changes, the page resets to 1 (use for filters/search). */
  resetDeps?: unknown[];
}

export interface UsePaginationResult<T> {
  page: number;
  setPage: (n: number) => void;
  pageSize: number;
  totalPages: number;
  totalItems: number;
  paginatedItems: T[];
  startIndex: number;
  endIndex: number;
  goToPrev: () => void;
  goToNext: () => void;
  canGoPrev: boolean;
  canGoNext: boolean;
}

const DEFAULT_PAGE_SIZE = 20;

export function usePagination<T>(
  items: T[],
  { pageSize = DEFAULT_PAGE_SIZE, resetDeps = [] }: UsePaginationOptions = {}
): UsePaginationResult<T> {
  const [page, setPage] = useState(1);

  // Reset to page 1 whenever any filter/search dependency changes
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { setPage(1); }, resetDeps);

  const totalItems = items.length;
  const totalPages = Math.max(1, Math.ceil(totalItems / pageSize));

  // Clamp page if items shrink below current page boundary
  useEffect(() => {
    if (page > totalPages) setPage(totalPages);
  }, [page, totalPages]);

  const startIndex = (page - 1) * pageSize;
  const endIndex = Math.min(startIndex + pageSize, totalItems);

  const paginatedItems = useMemo(
    () => items.slice(startIndex, endIndex),
    [items, startIndex, endIndex]
  );

  return {
    page,
    setPage,
    pageSize,
    totalPages,
    totalItems,
    paginatedItems,
    startIndex,
    endIndex,
    goToPrev: () => setPage((p) => Math.max(1, p - 1)),
    goToNext: () => setPage((p) => Math.min(totalPages, p + 1)),
    canGoPrev: page > 1,
    canGoNext: page < totalPages,
  };
}
