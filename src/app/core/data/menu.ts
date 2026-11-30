import { Enlace } from '../models/portal';

/** Páginas de «Acerca de la Secretaría» (submenú, cajón y barra lateral). */
export const ACERCA_DE: Enlace[] = [
  { texto: 'Antecedentes', url: 'antecedentes.html', ruta: '/antecedentes' },
  { texto: 'Filosofía', url: 'filosofia.html', ruta: '/filosofia' },
  { texto: 'Funciones', url: 'funciones.html', ruta: '/funciones' },
  { texto: 'Directorio', url: 'directorio.html', ruta: '/directorio' },
];

/** Resto del menú principal. */
export const SECCIONES: Enlace[] = [
  { texto: 'Unidades administrativas', url: 'u_admin.html', ruta: '/unidades-administrativas' },
  { texto: 'Marco Jurídico', url: 'm_juridico.html', ruta: '/marco-juridico' },
  { texto: 'Intranet', url: 'https://administracionyfinanzasplem.gob.mx/intranet/login', externo: true },
];
