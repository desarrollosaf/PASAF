import { GrupoDocumentos } from '../models/portal';

export const ARCHIVO_TITULO = 'Unidad Coordinadora de Gestión Documental y Administración de Archivos';

export const ARCHIVO_OBJETIVO =
  'Gestionar la integración, administración, organización, resguardo y conservación del acervo documental, así como administrar el archivo del Poder Legislativo.';

export const ARCHIVO_FUNCIONES: string[] = [
  'Operar los archivos de trámite, concentración e histórico;',
  'Aplicar criterios específicos en materia de organización y conservación de archivos;',
  'Elaborar el Programa Anual de Desarrollo Archivístico;',
  'Ejecutar los procesos de valoración documental en coordinación con las unidades administrativas y áreas operativas del sistema institucional de archivos;',
  'Ejecutar en coordinación con las unidades administrativas y áreas operativas del sistema institucional de archivos los procesos de disposición documental;',
  'Elaborar el programa de capacitación e impartir asesoría técnica en materia de gestión documental y administración de archivos;',
  'Aplicar tecnologías de la información y comunicación destinadas a la modernización, digitalización, y automatización de los procesos archivisticos;',
  'Las demás que le confieran otras disposiciones jurídicas y normativas aplicables.',
];

/** Documentos por año (el más reciente primero). Cada documento es un PDF que se abre en pestaña nueva. */
export const ARCHIVO_DOCUMENTOS: GrupoDocumentos[] = [
  {
    titulo: '2026',
    documentos: [
      { titulo: 'Fe de erratas a los Criterios para la Integración, Organización, Identificación, Desincorporación Y Transferencia de Expedientes de Trámite Concluido al Archivo de Concentración del Poder Legislativo del Estado de México', url: 'SERVICIOS/2026/archivo/Fe_de_erratas_criterios.pdf' },
      { titulo: 'Criterios para la Integración, Organización, Identificación, Desincorporación Y Transferencia de Expedientes de Trámite Concluido al Archivo de Concentración del Poder Legislativo del Estado de México', url: 'SERVICIOS/2026/archivo/CRITERIOS_AT_2026.pdf' },
      { titulo: 'Programa Anual de Desarrollo Archivístico 2026 Poder Legislativo del Estado de México', url: 'SERVICIOS/2026/archivo/PADA2026_PLEM.pdf' },
      { titulo: 'Informe de Cumplimiento del Programa Anual de Desarrollo Archivístico 2025 del Poder Legislativo del Estado de México', url: 'SERVICIOS/2025/archivo/Informe%20de%20Cumplimiento%20PADA%202025.pdf' },
      { titulo: 'Cuadro General de Clasificación Archivística del Poder Legislativo del Estado de México', url: 'SERVICIOS/2026/archivo/CUADRO%20CLASIFICACIÓN%202026.pdf' },
      { titulo: 'Catálogo de Disposición Documental del Poder Legislativo del Estado de México', url: 'SERVICIOS/2026/archivo/CADIDO%202026.pdf' },
      { titulo: 'Criterios para la Baja Documental y Transferencia Secundaria de Expedientes en el Poder Legislativo del Estado de México', url: 'SERVICIOS/2026/archivo/CRITERIOS%20DE%20BAJA.pdf' },
      { titulo: 'Reglas de Operación del Grupo Interdisciplinario del Poder Legislativo del Estado de México', url: 'SERVICIOS/2026/archivo/Reglas%20de%20Operación%20GIPLEM.pdf' },
    ],
  },
  {
    titulo: '2024',
    documentos: [
      { titulo: 'Criterios para la Elaboración del Catálogo de Disposición Documental del Poder Legislativo del Estado de México', url: 'SERVICIOS/2024/cat_disp_doc/CRITERIOS_ELABORACIÓN_CADIDO_JULIO2024.pdf' },
    ],
  },
];
