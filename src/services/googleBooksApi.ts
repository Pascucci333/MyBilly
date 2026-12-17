import type { BookSearchResult, SearchFilters } from '../types';

const BASE_URL = 'https://www.googleapis.com/books/v1/volumes';
const API_KEY  = import.meta.env.VITE_GOOGLE_BOOKS_API_KEY as string | undefined;
const CACHE_KEY = 'mybilly_gb_cache';
const MAX_CACHE_ENTRIES = 20;

interface GBVolumeInfo {
  title: string;
  authors?: string[];
  publisher?: string;
  publishedDate?: string;
  industryIdentifiers?: { type: string; identifier: string }[];
  pageCount?: number;
  categories?: string[];
  language?: string;
  imageLinks?: { smallThumbnail?: string; thumbnail?: string };
}

interface GBVolume {
  id: string;
  volumeInfo: GBVolumeInfo;
}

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

/** Forza HTTPS sugli URL delle copertine Google Books */
function toHttps(url?: string): string | undefined {
  return url?.replace(/^http:/, 'https:');
}

function normalizeGB(vol: GBVolume): BookSearchResult {
  const vi = vol.volumeInfo;
  const ids = vi.industryIdentifiers ?? [];
  return {
    sourceId: vol.id,
    source: 'googlebooks',
    title: vi.title,
    authors: vi.authors,
    publisher: vi.publisher,
    publishDate: vi.publishedDate?.slice(0, 4), // solo l'anno
    isbn13: ids.find((i) => i.type === 'ISBN_13')?.identifier,
    isbn10: ids.find((i) => i.type === 'ISBN_10')?.identifier,
    pageCount: vi.pageCount,
    language: vi.language, // già ISO 639-1 a 2 lettere
    coverUrl:      toHttps(vi.imageLinks?.thumbnail),
    coverUrlSmall: toHttps(vi.imageLinks?.smallThumbnail),
    subjects: vi.categories?.slice(0, 5),
  };
}

export async function searchGoogleBooks(
  filters: SearchFilters,
  signal?: AbortSignal
): Promise<BookSearchResult[]> {
  const queryParts: string[] = [];

  if (filters.isbn?.trim()) {
    queryParts.push(`isbn:${filters.isbn.trim()}`);
  } else {
    if (filters.title?.trim())     queryParts.push(`intitle:${filters.title.trim()}`);
    if (filters.author?.trim())    queryParts.push(`inauthor:${filters.author.trim()}`);
    if (filters.publisher?.trim()) queryParts.push(`inpublisher:${filters.publisher.trim()}`);
  }

  if (queryParts.length === 0) return [];

  const params = new URLSearchParams({
    q:          queryParts.join('+'),
    maxResults: '10',
    printType:  'books',
    fields:     'items(id,volumeInfo(title,authors,publisher,publishedDate,industryIdentifiers,pageCount,categories,language,imageLinks))',
  });

  if (filters.language?.trim()) {
    params.set('langRestrict', filters.language.trim());
  }
  if (API_KEY) {
    params.set('key', API_KEY);
  }

  const cacheKey = `gb:${JSON.stringify(filters)}`;
  const cached = getCachedResult(cacheKey);
  if (cached) return cached;

  const url = `${BASE_URL}?${params.toString()}`;
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error(`Google Books API error: ${response.status}`);
  }

  const data = await response.json();
  const items: GBVolume[] = data.items ?? [];
  const results = items.map(normalizeGB);

  addToCache(cacheKey, results);
  return results;
}
