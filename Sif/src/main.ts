import { enableProdMode, importProvidersFrom } from '@angular/core';

import { environment } from './environments/environment';
import { ENV, getEnv } from 'src/environments/environemnt.provider';
import { BrowserModule, bootstrapApplication } from '@angular/platform-browser';
import { AppRoutingModule } from './app/app.routing';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import { AppComponent } from './app/app.component';

if (environment.production) {
  enableProdMode();
}

bootstrapApplication(AppComponent, {
    providers: [
        importProvidersFrom(BrowserModule, AppRoutingModule, FontAwesomeModule),
        { provide: ENV, useFactory: getEnv },
    ]
})
  .catch(err => console.error(err));
