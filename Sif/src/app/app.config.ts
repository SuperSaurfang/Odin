import { ApplicationConfig, importProvidersFrom, inject, provideAppInitializer } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { fas } from '@fortawesome/free-solid-svg-icons';
import { far } from '@fortawesome/free-regular-svg-icons';
import { fab } from '@fortawesome/free-brands-svg-icons';

import { provideEnvironment, ENV } from '@environment/environemnt.provider';
import { routes } from './app.routing';
import { UserService, WindowsScrollService, RestService, SearchService } from './core/services';
import { CommentService } from '@app/shared/comments/services';
import { AuthClientConfig, authHttpInterceptorFn, provideAuth0 } from '@auth0/auth0-angular';
import { JwtModule } from '@auth0/angular-jwt';

export function tokenGetter() {
  return localStorage.getItem('access_token'); // Passe den Key an deinen Token-Namen an
}

function appInitializer() {
  const iconLibrary = inject(FaIconLibrary);
  const environment = inject(ENV);
  const authConfig = inject(AuthClientConfig);

  iconLibrary.addIconPacks(fas, far, fab);

  authConfig.set({
    domain: environment.auth0.domain,
    clientId: environment.auth0.clientId,
    cacheLocation: 'localstorage',
    useRefreshTokens: true,
    authorizationParams: {
      redirect_uri: environment.auth0.redirectUri,
      audience: environment.auth0.audience,
    },
    httpInterceptor: {
      allowedList: [`${environment.restApi}/dashboard/*`],
    },
  });
}

export const appConfig: ApplicationConfig = {
  providers: [
    provideEnvironment(),
    provideHttpClient(withInterceptors([authHttpInterceptorFn])),
    provideRouter(routes),
    provideAuth0(),
    provideAppInitializer(appInitializer),

    importProvidersFrom(
      JwtModule.forRoot({
        config: {
          tokenGetter: tokenGetter,
          allowedDomains: ['localhost:5001'], // Passe deine API-Domain an
          disallowedRoutes: [],
        },
      }),
    ),

    UserService,
    WindowsScrollService,
    RestService,
    SearchService,
    CommentService,
  ],
};
