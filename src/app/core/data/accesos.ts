import { Acceso, Enlace } from '../models/portal';

/** Accesos frecuentes debajo del buscador. */
export const ACCESOS_FRECUENTES: Enlace[] = [
  { texto: 'Mesa de Ayuda', url: 'https://siasaf.gob.mx/sitickets/entrar', externo: true },
  { texto: 'Dirección de Administración y Desarrollo de Personal', url: 'SIPDP.html', ruta: '/gestion-rrhh' },
  { texto: 'Sistema de Compras', url: 'https://documentacionsaf.gob.mx/sicoplem/licitaciones', externo: true },
  { texto: 'Directorio', url: 'directorio.html', ruta: '/directorio' },
];

/** Servicios y sistemas (antes: primer bloque de iconos). */
export const SERVICIOS: Acceso[] = [
  { icono: 'ticket', titulo: 'Mesa de ayuda', url: 'https://siasaf.gob.mx/sitickets/entrar', externo: true },
  { icono: 'balanza', titulo: 'Unidad de Igualdad de Género y Erradicación de la Violencia', url: 'https://administracionyfinanzasplem.gob.mx/genero' },
  { icono: 'archivo', titulo: 'Acervo documental', url: 'archivo_g.html', ruta: '/archivo-general' },
  { icono: 'personas', titulo: 'Dirección de Administración y Desarrollo de Personal', url: 'SIPDP.html', ruta: '/gestion-rrhh' },
  { icono: 'portapapeles', titulo: 'Programas', url: 'programas.html', ruta: '/programas' },
  { icono: 'carrito', titulo: 'Sistema de Compras del Poder Legislativo del Estado de México', url: 'https://documentacionsaf.gob.mx/sicoplem/licitaciones', externo: true },
  { icono: 'ojo-palomita', titulo: 'Testigo Social', url: 'testigos.html', ruta: '/testigo-social' },
  { icono: 'maletin', titulo: 'Proveedores y Prestadores de Servicios', url: '/s_transaccional/principal/sec_tec_default_loguser.php' },
  { icono: 'lupa-palomita', titulo: 'SEvAC y Auditorías Externas', url: 'sevac.html', ruta: '/sevac' },
];

/** Accesos institucionales (antes: barra de iconos inferior). */
export const ACCESOS_INSTITUCIONALES: Acceso[] = [
  { icono: 'calendario-palomita', titulo: 'Programa Anual de Evaluación', url: 'pae.html', ruta: '/programa-anual-de-evaluacion' },
  { icono: 'escudo', titulo: 'Avisos de Privacidad', url: 'a_priv.html', ruta: '/avisos-de-privacidad' },
  { icono: 'documento', titulo: 'Código de Ética', url: 'https://administracionyfinanzasplem.gob.mx/docs/cod_et/C_E.pdf', externo: true },
  { icono: 'ojo', titulo: 'Transparencia', url: 'trans.html', ruta: '/transparencia' },
  { icono: 'correo', titulo: 'Correo Electrónico', url: 'https://login.microsoftonline.com', externo: true },
  { icono: 'barras', titulo: 'Transparencia Financiera', url: 'https://administracionyfinanzasplem.gob.mx/transparenciafinanciera', ruta: '/transparencia-financiera' },
];
