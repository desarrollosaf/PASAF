import { PestanaDocumentos } from '../models/portal';

/**
 * Cumplimiento al Título Quinto (LGCG): pestañas por año con información Trimestral, Semestral y Anual.
 * Antes: vista Laravel route('tituloQ'). Cada documento es un PDF que se abre en pestaña nueva.
 */
export const CUMPLIMIENTO_TITULO_QUINTO: PestanaDocumentos[] = [
  {
    titulo: '2026',
    grupos: [
      {
        titulo: 'Trimestral',
        documentos: [
          { titulo: 'a) Información de los montos efectivamente pagados durante el periodo por concepto de ayudas y subsidios (NA)', tipo: 'Sin enlace' },
        ],
      },
      {
        titulo: 'Semestral',
        documentos: [
          { titulo: 'a) Inventarios de Bienes Muebles e Inmuebles', url: 'docs/UIPPE/2026/ipc/4t/a)%20Inventarios%20Bienes%20Muebles%20e%20Inmuebles.pdf' },
          { titulo: 'b) Bienes Inmuebles Acumulado', url: 'docs/UIPPE/2026/ipc/4t/b)%20Bienes%20Inmuebles%20Acumulado.pdf' },
          { titulo: 'c) Bienes Muebles Acumulado', url: 'docs/UIPPE/2026/ipc/4t/c)%20Bienes%20Muebles%20Acumulado.pdf' },
        ],
      },
      {
        titulo: 'Anual',
        documentos: [
          { titulo: 'a) Manual Único de Contabilidad Gubernamental Vigente', url: 'docs/UIPPE/2026/man/Manual%20unico%20contabilidad%20gubernamental%20(vig%C3%A9sima%20quinta%20edici%C3%B3n)%202026%20ene092.pdf' },
        ],
      },
    ],
  },
  {
    titulo: '2025',
    grupos: [
      {
        titulo: 'Trimestral',
        documentos: [
          { titulo: 'a) Información de los montos efectivamente pagados durante el periodo por concepto de ayudas y subsidios (NA)', tipo: 'Sin enlace' },
        ],
      },
      {
        titulo: 'Semestral',
        documentos: [
          { titulo: 'a) Inventarios de Bienes Muebles e Inmuebles', url: 'docs/UIPPE/2025/ipc/4t/a)%20Inventario%20bienes%20muebles%20e%20inmuebles.pdf' },
          { titulo: 'b) Bienes Inmuebles Acumulado', url: 'docs/UIPPE/2025/ipc/4t/b)%20Bienes%20Inmuebles%20Acumulado.pdf' },
          { titulo: 'c) Bienes Muebles Acumulado', url: 'docs/UIPPE/2025/ipc/4t/c)%20Bienes%20Muebles%20Acumulado.pdf' },
        ],
      },
      {
        titulo: 'Anual',
        documentos: [
          { titulo: 'a) Manual Único de Contabilidad Gubernamental Vigente', tipo: 'Sin enlace' },
        ],
      },
    ],
  },
  {
    titulo: '2024',
    grupos: [
      {
        titulo: 'Trimestral',
        documentos: [
          { titulo: 'a) Información de los montos efectivamente pagados durante el periodo por concepto de ayudas y subsidios (NA)', tipo: 'Sin enlace' },
        ],
      },
      {
        titulo: 'Semestral',
        documentos: [
          { titulo: 'a) Inventarios de Bienes Muebles e Inmuebles', url: 'docs/UIPPE/2024/ipc/1t/18%20Inventario%20de%20bienes%20muebles%20e%20iInmuebles.pdf' },
        ],
      },
      {
        titulo: 'Anual',
        documentos: [
          { titulo: 'a) Manual Único de Contabilidad Gubernamental Vigente', tipo: 'Sin enlace' },
        ],
      },
    ],
  },
  {
    titulo: '2023',
    grupos: [
      {
        titulo: 'Trimestral',
        documentos: [
          { titulo: 'a) Información de los montos efectivamente pagados durante el periodo por concepto de ayudas y subsidios (NA)', tipo: 'Sin enlace' },
        ],
      },
      {
        titulo: 'Semestral',
        documentos: [
          { titulo: 'a) Inventarios de Bienes Muebles e Inmuebles', url: 'docs/UIPPE/2023/ipc/2023/19%20Inventario%20de%20bienes%20muebles%20e%20inmuebles.pdf' },
        ],
      },
      {
        titulo: 'Anual',
        documentos: [
          { titulo: 'a) Manual Único de Contabilidad Gubernamental Vigente', tipo: 'Sin enlace' },
        ],
      },
    ],
  },
  {
    titulo: '2022',
    grupos: [
      {
        titulo: 'Trimestral',
        documentos: [
          { titulo: 'a) Información de los montos efectivamente pagados durante el periodo por concepto de ayudas y subsidios (NA)', tipo: 'Sin enlace' },
        ],
      },
      {
        titulo: 'Semestral',
        documentos: [
          { titulo: 'a) Inventarios de Bienes Muebles e Inmuebles', url: 'docs/UIPPE/2021/ipc/2022/19.-%20Inventario%20de%20bienes%20muebles%20e%20inmuebles.pdf' },
        ],
      },
      {
        titulo: 'Anual',
        documentos: [
          { titulo: 'a) Manual Único de Contabilidad Gubernamental Vigente', tipo: 'Sin enlace' },
        ],
      },
    ],
  },
  {
    titulo: '2021',
    grupos: [
      {
        titulo: 'Trimestral',
        documentos: [
          { titulo: 'a) Información de los montos efectivamente pagados durante el periodo por concepto de ayudas y subsidios (NA)', tipo: 'Sin enlace' },
        ],
      },
      {
        titulo: 'Semestral',
        documentos: [
          { titulo: 'a) Inventarios de Bienes Muebles e Inmuebles', url: 'docs/UIPPE/2021/ipc/2T/19.-%20Inventario%20de%20bienes%20muebles%20e%20inmuebles.pdf' },
        ],
      },
      {
        titulo: 'Anual',
        documentos: [
          { titulo: 'a) Manual Único de Contabilidad Gubernamental Vigente', tipo: 'Sin enlace' },
        ],
      },
    ],
  },
  {
    titulo: '2020',
    grupos: [
      {
        titulo: 'Trimestral',
        documentos: [
          { titulo: 'a) Información de los montos efectivamente pagados durante el periodo por concepto de ayudas y subsidios (NA)', tipo: 'Sin enlace' },
        ],
      },
      {
        titulo: 'Semestral',
        documentos: [
          { titulo: 'a) Inventarios de Bienes Muebles e Inmuebles', url: 'docs/UIPPE/2020/ipc/2t/19%20Inventario%20de%20bienes%20muebles%20e%20inmuebles.pdf' },
        ],
      },
      {
        titulo: 'Anual',
        documentos: [
          { titulo: 'a) Manual Único de Contabilidad Gubernamental Vigente', tipo: 'Sin enlace' },
        ],
      },
    ],
  },
];
