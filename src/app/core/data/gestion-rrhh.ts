import { Acceso } from '../models/portal';

export const GESTION_RRHH_TITULO = 'Dirección de Administración y Desarrollo de Personal';

export const GESTION_RRHH_ENTRADA =
  'La Secretaría de Administración y Finanzas a través de la Dirección de Administración y Desarrollo de Personal, pone a tu disposición los siguientes sistemas de información con la finalidad de modernizar y simplificar los procesos de administración de los recursos humanos y su desarrollo.';

/**
 * Áreas de la Dirección (botones con el estilo de «Servicios y sistemas» de la página principal).
 * TODO: cambiar `url` (`#`) cuando se tengan las direcciones de las áreas que faltan.
 */
export const GESTION_RRHH_AREAS: Acceso[] = [
  { icono: 'personas', titulo: 'Departamento de Personal', url: '#' },
  { icono: 'nomina', titulo: 'Departamento de Nóminas', url: 'https://polemex.gob.mx/solicitud' },
  { icono: 'alcancia', titulo: 'Unidad de Caja de Ahorro', url: '#' },
  { icono: 'manos', titulo: 'Servicio Social', url: '#' },
  { icono: 'birrete', titulo: 'Sistema Integral de Profesionalización y Desarrollo de Personal', url: 'https://siasaf.gob.mx/sicursos/login' },
];
