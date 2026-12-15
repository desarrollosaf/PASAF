import { Acceso, Documento, Enlace } from '../models/portal';

export const GESTION_RRHH_TITULO = 'Dirección de Administración y Desarrollo de Personal';

export const GESTION_RRHH_ENTRADA =
  'La Secretaría de Administración y Finanzas a través de la Dirección de Administración y Desarrollo de Personal, pone a tu disposición los siguientes sistemas de información con la finalidad de modernizar y simplificar los procesos de administración de los recursos humanos y su desarrollo.';

/**
 * Áreas de la Dirección (botones con el estilo de «Servicios y sistemas» de la página principal).
 * TODO: cambiar `url` (`#`) cuando se tengan las direcciones de las áreas que faltan.
 */
export const GESTION_RRHH_AREAS: Acceso[] = [
  { icono: 'personas', titulo: 'Departamento de Personal', url: '#', ruta: '/gestion-rrhh/departamento-de-personal' },
  { icono: 'nomina', titulo: 'Departamento de Nóminas', url: 'https://polemex.gob.mx/solicitud' },
  { icono: 'alcancia', titulo: 'Unidad de Caja de Ahorro', url: 'https://polemex.gob.mx/solicitud' },
  { icono: 'estudiante', titulo: 'Servicio Social', url: '#', ruta: '/gestion-rrhh/servicio-social' },
  { icono: 'calculadora', titulo: 'Simulador de Pensión', url: '#', ruta: '/gestion-rrhh/simulador-de-pension' },
  { icono: 'birrete', titulo: 'Sistema Integral de Profesionalización y Desarrollo de Personal', url: 'https://siasaf.gob.mx/sicursos/login' },
];

/** Botón de regreso de las subpáginas a Dirección de Administración y Desarrollo de Personal */
export const REGRESO_GESTION_RRHH: Enlace = {
  texto: 'Regresar',
  url: '#',
  ruta: '/gestion-rrhh',
};

/** Departamento de Personal (subpágina de Dirección de Administración y Desarrollo de Personal). */
export const DEPARTAMENTO_PERSONAL_TITULO = 'Departamento de Personal';

export const DEPARTAMENTO_PERSONAL_ENTRADA =
  'Departamento de Desarrollo de Personal, pone a tu disposición los siguientes sistemas de información con la finalidad de modernizar y simplificar los procesos de administración de los recursos humanos y su desarrollo.';

/** Sistemas del Departamento de Personal. TODO: poner la `url` del sistema. */
export const DEPARTAMENTO_PERSONAL_SISTEMAS: Documento[] = [
  { titulo: 'Departamento de Personal', url: '#', tipo: 'Enlace', mismaPestana: true },
];
