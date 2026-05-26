import type { Timestamp } from 'firebase/firestore';

export function formatDate(timestamp: Timestamp | undefined | null): string {
  if (!timestamp) return '—';
  const date = timestamp.toDate();
  return date.toLocaleDateString('it-IT', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  });
}

export function formatDateShort(timestamp: Timestamp | undefined | null): string {
  if (!timestamp) return '—';
  const date = timestamp.toDate();
  return date.toLocaleDateString('it-IT', {
    day: 'numeric',
    month: 'short',
  });
}

export function formatMinutesToHours(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${mins}min`;
  if (mins === 0) return `${hours}h`;
  return `${hours}h ${mins}min`;
}

export function getCoverUrl(coverId: number | undefined, size: 'S' | 'M' | 'L' = 'M'): string | undefined {
  if (!coverId) return undefined;
  return `https://covers.openlibrary.org/b/id/${coverId}-${size}.jpg`;
}

export function truncate(text: string, maxLength: number): string {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '…';
}

export function dateToInputValue(timestamp: Timestamp | undefined | null): string {
  if (!timestamp) return '';
  const date = timestamp.toDate();
  return date.toISOString().split('T')[0];
}
