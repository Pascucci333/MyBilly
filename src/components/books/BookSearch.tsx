import { useState, useRef, useEffect } from 'react';
<<<<<<< HEAD
import { Search, X, BookOpen, Globe } from 'lucide-react';
import { useOpenLibrary } from '../../hooks/useOpenLibrary';
import type { BookSearchResult, BookSource, SearchFilters } from '../../types';
import { LANGUAGES } from '../../utils/constants';

=======
import { Search, X, BookOpen, Globe, Camera } from 'lucide-react';
import { useOpenLibrary } from '../../hooks/useOpenLibrary';
import { searchOpenLibrary } from '../../services/openLibraryApi';
import { searchGoogleBooks } from '../../services/googleBooksApi';
import { BarcodeScanner } from './BarcodeScanner';
import type { BookSearchResult, BookSource, SearchFilters } from '../../types';
import { LANGUAGES } from '../../utils/constants';

/** Alcune edizioni non riportano il numero di pagine (o lo riportano a 0) su una fonte: prova l'altra fonte per ISBN */
async function enrichMissingPageCount(result: BookSearchResult): Promise<BookSearchResult> {
  const isbn = result.isbn13 ?? result.isbn10;
  const hasPageCount = typeof result.pageCount === 'number' && result.pageCount > 0;
  if (hasPageCount || !isbn) return result;

  try {
    const altSearch = result.source === 'googlebooks' ? searchOpenLibrary : searchGoogleBooks;
    const altResults = await altSearch({ isbn });
    const pageCount = altResults.find((r) => typeof r.pageCount === 'number' && r.pageCount > 0)?.pageCount;
    return pageCount ? { ...result, pageCount } : result;
  } catch {
    return result;
  }
}

>>>>>>> master
interface BookSearchProps {
  onSelect: (result: BookSearchResult) => void;
}

const inputBase = 'w-full px-3 py-2 rounded-lg border border-foreground/10 bg-surface text-foreground text-xs placeholder:text-foreground/35 focus:outline-none focus:ring-2 focus:ring-forest/20 transition-all';

