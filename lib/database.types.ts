export type MoodType = "calm" | "okay" | "stressed" | "anxious" | "sad";
export type RatingType = "better" | "not_really" | null;

export interface Video {
  id: string;
  title: string;
  description: string | null;
  mood_type: MoodType;
  video_url: string;
  thumbnail_url: string | null;
  duration_seconds: number;
  created_at: string;
}

export interface Session {
  id: string;
  device_id: string;
  mood_before: MoodType;
  video_id: string;
  rating: RatingType;
  completed: boolean;
  watched_seconds: number;
  created_at: string;
}

export interface Database {
  public: {
    Tables: {
      videos: {
        Row: Video;
        Insert: Omit<Video, "id" | "created_at">;
        Update: Partial<Omit<Video, "id" | "created_at">>;
      };
      sessions: {
        Row: Session;
        Insert: Omit<Session, "id" | "created_at">;
        Update: Partial<Omit<Session, "id" | "created_at">>;
      };
    };
  };
}

