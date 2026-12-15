import { Enlace } from '../models/portal';

/** Servicio Social (Dirección de Administración y Desarrollo de Personal). */
export const SERVICIO_SOCIAL_TITULO = 'Servicio Social';

/** Lineamientos estatales de servicio social. TODO: poner la URL oficial de la página de la Secretaría. */
export const SERVICIO_SOCIAL_LINEAMIENTOS: Enlace = {
  texto: 'Servicio Social | Secretaría de Educación, Ciencia, Tecnología e Innovación',
  url: '#',
  externo: true,
};

/** Directorio del Poder Legislativo (página del portal). */
export const SERVICIO_SOCIAL_DIRECTORIO: Enlace = {
  texto: 'Directorio del Poder Legislativo',
  url: 'directorio.html',
  ruta: '/directorio',
};

/**
 * Formato de solicitud para descargar.
 * El archivo va en `public/docs/rrhh/` (se sirve como /docs/rrhh/...).
 */
export const SERVICIO_SOCIAL_FORMATO = {
  texto: 'Descargar formato de solicitud',
  url: 'docs/rrhh/formato-solicitud-servicio-social.pdf',
  archivo: 'formato-solicitud-servicio-social.pdf',
};
