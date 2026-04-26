import { Injectable } from '@angular/core';
import { supabase } from './supabase.service';

@Injectable({
  providedIn: 'root'
})
export class SavedService {

  async save(adventureId: string) {
    const user = await supabase.auth.getUser();

    const { error } = await supabase
      .from('saved_adventures')
      .insert([
        {
          user_id: user.data.user?.id,
          adventure_id: adventureId
        }
      ]);

    if (error) throw error;
  }

  async unsave(adventureId: string) {
    const user = await supabase.auth.getUser();

    const { error } = await supabase
      .from('saved_adventures')
      .delete()
      .eq('user_id', user.data.user?.id)
      .eq('adventure_id', adventureId);

    if (error) throw error;
  }

  async getSaved() {
    const user = await supabase.auth.getUser();

    const { data, error } = await supabase
      .from('saved_adventures')
      .select('adventure_id')
      .eq('user_id', user.data.user?.id);

    if (error) throw error;

    return data.map(d => d.adventure_id);
  }
}
