export type GiftOptionId = 'discord_nitro' | 'steam_game' | 'google_play' | 'free_choice';

export interface GiftOption {
  id: GiftOptionId;
  label: string;
  detailLabel?: string;
}

export interface Letter {
  title: string;
  paragraphs: string[];
  signature: string;
}

export interface Birthday {
  title: string;
  message: string;
  giftIntro: string;
}
