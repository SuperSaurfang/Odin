import { Injectable, computed, inject, signal } from '@angular/core';
import { AuthService, User } from '@auth0/auth0-angular';
import { ACCESS_TOKEN_KEY } from '@app/core/const';
import { JwtHelperService } from '@auth0/angular-jwt';
import { toSignal } from '@angular/core/rxjs-interop';

@Injectable()
export class UserService {
  private authService = inject(AuthService);
  private jwtHelper = inject(JwtHelperService);

  public readonly user = toSignal(this.authService.user$, { initialValue: null });
  public readonly isAuthenticated = toSignal(this.authService.isAuthenticated$, { initialValue: false });
  public readonly isLoading = toSignal(this.authService.isLoading$, {initialValue: true});

  private readonly accessToken = signal<string | null>(localStorage.getItem(ACCESS_TOKEN_KEY));

  public readonly permissions = computed<string[]>(() => {
    const token = this.accessToken();
    if (!token) return [];
    const decoded = this.jwtHelper.decodeToken(token);
    return Array.isArray(decoded?.['permissions']) ? decoded['permissions'] : [];
  });

  constructor() {
    this.authService.isAuthenticated$.subscribe(isAuth => {
      if (isAuth) {
        this.authService.getAccessTokenSilently().subscribe({
          next: token => {
            if (token) {
              localStorage.setItem(ACCESS_TOKEN_KEY, token);
              this.accessToken.set(token);
            }
          },
          error: () => this.clearToken(),
        });
      } else {
        this.clearToken();
      }
    });
  }

  private clearToken(): void {
    localStorage.removeItem(ACCESS_TOKEN_KEY);
    this.accessToken.set(null);
  }

  public loginWithRedirect() {
    this.authService.loginWithRedirect();
  }

  public logout() {
    this.clearToken();
    this.authService.logout();
  }

  public hasUserPermission(permission: string | string[]): boolean {
    const userPerms = this.permissions();
    if (!userPerms.length) return false;

    if (Array.isArray(permission)) {
      return permission.some(p => userPerms.includes(p));
    }
    return userPerms.includes(permission);
  }
}
