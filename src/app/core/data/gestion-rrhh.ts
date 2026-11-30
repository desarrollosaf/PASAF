import { Documento } from '../models/portal';

export const GESTION_RRHH_TITULO = 'Dirección de Administración y Desarrollo de Personal';

export const GESTION_RRHH_ENTRADA =
  'La Secretaría de Administración y Finanzas a través de la Dirección de Administración y Desarrollo de Personal, pone a tu disposición los siguientes sistemas de información con la finalidad de modernizar y simplificar los procesos de administración de los recursos humanos y su desarrollo.';

/** Sistemas de información de la Dirección de Administración y Desarrollo de Personal. */
export const GESTION_RRHH_SISTEMAS: Documento[] = [
  {
    titulo: 'Sistema Integral de Profesionalización y Desarrollo de Personal',
    url: 'https://siasaf.gob.mx/sicursos/login',
    tipo: 'Enlace',
    mismaPestana: true,
  },
];
