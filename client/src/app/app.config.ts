import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { routes } from './app.routes';

//registramos los servicios y funcionalidades que estarán disponibles
export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    //los enlaces con # bajan a su apartado
    provideRouter(routes, withInMemoryScrolling({ anchorScrolling: 'enabled' })),
    //permite hacer peticiones al servidor
    provideHttpClient()
  ]
};