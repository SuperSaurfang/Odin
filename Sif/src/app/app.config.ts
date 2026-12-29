import { ApplicationConfig } from "@angular/core";
import { provideRouter } from "@angular/router";

import { provideEnvironment } from '../environments/environemnt.provider';
import { routes } from './app.routing';


export const appConfig: ApplicationConfig = {
    providers: [
        provideEnvironment(),
        provideRouter(routes)
    ]
}