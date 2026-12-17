import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter, withInMemoryScrolling } from '@angular/router';
import { definePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';
import { providePrimeNG } from 'primeng/config';

import { routes } from './app.routes';

// Paleta basada en el gris Nepal (#8BA0B4); el tono 700 garantiza contraste AA con texto blanco.
const Nepal = definePreset(Aura, {
  semantic: {
    primary: {
      50: '#f3f6f9',
      100: '#e5ebf1',
      200: '#d5dee7',
      300: '#b4c3d1',
      400: '#9fb2c3',
      500: '#8ba0b4',
      600: '#6f869c',
      700: '#4f647a',
      800: '#3e5064',
      900: '#2f3e4f',
      950: '#25313f',
      color: '{primary.700}',
      contrastColor: '#ffffff',
      hoverColor: '{primary.800}',
      activeColor: '{primary.900}',
    },
  },
});

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withInMemoryScrolling({ scrollPositionRestoration: 'top' })),
    providePrimeNG({
      theme: {
        preset: Nepal,
        options: { darkModeSelector: '.app-dark' },
      },
    }),
  ],
};
