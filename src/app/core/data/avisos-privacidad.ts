import { Bloque } from '../models/portal';

/** Avisos de Privacidad, en el orden en que se muestran. */
export const AVISOS_PRIVACIDAD: Bloque[] = [
  {
    tipo: 'documentos',
    documentos: [
      { titulo: 'Poder Legislativo.', url: 'https://legislacion.congresoedomex.gob.mx/avisosdeprivacidad', tipo: 'Enlace' },
      { titulo: 'Dirección de Adminstración y Desarrollo de Personal.', url: 'docs/ap/AP_DADP.pdf' },
      { titulo: 'Servicio Médico del Poder Legislativo.', url: 'docs/ap/AP_Serv_Medico.pdf' },
      { titulo: 'Jardín de Niños del Poder Legislativo.', url: 'docs/ap/AP_JardindeNinos.pdf' },
    ],
  },
];
