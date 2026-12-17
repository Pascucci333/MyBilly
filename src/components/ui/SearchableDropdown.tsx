import { useState, useRef, useEffect, type ReactNode } from 'react';
import { ChevronDown, Search, X } from 'lucide-react';

interface SearchableDropdownOption {
  value: string;
  label: string;
  icon?: ReactNode;
}

interface SearchableDropdownProps {
  options: SearchableDropdownOption[];
  value: string;
  onChange: (value: string) => void;
  label?: string;
  placeholder?: string;
}

export function SearchableDropdown({ options, value, onChange, label, placeholder = 'Cerca e seleziona...' }: SearchableDropdownProps) {
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const selected = options.find((o) => o.value === value);

  const filtered = search.trim()
    ? options.filter((o) => o.label.toLowerCase().includes(search.toLowerCase()))
    : options;

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
        setSearch('');
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    if (open && inputRef.current) {
      inputRef.current.focus();
    }
  }, [open]);

  const handleSelect = (val: string) => {
    onChange(val);
    setOpen(false);
    setSearch('');
  };

  const handleClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onChange('');
    setSearch('');
  };

  return (
    <div className="flex flex-col gap-1.5 relative" ref={containerRef}>
      {label && <span className="text-sm font-medium text-foreground/70">{label}</span>}

      {/* Trigger button */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-4 py-2.5 rounded-xl border border-foreground/10 bg-surface text-foreground focus:outline-none focus:ring-2 focus:ring-forest/30 transition-all duration-200 text-left"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className={`flex-1 truncate ${selected ? '' : 'text-foreground/40'}`}>
          {selected ? (
            <span className="flex items-center gap-2">
              {selected.icon}
              {selected.label}
            </span>
          ) : (
            placeholder
          )}
        </span>
        <div className="flex items-center gap-1 flex-shrink-0 ml-2">
          {selected && (
            <span
              onClick={handleClear}
              className="p-0.5 rounded-full hover:bg-foreground/10 text-foreground/40 hover:text-foreground/60"
            >
              <X size={14} />
            </span>
          )}
          <ChevronDown size={16} className={`transition-transform duration-200 text-foreground/40 ${open ? 'rotate-180' : ''}`} />
        </div>
      </button>

      {/* Dropdown panel */}
      {open && (
        <div className="absolute z-50 top-full left-0 right-0 mt-1 rounded-xl border border-foreground/10 bg-surface shadow-xl overflow-hidden">
          {/* Search input */}
          <div className="flex items-center gap-2 px-3 py-2.5 border-b border-foreground/5">
            <Search size={14} className="text-foreground/40 flex-shrink-0" />
            <input
              ref={inputRef}
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Digita per cercare..."
              className="flex-1 bg-transparent text-sm text-foreground placeholder:text-foreground/30 outline-none"
            />
            {search && (
              <button type="button" onClick={() => setSearch('')} className="text-foreground/40 hover:text-foreground/60">
                <X size={14} />
              </button>
            )}
          </div>

          {/* Options list */}
          <ul className="max-h-52 overflow-auto py-1" role="listbox">
            {filtered.length === 0 ? (
              <li className="px-4 py-3 text-sm text-foreground/40 text-center">Nessun risultato</li>
            ) : (
              filtered.map((option) => (
                <li
                  key={option.value}
                  role="option"
                  aria-selected={option.value === value}
                  className={`px-4 py-2.5 cursor-pointer flex items-center gap-2 text-sm transition-colors
                    ${option.value === value ? 'text-forest font-medium bg-forest/5' : 'text-foreground hover:bg-forest/5'}`}
                  onClick={() => handleSelect(option.value)}
                >
                  {option.icon}
                  <span className="truncate">{option.label}</span>
                </li>
              ))
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
