import type { GiftOption } from '../types/content';

export const RELATIONSHIP_START = '2026-01-22T15:38:00-05:00';
export const BIRTHDAYS = {
  him: { month: 4, day: 6 },
  her: { month: 9, day: 12 },
} as const;
export const MONTHSARY_DAY = 22;

export const SESSION_HOURS = 24;
export const MIN_QUESTION_HOURS = 1;

export const HEART_DAYS_PER_LEVEL = 3;
export const HEART_MAX_LEVEL = 121;

export const TYPEWRITER_MS_PER_CHAR = 25;
export const PETAL_COUNT = 30;
export const PETAL_DURATION_MS = 30000;
export const MUSIC_TARGET_VOLUME = 0.25;
export const MUSIC_FADE_MS = 3000;

export const CAROUSEL_SLOTS = 5;
export const IMAGE_WIDTHS = [480, 960, 1600] as const;
export const LYRICS_IMAGE_WIDTH = 1200;
export const WEBP_QUALITY = 0.8;
export const SIGNED_URL_TTL_SECONDS = 3600;

export const GIFT_OPTIONS: GiftOption[] = [
  { id: 'discord_nitro', label: 'Discord Nitro' },
  { id: 'steam_game', label: 'Juego de Steam', detailLabel: '¿Qué juego quieres?' },
  { id: 'google_play', label: 'Tarjeta de regalo de Google Play' },
  { id: 'free_choice', label: 'Lo que tú quieras', detailLabel: '¿Qué te gustaría?' },
];
