import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', title: 'Inicio', loadComponent: () => import('./pages/home/home').then((m) => m.Home) },
  {
    path: 'servicios',
    title: 'Servicios',
    loadComponent: () => import('./pages/services/services').then((m) => m.Services),
  },
  {
    path: 'contacto',
    title: 'Contacto',
    loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact),
  },
  { path: '**', redirectTo: '' },
];
