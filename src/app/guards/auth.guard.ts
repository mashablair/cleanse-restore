import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (authService.isAuthenticated()) {
    return true;
  }

  // If still loading, wait a moment
  if (authService.isLoading()) {
    return new Promise<boolean>((resolve) => {
      const check = setInterval(() => {
        if (!authService.isLoading()) {
          clearInterval(check);
          if (authService.isAuthenticated()) {
            resolve(true);
          } else {
            router.navigate(['/login']);
            resolve(false);
          }
        }
      }, 100);
    });
  }

  router.navigate(['/login']);
  return false;
};
