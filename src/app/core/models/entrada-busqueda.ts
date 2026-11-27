/** Renglón del índice del buscador de la portada. */
export interface EntradaBusqueda {
  /** Título */
  t: string;
  /** Destino (URL) */
  u: string;
  /** Grupo o descripción corta */
  g?: string;
  /** Palabras clave */
  k?: string;
  /** 1 = se abre en pestaña nueva */
  n?: number;
  /** Etiqueta: 'Sistema', 'PDF'… */
  e?: string;
  /** Categoría: 's' secciones (por omisión), 'p' personas, 'd' documentos */
  c?: 's' | 'p' | 'd';
}
