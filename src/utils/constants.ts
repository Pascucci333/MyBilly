import type { UserProfile } from '../types';

export const USERS: UserProfile[] = [
  { id: 'giulia', name: 'Giulia', avatarColor: '#C4956A' },
  { id: 'alessio', name: 'Alessio', avatarColor: '#2D4A3E' },
];

export const LANGUAGES = [
  { code: 'it', label: 'Italiano' },
  { code: 'en', label: 'Inglese' },
  { code: 'fr', label: 'Francese' },
  { code: 'de', label: 'Tedesco' },
  { code: 'es', label: 'Spagnolo' },
  { code: 'pt', label: 'Portoghese' },
  { code: 'other', label: 'Altro' },
] as const;

export const STATUS_LABELS: Record<string, string> = {
  da_leggere: 'Da leggere',
  in_lettura: 'In lettura',
  completato: 'Completato',
  abbandonato: 'Abbandonato',
};

export const STATUS_COLORS: Record<string, string> = {
  da_leggere: 'badge-da-leggere',
  in_lettura: 'badge-in-lettura',
  completato: 'badge-completato',
  abbandonato: 'badge-abbandonato',
};

export const PRIORITY_LABELS: Record<string, string> = {
  alta: 'Alta',
  media: 'Media',
  bassa: 'Bassa',
};

export const PRIORITY_COLORS: Record<string, string> = {
  alta: 'badge-alta',
  media: 'badge-media',
  bassa: 'badge-bassa',
};

export const LANGUAGE_FLAGS: Record<string, string> = {
  it: '🇮🇹',
  en: '🇬🇧',
  fr: '🇫🇷',
  de: '🇩🇪',
  es: '🇪🇸',
  pt: '🇵🇹',
  other: '🌐',
};
