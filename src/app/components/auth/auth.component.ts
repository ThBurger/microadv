import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-auth',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './auth.component.html',
  styleUrls: ['./auth.component.scss']
})
export class AuthComponent {
  private auth = inject(AuthService);
  private router = inject(Router);

  // login form
  loginEmail = signal('');
  loginPassword = signal('');

  // signup form
  signupEmail = signal('');
  signupPassword = signal('');

  loading = signal(false);
  message = signal('');
  error = signal('');

  async doLogin() {
    this.error.set('');
    this.message.set('');
    try {
      this.loading.set(true);
      await this.auth.login(this.loginEmail(), this.loginPassword());
      this.message.set('Login successful');
      // navigate to landing
      this.router.navigate(['/']);
    } catch (err: any) {
      console.error(err);
      this.error.set(err?.message || 'Login failed');
    } finally {
      this.loading.set(false);
      setTimeout(() => this.message.set(''), 3000);
    }
  }

  async doSignup() {
    this.error.set('');
    this.message.set('');
    try {
      this.loading.set(true);
      await this.auth.signup(this.signupEmail(), this.signupPassword());
      this.message.set('Signup successful — check your email if confirmation required');
      this.router.navigate(['/']);
    } catch (err: any) {
      console.error(err);
      this.error.set(err?.message || 'Signup failed');
    } finally {
      this.loading.set(false);
      setTimeout(() => this.message.set(''), 4000);
    }
  }
}
