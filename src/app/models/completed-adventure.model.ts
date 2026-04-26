export interface CompletedAdventure {
  id: string;
  user_id: string;
  adventure_id: string;

  note?: string;
  photo_url?: string;

  completed_at: string;
}
