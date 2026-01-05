import { Injectable, inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
import { take, map } from 'rxjs/operators';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.isAuthenticated$.pipe(
    take(1),
    map(isAuthenticated => {
      if (isAuthenticated) {
        return true;
      }
      router.navigate(['/login']);
      return false;
    })
  );
};

export const adminGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.isAdmin$.pipe(
    take(1),
    map(isAdmin => {
      console.log('AdminGuard: Checking admin access, isAdmin:', isAdmin);
      if (isAdmin) {
        console.log('AdminGuard: Access granted');
        return true;
      }
      console.log('AdminGuard: Access denied, redirecting to unauthorized');
      router.navigate(['/unauthorized']);
      return false;
    })
  );
};

export const editGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return authService.canEdit$.pipe(
    take(1),
    map(canEdit => {
      if (canEdit) {
        return true;
      }
      router.navigate(['/unauthorized']);
      return false;
    })
  );
};

