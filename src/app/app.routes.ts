import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Secretaría de Administración y Finanzas',
    loadComponent: () => import('./features/inicio/inicio').then((m) => m.Inicio),
  },
  // Páginas del portal que aún no se migran a Angular
  {
    path: '**',
    title: 'Sección en preparación · Secretaría de Administración y Finanzas',
    loadComponent: () => import('./features/pendiente/pendiente').then((m) => m.Pendiente),
  },
];
