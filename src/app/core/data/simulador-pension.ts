import { Enlace } from '../models/portal';

/**
 * Simulador de Pensión (subpágina de la Dirección de Administración y Desarrollo de Personal).
 * Cifras tomadas de la Ley de Seguridad Social para los Servidores Públicos del Estado de México y Municipios (ISSEMyM).
 * TODO: que el área valide las cifras y la versión de la ley que aplica antes de publicar.
 */
export const SIMULADOR_PENSION_TITULO = 'Simulador de Pensión';

/** Porcentaje de la pensión por jubilación sobre el sueldo de referencia. */
export const PORCENTAJE_JUBILACION = 95;
/** Años de servicio mínimos para la pensión por jubilación. */
export const ANIOS_JUBILACION = 35;

/**
 * Pensión por retiro por edad y tiempo de servicios: porcentaje del sueldo de referencia según los años de servicio.
 * De 1 a 15 años: 40 %; luego sube 2 puntos por año hasta 60 % con 25 años.
 * TODO: completar los años 26 a 34 con la tabla de la ley.
 */
export const TABLA_RETIRO: Record<number, number> = Object.fromEntries([
  ...Array.from({ length: 15 }, (_, i) => [i + 1, 40]),
  ...Array.from({ length: 10 }, (_, i) => [16 + i, 42 + i * 2]),
]);

/** Ligas de consulta. */
export const SIMULADOR_PENSION_LIGAS: Enlace[] = [
  {
    texto: 'Ley de Seguridad Social para los Servidores Públicos del Estado de México y Municipios (ISSEMyM)',
    url: 'https://www.issemym.gob.mx/sites/www.issemym.gob.mx/files/Ley%20de%20Seguridad%20Social%20para%20los%20Servidores%20P%C3%BAblicos%20del%20Estado%20de%20M%C3%A9xico%20y%20Municipios%20(1).pdf',
    externo: true,
  },
  { texto: 'Prontuario del ISSEMyM', url: 'https://www.issemym.gob.mx/sites/www.issemym.gob.mx/files/PRONTUARIO%20DIGITAL-3_0.pdf', externo: true },
];
