import { Bloque } from '../models/portal';

/** Transparencia (SAF): verificación virtual del INFOEM. */
export const TRANSPARENCIA_DETALLE: Bloque[] = [
  {
    tipo: 'tabla',
    encabezados: ['Recursos de revisión\naño 2019', 'Enero', 'Febrero', 'Marzo', 'Total'],
    columnasNegritas: [4],
    filas: [
      ['Acceso a información pública', '2', '0', '0', '2'],
      ['Acceso a datos personales', '0', '0', '0', '0'],
    ],
  },
];
