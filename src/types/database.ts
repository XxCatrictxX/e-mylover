export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          username: string;
          role: string;
          created_at: string;
        };
        Insert: {
          id: string;
          username: string;
          role?: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          username?: string;
          role?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      gift_choice: {
        Row: {
          user_id: string;
          option: string;
          detail: string | null;
          chosen_at: string;
          due_at: string;
          delivered_at: string | null;
        };
        Insert: {
          user_id?: string;
          option: string;
          detail?: string | null;
          chosen_at?: string;
          due_at?: string;
          delivered_at?: string | null;
        };
        Update: {
          user_id?: string;
          option?: string;
          detail?: string | null;
          chosen_at?: string;
          due_at?: string;
          delivered_at?: string | null;
        };
        Relationships: [];
      };
      questions: {
        Row: {
          id: string;
          author_id: string;
          text: string;
          punishment: string | null;
          deadline_hours: number;
          deadline_at: string;
          created_at: string;
          answer: string | null;
          answered_at: string | null;
          punishment_done: boolean;
        };
        Insert: {
          id?: string;
          author_id?: string;
          text: string;
          punishment?: string | null;
          deadline_hours: number;
          deadline_at?: string;
          created_at?: string;
          answer?: string | null;
          answered_at?: string | null;
          punishment_done?: boolean;
        };
        Update: {
          id?: string;
          author_id?: string;
          text?: string;
          punishment?: string | null;
          deadline_hours?: number;
          deadline_at?: string;
          created_at?: string;
          answer?: string | null;
          answered_at?: string | null;
          punishment_done?: boolean;
        };
        Relationships: [];
      };
      conflicts: {
        Row: {
          id: string;
          occurred_on: string;
          title: string;
          description: string | null;
          learned: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          occurred_on: string;
          title: string;
          description?: string | null;
          learned?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          occurred_on?: string;
          title?: string;
          description?: string | null;
          learned?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      swiftie_tracks: {
        Row: {
          id: string;
          position: number;
          title: string;
          lyrics_image_path: string;
          audio_path: string;
          created_at: string;
        };
        Insert: {
          id?: string;
          position: number;
          title: string;
          lyrics_image_path: string;
          audio_path: string;
          created_at?: string;
        };
        Update: {
          id?: string;
          position?: number;
          title?: string;
          lyrics_image_path?: string;
          audio_path?: string;
          created_at?: string;
        };
        Relationships: [];
      };
      pins: {
        Row: {
          id: string;
          image_path: string;
          width: number | null;
          height: number | null;
          caption: string | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          image_path: string;
          width?: number | null;
          height?: number | null;
          caption?: string | null;
          created_at?: string;
        };
        Update: {
          id?: string;
          image_path?: string;
          width?: number | null;
          height?: number | null;
          caption?: string | null;
          created_at?: string;
        };
        Relationships: [];
      };
      pin_likes: {
        Row: {
          pin_id: string;
          user_id: string;
        };
        Insert: {
          pin_id: string;
          user_id?: string;
        };
        Update: {
          pin_id?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: 'pin_likes_pin_id_fkey';
            columns: ['pin_id'];
            isOneToOne: false;
            referencedRelation: 'pins';
            referencedColumns: ['id'];
          },
        ];
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
}

type Tables<TableName extends keyof Database['public']['Tables']> = Database['public']['Tables'][TableName]['Row'];

export type Profile = Tables<'profiles'>;
export type GiftChoice = Tables<'gift_choice'>;
export type Question = Tables<'questions'>;
export type Conflict = Tables<'conflicts'>;
export type SwiftieTrack = Tables<'swiftie_tracks'>;
export type Pin = Tables<'pins'>;
export type PinLike = Tables<'pin_likes'>;
