/**
 * Enlace genérico del portal.
 * `ruta` = página ya migrada a Angular (navega sin recargar); si no hay `ruta`, se usa `url`.
 * `externo` = se abre en pestaña nueva.
 */
export interface Enlace {
  texto: string;
  url: string;
  ruta?: string;
  externo?: boolean;
}

/** Una persona del directorio. Puede tener más de un puesto (p. ej. dos servicios médicos). */
export interface Persona {
  id: string;
  nombre: string;
  area: string;
  puestos: { cargo: string; telefono?: string; correo?: string }[];
}

/** Una unidad administrativa, con enlaces opcionales a sus páginas o documentos. */
export interface Unidad {
  id: string;
  nombre: string;
  parrafos: string[];
  ligas?: Enlace[];
}

/** Documento de una lista de descargas. Por omisión es un PDF que se abre en pestaña nueva. */
export interface Documento {
  titulo: string;
  /** Sin `url` el documento se lista sin botón «Ver» (p. ej. tipo 'Sin enlace') */
  url?: string;
  /** Etiqueta que se muestra junto al título (por omisión 'PDF') */
  tipo?: string;
  /** Página ya migrada a Angular: el botón «Ver» navega con routerLink a esta ruta (en la misma pestaña) */
  ruta?: string;
  /** true = se abre en la misma pestaña */
  mismaPestana?: boolean;
}

/** Grupo de documentos con subtítulo opcional (p. ej. «Primer trimestre»). */
export interface GrupoDocumentos {
  titulo?: string;
  documentos: Documento[];
}

/** Pestaña de una página de documentos (p. ej. un año). */
export interface PestanaDocumentos {
  titulo: string;
  grupos: GrupoDocumentos[];
}

/** Pestaña con un segundo nivel de pestañas (p. ej. año → trimestres). */
export interface PestanaAnidada {
  titulo: string;
  subpestanas: PestanaDocumentos[];
}

/**
 * Bloque de contenido de una página de texto (párrafos, títulos, viñetas, tablas y listas de documentos),
 * en el orden en que se muestran. Lo dibuja <app-pagina-interior [bloques]="…">.
 */
export type Bloque =
  | { tipo: 'parrafo'; texto: string }
  | { tipo: 'titulo'; texto: string }
  | { tipo: 'vinetas'; elementos: string[]; negritas?: boolean }
  /**
   * Cada celda es texto; un salto de línea (\n) se muestra como cambio de renglón.
   * `columnasNegritas`: índices de columnas (desde 0) que van en negritas completas, p. ej. una columna «Total».
   */
  | { tipo: 'tabla'; encabezados: string[]; filas: string[][]; columnasNegritas?: number[] }
  | { tipo: 'documentos'; documentos: Documento[] };

/** Un momento de la cronología (Antecedentes). */
export interface Hito {
  fecha: string;
  parrafos: string[];
}

/** Un aviso del panel oscuro de la portada. */
export interface Aviso {
  icono: string;
  categoria: string;
  titulo: string;
  descripcion: string;
  url: string;
  externo?: boolean;
  /** Texto de la llamada a la acción: «Consultar», «Abrir documento»… */
  accion: string;
  /** Enlace secundario opcional (p. ej. una guía en PDF) */
  extra?: Enlace;
}

/** Pestaña de avisos agrupados por tema. */
export interface TemaAvisos {
  tema: string;
  avisos: Aviso[];
}

/** Tarjeta de acceso (Servicios y sistemas, Accesos institucionales). */
export interface Acceso {
  icono: string;
  titulo: string;
  url: string;
  /** Página ya migrada a Angular (navega sin recargar); si no hay `ruta`, se usa `url` */
  ruta?: string;
  externo?: boolean;
}
