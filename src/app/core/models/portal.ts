/** Enlace genérico del portal. `externo` = se abre en pestaña nueva. */
export interface Enlace {
  texto: string;
  url: string;
  externo?: boolean;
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
  externo?: boolean;
}
