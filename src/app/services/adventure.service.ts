import { Injectable } from '@angular/core';
import { supabase } from './supabase.service';
import { Adventure } from '../models/adventure.model';

@Injectable({
  providedIn: 'root'
})
export class AdventureService {

  async getAll(): Promise<Adventure[]> {
    const { data, error } = await supabase
      .from('adventures')
      .select('*');

    if (error) throw error;
    return data as Adventure[];
  }

  async create(adventure: Partial<Adventure>) {
    const user = await supabase.auth.getUser();

    const { data, error } = await supabase
      .from('adventures')
      .insert([
        {
          ...adventure,
          creator_id: user.data.user?.id
        }
      ])
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async update(id: string, updates: Partial<Adventure>) {
    const { data, error } = await supabase
      .from('adventures')
      .update(updates)
      .eq('id', id)
      .select()
      .single();

    if (error) throw error;
    return data;
  }

  async delete(id: string) {
    const { error } = await supabase
      .from('adventures')
      .delete()
      .eq('id', id);

    if (error) throw error;
  }
}
