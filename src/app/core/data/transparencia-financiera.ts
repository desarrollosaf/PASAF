import { Acceso, Enlace } from '../models/portal';

/**
 * Transparencia Financiera (antes: administracionyfinanzasplem.gob.mx/transparenciafinanciera, vista Laravel).
 * Tarjetas de cumplimiento; `ruta` = página ya migrada a Angular.
 */
export const TRANSPARENCIA_FINANCIERA: Acceso[] = [
  { icono: 'documento', titulo: 'Cumplimiento al Título Cuarto', url: '#', ruta: '/transparencia-financiera/titulo-cuarto' },
  { icono: 'documento', titulo: 'Cumplimiento al Título Quinto', url: '#', ruta: '/transparencia-financiera/titulo-quinto' },
  { icono: 'balanza', titulo: 'Ley de Disciplina Financiera', url: '#', ruta: '/transparencia-financiera/ley-de-disciplina-financiera' },
  { icono: 'portapapeles', titulo: 'Otras obligaciones', url: '#', ruta: '/transparencia-financiera/otras-obligaciones' },
];

/** Botón de regreso de las subpáginas a Transparencia Financiera. */
export const REGRESO_TRANSPARENCIA_FINANCIERA: Enlace = {
  texto: 'Regresar',
  url: '#',
  ruta: '/transparencia-financiera',
};
