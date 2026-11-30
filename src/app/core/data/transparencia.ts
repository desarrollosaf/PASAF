import { Bloque } from '../models/portal';

/** Numeralia en Transparencia (SAF): solicitudes por mes y otros recursos. */
export const TRANSPARENCIA: Bloque[] = [
  {
    tipo: 'tabla',
    encabezados: ['Solicitudes 2025', 'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre', 'Total'],
    columnasNegritas: [13],
    filas: [
      ['INFORMACIÓN PÚBLICA', '9', '10', '31', '13', '21', '13', '88', '20', '16', '6', '7', '7', '241'],
      ['DATOS PERSONALES', '0', '0', '0', '0', '0', '0', '0', '0', '0', '1', '1', '0', '2'],
    ],
  },
  {
    tipo: 'tabla',
    encabezados: ['Solicitudes 2026', 'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre', 'Total'],
    columnasNegritas: [13],
    filas: [
      ['INFORMACIÓN PÚBLICA', '8', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '8'],
      ['DATOS PERSONALES', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0', '0'],
    ],
  },
  {
    tipo: 'documentos',
    documentos: [
      { titulo: 'Verificación Virtual INFOEM', url: 'trans_rev.html', ruta: '/transparencia/verificacion-infoem', tipo: 'Página' },
    ],
  },
];