export function BookSearch({ onSelect }: BookSearchProps) {
<<<<<<< HEAD
  const [source, setSource]       = useState<BookSource>('openlibrary');
=======
  const [source, setSource]       = useState<BookSource>('googlebooks');
  const [showScanner, setShowScanner] = useState(false);
  const isMobile = typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
>>>>>>> master
  const [isbnMode, setIsbnMode]   = useState(false);
  const [isbn, setIsbn]           = useState('');
  const [title, setTitle]         = useState('');
  const [author, setAuthor]       = useState('');
  const [publisher, setPublisher] = useState('');
  const [language, setLanguage]   = useState('');
  const [showDropdown, setShowDropdown] = useState(false);
  const [focusIndex, setFocusIndex]     = useState(-1);
  const { results, loading, search, clearResults } = useOpenLibrary();
  const containerRef    = useRef<HTMLDivElement>(null);
  const primaryInputRef = useRef<HTMLInputElement>(null);

  // Reset focus index when results change
  useEffect(() => { setFocusIndex(-1); }, [results]);

  // Clear results immediately when source changes
  useEffect(() => {
    clearResults();
    setShowDropdown(false);
  }, [source, clearResults]);

  // Build filters and fire search when any input changes
  useEffect(() => {
    if (isbnMode) {
      if (isbn.trim()) {
        search({ isbn: isbn.trim() }, source);
        setShowDropdown(true);
      } else {
        clearResults();
        setShowDropdown(false);
      }
      return;
    }

    const filters: SearchFilters = {};
    if (title.trim())     filters.title     = title.trim();
    if (author.trim())    filters.author    = author.trim();
    if (publisher.trim()) filters.publisher = publisher.trim();
    if (language)         filters.language  = language;

    if (Object.keys(filters).length > 0) {
      search(filters, source);
      setShowDropdown(true);
    } else {
      clearResults();
      setShowDropdown(false);
    }
  }, [isbnMode, isbn, title, author, publisher, language, source, search, clearResults]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

<<<<<<< HEAD
  const handleSelect = (result: BookSearchResult) => {
    onSelect(result);
    setIsbn(''); setTitle(''); setAuthor(''); setPublisher(''); setLanguage('');
    clearResults();
    setShowDropdown(false);
=======
  const handleSelect = async (result: BookSearchResult) => {
    setIsbn(''); setTitle(''); setAuthor(''); setPublisher(''); setLanguage('');
    clearResults();
    setShowDropdown(false);
    onSelect(await enrichMissingPageCount(result));
>>>>>>> master
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!showDropdown || results.length === 0) return;
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setFocusIndex((i) => Math.min(i + 1, results.length - 1));
        break;
      case 'ArrowUp':
        e.preventDefault();
        setFocusIndex((i) => Math.max(i - 1, 0));
        break;
      case 'Enter':
        e.preventDefault();
        if (focusIndex >= 0) handleSelect(results[focusIndex]);
        break;
      case 'Escape':
        setShowDropdown(false);
        break;
    }
  };

  const switchToIsbnMode = () => {
    setIsbnMode(true);
    setTitle(''); setAuthor(''); setPublisher(''); setLanguage('');
    clearResults();
  };

  const switchToTitleMode = () => {
    setIsbnMode(false);
    setIsbn('');
    clearResults();
  };

  const sourceBtn = (active: boolean) =>
    `flex items-center gap-1.5 px-3 py-1.5 text-xs rounded-lg font-medium transition-colors ${
      active
        ? 'bg-forest text-white btn-primary'
        : 'bg-foreground/5 text-foreground/60 hover:bg-foreground/10'
    }`;

  const modeBtn = (active: boolean) =>
    `px-3 py-1.5 text-xs rounded-lg font-medium transition-colors ${
      active
        ? 'bg-forest/15 text-forest dark:bg-forest/25 dark:text-forest-light'
        : 'bg-foreground/5 text-foreground/50 hover:bg-foreground/10'
    }`;

  return (
    <div ref={containerRef} className="relative">
      {/* Source selector */}
      <div className="flex gap-2 mb-2">
        <button type="button" onClick={() => setSource('openlibrary')} className={sourceBtn(source === 'openlibrary')}>
          <BookOpen size={13} />
          OpenLibrary
        </button>
        <button type="button" onClick={() => setSource('googlebooks')} className={sourceBtn(source === 'googlebooks')}>
          <Globe size={13} />
          Google Books
        </button>
      </div>

      {/* Mode switcher */}
      <div className="flex gap-2 mb-3">
        <button type="button" onClick={switchToTitleMode} className={modeBtn(!isbnMode)}>
          Titolo / Autore
        </button>
        <button type="button" onClick={switchToIsbnMode} className={modeBtn(isbnMode)}>
          ISBN
        </button>
      </div>

      {isbnMode ? (
        /* ── ISBN mode ── */
<<<<<<< HEAD
        <div className="relative">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40 pointer-events-none" />
          <input
            ref={primaryInputRef}
            type="text"
            value={isbn}
            onChange={(e) => setIsbn(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => results.length > 0 && setShowDropdown(true)}
            placeholder="Inserisci ISBN..."
            className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-foreground/10 bg-surface text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-forest/30 transition-all"
            aria-label="Cerca libro per ISBN"
            aria-autocomplete="list"
            aria-expanded={showDropdown}
          />
          {isbn && (
            <button type="button" onClick={() => { setIsbn(''); clearResults(); }}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/40 hover:text-foreground/60"
              aria-label="Cancella ISBN">
              <X size={16} />
            </button>
          )}
          {loading && (
            <div className="absolute right-10 top-1/2 -translate-y-1/2">
              <div className="w-4 h-4 border-2 border-forest/30 border-t-forest rounded-full animate-spin" />
            </div>
          )}
=======
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40 pointer-events-none" />
            <input
              ref={primaryInputRef}
              type="text"
              value={isbn}
              onChange={(e) => setIsbn(e.target.value)}
              onKeyDown={handleKeyDown}
              onFocus={() => results.length > 0 && setShowDropdown(true)}
              placeholder="Inserisci ISBN..."
              className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-foreground/10 bg-surface text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-forest/30 transition-all"
              aria-label="Cerca libro per ISBN"
              aria-autocomplete="list"
              aria-expanded={showDropdown}
            />
            {isbn && (
              <button type="button" onClick={() => { setIsbn(''); clearResults(); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/40 hover:text-foreground/60"
                aria-label="Cancella ISBN">
                <X size={16} />
              </button>
            )}
            {loading && (
              <div className="absolute right-10 top-1/2 -translate-y-1/2">
                <div className="w-4 h-4 border-2 border-forest/30 border-t-forest rounded-full animate-spin" />
              </div>
            )}
          </div>
          {isMobile && (
            <button
              type="button"
              onClick={() => setShowScanner(true)}
              className="self-stretch px-3.5 rounded-xl bg-forest text-white hover:bg-forest/90 transition-colors shadow-md shadow-forest/20 flex items-center"
              aria-label="Scannerizza ISBN con fotocamera"
            >
              <Camera size={18} />
            </button>
          )}
>>>>>>> master
        </div>
      ) : (
        /* ── Titolo + filtri cumulativi ── */
        <div className="space-y-2">
          {/* Titolo (input principale) */}
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground/40 pointer-events-none" />
            <input
              ref={primaryInputRef}
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              onKeyDown={handleKeyDown}
              onFocus={() => results.length > 0 && setShowDropdown(true)}
              placeholder="Cerca per titolo..."
              className="w-full pl-10 pr-10 py-2.5 rounded-xl border border-foreground/10 bg-surface text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-forest/30 transition-all"
              aria-label="Cerca libro per titolo"
              aria-autocomplete="list"
              aria-expanded={showDropdown}
            />
            {title && (
              <button type="button" onClick={() => setTitle('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-foreground/40 hover:text-foreground/60"
                aria-label="Cancella titolo">
                <X size={16} />
              </button>
            )}
            {loading && (
              <div className="absolute right-10 top-1/2 -translate-y-1/2">
                <div className="w-4 h-4 border-2 border-forest/30 border-t-forest rounded-full animate-spin" />
              </div>
            )}
          </div>

          {/* Filtri aggiuntivi: autore, editore, lingua */}
          <div className="flex gap-2">
            <div className="relative flex-1 min-w-0">
              <input
                type="text"
                value={author}
                onChange={(e) => setAuthor(e.target.value)}
                placeholder="Autore"
                className={author ? `${inputBase} pr-6` : inputBase}
                aria-label="Filtra per autore"
              />
              {author && (
                <button type="button" onClick={() => setAuthor('')}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 text-foreground/30 hover:text-foreground/60 p-0.5"
                  aria-label="Rimuovi filtro autore">
                  <X size={10} />
                </button>
              )}
            </div>
            <div className="relative flex-1 min-w-0">
              <input
                type="text"
                value={publisher}
                onChange={(e) => setPublisher(e.target.value)}
                placeholder="Editore"
                className={publisher ? `${inputBase} pr-6` : inputBase}
                aria-label="Filtra per editore"
              />
              {publisher && (
                <button type="button" onClick={() => setPublisher('')}
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 text-foreground/30 hover:text-foreground/60 p-0.5"
                  aria-label="Rimuovi filtro editore">
                  <X size={10} />
                </button>
              )}
            </div>
            <select
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
              className="px-2 py-2 rounded-lg border border-foreground/10 bg-surface text-foreground text-xs focus:outline-none focus:ring-2 focus:ring-forest/20 transition-all"
              aria-label="Filtra per lingua"
            >
              <option value="">Lingua</option>
              {LANGUAGES.filter((l) => l.code !== 'other').map((l) => (
                <option key={l.code} value={l.code}>{l.label}</option>
              ))}
            </select>
          </div>
        </div>
      )}

      {showDropdown && results.length > 0 && (
        <ul
          role="listbox"
          className="absolute top-full left-0 z-50 mt-2 w-full max-h-80 overflow-auto rounded-xl border border-foreground/10 bg-surface shadow-xl"
        >
          {results.map((result, i) => (
            <li
              key={result.sourceId}
              role="option"
              aria-selected={i === focusIndex}
              className={`flex items-center gap-3 px-4 py-3 cursor-pointer transition-colors border-b border-foreground/5 last:border-0 ${
                i === focusIndex ? 'bg-forest/5' : 'hover:bg-foreground/3'
              }`}
              onClick={() => handleSelect(result)}
            >
              <div className="w-10 h-14 rounded overflow-hidden bg-foreground/5 flex-shrink-0">
                {(result.coverUrlSmall ?? result.coverUrl) ? (
                  <img
                    src={result.coverUrlSmall ?? result.coverUrl}
                    alt=""
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-xs text-foreground/30">📖</div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-foreground line-clamp-1">{result.title}</p>
                <p className="text-xs text-foreground/60 line-clamp-1">
                  {result.authors?.join(', ') || 'Autore sconosciuto'}
                </p>
                {result.publishDate && (
                  <p className="text-[10px] text-foreground/40 mt-0.5">{result.publishDate}</p>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
<<<<<<< HEAD
=======

      {/* Scanner ISBN (solo mobile, aperto da pulsante fotocamera in modalità ISBN) */}
      {showScanner && (
        <BarcodeScanner
          onScan={(isbn) => { setIsbn(isbn); setShowScanner(false); }}
          onClose={() => setShowScanner(false)}
        />
      )}
>>>>>>> master
    </div>
  );
}
