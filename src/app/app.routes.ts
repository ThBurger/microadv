import { Routes } from '@angular/router';

export const routes: Routes = [
    {
    path: '',
    loadComponent: () =>
      import('./components/landing/landing-page.component').then(m => m.LandingPageComponent)
  },
  {
    path: 'discover',
    loadComponent: () => import('./components/adventures/adventure-search.component').then((m) => m.AdventureSearchComponent)
  },
  {
    path: 'discover/:id',
    loadComponent: () => import('./components/adventures/adventure-details.component').then((m) => m.AdventureDetailsComponent)
  },
  {
    path: 'generator',
    loadComponent: () => import('./components/adventures/adventure-generator.component').then((m) => m.AdventureGeneratorComponent)
  },
  {
    path: 'auth',
    loadComponent: () => import('./components/auth/auth.component').then(m => m.AuthComponent)
  }
];
