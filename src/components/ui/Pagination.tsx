import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';

interface PaginationProps {
  page: number;
  totalPages: number;
  totalItems: number;
  startIndex: number;
  endIndex: number;
  onPageChange: (page: number) => void;
  className?: string;
}

/**
 * Compute a compact page list around the current page.
 * Example for 20 pages, current 10:  1 … 8 9 [10] 11 12 … 20
 */
function buildPageList(current: number, total: number): (number | 'ellipsis')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1);
  const pages: (number | 'ellipsis')[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) pages.push('ellipsis');
  for (let i = start; i <= end; i++) pages.push(i);
  if (end < total - 1) pages.push('ellipsis');
  pages.push(total);
  return pages;
}

export function Pagination({
  page,
  totalPages,
  totalItems,
  startIndex,
  endIndex,
  onPageChange,
  className = '',
}: PaginationProps) {
  if (totalItems === 0 || totalPages <= 1) {
    return totalItems > 0 ? (
      <div className={`flex justify-center items-center pt-6 text-xs text-foreground/40 ${className}`}>
        {totalItems} {totalItems === 1 ? 'risultato' : 'risultati'}
      </div>
    ) : null;
  }

  const pages = buildPageList(page, totalPages);
  const btnBase =
    'inline-flex items-center justify-center min-w-9 h-9 px-2.5 rounded-lg text-sm font-medium transition-all focus:outline-none focus:ring-2 focus:ring-forest/30 disabled:opacity-30 disabled:cursor-not-allowed';

  return (
    <nav
      aria-label="Paginazione"
      className={`flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 ${className}`}
    >
      <p className="text-xs text-foreground/50 tabular-nums">
        <span className="font-medium text-foreground/70">{startIndex + 1}</span>
        <span className="mx-1">–</span>
        <span className="font-medium text-foreground/70">{endIndex}</span>
        <span className="mx-1.5 text-foreground/30">/</span>
        <span>{totalItems}</span>
      </p>

      <div className="flex items-center gap-1">
        <button
          type="button"
          onClick={() => onPageChange(1)}
          disabled={page === 1}
          aria-label="Prima pagina"
          className={`${btnBase} text-foreground/60 hover:bg-foreground/5`}
        >
          <ChevronsLeft size={16} />
        </button>
        <button
          type="button"
          onClick={() => onPageChange(page - 1)}
          disabled={page === 1}
          aria-label="Pagina precedente"
          className={`${btnBase} text-foreground/60 hover:bg-foreground/5`}
        >
          <ChevronLeft size={16} />
        </button>

        {pages.map((p, i) =>
          p === 'ellipsis' ? (
            <span key={`e-${i}`} className="px-1 text-foreground/30 text-sm select-none">
              …
            </span>
          ) : (
            <button
              key={p}
              type="button"
              onClick={() => onPageChange(p)}
              aria-current={p === page ? 'page' : undefined}
              className={`${btnBase} tabular-nums ${
                p === page
                  ? 'bg-forest text-white shadow-sm'
                  : 'text-foreground/70 hover:bg-foreground/5'
              }`}
            >
              {p}
            </button>
          )
        )}

        <button
          type="button"
          onClick={() => onPageChange(page + 1)}
          disabled={page === totalPages}
          aria-label="Pagina successiva"
          className={`${btnBase} text-foreground/60 hover:bg-foreground/5`}
        >
          <ChevronRight size={16} />
        </button>
        <button
          type="button"
          onClick={() => onPageChange(totalPages)}
          disabled={page === totalPages}
          aria-label="Ultima pagina"
          className={`${btnBase} text-foreground/60 hover:bg-foreground/5`}
        >
          <ChevronsRight size={16} />
        </button>
      </div>
    </nav>
  );
}
