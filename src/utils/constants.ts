import type { UserProfile } from '../types';

export const USERS: UserProfile[] = [
  { id: 'giulia', name: 'Giulia', avatarColor: '#C4956A' },
  { id: 'alessio', name: 'Alessio', avatarColor: '#2D4A3E' },
<<<<<<< HEAD
];

=======
  { id: 'damiano', name: 'Damiano', avatarColor: '#5B4A8A' },
  { id: 'gabriele', name: 'Gabriele', avatarColor: '#3B7A9E' },
  { id: 'alessandra', name: 'Alessandra', avatarColor: '#A0526B' },
  { id: 'giorgia', name: 'Giorgia', avatarColor: '#7A8B3E' },
  { id: 'roberto', name: 'Roberto', avatarColor: '#8B5E34' },
  { id: 'francesca', name: 'Francesca', avatarColor: '#3E6B6B' },
];

export const BOOKCLUB_RATING_CATEGORIES = [
  { key: 'genere', label: 'Genere' },
  { key: 'trama', label: 'Trama' },
  { key: 'personaggi', label: 'Personaggi' },
  { key: 'ambientazione', label: 'Ambientazione' },
  { key: 'temi_messaggio', label: 'Temi e messaggio' },
  { key: 'scrittura', label: 'Scrittura' },
] as const;

>>>>>>> master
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
<<<<<<< HEAD
=======

export const SERIES_STATUS_OPTIONS = [
  { value: 'in_corso', label: 'In corso' },
  { value: 'concluso', label: 'Conclusa (posseduta)' },
  { value: 'concluso_non_acquistato', label: 'Conclusa (non acquistata)' },
  { value: 'volume_singolo', label: 'Volume singolo' },
] as const;

export const SERIES_STATUS_LABELS: Record<string, string> = {
  in_corso: 'In corso',
  concluso: 'Conclusa',
  concluso_non_acquistato: 'Conclusa (non acquistata)',
  volume_singolo: 'Volume singolo',
};

export const SERIES_STATUS_COLORS: Record<string, string> = {
  in_corso: 'bg-gold/10 text-gold-dark',
  concluso: 'bg-forest/10 text-forest',
  concluso_non_acquistato: 'bg-foreground/10 text-foreground/60',
  volume_singolo: 'bg-foreground/10 text-foreground/60',
};
>>>>>>> master
