import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-navigation',
  templateUrl: './navigation.component.html',
  styleUrl: './navigation.component.scss'
})
export class NavigationComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  isLoggedIn = this.authService.isLoggedIn;

  navigateToLanding() {
    this.router.navigate(['/']);
  }

  navigateToGenerator() {
    this.router.navigate(['/generator']);
  }

  navigateToAuth() {
    this.router.navigate(['/auth']);
  }

  login() {
    // kept for compatibility; navigate to auth page
    this.navigateToAuth();
  }

  logout() {
    this.authService.logout();
  }

  signup() {
    // navigate to auth/signup section
    this.navigateToAuth();
  }
}
