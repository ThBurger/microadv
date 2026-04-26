export interface Adventure {
  id: string;
  title: string;
  description: string;

  latitude: number;
  longitude: number;

  duration_minutes?: number;
  best_time?: string;
  mood?: string;

  creator_id: string;

  created_at: string;
  updated_at: string;
}
