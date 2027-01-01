import { ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { UserService } from '@app/core/services';
import { Injectable, inject } from '@angular/core';

@Injectable()
export class AuthGuard  {
  private router = inject(Router);
  private userService = inject(UserService);

  


  constructor() {}

  canActivate(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): boolean {
    const hasPermission = this.userService.hasUserPermission(route.data.roles);
    if (hasPermission) {
      return true;
    } else {
      this.userService.isAuthenticated().subscribe(isAuthenticated => {
        if (!isAuthenticated) {
          this.userService.loginWithRedirect();
        }
      });
      this.router.navigate(['/blog']);
      return false;
    }
  }
}
