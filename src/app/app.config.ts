import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';

import { routes } from './app.routes';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { importProvidersFrom } from '@angular/core';
import { provideNoopAnimations } from '@angular/platform-browser/animations';
import { LayoutModule } from '@angular/cdk/layout';
import { provideHttpClient, withFetch, withInterceptors } from '@angular/common/http';
import { AuthorisetojkenService } from './services/authorisetojken.service'; 

export const appConfig: ApplicationConfig = {
  providers: [provideZoneChangeDetection({ eventCoalescing: true }), provideRouter(routes), 
    provideClientHydration(withEventReplay()),
    provideNoopAnimations(),importProvidersFrom(LayoutModule),provideHttpClient(withFetch()), provideHttpClient(
      withInterceptors([ AuthorisetojkenService])
    )]
};
