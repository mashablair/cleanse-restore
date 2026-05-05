import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/landing/landing').then(m => m.LandingComponent),
  },
  {
    path: 'signup',
    loadComponent: () => import('./pages/auth/signup').then(m => m.SignupComponent),
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/auth/login').then(m => m.LoginComponent),
  },
  {
    path: 'onboarding',
    loadComponent: () => import('./pages/onboarding/onboarding').then(m => m.OnboardingComponent),
    canActivate: [authGuard],
  },
  {
    path: 'dashboard',
    loadComponent: () => import('./pages/dashboard/dashboard').then(m => m.DashboardComponent),
    canActivate: [authGuard],
  },
  {
    path: 'faq',
    loadComponent: () => import('./pages/faq/faq').then(m => m.FaqComponent),
  },
  {
    path: 'schedule',
    loadComponent: () => import('./pages/schedule/schedule').then(m => m.ScheduleComponent),
  },
  {
    path: '**',
    redirectTo: '',
  },
];
