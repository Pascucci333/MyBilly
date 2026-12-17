import { useState } from 'react';
import { Filter, X, ChevronDown, ChevronUp } from 'lucide-react';

interface FilterOption {
  value: string;
  label: string;
  count?: number;
}

interface FilterGroup {
  id: string;
  label: string;
  options: FilterOption[];
  value: string;
  onChange: (value: string) => void;
}

interface FilterBarProps {
  filters: FilterGroup[];
  /** Extra content slot for date range or other custom inputs */
  children?: React.ReactNode;
  /** Whether any filter is active */
  hasActiveFilters: boolean;
  onResetAll: () => void;
}

export function FilterBar({ filters, children, hasActiveFilters, onResetAll }: FilterBarProps) {
  const [expanded, setExpanded] = useState(false);

  const activeCount = filters.filter((f) => f.value !== '').length + (hasActiveFilters && filters.every((f) => f.value === '') ? 1 : 0);

  return (
    <div className="space-y-3">
      {/* Toggle row */}
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={() => setExpanded(!expanded)}
          className={`flex items-center gap-2 px-3 py-2 rounded-xl text-sm font-medium transition-all border ${
            hasActiveFilters
              ? 'border-forest/30 bg-forest/5 text-forest'
              : 'border-foreground/10 bg-surface text-foreground/60 hover:text-foreground/80'
          }`}
        >
          <Filter size={14} />
          <span>Filtri</span>
          {hasActiveFilters && (
            <span className="ml-1 w-5 h-5 rounded-full bg-forest text-white text-[10px] flex items-center justify-center font-bold">
              {activeCount}
            </span>
          )}
          {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>

        {hasActiveFilters && (
          <button
            onClick={onResetAll}
            className="text-xs text-foreground/50 hover:text-foreground/70 underline transition-colors"
          >
            Reset filtri
          </button>
        )}
      </div>

      {/* Filters panel */}
      {expanded && (
        <div className="flex flex-wrap items-end gap-3 p-4 rounded-2xl bg-surface border border-foreground/5 animate-in fade-in slide-in-from-top-1 duration-200">
          {filters.map((filter) => (
            <div key={filter.id} className="flex flex-col gap-1 min-w-0 w-full sm:w-auto">
              <label className="text-[11px] font-medium text-foreground/50 uppercase tracking-wide">{filter.label}</label>
              <div className="relative">
                <select
                  value={filter.value}
                  onChange={(e) => filter.onChange(e.target.value)}
                  className={`appearance-none w-full sm:w-auto pl-3 pr-8 py-2 rounded-lg border text-sm focus:outline-none focus:ring-2 focus:ring-forest/30 transition-colors cursor-pointer max-w-full ${
                    filter.value
                      ? 'border-forest/30 bg-forest/5 text-forest font-medium'
                      : 'border-foreground/10 bg-background text-foreground/70'
                  }`}
                >
                  <option value="">Tutti</option>
                  {filter.options.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                      {opt.label}{opt.count != null ? ` (${opt.count})` : ''}
                    </option>
                  ))}
                </select>
                <ChevronDown size={12} className="absolute right-2.5 top-1/2 -translate-y-1/2 text-foreground/40 pointer-events-none" />
                {filter.value && (
                  <button
                    type="button"
                    onClick={() => filter.onChange('')}
                    className="absolute -right-1 -top-1 w-4 h-4 rounded-full bg-forest text-white flex items-center justify-center"
                  >
                    <X size={10} />
                  </button>
                )}
              </div>
            </div>
          ))}
          {children}
        </div>
      )}
    </div>
  );
}
