import { ApplicationConfig, inject, provideAppInitializer } from "@angular/core";
import { provideRouter } from "@angular/router";
import { FaIconLibrary } from '@fortawesome/angular-fontawesome';
import { fas } from '@fortawesome/free-solid-svg-icons';
import { far } from '@fortawesome/free-regular-svg-icons';
import { fab } from '@fortawesome/free-brands-svg-icons';

import { provideEnvironment } from '@environment/environemnt.provider';
import { routes } from './app.routing';

function appInitializer() {
    const iconLibrary = inject(FaIconLibrary);
    iconLibrary.addIconPacks(fas, far, fab);
}


export const appConfig: ApplicationConfig = {
    providers: [
        provideEnvironment(),
        provideRouter(routes),
        provideAppInitializer(appInitializer),
    ]
}