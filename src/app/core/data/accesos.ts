import { Acceso, Enlace } from '../models/portal';

/** Accesos frecuentes debajo del buscador. */
export const ACCESOS_FRECUENTES: Enlace[] = [
  { texto: 'Mesa de Ayuda', url: 'https://siasaf.gob.mx/sitickets/entrar', externo: true },
  { texto: 'Gestión RR.HH.', url: 'SIPDP.html' },
  { texto: 'Sistema de Compras', url: 'https://documentacionsaf.gob.mx/sicoplem/licitaciones', externo: true },
  { texto: 'Directorio', url: 'directorio.html' },
];

/** Servicios y sistemas (antes: primer bloque de iconos). */
export const SERVICIOS: Acceso[] = [
  { icono: 'ticket', titulo: 'eService-Ticket', url: 'https://siasaf.gob.mx/sitickets/entrar', externo: true },
  { icono: 'balanza', titulo: 'Unidad de Igualdad de Género y Erradicación de la Violencia', url: 'https://administracionyfinanzasplem.gob.mx/genero' },
  { icono: 'bloques', titulo: 'Jardín de Niños', url: 'j_n.html' },
  { icono: 'archivo', titulo: 'Archivo General', url: 'archivo_g.html' },
  { icono: 'personas', titulo: 'Gestión RR.HH', url: 'SIPDP.html' },
  { icono: 'portapapeles', titulo: 'Programas', url: 'programas.html' },
  { icono: 'carrito', titulo: 'Sistema de Compras del Poder Legislativo del Estado de México', url: 'https://documentacionsaf.gob.mx/sicoplem/licitaciones', externo: true },
  { icono: 'ojo-palomita', titulo: 'Testigo Social', url: 'testigos.html' },
  { icono: 'maletin', titulo: 'Proveedores y Prestadores de Servicios', url: '/s_transaccional/principal/sec_tec_default_loguser.php' },
  { icono: 'lupa-palomita', titulo: 'SEvAC y Auditorías Externas', url: 'sevac.html' },
];

/** Accesos institucionales (antes: barra de iconos inferior). */
export const ACCESOS_INSTITUCIONALES: Acceso[] = [
  { icono: 'calendario-palomita', titulo: 'Programa Anual de Evaluación', url: 'pae.html', externo: true },
  { icono: 'escudo', titulo: 'Avisos de Privacidad', url: 'a_priv.html', externo: true },
  { icono: 'documento', titulo: 'Código de Ética', url: 'docs/cod_et/C_E.pdf', externo: true },
  { icono: 'ojo', titulo: 'Transparencia', url: 'trans.html', externo: true },
  { icono: 'correo', titulo: 'Correo Electrónico', url: 'https://login.microsoftonline.com', externo: true },
  { icono: 'barras', titulo: 'Transparencia Financiera', url: 'https://administracionyfinanzasplem.gob.mx/transparenciafinanciera', externo: true },
];
