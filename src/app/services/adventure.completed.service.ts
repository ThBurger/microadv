import { Injectable } from '@angular/core';
import { supabase } from './supabase.service';

@Injectable({
  providedIn: 'root'
})
export class CompletedService {

  async complete(adventureId: string, note?: string) {
    const user = await supabase.auth.getUser();

    const { error } = await supabase.from('completed_adventures')
      .insert([
        {
          user_id: user.data.user?.id,
          adventure_id: adventureId,
          note
        }
      ]);

    if (error) throw error;
  }

  async getCompleted() {
    const user = await supabase.auth.getUser();

    const { data, error } = await supabase
      .from('completed_adventures')
      .select('*')
      .eq('user_id', user.data.user?.id);

    if (error) throw error;

    return data;
  }
}
