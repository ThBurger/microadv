import { Injectable, signal } from '@angular/core';
import { supabase } from './supabase.service';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private _isLoggedIn = signal(false);

  get isLoggedIn() {
    return this._isLoggedIn;
  }

  async checkUser() {
    const { data } = await supabase.auth.getUser();
    this._isLoggedIn.set(!!data.user);
    return data.user;
  }

  async login(email: string, password: string) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) throw error;
    this._isLoggedIn.set(!!data.user);
    return data;
  }

  async signup(email: string, password: string) {
    const { data, error } = await supabase.auth.signUp({ email, password });
    if (error) throw error;
    // signup may not immediately return a logged-in user depending on settings
    this._isLoggedIn.set(!!data.user);
    return data;
  }

  async logout() {
    const { error } = await supabase.auth.signOut();
    if (error) throw error;
    this._isLoggedIn.set(false);
  }
}
