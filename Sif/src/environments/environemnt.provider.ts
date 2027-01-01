import { InjectionToken } from '@angular/core';
import { environment } from './environment';
import { Environemnt } from './iEnvironment';

export const ENV = new InjectionToken<Environemnt>('env');

export function getEnv(): Environemnt {
  return environment;
}

export function provideEnvironment() {
  return {
    provide: ENV, 
    useFactory: getEnv
  }
}
