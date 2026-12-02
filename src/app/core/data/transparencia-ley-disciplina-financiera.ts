import { PestanaAnidada } from '../models/portal';

/**
 * Ley de Disciplina Financiera de Transparencia Financiera: pestañas por año y, dentro, por trimestre.
 * Antes: vista Laravel route('disciplina'). Cada documento es un PDF que se abre en pestaña nueva.
 * (Distinta de core/data/ley-disciplina-financiera.ts, que viene de ldf.html del portal anterior.)
 */
export const TRANSPARENCIA_LEY_DISCIPLINA_FINANCIERA: PestanaAnidada[] = [
  {
    titulo: '2026',
    subpestanas: [
      {
        titulo: 'Primer Trimestre',
        grupos: [
          {
            documentos: [
              { titulo: '1.- Estado de Situación Financiera', url: 'docs/UIPPE/2026/ldf/1t/1a%20LDF%20Estado%20de%20Situaci%C3%B3n%20Financiera.pdf' },
              { titulo: '2.- Informe Analítico de la Deuda Pública y Otros Pasivos', url: 'docs/UIPPE/2026/ldf/1t/2a%20LDF%20Deuda%20P%C3%BAblica%20y%20Otros%20Pasivos.pdf' },
              { titulo: '3.- Informe Analítico de Obligaciones Diferentes de Financiamiento', url: 'docs/UIPPE/2026/ldf/1t/3a%20LDF%20Obligaciones%20Diferentes%20de%20Financiamiento.pdf' },
              { titulo: '4.- Balance Presupuestario', url: 'docs/UIPPE/2026/ldf/1t/4a%20LDF%20Balance%20Presupuestario.pdf' },
              { titulo: '5.- Estado Analítico de Ingresos Detallado', url: 'docs/UIPPE/2026/ldf/1t/5a%20LDF%20Estado%20Anal%C3%ADtico%20de%20Ingresos.pdf' },
              { titulo: '6a.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Objeto de Gastos', url: 'docs/UIPPE/2026/ldf/1t/6a%20LDF%20Objeto%20del%20Gasto%20(Capitulo%20Concepto)_.pdf' },
              { titulo: '6b.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Administrativa', url: 'docs/UIPPE/2026/ldf/1t/6b%20LDF%20Clasificaci%C3%B3n%20Administrativa.pdf' },
              { titulo: '6c.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Funcional', url: 'docs/UIPPE/2026/ldf/1t/6c%20LDF%20Clasificaci%C3%B3n%20Funcional%20(Finalidad%20Funci%C3%B3n).pdf' },
              { titulo: '6d.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Servicios Personales', url: 'docs/UIPPE/2026/ldf/1t/6d%20LDF%20Clasificaci%C3%B3n%20Servicios%20Personales%20por%20Categor%C3%ADa.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Segundo Trimestre',
        grupos: [
          {
            documentos: [
              { titulo: '1.- Estado de Situación Financiera', url: 'docs/UIPPE/2026/ldf/2t/1a%20LDF%20Estado%20de%20Situacio%CC%81n%20Financiera.pdf' },
              { titulo: '2.- Informe Analítico de la Deuda Pública y Otros Pasivos', url: 'docs/UIPPE/2026/ldf/2t/2a%20LDF%20Deuda%20Pu%CC%81blica%20y%20Otros%20Pasivos.pdf' },
              { titulo: '3.- Informe Analítico de Obligaciones Diferentes de Financiamiento', url: 'docs/UIPPE/2026/ldf/2t/3a%20LDF%20Obligaciones%20Diferentes%20de%20Financiamiento.pdf' },
              { titulo: '4.- Balance Presupuestario', url: 'docs/UIPPE/2026/ldf/2t/4a%20LDF%20Balance%20Presupuestario.pdf' },
              { titulo: '5.- Estado Analítico de Ingresos Detallado', url: 'docs/UIPPE/2026/ldf/2t/5a%20LDF%20Estado%20Anali%CC%81tico%20de%20Ingresos.pdf' },
              { titulo: '6a.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Objeto de Gastos', url: 'docs/UIPPE/2026/ldf/2t/6a%20LDF%20Objeto%20del%20Gasto%20(Capitulo%20Concepto).pdf' },
              { titulo: '7a.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Administrativa', url: 'docs/UIPPE/2026/ldf/2t/7a%20LDF%20Clasificacio%CC%81n%20Administrativa.pdf' },
              { titulo: '8a.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Funcional', url: 'docs/UIPPE/2026/ldf/2t/8a%20LDF%20Clasificacio%CC%81n%20Funcional%20(Finalidad%20Funcio%CC%81n).pdf' },
              { titulo: '9a.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Servicios Personales', url: 'docs/UIPPE/2026/ldf/2t/9a%20LDF%20Clasificacio%CC%81n%20Servicios%20Personales%20por%20Categori%CC%81a.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Tercer Trimestre',
        grupos: [
          {
            documentos: [
              { titulo: '1.- Estado de Situación Financiera', url: 'docs/UIPPE/2026/ldf/3t/1a%20LDF%20Estado%20de%20Situaci%C3%B3n%20Financiera.pdf' },
              { titulo: '2.- Informe Analítico de la Deuda Pública y Otros Pasivos', url: 'docs/UIPPE/2026/ldf/3t/2a%20LDF%20Deuda%20P%C3%BAblica%20y%20Otros%20Pasivos.pdf' },
              { titulo: '3.- Informe Analítico de Obligaciones Diferentes de Financiamiento', url: 'docs/UIPPE/2026/ldf/3t/3a%20LDF%20Obligaciones%20Diferentes%20de%20Financiamiento.pdf' },
              { titulo: '4.- Balance Presupuestario', url: 'docs/UIPPE/2026/ldf/3t/4a%20LDF%20Balance%20Presupuestario.pdf' },
              { titulo: '5.- Estado Analítico de Ingresos Detallado', url: 'docs/UIPPE/2026/ldf/3t/5a%20LDF%20Estado%20Anal%C3%ADtico%20de%20Ingresos.pdf' },
              { titulo: '6a.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Objeto de Gastos', url: 'docs/UIPPE/2026/ldf/3t/6a%20LDF%20Objeto%20del%20Gasto%20(Capitulo%20Concepto).pdf' },
              { titulo: '7a.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Administrativa', url: 'docs/UIPPE/2026/ldf/3t/7a%20LDF%20Clasificaci%C3%B3n%20Administrativa.pdf' },
              { titulo: '8a.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Funcional', url: 'docs/UIPPE/2026/ldf/3t/8a%20LDF%20Clasificaci%C3%B3n%20Funcional%20(Finalidad%20Funci%C3%B3n).pdf' },
              { titulo: '9a.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Servicios Personales', url: 'docs/UIPPE/2026/ldf/3t/9a%20LDF%20Clasificaci%C3%B3n%20Servicios%20Personales%20por%20Categor%C3%ADa.pdf' },
            ],
          },
        ],
      },
    ],
  },
  {
    titulo: '2025',
    subpestanas: [
      {
        titulo: 'Primer Trimestre',
        grupos: [
          {
            documentos: [
              { titulo: '1.- Estado de Situación Financiera', url: 'docs/UIPPE/2025/ldf/1t/1a%20LDF%20Estado%20de%20Situaci%C3%B3n%20Financiera.pdf' },
              { titulo: '2.- Informe Analítico de la Deuda Pública y Otros Pasivos', url: 'docs/UIPPE/2025/ldf/1t/2a%20LDF%20Deuda%20P%C3%BAblica%20y%20Otros%20Pasivos.pdf' },
              { titulo: '3.- Informe Analítico de Obligaciones Diferentes de Financiamiento', url: 'docs/UIPPE/2025/ldf/1t/3a%20LDF%20Obligaciones%20Diferentes%20de%20Financiamiento.pdf' },
              { titulo: '4.- Balance Presupuestario', url: 'docs/UIPPE/2025/ldf/1t/4a%20LDF%20Balance%20Presupuestario.pdf' },
              { titulo: '5.- Estado Analítico de Ingresos Detallado', url: 'docs/UIPPE/2025/ldf/1t/5a%20LDF%20Estado%20Anal%C3%ADtico%20de%20Ingresos.pdf' },
              { titulo: '6a.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Objeto de Gastos', url: 'docs/UIPPE/2025/ldf/1t/6a%20LDF%20Estado%20Analitico%20del%20Presupuesto%20de%20Egresos%20Objeto%20del%20Gasto%20(Capitulo%20Concepto).pdf' },
              { titulo: '6b.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Administrativa', url: 'docs/UIPPE/2025/ldf/1t/7a%20LDF%20Estado%20Analitico%20del%20Presupuesto%20de%20EgresosClasificaci%C3%B3n%20Administrativa.pdf' },
              { titulo: '6c.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Funcional', url: 'docs/UIPPE/2025/ldf/1t/8a%20LDF%20Estado%20Analitico%20del%20Presupuesto%20de%20EgresosClasificaci%C3%B3n%20Funcional%20(Finalidad%20Funci%C3%B3n).pdf' },
              { titulo: '6d.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Servicios Personales', url: 'docs/UIPPE/2025/ldf/1t/9a%20LDF%20Estado%20Analitico%20del%20Presupuesto%20de%20EgresosClasificaci%C3%B3n%20Servicios%20Personales%20por%20Categor%C3%ADa.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Segundo Trimestre',
        grupos: [
          {
            documentos: [
              { titulo: '1.- Estado de Situación Financiera', url: 'docs/UIPPE/2025/ldf/2t/1a%20LDF%20Estado%20de%20Situaci%C3%B3n%20Financiera.pdf' },
              { titulo: '2.- Informe Analítico de la Deuda Pública y Otros Pasivos', url: 'docs/UIPPE/2025/ldf/2t/2a%20LDF%20Deuda%20P%C3%BAblica%20y%20Otros%20Pasivos.pdf' },
              { titulo: '3.- Informe Analítico de Obligaciones Diferentes de Financiamiento', url: 'docs/UIPPE/2025/ldf/2t/3a%20LDF%20Obligaciones%20Diferentes%20de%20Financiamiento.pdf' },
              { titulo: '4.- Balance Presupuestario', url: 'docs/UIPPE/2025/ldf/2t/4a%20LDF%20Balance%20Presupuestario.pdf' },
              { titulo: '5.- Estado Analítico de Ingresos Detallado', url: 'docs/UIPPE/2025/ldf/2t/5a%20LDF%20Estado%20Anal%C3%ADtico%20de%20Ingresos.pdf' },
              { titulo: '6a.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Objeto de Gastos', url: 'docs/UIPPE/2025/ldf/2t/6a%20LDF%20Estado%20Analitico%20del%20Presupuesto%20de%20EgresosObjeto%20del%20Gasto%20(Capitulo%20Concepto).pdf' },
              { titulo: '6b.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Administrativa', url: 'docs/UIPPE/2025/ldf/2t/7a%20LDF%20Estado%20Analitico%20del%20Presupuesto%20de%20EgresosClasificaci%C3%B3n%20Administrativa.pdf' },
              { titulo: '6c.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Funcional', url: 'docs/UIPPE/2025/ldf/2t/8a%20LDF%20Estado%20Analitico%20del%20Presupuesto%20de%20EgresosClasificaci%C3%B3n%20Funcional%20(Finalidad%20Funci%C3%B3n).pdf' },
              { titulo: '6d.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Servicios Personales', url: 'docs/UIPPE/2025/ldf/2t/9a%20LDF%20Estado%20Analitico%20del%20Presupuesto%20de%20EgresosClasificaci%C3%B3n%20Servicios%20Personales%20por%20Categor%C3%ADa.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Tercer Trimestre',
        grupos: [
          {
            documentos: [
              { titulo: '1.- Estado de Situación Financiera', url: 'docs/UIPPE/2025/ldf/3t/1a%20LDF%20Estado%20de%20Situaci%C3%B3n%20Financiera.pdf' },
              { titulo: '2.- Informe Analítico de la Deuda Pública y Otros Pasivos', url: 'docs/UIPPE/2025/ldf/3t/2a%20LDF%20Deuda%20P%C3%BAblica%20y%20Otros%20Pasivos.pdf' },
              { titulo: '3.- Informe Analítico de Obligaciones Diferentes de Financiamiento', url: 'docs/UIPPE/2025/ldf/3t/3a%20LDF%20Obligaciones%20Diferentes%20de%20Financiamiento.pdf' },
              { titulo: '4.- Balance Presupuestario', url: 'docs/UIPPE/2025/ldf/3t/4a%20LDF%20Balance%20Presupuestario.pdf' },
              { titulo: '5.- Estado Analítico de Ingresos Detallado', url: 'docs/UIPPE/2025/ldf/3t/5a%20LDF%20Estado%20Anal%C3%ADtico%20de%20Ingresos.pdf' },
              { titulo: '6a.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Objeto de Gastos', url: 'docs/UIPPE/2025/ldf/3t/6a%20LDF%20Estado%20Analitico%20del%20Presupuesto%20de%20EgresosObjeto%20del%20Gasto%20(Capitulo%20Concepto).pdf' },
              { titulo: '6b.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Administrativa', url: 'docs/UIPPE/2025/ldf/3t/7a%20LDF%20Estado%20Analitico%20del%20Presupuesto%20de%20EgresosClasificaci%C3%B3n%20Administrativa.pdf' },
              { titulo: '6c.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Funcional', url: 'docs/UIPPE/2025/ldf/3t/8a%20LDF%20Estado%20Analitico%20del%20Presupuesto%20de%20EgresosClasificaci%C3%B3n%20Funcional%20(Finalidad%20Funci%C3%B3n).pdf' },
              { titulo: '6d.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Servicios Personales', url: 'docs/UIPPE/2025/ldf/3t/9a%20LDF%20Estado%20Analitico%20del%20Presupuesto%20de%20EgresosClasificaci%C3%B3n%20Servicios%20Personales%20por%20Categor%C3%ADa.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Cuarto Trimestre',
        grupos: [
          {
            documentos: [
              { titulo: '1a LDF Estado de Situación Financiera', url: 'docs/UIPPE/2025/ldf/4t/1a%20LDF%20Estado%20de%20Situaci%C3%B3n%20Financiera.pdf' },
              { titulo: '2a LDF Deuda Pública y Otros Pasivos', url: 'docs/UIPPE/2025/ldf/4t/2a%20LDF%20Deuda%20P%C3%BAblica%20y%20Otros%20Pasivos.pdf' },
              { titulo: '3a LDF Obligaciones Diferentes de Financiamiento', url: 'docs/UIPPE/2025/ldf/4t/3a%20LDF%20Obligaciones%20Diferentes%20de%20Financiamiento.pdf' },
              { titulo: '4a LDF Balance Presupuestario', url: 'docs/UIPPE/2025/ldf/4t/4a%20LDF%20Balance%20Presupuestario.pdf' },
              { titulo: '5a LDF Estado Analítico de Ingresos', url: 'docs/UIPPE/2025/ldf/4t/5a%20LDF%20Estado%20Anal%C3%ADtico%20de%20Ingresos.pdf' },
              { titulo: '6a LDF Objeto del Gasto (Capitulo Concepto)', url: 'docs/UIPPE/2025/ldf/4t/6a%20LDF%20Objeto%20del%20Gasto%20(Capitulo%20Concepto)_.pdf' },
              { titulo: '7a LDF Clasificación Administrativa', url: 'docs/UIPPE/2025/ldf/4t/7a%20LDF%20Clasificaci%C3%B3n%20Administrativa.pdf' },
              { titulo: '8a LDF Clasificación Funcional (Finalidad Función)', url: 'docs/UIPPE/2025/ldf/4t/8a%20LDF%20Clasificaci%C3%B3n%20Funcional%20(Finalidad%20Funci%C3%B3n).pdf' },
              { titulo: '9a LDF Clasificación Servicios Personales por Categoría', url: 'docs/UIPPE/2025/ldf/4t/9a%20LDF%20Clasificaci%C3%B3n%20Servicios%20Personales%20por%20Categor%C3%ADa.pdf' },
            ],
          },
        ],
      },
    ],
  },
  {
    titulo: '2024',
    subpestanas: [
      {
        titulo: 'Primer Trimestre',
        grupos: [
          {
            documentos: [
              { titulo: '1.- Estado de Situación Financiera', url: 'docs/UIPPE/2024/ldf/1t/1.-%20Estado-de-Situaci%C3%B3n-Financiera.pdf' },
              { titulo: '2.- Informe Analítico de la Deuda Pública y Otros Pasivos', url: 'docs/UIPPE/2024/ldf/1t/2.-%20Informe%20anal%C3%ADtico%20de%20la%20deuda%20p%C3%BAblica%20y%20otros%20pasivos.pdf' },
              { titulo: '3.- Informe Analítico de Obligaciones Diferentes de Financiamiento', url: 'docs/UIPPE/2024/ldf/1t/3.-%20Informe%20analitico%20de%20obligaciones%20diferentes%20de%20financiamiento.pdf' },
              { titulo: '4.- Balance Presupuestario', url: 'docs/UIPPE/2024/ldf/1t/4.-%20Balance%20presupuestario.pdf' },
              { titulo: '5.- Estado Analítico de Ingresos Detallado', url: 'docs/UIPPE/2024/ldf/1t/5.-%20Estado%20anal%C3%ADtico%20de%20ingresos%20detallado.pdf' },
              { titulo: '6a.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Objeto de Gastos', url: 'docs/UIPPE/2024/ldf/1t/6a-Estado-Analitico-del-Ejercicio-del-Presupuesto-de-Egresos-por-Objeto-del-Gasto.pdf' },
              { titulo: '6b.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Administrativa', url: 'docs/UIPPE/2024/ldf/1t/6b-Estado-Analitico-del-Ejercicicio-del-Presupuesto-de-Egresos-por-Clasificaci%C3%B3n-Administrativa.pdf' },
              { titulo: '6c.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Funcional', url: 'docs/UIPPE/2024/ldf/1t/6c-Estado-Analitico-del-Ejercicicio-del-Presupuesto-de-Egresos-por-Clasificaci%C3%B3n-Funcional.pdf' },
              { titulo: '6d.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Servicios Personales', url: 'docs/UIPPE/2024/ldf/1t/6d-Estado-Analitico-del-Ejercicicio-del-Presupuesto-de-Egresos-por-Clasificaci%C3%B3n-Servicios-Personales.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Segundo Trimestre',
        grupos: [
          {
            documentos: [
              { titulo: '1.- Estado de Situación Financiera', url: 'docs/UIPPE/2024/ldf/2t/1a%20LDF%20Estado%20de%20Situaci%C3%B3n%20Financiera.pdf' },
              { titulo: '2.- Informe Analítico de la Deuda Pública y Otros Pasivos', url: 'docs/UIPPE/2024/ldf/2t/2a%20LDF%20Deuda%20P%C3%BAblica%20y%20Otros%20Pasivos.pdf' },
              { titulo: '3.- Informe Analítico de Obligaciones Diferentes de Financiamiento', url: 'docs/UIPPE/2024/ldf/2t/3a%20LDF%20Obligaciones%20Diferentes%20de%20Financiamiento.pdf' },
              { titulo: '4.- Balance Presupuestario', url: 'docs/UIPPE/2024/ldf/2t/4a%20LDF%20Balance%20Presupuestario.pdf' },
              { titulo: '5.- Estado Analítico de Ingresos Detallado', url: 'docs/UIPPE/2024/ldf/2t/5a%20LDF%20Estado%20Anal%C3%ADtico%20de%20Ingresos.pdf' },
              { titulo: '6a.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Objeto de Gastos', url: 'docs/UIPPE/2024/ldf/2t/6a-Estado-Analitico-del-Ejercicio-del-Presupuesto-de-Egresos-por-Objeto-del-Gasto.pdf' },
              { titulo: '6b.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Administrativa', url: 'docs/UIPPE/2024/ldf/2t/6b-Estado-Analitico-del-Ejercicicio-del-Presupuesto-de-Egresos-por-Clasificaci%C3%B3n-Administrativa.pdf' },
              { titulo: '6c.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Funcional', url: 'docs/UIPPE/2024/ldf/2t/6c-Estado-Analitico-del-Ejercicicio-del-Presupuesto-de-Egresos-por-Clasificaci%C3%B3n-Funcional.pdf' },
              { titulo: '6d.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Servicios Personales', url: 'docs/UIPPE/2024/ldf/2t/6d-Estado-Analitico-del-Ejercicicio-del-Presupuesto-de-Egresos-por-Clasificaci%C3%B3n-Servicios-Personales.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Tercer Trimestre',
        grupos: [
          {
            documentos: [
              { titulo: '1.- Estado de Situación Financiera', url: 'docs/UIPPE/2024/ldf/3t/1a%20LDF%20Estado%20de%20Situaci%C3%B3n%20Financiera.pdf' },
              { titulo: '2.- Informe Analítico de la Deuda Pública y Otros Pasivos', url: 'docs/UIPPE/2024/ldf/3t/2a%20LDF%20Deuda%20P%C3%BAblica%20y%20Otros%20Pasivos.pdf' },
              { titulo: '3.- Informe Analítico de Obligaciones Diferentes de Financiamiento', url: 'docs/UIPPE/2024/ldf/3t/3a%20LDF%20Obligaciones%20Diferentes%20de%20Financiamiento.pdf' },
              { titulo: '4.- Balance Presupuestario', url: 'docs/UIPPE/2024/ldf/3t/4a%20LDF%20Balance%20Presupuestario.pdf' },
              { titulo: '5.- Estado Analítico de Ingresos Detallado', url: 'docs/UIPPE/2024/ldf/3t/5a%20LDF%20Estado%20Anal%C3%ADtico%20de%20Ingresos.pdf' },
              { titulo: '6a.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Objeto de Gastos', url: 'docs/UIPPE/2024/ldf/3t/6a%20LDF%20Objeto%20del%20Gasto%20(Capitulo%20Concepto).pdf' },
              { titulo: '6b.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Administrativa', url: 'docs/UIPPE/2024/ldf/3t/7a%20LDF%20Clasificaci%C3%B3n%20Administrativa.pdf' },
              { titulo: '6c.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Funcional', url: 'docs/UIPPE/2024/ldf/3t/8a%20LDF%20Clasificaci%C3%B3n%20Funcional%20(Finalidad%20Funci%C3%B3n).pdf' },
              { titulo: '6d.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Servicios Personales', url: 'docs/UIPPE/2024/ldf/3t/9a%20LDF%20Clasificaci%C3%B3n%20Servicios%20Personales%20por%20Categor%C3%ADa.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Cuarto Trimestre',
        grupos: [
          {
            documentos: [
              { titulo: '1a LDF Estado de Situación Financiera', url: 'docs/UIPPE/2024/ldf/4t/1a%20LDF%20Estado%20de%20Situaci%C3%B3n%20Financiera.pdf' },
              { titulo: '2a LDF Deuda Pública y Otros Pasivos', url: 'docs/UIPPE/2024/ldf/4t/2a%20LDF%20Deuda%20P%C3%BAblica%20y%20Otros%20Pasivos.pdf' },
              { titulo: '3a LDF Obligaciones Diferentes de Financiamiento', url: 'docs/UIPPE/2024/ldf/4t/3a%20LDF%20Obligaciones%20Diferentes%20de%20Financiamiento.pdf' },
              { titulo: '4a LDF Balance Presupuestario', url: 'docs/UIPPE/2024/ldf/4t/4a%20LDF%20Balance%20Presupuestario.pdf' },
              { titulo: '5a LDF Estado Analítico de Ingresos', url: 'docs/UIPPE/2024/ldf/4t/5a%20LDF%20Estado%20Anal%C3%ADtico%20de%20Ingresos.pdf' },
              { titulo: '6a LDF Objeto del Gasto (Capitulo Concepto)', url: 'docs/UIPPE/2024/ldf/4t/6a%20LDF%20Objeto%20del%20Gasto%20(Capitulo%20Concepto).pdf' },
              { titulo: '7a LDF Clasificación Administrativa', url: 'docs/UIPPE/2024/ldf/4t/7a%20LDF%20Clasificaci%C3%B3n%20Administrativa.pdf' },
              { titulo: '7a Proyecciones de Ingresos', url: 'docs/UIPPE/2024/ldf/4t/7a%20Proyecciones%20de%20Ingresos-25.pdf' },
              { titulo: '7b Proyecciones de Egresos', url: 'docs/UIPPE/2024/ldf/4t/7b%20Proyecciones%20de%20Egresos-25.pdf' },
              { titulo: '7c Resultado de Ingresos', url: 'docs/UIPPE/2024/ldf/4t/7c%20Resultado%20de%20Ingresos.pdf' },
              { titulo: '7d Resultado de Egresos', url: 'docs/UIPPE/2024/ldf/4t/7d%20Resultado%20de%20Egresos.pdf' },
              { titulo: '8.-Informe sobre estudios actuariales', url: 'docs/UIPPE/2024/ldf/4t/8.-Informe%20sobre%20estudios%20actuariales.pdf' },
              { titulo: '8a LDF Clasificación Funcional (Finalidad Función)', url: 'docs/UIPPE/2024/ldf/4t/8a%20LDF%20Clasificaci%C3%B3n%20Funcional%20(Finalidad%20Funci%C3%B3n).pdf' },
              { titulo: '9a LDF Clasificación Servicios Personales por Categoría', url: 'docs/UIPPE/2024/ldf/4t/9a%20LDF%20Clasificaci%C3%B3n%20Servicios%20Personales%20por%20Categor%C3%ADa.pdf' },
              { titulo: 'ANEXO 3.- GUIA DE CUMPLIMIENTO LDF 2024 PLEM', url: 'docs/UIPPE/2024/ldf/4t/GUIA%20DE%20CUMPLIMIENTO%20LDF%202024%20PLEM.pdf' },
            ],
          },
        ],
      },
    ],
  },
  {
    titulo: '2023',
    subpestanas: [
      {
        titulo: 'Primer Trimestre',
        grupos: [
          {
            documentos: [
              { titulo: '1.- Estado de Situación Financiera', url: 'docs/UIPPE/2023/ldf/1t/1%20Estado%20de%20Situacion%20Financiera.pdf' },
              { titulo: '2.- Informe Analítico de la Deuda Pública y Otros Pasivos', url: 'docs/UIPPE/2023/ldf/1t/2%20Estado%20analitico%20de%20la%20deuda%20publica%20y%20otros%20pasivos.pdf' },
              { titulo: '3.- Informe Analítico de Obligaciones Diferentes de Financiamiento', url: 'docs/UIPPE/2023/ldf/1t/3%20Informe%20analitico%20de%20obligaciones%20diferentes%20de%20financiamiento.pdf' },
              { titulo: '4.- Balance Presupuestario', url: 'docs/UIPPE/2023/ldf/1t/4%20Balance%20presupuestario.pdf' },
              { titulo: '5.- Estado Analítico de Ingresos Detallado', url: 'docs/UIPPE/2023/ldf/1t/5%20Estado%20analitico%20de%20ingresos%20detallado.pdf' },
              { titulo: '6a.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Objeto de Gastos', url: 'docs/UIPPE/2023/ldf/1t/6a-Estado-Analitico-del-Ejercicio-del-Presupuesto-de-Egresos-por-Objeto-del-Gasto.pdf' },
              { titulo: '6b.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Administrativa', url: 'docs/UIPPE/2023/ldf/1t/6b-Estado-Analitico-del-Ejercicicio-del-Presupuesto-de-Egresos-por-Clasificaci%C3%B3n-Administrativa.pdf' },
              { titulo: '6c.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Funcional', url: 'docs/UIPPE/2023/ldf/1t/6c-Estado-Analitico-del-Ejercicicio-del-Presupuesto-de-Egresos-por-Clasificaci%C3%B3n-Funcional.pdf' },
              { titulo: '6d.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Servicios Personales', url: 'docs/UIPPE/2023/ldf/1t/6d-Estado-Analitico-del-Ejercicicio-del-Presupuesto-de-Egresos-por-Clasificaci%C3%B3n-Servicios-Personales.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Segundo Trimestre',
        grupos: [
          {
            documentos: [
              { titulo: '1.- Estado de Situación Financiera', url: 'docs/UIPPE/2023/ldf/2t/1%20Estado%20de%20Situacion%20Financiera.pdf' },
              { titulo: '2.- Informe Analítico de la Deuda Pública y Otros Pasivos', url: 'docs/UIPPE/2023/ldf/2t/2%20Estado%20analitico%20de%20la%20deuda%20publica%20y%20otros%20pasivos.pdf' },
              { titulo: '3.- Informe Analítico de Obligaciones Diferentes de Financiamiento', url: 'docs/UIPPE/2023/ldf/2t/3%20Informe%20analitico%20de%20obligaciones%20diferentes%20de%20financiamiento.pdf' },
              { titulo: '4.- Balance Presupuestario', url: 'docs/UIPPE/2023/ldf/2t/4%20Balance%20presupuestario.pdf' },
              { titulo: '5.- Estado Analítico de Ingresos Detallado', url: 'docs/UIPPE/2023/ldf/2t/5%20Estado%20analitico%20de%20ingresos%20detallado.pdf' },
              { titulo: '6a.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Objeto de Gastos', url: 'docs/UIPPE/2023/ldf/2t/6a-Estado-Analitico-del-Ejercicio-del-Presupuesto-de-Egresos-por-Objeto-del-Gasto.pdf' },
              { titulo: '6b.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Administrativa', url: 'docs/UIPPE/2023/ldf/2t/6b-Estado-Analitico-del-Ejercicicio-del-Presupuesto-de-Egresos-por-Clasificaci%C3%B3n-Administrativa.pdf' },
              { titulo: '6c.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Funcional', url: 'docs/UIPPE/2023/ldf/2t/6c-Estado-Analitico-del-Ejercicicio-del-Presupuesto-de-Egresos-por-Clasificaci%C3%B3n-Funcional.pdf' },
              { titulo: '6d.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Servicios Personales', url: 'docs/UIPPE/2023/ldf/2t/6d-Estado-Analitico-del-Ejercicicio-del-Presupuesto-de-Egresos-por-Clasificaci%C3%B3n-Servicios-Personales.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Tercer Trimestre',
        grupos: [
          {
            documentos: [
              { titulo: '1.- Estado de Situación Financiera', url: 'docs/UIPPE/2023/ldf/3t/1_Estado_de_Situacion_Financiera.pdf' },
              { titulo: '2.- Informe Analítico de la Deuda Pública y Otros Pasivos', url: 'docs/UIPPE/2023/ldf/3t/2_Estado_analitico_de_la_deuda_publica_y_otros_pasivos.pdf' },
              { titulo: '3.- Informe Analítico de Obligaciones Diferentes de Financiamiento', url: 'docs/UIPPE/2023/ldf/3t/3_Informe_analitico_de_obligaciones_diferentes_de_financiamiento.pdf' },
              { titulo: '4.- Balance Presupuestario', url: 'docs/UIPPE/2023/ldf/3t/4_Balance_presupuestario.pdf' },
              { titulo: '5.- Estado Analítico de Ingresos Detallado', url: 'docs/UIPPE/2023/ldf/3t/5_Estado_analitico_de_ingresos_detallado.pdf' },
              { titulo: '6a.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Objeto de Gastos', url: 'docs/UIPPE/2023/ldf/3t/6a-Estado-Analitico-del-Ejercicio-del-Presupuesto-de-Egresos-por-Objeto-del-Gasto.pdf' },
              { titulo: '6b.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Administrativa', url: 'docs/UIPPE/2023/ldf/3t/6b-Estado-Analitico-del-Ejercicicio-del-Presupuesto-de-Egresos-por-Clasificaci%C3%B3n-Administrativa.pdf' },
              { titulo: '6c.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Funcional', url: 'docs/UIPPE/2023/ldf/3t/6c-Estado-Analitico-del-Ejercicicio-del-Presupuesto-de-Egresos-por-Clasificaci%C3%B3n-Funcional.pdf' },
              { titulo: '6d.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Servicios Personales', url: 'docs/UIPPE/2023/ldf/3t/6d-Estado-Analitico-del-Ejercicicio-del-Presupuesto-de-Egresos-por-Clasificaci%C3%B3n-Servicios-Personales.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Cuarto Trimestre',
        grupos: [
          {
            documentos: [
              { titulo: '1a LDF Estado de Situación Financiera', url: 'docs/UIPPE/2023/ldf/4t/1a%20LDF%20Estado%20de%20Situaci%C3%B3n%20Financiera.pdf' },
              { titulo: '2a LDF Deuda Pública y Otros Pasivos', url: 'docs/UIPPE/2023/ldf/4t/2a%20LDF%20Deuda%20P%C3%BAblica%20y%20Otros%20Pasivos.pdf' },
              { titulo: '3a LDF Obligaciones Diferentes de Financiamiento', url: 'docs/UIPPE/2023/ldf/4t/3a%20LDF%20Obligaciones%20Diferentes%20de%20Financiamiento.pdf' },
              { titulo: '4a LDF Balance Presupuestario', url: 'docs/UIPPE/2023/ldf/4t/4a%20LDF%20Balance%20Presupuestario.pdf' },
              { titulo: '5a LDF Estado Analítico de Ingresos', url: 'docs/UIPPE/2023/ldf/4t/5a%20LDF%20Estado%20Anal%C3%ADtico%20de%20Ingresos.pdf' },
              { titulo: '6a LDF Objeto del Gasto (Capitulo Concepto)', url: 'docs/UIPPE/2023/ldf/4t/6a%20LDF%20Objeto%20del%20Gasto%20(Capitulo%20Concepto).pdf' },
              { titulo: '7a LDF Clasificación Administrativa', url: 'docs/UIPPE/2023/ldf/4t/7a%20LDF%20Clasificaci%C3%B3n%20Administrativa.pdf' },
              { titulo: '7a Proyecciones de Ingresos', url: 'docs/UIPPE/2023/ldf/4t/7a%20Proyecciones%20de%20Ingresos.pdf' },
              { titulo: '7b Proyecciones de Egresos', url: 'docs/UIPPE/2023/ldf/4t/7b%20Proyecciones%20de%20Egresos.pdf' },
              { titulo: '7c Resultado de Ingresos', url: 'docs/UIPPE/2023/ldf/4t/7c%20Resultado%20de%20Ingresos.pdf' },
              { titulo: '7d Resultado de Egresos', url: 'docs/UIPPE/2023/ldf/4t/7d%20Resultado%20de%20Egresos.pdf' },
              { titulo: '8.-Informe sobre estudios actuariales', url: 'docs/UIPPE/2023/ldf/4t/8.-Informe%20sobre%20estudios%20actuariales.pdf' },
              { titulo: '8a LDF Clasificación Funcional (Finalidad Función)', url: 'docs/UIPPE/2023/ldf/4t/8a%20LDF%20Clasificaci%C3%B3n%20Funcional%20(Finalidad%20Funci%C3%B3n).pdf' },
              { titulo: '9a LDF Clasificación Servicios Personales por Categoría', url: 'docs/UIPPE/2023/ldf/4t/9a%20LDF%20Clasificaci%C3%B3n%20Servicios%20Personales%20por%20Categor%C3%ADa.pdf' },
              { titulo: 'ANEXO 3.- GUIA DE CUMPLIMIENTO LDF 2023 PLEM', url: 'docs/UIPPE/2023/ldf/4t/ANEXO%203.-%20GUIA%20DE%20CUMPLIMIENTO%20LDF%202023%20PLEM.pdf' },
            ],
          },
        ],
      },
    ],
  },
  {
    titulo: '2022',
    subpestanas: [
      {
        titulo: 'Primer Trimestre',
        grupos: [
          {
            documentos: [
              { titulo: '1.- Estado de Situación Financiera', url: 'docs/UIPPE/2022/ldf/1t/1%20Estado%20de%20situacion%20financiera.pdf' },
              { titulo: '2.- Informe Analítico de la Deuda Pública y Otros Pasivos', url: 'docs/UIPPE/2022/ldf/1t/2%20Informe%20analitico%20de%20la%20deuda%20publica%20y%20otros%20pasivos.pdf' },
              { titulo: '3.- Informe Analítico de Obligaciones Diferentes de Financiamiento', url: 'docs/UIPPE/2022/ldf/1t/3%20Informe%20analitico%20de%20obligaciones%20diferentes%20de%20financiamiento.pdf' },
              { titulo: '4.- Balance Presupuestario', url: 'docs/UIPPE/2022/ldf/1t/4%20Balance%20presupuestario.pdf' },
              { titulo: '5.- Estado Analítico de Ingresos Detallado', url: 'docs/UIPPE/2022/ldf/1t/5%20Estado%20analitico%20de%20ingresos%20detallado.pdf' },
              { titulo: '6a.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Objeto de Gastos', url: 'docs/UIPPE/2022/ldf/1t/6a%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20objeto%20de%20gastos.pdf' },
              { titulo: '6b.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Administrativa', url: 'docs/UIPPE/2022/ldf/1t/6b%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20clasificacion%20administrativa.pdf' },
              { titulo: '6c.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Funcional', url: 'docs/UIPPE/2022/ldf/1t/6c%20Estado%20analitico%20por%20clasificacion%20funcional%20finalidad%20y%20funcion.pdf' },
              { titulo: '6d.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Servicios Personales', url: 'docs/UIPPE/2022/ldf/1t/6d%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20clasificacion%20servicios%20personales.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Segundo Trimestre',
        grupos: [
          {
            documentos: [
              { titulo: '1.- Estado de Situación Financiera', url: 'docs/UIPPE/2022/ldf/2t/1%20Estado%20de%20Situacion%20Financiera.pdf' },
              { titulo: '2.- Informe Analítico de la Deuda Pública y Otros Pasivos', url: 'docs/UIPPE/2022/ldf/2t/2%20Estado%20analitico%20de%20la%20deuda%20publica%20y%20otros%20pasivos.pdf' },
              { titulo: '3.- Informe Analítico de Obligaciones Diferentes de Financiamiento', url: 'docs/UIPPE/2022/ldf/2t/3%20Informe%20analitico%20de%20obligaciones%20diferentes%20de%20financiamiento.pdf' },
              { titulo: '4.- Balance Presupuestario', url: 'docs/UIPPE/2022/ldf/2t/4%20Balance%20presupuestario.pdf' },
              { titulo: '5.- Estado Analítico de Ingresos Detallado', url: 'docs/UIPPE/2022/ldf/2t/5%20Estado%20analitico%20de%20ingresos%20detallado.pdf' },
              { titulo: '6a.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Objeto de Gastos', url: 'docs/UIPPE/2022/ldf/2t/6a.-%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20objeto%20de%20gastos.pdf' },
              { titulo: '6b.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Administrativa', url: 'docs/UIPPE/2022/ldf/2t/6b.-%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20clasificacion%20administrativa.pdf' },
              { titulo: '6c.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Funcional', url: 'docs/UIPPE/2022/ldf/2t/6c.-%20Estado%20analitico%20por%20clasificacion%20funcional,%20finalidad%20y%20funcion.pdf' },
              { titulo: '6d.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Servicios Personales', url: 'docs/UIPPE/2022/ldf/2t/6d%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20clasificacion%20servicios%20personales.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Tercer Trimestre',
        grupos: [
          {
            documentos: [
              { titulo: '1.- Estado de Situación Financiera', url: 'docs/UIPPE/2022/ldf/3t/1a-LDF-Estado-de-Situaci%C3%B3n-Financiera-Septiembre-2022.pdf' },
              { titulo: '2.- Informe Analítico de la Deuda Pública y Otros Pasivos', url: 'docs/UIPPE/2022/ldf/3t/2%20Estado%20analitico%20de%20la%20deuda%20p%C3%BAblica%20y%20otros%20pasivos.pdf' },
              { titulo: '3.- Informe Analítico de Obligaciones Diferentes de Financiamiento', url: 'docs/UIPPE/2022/ldf/3t/3%20Informe%20analitico%20de%20obligaciones%20diferentes%20de%20financiamiento.pdf' },
              { titulo: '4.- Balance Presupuestario', url: 'docs/UIPPE/2022/ldf/3t/4%20Balance%20presupuestario.pdf' },
              { titulo: '5.- Estado Analítico de Ingresos Detallado', url: 'docs/UIPPE/2022/ldf/3t/5%20Estado%20analitico%20de%20ingresos%20detallado.pdf' },
              { titulo: '6a.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Objeto de Gastos', url: 'docs/UIPPE/2022/ldf/3t/6a.-%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20objeto%20de%20gastos.pdf' },
              { titulo: '6b.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Administrativa', url: 'docs/UIPPE/2022/ldf/3t/6b.-%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20clasificacion%20administrativa.pdf' },
              { titulo: '6c.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Funcional', url: 'docs/UIPPE/2022/ldf/3t/6c.-%20Estado%20analitico%20por%20clasificaci%C3%B3n%20funcional,%20finalidad%20y%20funcion.pdf' },
              { titulo: '6d.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Servicios Personales', url: 'docs/UIPPE/2022/ldf/3t/6d%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20clasificaci%C3%B3n%20servicios%20personales.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Cuarto Trimestre',
        grupos: [
          {
            documentos: [
              { titulo: '1.- Estado de Situación Financiera', url: 'docs/UIPPE/2022/ldf/4t/1%20Estado%20de%20Situacion%20Financiera.pdf' },
              { titulo: '2.- Informe Analítico de la Deuda Pública y Otros Pasivos', url: 'docs/UIPPE/2022/ldf/4t/2%20Informe%20analitico%20de%20la%20%20Deuda%20Publica%20y%20Otros%20Pasivos.pdf' },
              { titulo: '3.- Informe Analítico de Obligaciones Diferentes de Financiamiento', url: 'docs/UIPPE/2022/ldf/4t/3%20Informe%20analitico%20de%20obligaciones%20diferentes%20de%20financiamiento.pdf' },
              { titulo: '4.- Balance Presupuestario', url: 'docs/UIPPE/2022/ldf/4t/4%20Balance%20Presupuestario.pdf' },
              { titulo: '5.- Estado Analítico de Ingresos Detallado', url: 'docs/UIPPE/2022/ldf/4t/5%20Estado%20analitico%20de%20ingresos%20detallado.pdf' },
              { titulo: '6a.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Objeto de Gastos', url: 'docs/UIPPE/2022/ldf/4t/6a%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20por%20objeto%20del%20gasto.pdf' },
              { titulo: '6b.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Administrativa', url: 'docs/UIPPE/2022/ldf/4t/6b%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20por%20clasificacion%20administrativa.pdf' },
              { titulo: '6c.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Funcional', url: 'docs/UIPPE/2022/ldf/4t/6c%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20por%20clasificacion%20funcional.pdf' },
              { titulo: '6d.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Servicios Personales', url: 'docs/UIPPE/2022/ldf/4t/6d%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20clasificacion%20servicios%20personales.pdf' },
              { titulo: '7a.- Proyecciones de Ingresos', url: 'docs/UIPPE/2022/ldf/4t/7a%20Proyecciones%20de%20Ingresos.pdf' },
              { titulo: '7b.- Proyecciones de Egresos', url: 'docs/UIPPE/2022/ldf/4t/7b%20Proyecciones%20de%20Egresos.pdf' },
              { titulo: '7c.- Resultado de Ingresos', url: 'docs/UIPPE/2022/ldf/4t/7c%20Resultado%20de%20Ingresos.pdf' },
              { titulo: '7d.- Resultado de Egresos', url: 'docs/UIPPE/2022/ldf/4t/7d%20Resultado%20de%20Egresos.pdf' },
              { titulo: '8.- Informe Sobre Estudios Actuariales', url: 'docs/UIPPE/2022/ldf/4t/8.-Informe%20sobre%20estudios%20actuariales.pdf' },
              { titulo: '9.- Guía de cumplimiento de la Ley de Disciplina Fianaciera del las Entidades Federales', url: 'docs/UIPPE/2022/ldf/4t/9%20Guia%20de%20cumplimiento%20de%20la%20Ley%20de%20Disciplina%20Financiera%20de%20las%20Entidades%20Federativas.pdf' },
            ],
          },
        ],
      },
    ],
  },
  {
    titulo: '2021',
    subpestanas: [
      {
        titulo: 'Primer Trimestre',
        grupos: [
          {
            documentos: [
              { titulo: '1.- Estado de Situación Financiera', url: 'docs/UIPPE/2021/ldf/1t/1%20Estado%20de%20situaci%C3%B3n%20financiera%20mz%2020.pdf' },
              { titulo: '2.- Informe Analítico de la Deuda Pública y Otros Pasivos', url: 'docs/UIPPE/2021/ldf/1t/2%20Estado%20analitico%20de%20la%20deuda%20p%C3%BAblica%20y%20otros%20pasivos.pdf' },
              { titulo: '3.- Informe Analítico de Obligaciones Diferentes de Financiamiento', url: 'docs/UIPPE/2021/ldf/1t/3%20Informe%20analitico%20de%20obligaciones%20diferentes%20de%20financiamiento.pdf' },
              { titulo: '4.- Balance Presupuestario', url: 'docs/UIPPE/2021/ldf/1t/4%20Balance%20presupuestario.pdf' },
              { titulo: '5.- Estado Analítico de Ingresos Detallado', url: 'docs/UIPPE/2021/ldf/1t/5%20Estado%20anal%C3%ADtico%20de%20ingresos%20detallado.pdf' },
              { titulo: '6a.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Objeto de Gastos', url: 'docs/UIPPE/2021/ldf/1t/6a%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20objeto%20del%20gasto.pdf' },
              { titulo: '6b.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Administrativa', url: 'docs/UIPPE/2021/ldf/1t/6b%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20clasificaci%C3%B3n%20administrativa.pdf' },
              { titulo: '6c.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Funcional', url: 'docs/UIPPE/2021/ldf/1t/6c%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20clasificaci%C3%B3n%20funcional.pdf' },
              { titulo: '6d.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Servicios Personales', url: 'docs/UIPPE/2021/ldf/1t/6d%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20clasificaci%C3%B3n%20servicios%20personales.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Segundo Trimestre',
        grupos: [
          {
            documentos: [
              { titulo: '1.- Estado de Situación Financiera', url: 'docs/UIPPE/2021/ldf/2t/1%20Estado%20de%20Situaci%C3%B3n%20Financiera.pdf' },
              { titulo: '2.- Informe Analítico de la Deuda Pública y Otros Pasivos', url: 'docs/UIPPE/2021/ldf/2t/2%20Estado%20analitico%20de%20la%20deuda%20p%C3%BAblica%20y%20otros%20pasivos.pdf' },
              { titulo: '3.- Informe Analítico de Obligaciones Diferentes de Financiamiento', url: 'docs/UIPPE/2021/ldf/2t/3%20Informe%20analitico%20de%20obligaciones%20diferentes%20de%20financiamiento.pdf' },
              { titulo: '4.- Balance Presupuestario', url: 'docs/UIPPE/2021/ldf/2t/4%20Balance%20presupuestario.pdf' },
              { titulo: '5.- Estado Analítico de Ingresos Detallado', url: 'docs/UIPPE/2021/ldf/2t/5%20Estado%20analitico%20de%20ingresos%20detallado.pdf' },
              { titulo: '6a.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Objeto de Gastos', url: 'docs/UIPPE/2021/ldf/2t/6a%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20objeto%20del%20gasto.pdf' },
              { titulo: '6b.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Administrativa', url: 'docs/UIPPE/2021/ldf/2t/6b%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20clasificaci%C3%B3n%20administrativa.pdf' },
              { titulo: '6c.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Funcional', url: 'docs/UIPPE/2021/ldf/2t/6c%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20clasificaci%C3%B3n%20funcional.pdf' },
              { titulo: '6d.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Servicios Personales', url: 'docs/UIPPE/2021/ldf/2t/6d%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20clasificaci%C3%B3n%20servicios%20personales.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Tercer Trimestre',
        grupos: [
          {
            documentos: [
              { titulo: '1.- Estado de Situación Financiera', url: 'docs/UIPPE/2021/ldf/3t/1%20Estado%20de%20Situaci%C3%B3n%20Financiera.pdf' },
              { titulo: '2.- Informe Analítico de la Deuda Pública y Otros Pasivos', url: 'docs/UIPPE/2021/ldf/3t/2%20Informe%20analitico%20de%20la%20deuda%20p%C3%BAblica%20y%20otros%20pasivos.pdf' },
              { titulo: '3.- Informe Analítico de Obligaciones Diferentes de Financiamiento', url: 'docs/UIPPE/2021/ldf/3t/3%20Informe%20analitico%20de%20obligaciones%20diferentes%20de%20financiamiento.pdf' },
              { titulo: '4.- Balance Presupuestario', url: 'docs/UIPPE/2021/ldf/3t/4%20Balance%20presupuestario.pdf' },
              { titulo: '5.- Estado Analítico de Ingresos Detallado', url: 'docs/UIPPE/2021/ldf/3t/5%20Estado%20analitico%20de%20ingresos%20detallado.pdf' },
              { titulo: '6a.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Objeto de Gastos', url: 'docs/UIPPE/2021/ldf/3t/6a%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20objeto%20del%20gasto.pdf' },
              { titulo: '6b.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Administrativa', url: 'docs/UIPPE/2021/ldf/3t/6b%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20clasificaci%C3%B3n%20administrativa.pdf' },
              { titulo: '6c.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Funcional', url: 'docs/UIPPE/2021/ldf/3t/6c%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20clasificaci%C3%B3n%20funcional.pdf' },
              { titulo: '6d.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Servicios Personales', url: 'docs/UIPPE/2021/ldf/3t/6d%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20clasificaci%C3%B3n%20servicios%20personales.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Cuarto Trimestre',
        grupos: [
          {
            documentos: [
              { titulo: '1.- Estado de Situación Financiera', url: 'docs/UIPPE/2021/ldf/4t/1%20Estado%20de%20Situaci%C3%B3n%20Financiera.pdf' },
              { titulo: '2.- Informe Analítico de la Deuda Pública y Otros Pasivos', url: 'docs/UIPPE/2021/ldf/4t/2%20Informe%20analitico%20de%20la%20deuda%20p%C3%BAblica%20y%20otros%20pasivos.pdf' },
              { titulo: '3.- Informe Analítico de Obligaciones Diferentes de Financiamiento', url: 'docs/UIPPE/2021/ldf/4t/3%20Informe%20analitico%20de%20obligaciones%20diferentes%20de%20financiamiento.pdf' },
              { titulo: '4.- Balance Presupuestario', url: 'docs/UIPPE/2021/ldf/4t/4%20Balance%20Presupuestario.pdf' },
              { titulo: '5.- Estado Analítico de Ingresos Detallado', url: 'docs/UIPPE/2021/ldf/4t/5%20Estado%20analitico%20de%20ingresos.pdf' },
              { titulo: '6a.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Objeto de Gastos', url: 'docs/UIPPE/2021/ldf/4t/6a%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20objeto%20de%20Gasto.pdf' },
              { titulo: '6b.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Administrativa', url: 'docs/UIPPE/2021/ldf/4t/6b%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egreso%20por%20clasificaci%C3%B3n%20administrativa.pdf' },
              { titulo: '6c.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Funcional', url: 'docs/UIPPE/2021/ldf/4t/6c%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egreso%20por%20clasificaci%C3%B3n%20funcional.pdf' },
              { titulo: '6d.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Servicios Personales', url: 'docs/UIPPE/2021/ldf/4t/6d%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egreso%20por%20servicios%20personales.pdf' },
              { titulo: '7a.- Proyecciones de Ingresos', url: 'docs/UIPPE/2021/ldf/4t/7a%20Proyecciones%20de%20Ingresos.pdf' },
              { titulo: '7b.- Proyecciones de Egresos', url: 'docs/UIPPE/2021/ldf/4t/7b%20Proyecciones%20de%20Egresos.pdf' },
              { titulo: '7c.- Resultado de Ingresos', url: 'docs/UIPPE/2021/ldf/4t/7c%20Resultado%20de%20Ingresos.pdf' },
              { titulo: '7d.- Resultado de Egresos', url: 'docs/UIPPE/2021/ldf/4t/7d%20Resultado%20de%20Egresos.pdf' },
              { titulo: '8.- Informe Sobre Estudios Actuariales', url: 'docs/UIPPE/2021/ldf/4t/8%20Informe%20sobre%20estudios%20actuariales.pdf' },
              { titulo: '9.- Guía de Cumplimiento de la Ley de Disciplina Financiera de las Entidades Federativas y los Municipios', url: 'docs/UIPPE/2021/ldf/4t/9%20Guia%20de%20cumplimiento%20de%20la%20Ley%20de%20Disciplina%20Financiera%20de%20las%20Entidades%20Federativas%20y%20los%20Municipios.pdf' },
            ],
          },
        ],
      },
    ],
  },
  {
    titulo: '2020',
    subpestanas: [
      {
        titulo: 'Primer Trimestre',
        grupos: [
          {
            documentos: [
              { titulo: '1.- Estado de Situación Financiera', url: 'docs/UIPPE/2020/ldf/1t/1%20Estado%20de%20situacion%20financiera.pdf' },
              { titulo: '2.- Informe Analítico de la Deuda Pública y Otros Pasivos', url: 'docs/UIPPE/2020/ldf/1t/2%20Estado%20analitico%20de%20la%20deuda%20publica%20y%20otros%20pasivos.pdf' },
              { titulo: '3.- Informe Analítico de Obligaciones Diferentes de Financiamiento', url: 'docs/UIPPE/2020/ldf/1t/3%20Informe%20analitico%20de%20obligaciones%20diferentes%20de%20financiamiento.pdf' },
              { titulo: '4.- Balance Presupuestario', url: 'docs/UIPPE/2020/ldf/1t/4%20Balance%20presupuestario.pdf' },
              { titulo: '5.- Estado Analítico de Ingresos Detallado', url: 'docs/UIPPE/2020/ldf/1t/5%20Estado%20anal%C3%ADtico%20de%20ingresos%20detallado.pdf' },
              { titulo: '6a.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Objeto de Gastos', url: 'docs/UIPPE/2020/ldf/1t/6a%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20objeto%20del%20gasto.pdf' },
              { titulo: '6b.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Administrativa', url: 'docs/UIPPE/2020/ldf/1t/6b%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20clasificacion%20administrativa.pdf' },
              { titulo: '6c.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Funcional', url: 'docs/UIPPE/2020/ldf/1t/6c%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20clasificacion%20funcional.pdf' },
              { titulo: '6d.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Servicios Personales', url: 'docs/UIPPE/2020/ldf/1t/6d%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20clasificacion%20servicios%20personales.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Segundo Trimestre',
        grupos: [
          {
            documentos: [
              { titulo: '1.- Estado de Situación Financiera', url: 'docs/UIPPE/2020/ldf/2t/1%20Estado%20de%20situacion%20financiera.pdf' },
              { titulo: '2.- Informe Analítico de la Deuda Pública y Otros Pasivos', url: 'docs/UIPPE/2020/ldf/2t/2%20Estado%20analitico%20de%20la%20deuda%20publica%20y%20otros%20pasivos.pdf' },
              { titulo: '3.- Informe Analítico de Obligaciones Diferentes de Financiamiento', url: 'docs/UIPPE/2020/ldf/2t/3%20Informe%20analitico%20de%20obligaciones%20diferentes%20de%20financiamiento.pdf' },
              { titulo: '4.- Balance Presupuestario', url: 'docs/UIPPE/2020/ldf/2t/4%20Balance%20presupuestario.pdf' },
              { titulo: '5.- Estado Analítico de Ingresos Detallado', url: 'docs/UIPPE/2020/ldf/2t/5%20Estado%20analitico%20de%20ingresos%20detallado.pdf' },
              { titulo: '6a.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Objeto de Gastos', url: 'docs/UIPPE/2020/ldf/2t/6b%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20clasificacion%20administrativa.pdf' },
              { titulo: '6b.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Administrativa', url: 'docs/UIPPE/2020/ldf/2t/6b%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20clasificacion%20administrativa.pdf' },
              { titulo: '6c.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Funcional', url: 'docs/UIPPE/2020/ldf/2t/6c%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20clasificacion%20funcional.pdf' },
              { titulo: '6d.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Servicios Personales', url: 'docs/UIPPE/2020/ldf/2t/6d%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20clasificacion%20servicios%20personales.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Tercer Trimestre',
        grupos: [
          {
            documentos: [
              { titulo: '1.- Estado de Situación Financiera', url: 'docs/UIPPE/2020/ldf/3t/1.-%20Estado-de-Situaci%C3%B3n-Financiera.pdf' },
              { titulo: '2.- Informe Analítico de la Deuda Pública y Otros Pasivos', url: 'docs/UIPPE/2020/ldf/3t/2%20Estado%20analitico%20de%20la%20deuda%20p%C3%BAblica%20y%20otros%20pasivos.pdf' },
              { titulo: '3.- Informe Analítico de Obligaciones Diferentes de Financiamiento', url: 'docs/UIPPE/2020/ldf/3t/3%20Informe%20analitico%20de%20obligaciones%20diferentes%20de%20financiamiento.pdf' },
              { titulo: '4.- Balance Presupuestario', url: 'docs/UIPPE/2020/ldf/3t/4%20Balance%20presupuestario.pdf' },
              { titulo: '5.- Estado Analítico de Ingresos Detallado', url: 'docs/UIPPE/2020/ldf/3t/5%20Estado%20analitico%20de%20ingresos%20detallado.pdf' },
              { titulo: '6a.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Objeto de Gastos', url: 'docs/UIPPE/2020/ldf/3t/6a%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20por%20objeto%20del%20gasto.pdf' },
              { titulo: '6b.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Administrativa', url: 'docs/UIPPE/2020/ldf/3t/6b%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20clasificacion%20administrativa.pdf' },
              { titulo: '6c.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Funcional', url: 'docs/UIPPE/2020/ldf/3t/6c%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20clasificaci%C3%B3n%20funcional.pdf' },
              { titulo: '6d.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Servicios Personales', url: 'docs/UIPPE/2020/ldf/3t/6d%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20clasificaci%C3%B3n%20servicios%20personales.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Cuarto Trimestre',
        grupos: [
          {
            documentos: [
              { titulo: '1.- Estado de Situación Financiera', url: 'docs/UIPPE/2020/ldf/4t/1%20Estado%20de%20Situaci%C3%B3n%20Financiera.pdf' },
              { titulo: '2.- Informe Analítico de la Deuda Pública y Otros Pasivos', url: 'docs/UIPPE/2020/ldf/4t/2%20Informe%20analitico%20de%20la%20Deuda%20P%C3%BAblica%20y%20Otros%20Pasivos.pdf' },
              { titulo: '3.- Informe Analítico de Obligaciones Diferentes de Financiamiento', url: 'docs/UIPPE/2020/ldf/4t/3%20Informe%20analitico%20Obligaciones%20Diferentes%20de%20Financiamiento.pdf' },
              { titulo: '4.- Balance Presupuestario', url: 'docs/UIPPE/2020/ldf/4t/4%20Balance%20Presupuestario.pdf' },
              { titulo: '5.- Estado Analítico de Ingresos Detallado', url: 'docs/UIPPE/2020/ldf/4t/5%20Estado%20Anal%C3%ADtico%20de%20Ingresos.pdf' },
              { titulo: '6a.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Objeto de Gastos', url: 'docs/UIPPE/2020/ldf/4t/6a%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20objeto%20del%20gasto.pdf' },
              { titulo: '6b.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Administrativa', url: 'docs/UIPPE/2020/ldf/4t/6b%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20clasificaci%C3%B3n%20administrativa.pdf' },
              { titulo: '6c.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Funcional', url: 'docs/UIPPE/2020/ldf/4t/6c%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20clasificaci%C3%B3n%20funcional.pdf' },
              { titulo: '6d.- Estado Analítico del Ejercicio del Presupuesto de Egresos por Clasificación Servicios Personales', url: 'docs/UIPPE/2020/ldf/4t/6d%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20de%20egresos%20por%20clasificaci%C3%B3n%20servicios%20personales.pdf' },
              { titulo: '7a.- Proyecciones de Ingresos', url: 'docs/UIPPE/2020/ldf/4t/7a%20Proyecciones%20de%20Ingresos-20.pdf' },
              { titulo: '7b.- Proyecciones de Egresos', url: 'docs/UIPPE/2020/ldf/4t/7b%20Proyecciones%20de%20Egresos-20.pdf' },
              { titulo: '7c.- Resultado de Ingresos', url: 'docs/UIPPE/2020/ldf/4t/7c%20Resultado%20de%20Ingresos-20.pdf' },
              { titulo: '7d.- Resultado de Egresos', url: 'docs/UIPPE/2020/ldf/4t/7d%20Resultado%20de%20Egresos-20.pdf' },
              { titulo: '8.- Informe Sobre Estudios Actuariales', url: 'docs/UIPPE/2020/ldf/4t/8%20Informe%20sobre%20estudios%20actuariales.pdf' },
              { titulo: '9.- Guía de Cumplimiento de la Ley de Disciplina Financiera de las Entidades Federativas y los Municipios', url: 'docs/UIPPE/2020/ldf/4t/9_Guia_cumplimiento_Ley_Disc_Fin_Ent_Fed_y_MUNICIPIOS.pdf' },
            ],
          },
        ],
      },
    ],
  },
];
