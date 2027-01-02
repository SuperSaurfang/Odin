import { Router, CanActivateFn } from '@angular/router';
import { UserService } from '@app/core/services';
import { inject } from '@angular/core';

export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  const userService = inject(UserService);

  const hasPermission = userService.hasUserPermission(route.data['roles']);

  if (hasPermission) {
    return true;
  }

  if(!userService.isAuthenticated()) { 
    userService.loginWithRedirect();
    return false;
  }

  // In modernem Angular gibt man statt router.navigate() oft direkt eine UrlTree zurück:
  return router.createUrlTree(['/blog']);
};
