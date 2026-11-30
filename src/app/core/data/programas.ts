import { Documento } from '../models/portal';

/**
 * Programas de la Secretaría. Por ahora ninguno tiene documento publicado («Sin enlace»):
 * cuando lo tengan, cambia `tipo: 'Sin enlace'` por `url: 'ruta/al/archivo.pdf'` y aparece el botón «Ver».
 */
export const PROGRAMAS: Documento[] = [
  { titulo: 'Junta directiva', tipo: 'Sin enlace' },
  { titulo: 'Programa de Mejoramiento de la Gestión Administrativa', tipo: 'Sin enlace' },
  { titulo: 'Programa de Seguimiento y Control', tipo: 'Sin enlace' },
];
