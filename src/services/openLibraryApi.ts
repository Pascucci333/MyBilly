import type { OpenLibraryResult, BookSearchResult, SearchFilters } from '../types';

const BASE_URL = 'https://openlibrary.org/search.json';
const CACHE_KEY = 'mybilly_ol_cache';
const MAX_CACHE_ENTRIES = 20;

/** Converte codici ISO 639-2 (OpenLibrary) in ISO 639-1 a 2 lettere (app) */
const OL_TO_LANG: Record<string, string> = {
  ita: 'it', eng: 'en', fre: 'fr', ger: 'de', spa: 'es', por: 'pt',
};

/** Converte codici ISO 639-1 (app) in ISO 639-2 usati nei filtri OpenLibrary */
const LANG_TO_OL: Record<string, string> = {
  it: 'ita', en: 'eng', fr: 'fre', de: 'ger', es: 'spa', pt: 'por',
};

interface CacheEntry {
  query: string;
  results: BookSearchResult[];
  timestamp: number;
}

function getCache(): CacheEntry[] {
  try {
    const raw = sessionStorage.getItem(CACHE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function setCache(entries: CacheEntry[]) {
  sessionStorage.setItem(CACHE_KEY, JSON.stringify(entries.slice(-MAX_CACHE_ENTRIES)));
}

function getCachedResult(cacheKey: string): BookSearchResult[] | null {
  const cache = getCache();
  const entry = cache.find((e) => e.query === cacheKey);
  if (entry && Date.now() - entry.timestamp < 5 * 60 * 1000) {
    return entry.results;
  }
  return null;
}

function addToCache(cacheKey: string, results: BookSearchResult[]) {
  const cache = getCache();
  const filtered = cache.filter((e) => e.query !== cacheKey);
  filtered.push({ query: cacheKey, results, timestamp: Date.now() });
  setCache(filtered);
}

function normalizeOL(r: OpenLibraryResult): BookSearchResult {
  const lang3 = r.language?.[0] ?? '';
  return {
    sourceId: r.key,
    source: 'openlibrary',
    title: r.title,
    authors: r.author_name,
    publisher: r.publisher?.[0],
    publishDate: r.first_publish_year?.toString(),
    isbn13: r.isbn?.find((i) => i.length === 13),
    isbn10: r.isbn?.find((i) => i.length === 10),
    pageCount: r.number_of_pages_median,
    language: OL_TO_LANG[lang3],
    coverUrl:      r.cover_i ? `https://covers.openlibrary.org/b/id/${r.cover_i}-M.jpg` : undefined,
    coverUrlSmall: r.cover_i ? `https://covers.openlibrary.org/b/id/${r.cover_i}-S.jpg` : undefined,
    subjects: r.subject?.slice(0, 5),
    openLibraryKey: r.key,
  };
}

export async function searchOpenLibrary(
  filters: SearchFilters,
  signal?: AbortSignal
): Promise<BookSearchResult[]> {
  const hasAny = Object.values(filters).some((v) => v?.trim());
  if (!hasAny) return [];

  const params = new URLSearchParams({
    limit: '10',
    fields: 'key,title,author_name,publisher,first_publish_year,isbn,number_of_pages_median,cover_i,language,subject',
  });

  if (filters.isbn?.trim()) {
    params.set('isbn', filters.isbn.trim());
  } else {
    if (filters.title?.trim())     params.set('title',     filters.title.trim());
    if (filters.author?.trim())    params.set('author',    filters.author.trim());
    if (filters.publisher?.trim()) params.set('publisher', filters.publisher.trim());
    // Converte il codice 2 lettere dell'app nel codice 3 lettere di OpenLibrary
    if (filters.language?.trim()) {
      const olCode = LANG_TO_OL[filters.language.trim()];
      if (olCode) params.set('language', olCode);
    }
  }

  const cacheKey = JSON.stringify(filters);
  const cached = getCachedResult(cacheKey);
  if (cached) return cached;

  const url = `${BASE_URL}?${params.toString()}`;
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`OpenLibrary API error: ${response.status}`);
  }

  const data = await response.json();
  const raw: OpenLibraryResult[] = data.docs ?? [];
  const results = raw.map(normalizeOL);

  addToCache(cacheKey, results);
  return results;
}
