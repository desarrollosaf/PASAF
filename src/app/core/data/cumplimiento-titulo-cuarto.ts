import { PestanaAnidada } from '../models/portal';

/**
 * Cumplimiento al Título Cuarto (LGCG): pestañas por año y, dentro, por trimestre;
 * cada trimestre se divide en Información Contable, Presupuestaria y Programática.
 * Antes: vista Laravel route('tituloC'). Cada documento es un PDF que se abre en pestaña nueva.
 * «c) Indicadores de Resultados» se lista por ente (OSFEM, Contraloría, Legislatura).
 */
export const CUMPLIMIENTO_TITULO_CUARTO: PestanaAnidada[] = [
  {
    titulo: '2026',
    subpestanas: [
      {
        titulo: 'Primer Trimestre',
        grupos: [
          {
            titulo: 'Información Contable',
            documentos: [
              { titulo: 'a) Estado de Actividades', url: 'docs/UIPPE/2026/ipc/1t/a)%20Estado%20de%20Actividades.pdf' },
              { titulo: 'b) Estado de Situación Financiera', url: 'docs/UIPPE/2026/ipc/1t/b)%20Estado%20de%20Situaci%C3%B3n%20Financiera.pdf' },
              { titulo: 'c) Estado de Variación en la Hacienda Pública Patrimonio', url: 'docs/UIPPE/2026/ipc/1t/c)%20Estado%20de%20Variaci%C3%B3n%20en%20la%20Hacienda%20P%C3%BAblica%20Patrimonio.pdf' },
              { titulo: 'd) Estado de Cambios en la Situación Financiera', url: 'docs/UIPPE/2026/ipc/1t/d)%20Estado%20de%20Cambios%20en%20la%20Situaci%C3%B3n%20Financiera.pdf' },
              { titulo: 'e) Estado de flujos de Efectivo', url: 'docs/UIPPE/2026/ipc/1t/e)%20Estado%20de%20Flujos%20de%20Efectivo.pdf' },
              { titulo: 'f) Informe sobre Pasivos Contingentes (NA)', tipo: 'Sin enlace' },
              { titulo: 'g) Notas a los Estados Financieros', url: 'docs/UIPPE/2026/ipc/1t/g)%20Notas%20a%20los%20Estados%20Financieros.pdf' },
              { titulo: 'h) Estado Analítico del Activo', url: 'docs/UIPPE/2026/ipc/1t/h)%20Estado%20Anal%C3%ADtico%20del%20Activo.pdf' },
              { titulo: 'i) Estado analítico de la Deuda y Otros Pasivos', url: 'docs/UIPPE/2026/ipc/1t/i)%20Estado%20Anal%C3%ADtico%20de%20la%20Deuda%20y%20Otros%20Pasivos.pdf' },
            ],
          },
          {
            titulo: 'Información Presupuestaria',
            documentos: [
              { titulo: 'a) Estado analítico de Ingresos', url: 'docs/UIPPE/2026/ipc/1t/a)%20Estado%20Anal%C3%ADtico%20de%20Ingresos.pdf' },
              { titulo: 'b) Estado analítico del Presupuesto de Egresos con base en la Clasificación Administrativa', url: 'docs/UIPPE/2026/ipc/1t/b)%20Edo%20Anal%C3%ADtico%20Presupuesto%20Egresos%20clas%20Administrativa.pdf' },
              { titulo: 'c) Estado analítico del Presupuesto de Egresos con base en la Clasificación Económica (por tipo de Gasto)', url: 'docs/UIPPE/2026/ipc/1t/c)%20Edo%20Anal%C3%ADtico%20Presupuesto%20Egresos%20clas%20Econ%C3%B3mica%20(por%20tipo%20de%20Gasto).pdf' },
              { titulo: 'd) Estado analítico del Presupuesto de Egresos con base en la Clasificación por Objeto del Gasto', url: 'docs/UIPPE/2026/ipc/1t/d)%20Edo%20Anal%C3%ADtico%20Presupuesto%20Egresos%20clas%20Objeto%20del%20Gasto.pdf' },
              { titulo: 'e) Estado analítico del Presupuesto de Egresos con base en la Clasificación Funcional', url: 'docs/UIPPE/2026/ipc/1t/e)%20Edo%20Anal%C3%ADtico%20Presupuesto%20Egresos%20clasificaci%C3%B3n%20Funcional.pdf' },
              { titulo: 'f) Endeudamiento Neto', url: 'docs/UIPPE/2026/ipc/1t/f)%20Endeudamiento%20Neto.pdf' },
              { titulo: 'g) Intereses de la Deuda', url: 'docs/UIPPE/2026/ipc/1t/g)%20Intereses%20de%20la%20Deuda.pdf' },
              { titulo: 'h) Presupuestarios transparencia', url: 'docs/UIPPE/2026/ipc/1t/h)%20Presupuestarios%20transparencia.pdf' },
            ],
          },
          {
            titulo: 'Información Programática',
            documentos: [
              { titulo: 'a) Gasto por Categoría Programática', url: 'docs/UIPPE/2026/ipc/1t/a)%20Gasto%20por%20Categoria%20Programatica.pdf' },
              { titulo: 'b) Programas y Proyectos de Inversión (NA)', tipo: 'Sin enlace' },
              { titulo: 'c) Indicadores de Resultados: OSFEM', url: 'docs/UIPPE/2026/ind/Osfem%201er.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Segundo Trimestre',
        grupos: [
          {
            titulo: 'Información Contable',
            documentos: [
              { titulo: 'a) Estado de Actividades', url: 'docs/UIPPE/2026/ipc/2t/a)%20Estado%20de%20Actividades.pdf' },
              { titulo: 'b) Estado de Situación Financiera', url: 'docs/UIPPE/2026/ipc/2t/b)%20Estado%20de%20Situacio%CC%81n%20Financiera.pdf' },
              { titulo: 'c) Estado de Variación en la Hacienda Pública Patrimonio', url: 'docs/UIPPE/2026/ipc/2t/c)%20Estado%20de%20Variacio%CC%81n%20en%20la%20Hacienda%20Pu%CC%81blica%20Patrimonio.pdf' },
              { titulo: 'd) Estado de Cambios en la Situación Financiera', url: 'docs/UIPPE/2026/ipc/2t/d)%20Estado%20de%20Cambios%20en%20la%20Situacio%CC%81n%20Financiera.pdf' },
              { titulo: 'e) Estado de flujos de Efectivo', url: 'docs/UIPPE/2026/ipc/2t/e)%20Estado%20de%20Flujos%20de%20Efectivo.pdf' },
              { titulo: 'f) Informe sobre Pasivos Contingentes (NA)', tipo: 'Sin enlace' },
              { titulo: 'g) Notas a los Estados Financieros', url: 'docs/UIPPE/2026/ipc/2t/g)%20Notas%20a%20los%20Estados%20Financieros.pdf' },
              { titulo: 'h) Estado Analítico del Activo', url: 'docs/UIPPE/2026/ipc/2t/h)%20Estado%20Anali%CC%81tico%20del%20Activo.pdf' },
              { titulo: 'i) Estado analítico de la Deuda y Otros Pasivos', url: 'docs/UIPPE/2026/ipc/2t/i)%20Estado%20Anali%CC%81tico%20de%20la%20Deuda%20y%20Otros%20Pasivos.pdf' },
            ],
          },
          {
            titulo: 'Información Presupuestaria',
            documentos: [
              { titulo: 'a) Estado analítico de Ingresos', url: 'docs/UIPPE/2026/ipc/2t/a)%20Estado%20Anali%CC%81tico%20de%20Ingresos%20.pdf' },
              { titulo: 'b) Estado analítico del Presupuesto de Egresos con base en la Clasificación Administrativa', url: 'docs/UIPPE/2026/ipc/2t/b)%20Edo%20Anali%CC%81tico%20Presupuesto%20Egresos%20clas%20Administrativa.pdf' },
              { titulo: 'c) Estado analítico del Presupuesto de Egresos con base en la Clasificación Económica (por tipo de Gasto)', url: 'docs/UIPPE/2026/ipc/2t/c)%20Edo%20Anali%CC%81tico%20Presupuesto%20Egresos%20clas%20Econo%CC%81mica%20(por%20tipo%20de%20Gasto).pdf' },
              { titulo: 'd) Estado analítico del Presupuesto de Egresos con base en la Clasificación por Objeto del Gasto', url: 'docs/UIPPE/2026/ipc/2t/d)%20Edo%20Anali%CC%81tico%20Presupuesto%20Egresos%20clas%20Objeto%20del%20Gasto.pdf' },
              { titulo: 'e) Estado analítico del Presupuesto de Egresos con base en la Clasificación Funcional', url: 'docs/UIPPE/2026/ipc/2t/e)%20Edo%20Anali%CC%81tico%20Presupuesto%20Egresos%20clasificacio%CC%81n%20Funcional.pdf' },
              { titulo: 'f) Endeudamiento Neto', url: 'docs/UIPPE/2026/ipc/2t/f)%20Endeudamiento%20Neto.pdf' },
              { titulo: 'g) Intereses de la Deuda', url: 'docs/UIPPE/2026/ipc/2t/g)%20Intereses%20de%20la%20Deuda.pdf' },
              { titulo: 'h) Presupuestarios transparencia', url: 'docs/UIPPE/2026/ipc/2t/h)%20Presupuestarios%20transparencia.pdf' },
            ],
          },
          {
            titulo: 'Información Programática',
            documentos: [
              { titulo: 'a) Gasto por Categoría Programática', url: 'docs/UIPPE/2026/ipc/2t/a)%20Gasto%20por%20categoria%20programatica.pdf' },
              { titulo: 'b) Programas y Proyectos de Inversión (NA)', tipo: 'Sin enlace' },
              { titulo: 'c) Indicadores de Resultados: OSFEM', url: 'docs/UIPPE/2026/ind/Osfem%202do.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Tercer Trimestre',
        grupos: [
          {
            titulo: 'Información Contable',
            documentos: [
              { titulo: 'a) Estado de Actividades', url: 'docs/UIPPE/2026/ipc/3t/a)%20Estado%20de%20Actividades.pdf' },
              { titulo: 'b) Estado de Situación Financiera', url: 'docs/UIPPE/2026/ipc/3t/b)%20Estado%20de%20Situaci%C3%B3n%20Financiera.pdf' },
              { titulo: 'c) Estado de Variación en la Hacienda Pública Patrimonio', url: 'docs/UIPPE/2026/ipc/3t/c)%20Estado%20de%20Variaci%C3%B3n%20en%20la%20Hacienda%20P%C3%BAblica%20Patrimonio.pdf' },
              { titulo: 'd) Estado de Cambios en la Situación Financiera', url: 'docs/UIPPE/2026/ipc/3t/d)%20Estado%20de%20Cambios%20en%20la%20Situaci%C3%B3n%20Financiera.pdf' },
              { titulo: 'e) Estado de flujos de Efectivo', url: 'docs/UIPPE/2026/ipc/3t/e)%20Estado%20de%20Flujos%20de%20Efectivo.pdf' },
              { titulo: 'f) Informe sobre Pasivos Contingentes (NA)', tipo: 'Sin enlace' },
              { titulo: 'g) Notas a los Estados Financieros', url: 'docs/UIPPE/2026/ipc/3t/g)%20Notas%20a%20los%20Estados%20Financieros.pdf' },
              { titulo: 'h) Estado Analítico del Activo', url: 'docs/UIPPE/2026/ipc/3t/h)%20Estado%20Anal%C3%ADtico%20del%20Activo.pdf' },
              { titulo: 'i) Estado analítico de la Deuda y Otros Pasivos', url: 'docs/UIPPE/2026/ipc/3t/i)%20Estado%20Anal%C3%ADtico%20de%20la%20Deuda%20y%20Otros%20Pasivos.pdf' },
            ],
          },
          {
            titulo: 'Información Presupuestaria',
            documentos: [
              { titulo: 'a) Estado analítico de Ingresos', url: 'docs/UIPPE/2026/ipc/3t/a)%20Estado%20Anal%C3%ADtico%20de%20Ingresos%20.pdf' },
              { titulo: 'b) Estado analítico del Presupuesto de Egresos con base en la Clasificación Administrativa', url: 'docs/UIPPE/2026/ipc/3t/b)%20Edo%20Anal%C3%ADtico%20Presupuesto%20Egresos%20clas%20Administrativa.pdf' },
              { titulo: 'c) Estado analítico del Presupuesto de Egresos con base en la Clasificación Económica (por tipo de Gasto)', url: 'docs/UIPPE/2026/ipc/3t/c)%20Edo%20Anal%C3%ADtico%20Presupuesto%20Egresos%20clas%20Econ%C3%B3mica%20(por%20tipo%20de%20Gasto).pdf' },
              { titulo: 'd) Estado analítico del Presupuesto de Egresos con base en la Clasificación por Objeto del Gasto', url: 'docs/UIPPE/2026/ipc/3t/d)%20Edo%20Anal%C3%ADtico%20Presupuesto%20Egresos%20clas%20Objeto%20del%20Gasto.pdf' },
              { titulo: 'e) Estado analítico del Presupuesto de Egresos con base en la Clasificación Funcional', url: 'docs/UIPPE/2026/ipc/3t/e)%20Edo%20Anal%C3%ADtico%20Presupuesto%20Egresos%20clasificaci%C3%B3n%20Funcional.pdf' },
              { titulo: 'f) Endeudamiento Neto', url: 'docs/UIPPE/2026/ipc/3t/f)%20Endeudamiento%20Neto.pdf' },
              { titulo: 'g) Intereses de la Deuda', url: 'docs/UIPPE/2026/ipc/3t/g)%20Intereses%20de%20la%20Deuda.pdf' },
              { titulo: 'h) Presupuestarios transparencia', url: 'docs/UIPPE/2026/ipc/3t/h)%20Presupuestarios%20transparencia.pdf' },
            ],
          },
          {
            titulo: 'Información Programática',
            documentos: [
              { titulo: 'a) Gasto por Categoría Programática', url: 'docs/UIPPE/2026/ipc/3t/a)%20Gasto%20por%20categoria%20programatica.pdf' },
              { titulo: 'b) Programas y Proyectos de Inversión (NA)', tipo: 'Sin enlace' },
              { titulo: 'c) Indicadores de Resultados: OSFEM', url: 'docs/UIPPE/2026/ind/Osfem%203er.pdf' },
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
            titulo: 'Información Contable',
            documentos: [
              { titulo: 'a) Estado de Actividades', url: 'docs/UIPPE/2025/ipc/1t/2.%20Estado%20de%20actividades.pdf' },
              { titulo: 'b) Estado de Situación Financiera', url: 'docs/UIPPE/2025/ipc/1t/1.%20Estado%20de%20situacion%20financiera.pdf' },
              { titulo: 'c) Estado de Variación en la Hacienda Pública Patrimonio', url: 'docs/UIPPE/2025/ipc/1t/3.%20Estado%20de%20Variaci%C3%B3n%20en%20la%20Hacienda%20P%C3%BAblica.pdf' },
              { titulo: 'd) Estado de Cambios en la Situación Financiera', url: 'docs/UIPPE/2025/ipc/1t/4.%20Estado%20de%20Cambios%20en%20la%20Situaci%C3%B3n%20Financiera.pdf' },
              { titulo: 'e) Estado de flujos de Efectivo', url: 'docs/UIPPE/2025/ipc/1t/5.%20Estado%20de%20flujos%20de%20efectivo.pdf' },
              { titulo: 'f) Informe sobre Pasivos Contingentes (NA)', tipo: 'Sin enlace' },
              { titulo: 'g) Notas a los Estados Financieros', url: 'docs/UIPPE/2025/ipc/1t/8.%20Notas%20a%20los%20estados%20financieros' },
              { titulo: 'h) Estado Analítico del Activo', url: 'docs/UIPPE/2025/ipc/1t/6.%20Estado%20Anal%C3%ADtico%20del%20Activo.pdf' },
              { titulo: 'i) Estado analítico de la Deuda y Otros Pasivos', url: 'docs/UIPPE/2025/ipc/1t/7.%20Estado%20Anal%C3%ADtico%20de%20la%20Deuda%20y%20Otros%20Pasivos.pdf' },
            ],
          },
          {
            titulo: 'Información Presupuestaria',
            documentos: [
              { titulo: 'a) Estado analítico de Ingresos', url: 'docs/UIPPE/2025/ipc/1t/9.%20Estado%20Anal%C3%ADtico%20de%20Ingresos.pdf' },
              { titulo: 'b) Estado analítico del Presupuesto de Egresos con base en la Clasificación Administrativa', url: 'docs/UIPPE/2025/ipc/1t/12.%20Estado%20Anal%C3%ADtico%20del%20Ejercicio%20del%20Presupuesto%20de%20Egresos%20Clasificaci%C3%B3n%20Administrativa.pdf' },
              { titulo: 'c) Estado analítico del Presupuesto de Egresos con base en la Clasificación Económica (por tipo de Gasto)', url: 'docs/UIPPE/2025/ipc/1t/11.%20Estado%20Anal%C3%ADtico%20del%20Ejercicio%20del%20Presupuesto%20de%20Egresos%20Clasificaci%C3%B3n%20Econ%C3%B3mica%20(por%20tipo%20de%20gasto).pdf' },
              { titulo: 'd) Estado analítico del Presupuesto de Egresos con base en la Clasificación por Objeto del Gasto', url: 'docs/UIPPE/2025/ipc/1t/10.%20Estado%20Anal%C3%ADtico%20del%20Ejercicio%20del%20Presupuesto%20de%20Egresos%20Clasificaci%C3%B3n%20por%20Objeto%20del%20Gasto%20(Cap%C3%ADtulo%20y%20Concepto).pdf' },
              { titulo: 'e) Estado analítico del Presupuesto de Egresos con base en la Clasificación Funcional', url: 'docs/UIPPE/2025/ipc/1t/13.%20Estado%20Anal%C3%ADtico%20del%20Ejercicio%20del%20Presupuesto%20de%20Egresos%20Clasificaci%C3%B3n%20Funcional%20(Finalidad%20y%20Funci%C3%B3n).pdf' },
              { titulo: 'f) Endeudamiento Neto', url: 'docs/UIPPE/2025/ipc/1t/14.%20Endeudamiento%20Neto.pdf' },
              { titulo: 'g) Intereses de la Deuda', url: 'docs/UIPPE/2025/ipc/1t/15.%20Intereses%20de%20la%20Deuda.pdf' },
            ],
          },
          {
            titulo: 'Información Programática',
            documentos: [
              { titulo: 'a) Gasto por Categoría Programática', url: 'docs/UIPPE/2025/ipc/1t/17.%20Gasto%20por%20categoria%20programatica.pdf' },
              { titulo: 'b) Programas y Proyectos de Inversión (NA)', tipo: 'Sin enlace' },
              { titulo: 'c) Indicadores de Resultados: OSFEM', url: 'docs/UIPPE/2025/ind/Indicadores%20Primer%20Trimestre.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Segundo Trimestre',
        grupos: [
          {
            titulo: 'Información Contable',
            documentos: [
              { titulo: 'a) Estado de Actividades', url: 'docs/UIPPE/2025/ipc/2t/2.%20Estado%20de%20actividades.pdf' },
              { titulo: 'b) Estado de Situación Financiera', url: 'docs/UIPPE/2025/ipc/2t/1.%20Estado%20de%20situacion%20financiera.pdf' },
              { titulo: 'c) Estado de Variación en la Hacienda Pública Patrimonio', url: 'docs/UIPPE/2025/ipc/2t/3.%20Estado%20de%20Variaci%C3%B3n%20en%20la%20Hacienda%20P%C3%BAblica.pdf' },
              { titulo: 'd) Estado de Cambios en la Situación Financiera', url: 'docs/UIPPE/2025/ipc/2t/4.%20Estado%20de%20Cambios%20en%20la%20Situaci%C3%B3n%20Financiera.pdf' },
              { titulo: 'e) Estado de flujos de Efectivo', url: 'docs/UIPPE/2025/ipc/2t/5.%20Estado%20de%20flujos%20de%20efectivo.pdf' },
              { titulo: 'f) Informe sobre Pasivos Contingentes (NA)', tipo: 'Sin enlace' },
              { titulo: 'g) Notas a los Estados Financieros', url: 'docs/UIPPE/2025/ipc/2t/8.%20Notas%20a%20los%20estados%20financieros' },
              { titulo: 'h) Estado Analítico del Activo', url: 'docs/UIPPE/2025/ipc/2t/6.%20Estado%20Anal%C3%ADtico%20del%20Activo.pdf' },
              { titulo: 'i) Estado analítico de la Deuda y Otros Pasivos', url: 'docs/UIPPE/2025/ipc/2t/7.%20Estado%20Anal%C3%ADtico%20de%20la%20Deuda%20y%20Otros%20Pasivos.pdf' },
            ],
          },
          {
            titulo: 'Información Presupuestaria',
            documentos: [
              { titulo: 'a) Estado analítico de Ingresos', url: 'docs/UIPPE/2025/ipc/2t/9.%20Estado%20Anal%C3%ADtico%20de%20Ingresos.pdf' },
              { titulo: 'b) Estado analítico del Presupuesto de Egresos con base en la Clasificación Administrativa', url: 'docs/UIPPE/2025/ipc/2t/12.%20Estado%20Anal%C3%ADtico%20del%20Ejercicio%20del%20Presupuesto%20de%20Egresos%20Clasificaci%C3%B3n%20Administrativa.pdf' },
              { titulo: 'c) Estado analítico del Presupuesto de Egresos con base en la Clasificación Económica (por tipo de Gasto)', url: 'docs/UIPPE/2025/ipc/2t/11.%20Estado%20Anal%C3%ADtico%20del%20Ejercicio%20del%20Presupuesto%20de%20Egresos%20Clasificaci%C3%B3n%20Econ%C3%B3mica%20(por%20tipo%20de%20gasto).pdf' },
              { titulo: 'd) Estado analítico del Presupuesto de Egresos con base en la Clasificación por Objeto del Gasto', url: 'docs/UIPPE/2025/ipc/2t/10.%20Estado%20Anal%C3%ADtico%20del%20Ejercicio%20del%20Presupuesto%20de%20Egresos%20Clasificaci%C3%B3n%20por%20Objeto%20del%20Gasto%20(Cap%C3%ADtulo%20y%20Concepto).pdf' },
              { titulo: 'e) Estado analítico del Presupuesto de Egresos con base en la Clasificación Funcional', url: 'docs/UIPPE/2025/ipc/2t/13.%20Estado%20Anal%C3%ADtico%20del%20Ejercicio%20del%20Presupuesto%20de%20Egresos%20Clasificaci%C3%B3n%20Funcional%20(Finalidad%20y%20Funci%C3%B3n).pdf' },
              { titulo: 'f) Endeudamiento Neto', url: 'docs/UIPPE/2025/ipc/2t/14.%20Endeudamiento%20Neto.pdf' },
              { titulo: 'g) Intereses de la Deuda', url: 'docs/UIPPE/2025/ipc/2t/15.%20Intereses%20de%20la%20Deuda.pdf' },
            ],
          },
          {
            titulo: 'Información Programática',
            documentos: [
              { titulo: 'a) Gasto por Categoría Programática', url: 'docs/UIPPE/2025/ipc/2t/17.%20Gasto%20por%20categoria%20programatica.pdf' },
              { titulo: 'b) Programas y Proyectos de Inversión (NA)', tipo: 'Sin enlace' },
              { titulo: 'c) Indicadores de Resultados: OSFEM', url: 'docs/UIPPE/2025/ind/Indicadores%20Segundo%20Trimestre.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Tercer Trimestre',
        grupos: [
          {
            titulo: 'Información Contable',
            documentos: [
              { titulo: 'a) Estado de Actividades', url: 'docs/UIPPE/2025/ipc/3t/2.%20Estado%20de%20actividades.pdf' },
              { titulo: 'b) Estado de Situación Financiera', url: 'docs/UIPPE/2025/ipc/3t/1.%20Estado%20de%20situacion%20financiera.pdf' },
              { titulo: 'c) Estado de Variación en la Hacienda Pública Patrimonio', url: 'docs/UIPPE/2025/ipc/3t/3.%20Estado%20de%20Variaci%C3%B3n%20en%20la%20Hacienda%20P%C3%BAblica.pdf' },
              { titulo: 'd) Estado de Cambios en la Situación Financiera', url: 'docs/UIPPE/2025/ipc/3t/4.%20Estado%20de%20Cambios%20en%20la%20Situaci%C3%B3n%20Financiera.pdf' },
              { titulo: 'e) Estado de flujos de Efectivo', url: 'docs/UIPPE/2025/ipc/3t/5.%20Estado%20de%20flujos%20de%20efectivo.pdf' },
              { titulo: 'f) Informe sobre Pasivos Contingentes (NA)', tipo: 'Sin enlace' },
              { titulo: 'g) Notas a los Estados Financieros', url: 'docs/UIPPE/2025/ipc/3t/8.%20Notas%20a%20los%20estados%20financieros' },
              { titulo: 'h) Estado Analítico del Activo', url: 'docs/UIPPE/2025/ipc/3t/6.%20Estado%20Anal%C3%ADtico%20del%20Activo.pdf' },
              { titulo: 'i) Estado analítico de la Deuda y Otros Pasivos', url: 'docs/UIPPE/2025/ipc/3t/7.%20Estado%20Anal%C3%ADtico%20de%20la%20Deuda%20y%20Otros%20Pasivos.pdf' },
            ],
          },
          {
            titulo: 'Información Presupuestaria',
            documentos: [
              { titulo: 'a) Estado analítico de Ingresos', url: 'docs/UIPPE/2025/ipc/3t/9.%20Estado%20Anal%C3%ADtico%20de%20Ingresos.pdf' },
              { titulo: 'b) Estado analítico del Presupuesto de Egresos con base en la Clasificación Administrativa', url: 'docs/UIPPE/2025/ipc/3t/12.%20Estado%20Anal%C3%ADtico%20del%20Ejercicio%20del%20Presupuesto%20de%20Egresos%20Clasificaci%C3%B3n%20Administrativa.pdf' },
              { titulo: 'c) Estado analítico del Presupuesto de Egresos con base en la Clasificación Económica (por tipo de Gasto)', url: 'docs/UIPPE/2025/ipc/3t/11.%20Estado%20Anal%C3%ADtico%20Ejercicio%20del%20Presupuesto%20de%20Egresos%20Clasif%20Econ%C3%B3mica%20(por%20tipo%20de%20gasto).pdf' },
              { titulo: 'd) Estado analítico del Presupuesto de Egresos con base en la Clasificación por Objeto del Gasto', url: 'docs/UIPPE/2025/ipc/3t/10.%20Estado%20Anal%C3%ADtico%20Ejercicio%20del%20Presupuesto%20de%20Egresos%20Clasif%20Objeto%20del%20Gasto%20(Cap%C3%ADtulo%20y%20Concepto).pdf' },
              { titulo: 'e) Estado analítico del Presupuesto de Egresos con base en la Clasificación Funcional', url: 'docs/UIPPE/2025/ipc/3t/13.%20Estado%20Anal%C3%ADtico%20Ejercicio%20del%20Presupuesto%20de%20Egresos%20Clasif%20Funcional%20(Finalidad%20y%20Funci%C3%B3n).pdf' },
              { titulo: 'f) Endeudamiento Neto', url: 'docs/UIPPE/2025/ipc/3t/14.%20Endeudamiento%20Neto.pdf' },
              { titulo: 'g) Intereses de la Deuda', url: 'docs/UIPPE/2025/ipc/3t/15.%20Intereses%20de%20la%20Deuda.pdf' },
            ],
          },
          {
            titulo: 'Información Programática',
            documentos: [
              { titulo: 'a) Gasto por Categoría Programática', url: 'docs/UIPPE/2025/ipc/3t/17.%20Gasto%20por%20categoria%20programatica.pdf' },
              { titulo: 'b) Programas y Proyectos de Inversión (NA)', tipo: 'Sin enlace' },
              { titulo: 'c) Indicadores de Resultados: OSFEM', url: 'docs/UIPPE/2025/ind/Indicadores%20tercer%20trimestre.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Cuarto Trimestre',
        grupos: [
          {
            titulo: 'Información Contable',
            documentos: [
              { titulo: 'a) Estado de Actividades', url: 'docs/UIPPE/2025/ipc/4t/a)%20Estado%20de%20Actividades.pdf' },
              { titulo: 'b) Estado de Situación Financiera', url: 'docs/UIPPE/2025/ipc/4t/b)%20Estado%20de%20Situaci%C3%B3n%20Financiera.pdf' },
              { titulo: 'c) Estado de Variación en la Hacienda Pública Patrimonio', url: 'docs/UIPPE/2025/ipc/4t/c)%20Estado%20de%20Variaci%C3%B3n%20en%20la%20Hacienda%20P%C3%BAblica%20Patrimonio.pdf' },
              { titulo: 'd) Estado de Cambios en la Situación Financiera', url: 'docs/UIPPE/2025/ipc/4t/d)%20Estado%20de%20Cambios%20en%20la%20Situaci%C3%B3n%20Financiera.pdf' },
              { titulo: 'e) Estado de flujos de Efectivo', url: 'docs/UIPPE/2025/ipc/4t/e)%20Estado%20de%20Flujos%20de%20Efectivo.pdf' },
              { titulo: 'f) Informe sobre Pasivos Contingentes (NA)', tipo: 'Sin enlace' },
              { titulo: 'g) Notas a los Estados Financieros', url: 'docs/UIPPE/2025/ipc/4t/g)%20Notas%20a%20los%20Estados%20Financieros.pdf' },
              { titulo: 'h) Estado Analítico del Activo', url: 'docs/UIPPE/2025/ipc/4t/h)%20Estado%20Anal%C3%ADtico%20del%20Activo.pdf' },
              { titulo: 'i) Estado analítico de la Deuda y Otros Pasivos', url: 'docs/UIPPE/2025/ipc/4t/i)%20Estado%20Aanl%C3%ADtico%20de%20la%20Deuda%20y%20Otros%20Pasivos.pdf' },
            ],
          },
          {
            titulo: 'Información Presupuestaria',
            documentos: [
              { titulo: 'a) Estado analítico de Ingresos', url: 'docs/UIPPE/2025/ipc/4t/a)%20Estado%20Anal%C3%ADtico%20de%20Ingresos.pdf' },
              { titulo: 'b) Estado analítico del Presupuesto de Egresos con base en la Clasificación Administrativa', url: 'docs/UIPPE/2025/ipc/4t/b)%20Estado%20Anal%C3%ADtico%20del%20Ejercicio%20del%20Presupuesto%20de%20Egresos%20con%20base%20en%20la%20clasificaci%C3%B3n%20Administrativa.pdf' },
              { titulo: 'c) Estado analítico del Presupuesto de Egresos con base en la Clasificación Económica (por tipo de Gasto)', url: 'docs/UIPPE/2025/ipc/4t/c)%20Estado%20Anal%C3%ADtico%20del%20Ejercicio%20del%20Presupuesto%20de%20Egresos%20con%20base%20en%20la%20clasificaci%C3%B3n%20Econ%C3%B3mica%20(por%20tipo%20de%20Gasto).pdf' },
              { titulo: 'd) Estado analítico del Presupuesto de Egresos con base en la Clasificación por Objeto del Gasto', url: 'docs/UIPPE/2025/ipc/4t/d)%20Estado%20Anal%C3%ADtico%20del%20Ejercicio%20del%20Presupuesto%20de%20Egresos%20con%20base%20en%20la%20clasificaci%C3%B3n%20por%20objeto%20del%20Gasto.pdf' },
              { titulo: 'e) Estado analítico del Presupuesto de Egresos con base en la Clasificación Funcional', url: 'docs/UIPPE/2025/ipc/4t/e)%20Estado%20Anal%C3%ADtico%20del%20Ejercicio%20del%20Presupuesto%20de%20Egresos%20con%20base%20en%20la%20clasificaci%C3%B3n%20Funcional.pdf' },
              { titulo: 'f) Endeudamiento Neto', url: 'docs/UIPPE/2025/ipc/4t/f)%20Endeudamiento%20Neto.pdf' },
              { titulo: 'g) Intereses de la Deuda', url: 'docs/UIPPE/2025/ipc/4t/g)%20Intereses%20de%20la%20Deuda.pdf' },
              { titulo: 'h) Presupuestarios transparencia', url: 'docs/UIPPE/2025/ipc/4t/Presupuestarios%20transparencia.pdf' },
            ],
          },
          {
            titulo: 'Información Programática',
            documentos: [
              { titulo: 'a) Gasto por Categoría Programática', url: 'docs/UIPPE/2025/ipc/4t/a)%20Gasto%20por%20Categoria%20Programatica.pdf' },
              { titulo: 'b) Programas y Proyectos de Inversión (NA)', tipo: 'Sin enlace' },
              { titulo: 'c) Indicadores de Resultados: OSFEM', url: 'docs/UIPPE/2025/ind/indicadores%20cuarto%20trimestre.pdf' },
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
            titulo: 'Información Contable',
            documentos: [
              { titulo: 'a) Estado de Actividades', url: 'docs/UIPPE/2024/ipc/1t/2%20Estado%20de%20actividades.pdf' },
              { titulo: 'b) Estado de Situación Financiera', url: 'docs/UIPPE/2024/ipc/1t/1%20Estado%20de%20situaci%C3%B3n%20financiera.pdf' },
              { titulo: 'c) Estado de Variación en la Hacienda Pública Patrimonio', url: 'docs/UIPPE/2024/ipc/1t/3%20Estado%20de%20variaci%C3%B3n%20en%20la%20hacienda%20p%C3%BAblica.pdf' },
              { titulo: 'd) Estado de Cambios en la Situación Financiera', url: 'docs/UIPPE/2024/ipc/1t/4%20Estado%20de%20cambios%20en%20la%20situaci%C3%B3n%20financiera.pdf' },
              { titulo: 'e) Estado de flujos de Efectivo', url: 'docs/UIPPE/2024/ipc/1t/5%20Estado%20de%20flujos%20de%20efectivo.pdf' },
              { titulo: 'f) Informe sobre Pasivos Contingentes (NA)', tipo: 'Sin enlace' },
              { titulo: 'g) Notas a los Estados Financieros', url: 'docs/UIPPE/2024/ipc/1t/8%20Notas%20a%20los%20estados%20financieros.pdf' },
              { titulo: 'h) Estado Analítico del Activo', url: 'docs/UIPPE/2024/ipc/1t/6%20Estado%20analitico%20del%20activo.pdf' },
              { titulo: 'i) Estado analítico de la Deuda y Otros Pasivos', url: 'docs/UIPPE/2024/ipc/1t/7%20Estado%20analitico%20de%20la%20deuda%20y%20otros%20pasivos.pdf' },
            ],
          },
          {
            titulo: 'Información Presupuestaria',
            documentos: [
              { titulo: 'a) Estado analítico de Ingresos', url: 'docs/UIPPE/2024/ipc/1t/9%20Estado%20analitico%20de%20ingresos.pdf' },
              { titulo: 'b) Estado analítico del Presupuesto de Egresos con base en la Clasificación Administrativa', url: 'docs/UIPPE/2024/ipc/1t/12%20Estado%20analitico%20por%20clasificaci%C3%B3n%20administrativa.pdf' },
              { titulo: 'c) Estado analítico del Presupuesto de Egresos con base en la Clasificación Económica (por tipo de Gasto)', url: 'docs/UIPPE/2024/ipc/1t/11%20Estado%20analitico%20por%20clasificaci%C3%B3n%20economica%20por%20tipo%20de%20gasto.pdf' },
              { titulo: 'd) Estado analítico del Presupuesto de Egresos con base en la Clasificación por Objeto del Gasto', url: 'docs/UIPPE/2024/ipc/1t/10%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20por%20objeto%20del%20gasto.pdf' },
              { titulo: 'e) Estado analítico del Presupuesto de Egresos con base en la Clasificación Funcional', url: 'docs/UIPPE/2024/ipc/1t/13%20Estado%20analitico%20por%20clasificaci%C3%B3n%20funcional.pdf' },
              { titulo: 'f) Endeudamiento Neto', url: 'docs/UIPPE/2024/ipc/1t/14%20Endeudamiento%20Neto.pdf' },
              { titulo: 'g) Intereses de la Deuda', url: 'docs/UIPPE/2024/ipc/1t/15%20%20Intereses%20de%20la%20Deuda.pdf' },
            ],
          },
          {
            titulo: 'Información Programática',
            documentos: [
              { titulo: 'a) Gasto por Categoría Programática', url: 'docs/UIPPE/2024/ipc/1t/17%20Gasto%20por%20categoria%20programatica.pdf' },
              { titulo: 'b) Programas y Proyectos de Inversión (NA)', tipo: 'Sin enlace' },
              { titulo: 'c) Indicadores de Resultados: OSFEM', url: 'docs/UIPPE/2024/ind/Indicadores%20OSFEM.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Segundo Trimestre',
        grupos: [
          {
            titulo: 'Información Contable',
            documentos: [
              { titulo: 'a) Estado de Actividades', url: 'docs/UIPPE/2024/ipc/2t/2.-%20Estado%20de%20actividades%202.pdf' },
              { titulo: 'b) Estado de Situación Financiera', url: 'docs/UIPPE/2024/ipc/2t/1.-%20Estado%20de%20situaci%C3%B3n%20financiera%202.pdf' },
              { titulo: 'c) Estado de Variación en la Hacienda Pública Patrimonio', url: 'docs/UIPPE/2024/ipc/2t/3.-%20Estado%20de%20variaci%C3%B3n%20en%20la%20hacienda%20p%C3%BAblica%202.pdf' },
              { titulo: 'd) Estado de Cambios en la Situación Financiera', url: 'docs/UIPPE/2024/ipc/2t/4.-%20Estado%20de%20cambios%20en%20la%20situaci%C3%B3n%20financiera%202.pdf' },
              { titulo: 'e) Estado de flujos de Efectivo', url: 'docs/UIPPE/2024/ipc/2t/5.-%20Estado%20de%20flujos%20de%20efectivo%202.pdf' },
              { titulo: 'f) Informe sobre Pasivos Contingentes (NA)', tipo: 'Sin enlace' },
              { titulo: 'g) Notas a los Estados Financieros', url: 'docs/UIPPE/2024/ipc/2t/8.-%20Notas%20a%20los%20estados%20financieros%202.pdf' },
              { titulo: 'h) Estado Analítico del Activo', url: 'docs/UIPPE/2024/ipc/2t/6.-%20Estado%20analitico%20del%20activo%202.pdf' },
              { titulo: 'i) Estado analítico de la Deuda y Otros Pasivos', url: 'docs/UIPPE/2024/ipc/2t/7.-%20Estado%20analitico%20de%20la%20deuda%20y%20otros%20pasivos%202.pdf' },
            ],
          },
          {
            titulo: 'Información Presupuestaria',
            documentos: [
              { titulo: 'a) Estado analítico de Ingresos', url: 'docs/UIPPE/2024/ipc/2t/9.-%20Estado%20analitico%20de%20ingresos%202.pdf' },
              { titulo: 'b) Estado analítico del Presupuesto de Egresos con base en la Clasificación Administrativa', url: 'docs/UIPPE/2024/ipc/2t/12.-%20Estado%20analitico%20por%20clasificaci%C3%B3n%20administrativa%202.pdf' },
              { titulo: 'c) Estado analítico del Presupuesto de Egresos con base en la Clasificación Económica (por tipo de Gasto)', url: 'docs/UIPPE/2024/ipc/2t/11.-%20Estado%20analitico%20por%20clasificaci%C3%B3n%20economica%20por%20tipo%20de%20gasto%202.pdf' },
              { titulo: 'd) Estado analítico del Presupuesto de Egresos con base en la Clasificación por Objeto del Gasto', url: 'docs/UIPPE/2024/ipc/2t/10.-%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20por%20objeto%20del%20gasto%202.pdf' },
              { titulo: 'e) Estado analítico del Presupuesto de Egresos con base en la Clasificación Funcional', url: 'docs/UIPPE/2024/ipc/2t/13.-%20Estado%20analitico%20por%20clasificaci%C3%B3n%20funcional%202.pdf' },
              { titulo: 'f) Endeudamiento Neto', url: 'docs/UIPPE/2024/ipc/2t/14.-%20Endeudamiento%20Neto%202.pdf' },
              { titulo: 'g) Intereses de la Deuda', url: 'docs/UIPPE/2024/ipc/2t/15.-Intereses%20de%20la%20Deuda%202.pdf' },
            ],
          },
          {
            titulo: 'Información Programática',
            documentos: [
              { titulo: 'a) Gasto por Categoría Programática', url: 'docs/UIPPE/2024/ipc/2t/17.-%20Gasto%20por%20categoria%20programatica.pdf' },
              { titulo: 'b) Programas y Proyectos de Inversión (NA)', tipo: 'Sin enlace' },
              { titulo: 'c) Indicadores de Resultados: OSFEM', url: 'docs/UIPPE/2024/ind/Indicadores%20OSFEM%202.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Tercer Trimestre',
        grupos: [
          {
            titulo: 'Información Contable',
            documentos: [
              { titulo: 'a) Estado de Actividades', url: 'docs/UIPPE/2024/ipc/3t/2.-%20Estado%20de%20actividades.pdf' },
              { titulo: 'b) Estado de Situación Financiera', url: 'docs/UIPPE/2024/ipc/3t/1.-%20Estado%20de%20situaci%C3%B3n%20financiera.pdf' },
              { titulo: 'c) Estado de Variación en la Hacienda Pública Patrimonio', url: 'docs/UIPPE/2024/ipc/3t/3.-%20Estado%20de%20variaci%C3%B3n%20en%20la%20hacienda%20p%C3%BAblica.pdf' },
              { titulo: 'd) Estado de Cambios en la Situación Financiera', url: 'docs/UIPPE/2024/ipc/3t/4.-%20Estado%20de%20cambios%20en%20la%20situaci%C3%B3n%20financiera.pdf' },
              { titulo: 'e) Estado de flujos de Efectivo', url: 'docs/UIPPE/2024/ipc/3t/5.-%20Estado%20de%20flujos%20de%20efectivo.pdf' },
              { titulo: 'f) Informe sobre Pasivos Contingentes (NA)', tipo: 'Sin enlace' },
              { titulo: 'g) Notas a los Estados Financieros', url: 'docs/UIPPE/2024/ipc/3t/8.-%20Notas%20a%20los%20estados%20financieros.pdf' },
              { titulo: 'h) Estado Analítico del Activo', url: 'docs/UIPPE/2024/ipc/3t/6.-%20Estado%20analitico%20del%20activo.pdf' },
              { titulo: 'i) Estado analítico de la Deuda y Otros Pasivos', url: 'docs/UIPPE/2024/ipc/3t/7.-%20Estado%20anal%C3%ADtico%20de%20la%20deuda%20y%20otros%20pasivos.pdf' },
            ],
          },
          {
            titulo: 'Información Presupuestaria',
            documentos: [
              { titulo: 'a) Estado analítico de Ingresos', url: 'docs/UIPPE/2024/ipc/3t/9.-%20Estado%20analitico%20de%20ingresos.pdf' },
              { titulo: 'b) Estado analítico del Presupuesto de Egresos con base en la Clasificación Administrativa', url: 'docs/UIPPE/2024/ipc/3t/12.-%20Estado%20anal%C3%ADtico%20por%20clasificaci%C3%B3n%20administrativa.pdf' },
              { titulo: 'c) Estado analítico del Presupuesto de Egresos con base en la Clasificación Económica (por tipo de Gasto)', url: 'docs/UIPPE/2024/ipc/3t/11.-%20Estado%20anal%C3%ADtico%20por%20clasificaci%C3%B3n%20econ%C3%B3mica%20por%20tipo%20de%20gasto.pdf' },
              { titulo: 'd) Estado analítico del Presupuesto de Egresos con base en la Clasificación por Objeto del Gasto', url: 'docs/UIPPE/2024/ipc/3t/10.-%20Estado%20anal%C3%ADtico%20del%20ejercicio%20del%20presupuesto%20por%20objeto%20del%20gasto.pdf' },
              { titulo: 'e) Estado analítico del Presupuesto de Egresos con base en la Clasificación Funcional', url: 'docs/UIPPE/2024/ipc/3t/13.-%20Estado%20anal%C3%ADtico%20por%20clasificaci%C3%B3n%20funcional.pdf' },
              { titulo: 'f) Endeudamiento Neto', url: 'docs/UIPPE/2024/ipc/3t/14.-%20Endeudamiento%20neto.pdf' },
              { titulo: 'g) Intereses de la Deuda', url: 'docs/UIPPE/2024/ipc/3t/15.-%20Intereses%20de%20la%20deuda.pdf' },
            ],
          },
          {
            titulo: 'Información Programática',
            documentos: [
              { titulo: 'a) Gasto por Categoría Programática', url: 'docs/UIPPE/2024/ipc/3t/17.-%20Gasto%20por%20categoria%20programatica.pdf' },
              { titulo: 'b) Programas y Proyectos de Inversión (NA)', tipo: 'Sin enlace' },
              { titulo: 'c) Indicadores de Resultados: OSFEM', url: 'docs/UIPPE/2024/ind/Indicadores%20OSFEM%203.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Cuarto Trimestre',
        grupos: [
          {
            titulo: 'Información Contable',
            documentos: [
              { titulo: 'a) Estado de Actividades', url: 'docs/UIPPE/2024/ipc/4t/2%20Estado%20de%20Actividades.pdf' },
              { titulo: 'b) Estado de Situación Financiera', url: 'docs/UIPPE/2024/ipc/4t/1%20Estado%20de%20Situacion%20Financiera.pdf' },
              { titulo: 'c) Estado de Variación en la Hacienda Pública Patrimonio', url: 'docs/UIPPE/2024/ipc/4t/3%20Estado%20de%20Variaci%C3%B3n%20en%20la%20Hacienda%20P%C3%BAblica.pdf' },
              { titulo: 'd) Estado de Cambios en la Situación Financiera', url: 'docs/UIPPE/2024/ipc/4t/4%20Estado%20de%20Cambios%20en%20la%20Situacion%20Financiera.pdf' },
              { titulo: 'e) Estado de flujos de Efectivo', url: 'docs/UIPPE/2024/ipc/4t/5%20Estado%20de%20Flujos%20de%20efectivo.pdf' },
              { titulo: 'f) Informe sobre Pasivos Contingentes (NA)', tipo: 'Sin enlace' },
              { titulo: 'g) Notas a los Estados Financieros', url: 'docs/UIPPE/2024/ipc/4t/8%20Notas%20a%20los%20estados%20financieros.pdf' },
              { titulo: 'h) Estado Analítico del Activo', url: 'docs/UIPPE/2024/ipc/4t/6%20Estado%20Analitico%20del%20activo%20.pdf' },
              { titulo: 'i) Estado analítico de la Deuda y Otros Pasivos', url: 'docs/UIPPE/2024/ipc/4t/7%20Estado%20Analitico%20de%20la%20deuda%20y%20otros%20pasivos%20.pdf' },
            ],
          },
          {
            titulo: 'Información Presupuestaria',
            documentos: [
              { titulo: 'a) Estado analítico de Ingresos', url: 'docs/UIPPE/2024/ipc/4t/9%20Estado%20Analitico%20de%20ingresos.pdf' },
              { titulo: 'b) Estado analítico del Presupuesto de Egresos con base en la Clasificación Administrativa', url: 'docs/UIPPE/2024/ipc/4t/12%20Estado%20anal%C3%ADtico%20por%20clasificaci%C3%B3n%20administrativa.pdf' },
              { titulo: 'c) Estado analítico del Presupuesto de Egresos con base en la Clasificación Económica (por tipo de Gasto)', url: 'docs/UIPPE/2024/ipc/4t/11%20Estado%20anal%C3%ADtico%20por%20clasificaci%C3%B3n%20econ%C3%B3mica%20por%20tipo%20de%20gasto.pdf' },
              { titulo: 'd) Estado analítico del Presupuesto de Egresos con base en la Clasificación por Objeto del Gasto', url: 'docs/UIPPE/2024/ipc/4t/10%20Estado%20anal%C3%ADtico%20del%20ejercicio%20del%20presupuesto%20por%20objeto%20del%20gasto.pdf' },
              { titulo: 'e) Estado analítico del Presupuesto de Egresos con base en la Clasificación Funcional', url: 'docs/UIPPE/2024/ipc/4t/13%20Estado%20anal%C3%ADtico%20por%20clasificaci%C3%B3n%20funcional.pdf' },
              { titulo: 'f) Endeudamiento Neto', url: 'docs/UIPPE/2024/ipc/4t/14%20Endeudamiento%20Neto.pdf' },
              { titulo: 'g) Intereses de la Deuda', url: 'docs/UIPPE/2024/ipc/4t/15%20Intereses%20de%20la%20Deuda.pdf' },
            ],
          },
          {
            titulo: 'Información Programática',
            documentos: [
              { titulo: 'a) Gasto por Categoría Programática', url: 'docs/UIPPE/2024/ipc/4t/17%20Gasto%20por%20categoria%20programatica.pdf' },
              { titulo: 'b) Programas y Proyectos de Inversión (NA)', tipo: 'Sin enlace' },
              { titulo: 'c) Indicadores de Resultados: OSFEM', url: 'docs/UIPPE/2024/ind/INDICADORES_OSFEM4TRIM.pdf' },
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
            titulo: 'Información Contable',
            documentos: [
              { titulo: 'a) Estado de Actividades', url: 'docs/UIPPE/2023/ipc/2023/2%20Estado%20de%20actividades.pdf' },
              { titulo: 'b) Estado de Situación Financiera', url: 'docs/UIPPE/2023/ipc/2023/1%20Estado%20de%20situacion%20financiera.pdf' },
              { titulo: 'c) Estado de Variación en la Hacienda Pública Patrimonio', url: 'docs/UIPPE/2023/ipc/2023/3%20Estado%20de%20variacion%20en%20la%20hacienda%20publica.pdf' },
              { titulo: 'd) Estado de Cambios en la Situación Financiera', url: 'docs/UIPPE/2023/ipc/2023/22%20Estado%20de%20cambios%20en%20la%20situacion%20financiera.pdf' },
              { titulo: 'e) Estado de flujos de Efectivo', url: 'docs/UIPPE/2023/ipc/2023/4%20Estado%20de%20flujos%20de%20efectivo.pdf' },
              { titulo: 'f) Informe sobre Pasivos Contingentes (NA)', tipo: 'Sin enlace' },
              { titulo: 'g) Notas a los Estados Financieros', url: 'docs/UIPPE/2023/ipc/2023/5%20Notas%20a%20los%20estados%20financieros.pdf' },
              { titulo: 'h) Estado Analítico del Activo', url: 'docs/UIPPE/2023/ipc/2023/6%20Estado%20analitico%20del%20activo.pdf' },
              { titulo: 'i) Estado analítico de la Deuda y Otros Pasivos', url: 'docs/UIPPE/2023/ipc/2023/7%20Estado%20analitico%20de%20la%20deuda%20y%20otros%20pasivos.pdf' },
            ],
          },
          {
            titulo: 'Información Presupuestaria',
            documentos: [
              { titulo: 'a) Estado analítico de Ingresos', url: 'docs/UIPPE/2023/ipc/2023/8_Estado_Analitico_Ingresos.pdf' },
              { titulo: 'b) Estado analítico del Presupuesto de Egresos con base en la Clasificación Administrativa', url: 'docs/UIPPE/2023/ipc/2023/13%20Estado%20analitico%20por%20clasificacion%20administrativa.pdf' },
              { titulo: 'c) Estado analítico del Presupuesto de Egresos con base en la Clasificación Económica (por tipo de Gasto)', url: 'docs/UIPPE/2023/ipc/2023/12%20Estado%20analitico%20por%20clasificacion%20economica%20por%20tipo%20de%20gasto.pdf' },
              { titulo: 'd) Estado analítico del Presupuesto de Egresos con base en la Clasificación por Objeto del Gasto', url: 'docs/UIPPE/2023/ipc/2023/11_Clasificacion_por_Objeto_Gasto.pdf' },
              { titulo: 'e) Estado analítico del Presupuesto de Egresos con base en la Clasificación Funcional', url: 'docs/UIPPE/2023/ipc/2023/14%20Estado%20analitico%20por%20clasificacion%20funcional%20finalidad%20y%20funcion.pdf' },
              { titulo: 'f) Endeudamiento Neto', url: 'docs/UIPPE/2023/ipc/2023/15%20Endeudamiento%20Neto.pdf' },
              { titulo: 'g) Intereses de la Deuda', url: 'docs/UIPPE/2023/ipc/2023/16%20Intereses%20de%20la%20Deuda.pdf' },
            ],
          },
          {
            titulo: 'Información Programática',
            documentos: [
              { titulo: 'a) Gasto por Categoría Programática', url: 'docs/UIPPE/2023/ipc/2023/10%20Gasto%20por%20categoria%20programatica.pdf' },
              { titulo: 'b) Programas y Proyectos de Inversión (NA)', tipo: 'Sin enlace' },
              { titulo: 'c) Indicadores de Resultados: OSFEM', url: 'docs/UIPPE/2023/ind/INDICADORES_OSFEM.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Segundo Trimestre',
        grupos: [
          {
            titulo: 'Información Contable',
            documentos: [
              { titulo: 'a) Estado de Actividades', url: 'docs/UIPPE/2023/ipc/2023/2t/2%20Estado%20de%20actividades.pdf' },
              { titulo: 'b) Estado de Situación Financiera', url: 'docs/UIPPE/2023/ipc/2023/2t/1%20Estado%20situacion%20financiera.pdf' },
              { titulo: 'c) Estado de Variación en la Hacienda Pública Patrimonio', url: 'docs/UIPPE/2023/ipc/2023/2t/3%20Estado%20de%20Variacion%20en%20la%20Hacienda%20Publica.pdf' },
              { titulo: 'd) Estado de Cambios en la Situación Financiera', url: 'docs/UIPPE/2023/ipc/2023/2t/22%20Estado%20de%20Cambios%20en%20la%20situacion%20Financiera.pdf' },
              { titulo: 'e) Estado de flujos de Efectivo', url: 'docs/UIPPE/2023/ipc/2023/2t/4%20Estado%20flujos%20de%20efectivo.pdf' },
              { titulo: 'f) Informe sobre Pasivos Contingentes (NA)', tipo: 'Sin enlace' },
              { titulo: 'g) Notas a los Estados Financieros', url: 'docs/UIPPE/2023/ipc/2023/2t/5%20Notas%20Estados%20Financieros.pdf' },
              { titulo: 'h) Estado Analítico del Activo', url: 'docs/UIPPE/2023/ipc/2023/2t/6%20Estado%20Analitico%20del%20Activo.pdf' },
              { titulo: 'i) Estado analítico de la Deuda y Otros Pasivos', url: 'docs/UIPPE/2023/ipc/2023/2t/7%20Estado%20analitico%20deuda%20y%20otros%20pasivos.pdf' },
            ],
          },
          {
            titulo: 'Información Presupuestaria',
            documentos: [
              { titulo: 'a) Estado analítico de Ingresos', url: 'docs/UIPPE/2023/ipc/2023/2t/8_Estado_analitico_de_ingresos.pdf' },
              { titulo: 'b) Estado analítico del Presupuesto de Egresos con base en la Clasificación Administrativa', url: 'docs/UIPPE/2023/ipc/2023/2t/13%20%20Estado%20analitico%20por%20Clasificacion%20Administrativa.pdf' },
              { titulo: 'c) Estado analítico del Presupuesto de Egresos con base en la Clasificación Económica (por tipo de Gasto)', url: 'docs/UIPPE/2023/ipc/2023/2t/12%20Estado%20analitico%20por%20Clasificacion%20Economica%20por%20tipo%20de%20gasto.pdf' },
              { titulo: 'd) Estado analítico del Presupuesto de Egresos con base en la Clasificación por Objeto del Gasto', url: 'docs/UIPPE/2023/ipc/2023/2t/11%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20por%20objeto%20del%20gasto.pdf' },
              { titulo: 'e) Estado analítico del Presupuesto de Egresos con base en la Clasificación Funcional', url: 'docs/UIPPE/2023/ipc/2023/2t/14%20%20Estado%20analitico%20por%20Clasificacion%20Funcional.pdf' },
              { titulo: 'f) Endeudamiento Neto', url: 'docs/UIPPE/2023/ipc/2023/2t/15%20Endeudamiento%20Neto.pdf' },
              { titulo: 'g) Intereses de la Deuda', url: 'docs/UIPPE/2023/ipc/2023/2t/16%20%20Intereses%20de%20la%20Deuda.pdf' },
            ],
          },
          {
            titulo: 'Información Programática',
            documentos: [
              { titulo: 'a) Gasto por Categoría Programática', url: 'docs/UIPPE/2023/ipc/2023/2t/10%20Gasto%20por%20categoria%20programatica.pdf' },
              { titulo: 'b) Programas y Proyectos de Inversión (NA)', tipo: 'Sin enlace' },
              { titulo: 'c) Indicadores de Resultados: OSFEM', url: 'docs/UIPPE/2023/ind/INDICADORES_OSFEM2TRIM.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Tercer Trimestre',
        grupos: [
          {
            titulo: 'Información Contable',
            documentos: [
              { titulo: 'a) Estado de Actividades', url: 'docs/UIPPE/2023/ipc/2023/3t/2.Estado_de_actividades.pdf' },
              { titulo: 'b) Estado de Situación Financiera', url: 'docs/UIPPE/2023/ipc/2023/3t/1.Estado_de_situacion_financiera.pdf' },
              { titulo: 'c) Estado de Variación en la Hacienda Pública Patrimonio', url: 'docs/UIPPE/2023/ipc/2023/3t/3.Estado_de_Variacion_en_la_Hacienda_Publica.pdf' },
              { titulo: 'd) Estado de Cambios en la Situación Financiera', url: 'docs/UIPPE/2023/ipc/2023/3t/22.Estado_de_cambios_en_la_situacion_financiera.pdf' },
              { titulo: 'e) Estado de flujos de Efectivo', url: 'docs/UIPPE/2023/ipc/2023/3t/4.Estados_de_flujo_de_efectivo.pdf' },
              { titulo: 'f) Informe sobre Pasivos Contingentes (NA)', tipo: 'Sin enlace' },
              { titulo: 'g) Notas a los Estados Financieros', url: 'docs/UIPPE/2023/ipc/2023/3t/5.Notas_a_los_estados_financieros.pdf' },
              { titulo: 'h) Estado Analítico del Activo', url: 'docs/UIPPE/2023/ipc/2023/3t/6.Estado_Analitico_del_Activo.pdf' },
              { titulo: 'i) Estado analítico de la Deuda y Otros Pasivos', url: 'docs/UIPPE/2023/ipc/2023/3t/7.Estado_analitico_de_la_deuda_y_otros_pasivos.pdf' },
            ],
          },
          {
            titulo: 'Información Presupuestaria',
            documentos: [
              { titulo: 'a) Estado analítico de Ingresos', url: 'docs/UIPPE/2023/ipc/2023/3t/8_Estado_Analitico_de_Ingresos.pdf' },
              { titulo: 'b) Estado analítico del Presupuesto de Egresos con base en la Clasificación Administrativa', url: 'docs/UIPPE/2023/ipc/2023/3t/13.Estado_Analitico_por_clasificaci%C3%B3n_administrativa.pdf' },
              { titulo: 'c) Estado analítico del Presupuesto de Egresos con base en la Clasificación Económica (por tipo de Gasto)', url: 'docs/UIPPE/2023/ipc/2023/3t/12.Estado_Analitico_por_clasificacion_economica_por_tipo_del_gasto.pdf' },
              { titulo: 'd) Estado analítico del Presupuesto de Egresos con base en la Clasificación por Objeto del Gasto', url: 'docs/UIPPE/2023/ipc/2023/3t/11.Estado_Analitico_del_Ejercicio_del_Presupuesto_por_objeto_del_gasto.pdf' },
              { titulo: 'e) Estado analítico del Presupuesto de Egresos con base en la Clasificación Funcional', url: 'docs/UIPPE/2023/ipc/2023/3t/14.Estado_Analitico_por_clasificacion_funcional.pdf' },
              { titulo: 'f) Endeudamiento Neto', url: 'docs/UIPPE/2023/ipc/2023/3t/15.Endeudamiento_Neto.pdf' },
              { titulo: 'g) Intereses de la Deuda', url: 'docs/UIPPE/2023/ipc/2023/3t/16.Intereses_de_la_Deuda.pdf' },
            ],
          },
          {
            titulo: 'Información Programática',
            documentos: [
              { titulo: 'a) Gasto por Categoría Programática', url: 'docs/UIPPE/2023/ipc/2023/3t/10.Gasto_por_categoria_programatica.pdf' },
              { titulo: 'b) Programas y Proyectos de Inversión (NA)', tipo: 'Sin enlace' },
              { titulo: 'c) Indicadores de Resultados: OSFEM', url: 'docs/UIPPE/2023/ind/INDICADORES_OSFEM3TRIM.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Cuarto Trimestre',
        grupos: [
          {
            titulo: 'Información Contable',
            documentos: [
              { titulo: 'a) Estado de Actividades', url: 'docs/UIPPE/2023/ipc/2023/4t/2.-%20Estado%20de%20actividades.pdf' },
              { titulo: 'b) Estado de Situación Financiera', url: 'docs/UIPPE/2023/ipc/2023/4t/1.-%20Estado%20de%20situacion%20financiera.pdf' },
              { titulo: 'c) Estado de Variación en la Hacienda Pública Patrimonio', url: 'docs/UIPPE/2023/ipc/2023/4t/3.-%20Estado%20de%20variacion%20en%20la%20hacienda%20publica.pdf' },
              { titulo: 'd) Estado de Cambios en la Situación Financiera', tipo: 'Sin enlace' },
              { titulo: 'e) Estado de flujos de Efectivo', url: 'docs/UIPPE/2023/ipc/2023/4t/4.-%20Estado%20de%20flujos%20de%20efectivo.pdf' },
              { titulo: 'f) Informe sobre Pasivos Contingentes (NA)', tipo: 'Sin enlace' },
              { titulo: 'g) Notas a los Estados Financieros', url: 'docs/UIPPE/2023/ipc/2023/4t/5.-%20Notas%20a%20los%20estados%20financieros.pdf' },
              { titulo: 'h) Estado Analítico del Activo', url: 'docs/UIPPE/2023/ipc/2023/4t/6.-%20Estado%20analitico%20del%20activo.pdf' },
              { titulo: 'i) Estado analítico de la Deuda y Otros Pasivos', url: 'docs/UIPPE/2023/ipc/2023/4t/7.-%20Estado%20analitico%20de%20la%20deuda%20y%20otros%20pasivos.pdf' },
            ],
          },
          {
            titulo: 'Información Presupuestaria',
            documentos: [
              { titulo: 'a) Estado analítico de Ingresos', url: 'docs/UIPPE/2023/ipc/2023/4t/8.-Estado_analitico_de_ingresos.pdf' },
              { titulo: 'b) Estado analítico del Presupuesto de Egresos con base en la Clasificación Administrativa', url: 'docs/UIPPE/2023/ipc/2023/4t/13.-%20Estado%20analitico%20por%20clasificacion%20administrativa.pdf' },
              { titulo: 'c) Estado analítico del Presupuesto de Egresos con base en la Clasificación Económica (por tipo de Gasto)', url: 'docs/UIPPE/2023/ipc/2023/4t/12.-%20Estado%20analitico%20por%20clasificacion%20economica%20por%20tipo%20de%20gasto.pdf' },
              { titulo: 'd) Estado analítico del Presupuesto de Egresos con base en la Clasificación por Objeto del Gasto', url: 'docs/UIPPE/2023/ipc/2023/4t/11.-Estado_Anal%C3%ADtico_del_Ejercicio_del_Presupuesto_de_Egresos_Clasificaci%C3%B3n_por_Objeto_del_Gasto.pdf' },
              { titulo: 'e) Estado analítico del Presupuesto de Egresos con base en la Clasificación Funcional', url: 'docs/UIPPE/2023/ipc/2023/4t/14.-%20Estado%20analitico%20por%20clasificacion%20funcional.pdf' },
              { titulo: 'f) Endeudamiento Neto', url: 'docs/UIPPE/2023/ipc/2023/4t/15.-%20Endeudamiento%20neto.pdf' },
              { titulo: 'g) Intereses de la Deuda', url: 'docs/UIPPE/2023/ipc/2023/4t/16.-%20Intereses%20de%20la%20deuda.pdf' },
            ],
          },
          {
            titulo: 'Información Programática',
            documentos: [
              { titulo: 'a) Gasto por Categoría Programática', url: 'docs/UIPPE/2023/ipc/2023/4t/10.-%20Gasto%20por%20categoria%20programatica.pdf' },
              { titulo: 'b) Programas y Proyectos de Inversión (NA)', tipo: 'Sin enlace' },
              { titulo: 'c) Indicadores de Resultados: OSFEM', url: 'docs/UIPPE/2023/ind/INDICADORES_OSFEM4TRIM.pdf' },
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
            titulo: 'Información Contable',
            documentos: [
              { titulo: 'a) Estado de Actividades', url: 'docs/UIPPE/2021/ipc/2022/2.-%20Estado%20de%20actividades.pdf' },
              { titulo: 'b) Estado de Situación Financiera', url: 'docs/UIPPE/2021/ipc/2022/1.-%20Estado%20situacion%20financiera.pdf' },
              { titulo: 'c) Estado de Variación en la Hacienda Pública Patrimonio', url: 'docs/UIPPE/2021/ipc/2022/3.-Estado%20de%20variacion%20en%20la%20hacienda%20publica.pdf' },
              { titulo: 'd) Estado de Cambios en la Situación Financiera', url: 'docs/UIPPE/2021/ipc/2022/22.-%20Estado%20de%20cambios%20en%20la%20situacion%20financiera.pdf' },
              { titulo: 'e) Estado de flujos de Efectivo', url: 'docs/UIPPE/2021/ipc/2022/4.-%20Estado%20de%20flujos%20de%20efectivo.pdf' },
              { titulo: 'f) Informe sobre Pasivos Contingentes (NA)', tipo: 'Sin enlace' },
              { titulo: 'g) Notas a los Estados Financieros', url: 'docs/UIPPE/2021/ipc/2022/5.-%20Notas%20a%20los%20estados%20financieros.pdf' },
              { titulo: 'h) Estado Analítico del Activo', url: 'docs/UIPPE/2021/ipc/2022/6.-%20Estado%20analitico%20del%20activo.pdf' },
              { titulo: 'i) Estado analítico de la Deuda y Otros Pasivos', url: 'docs/UIPPE/2021/ipc/2022/7.-%20Estado%20analitico%20de%20la%20deuda%20y%20otros%20pasivos.pdf' },
            ],
          },
          {
            titulo: 'Información Presupuestaria',
            documentos: [
              { titulo: 'a) Estado analítico de Ingresos', url: 'docs/UIPPE/2021/ipc/2022/8.-%20Estado%20analitico%20de%20ingresos.pdf' },
              { titulo: 'b) Estado analítico del Presupuesto de Egresos con base en la Clasificación Administrativa', url: 'docs/UIPPE/2021/ipc/2022/13.-Estado%20analitico%20por%20clasificacion%20administrativa.pdf' },
              { titulo: 'c) Estado analítico del Presupuesto de Egresos con base en la Clasificación Económica (por tipo de Gasto)', url: 'docs/UIPPE/2021/ipc/2022/12.-%20Estado%20analitico%20por%20clasificacion%20economica%20por%20tipo%20de%20gasto.pdf' },
              { titulo: 'd) Estado analítico del Presupuesto de Egresos con base en la Clasificación por Objeto del Gasto', url: 'docs/UIPPE/2021/ipc/2022/11.-Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20por%20objeto%20del%20gasto.pdf' },
              { titulo: 'e) Estado analítico del Presupuesto de Egresos con base en la Clasificación Funcional', url: 'docs/UIPPE/2021/ipc/2022/14.-Estado%20analitico%20por%20clasificacion%20funcional.pdf' },
              { titulo: 'f) Endeudamiento Neto', url: 'docs/UIPPE/2021/ipc/2022/15.-%20Endeudamiento%20neto.pdf' },
              { titulo: 'g) Intereses de la Deuda', url: 'docs/UIPPE/2021/ipc/2022/16.-%20Intereses%20de%20la%20deuda.pdf' },
            ],
          },
          {
            titulo: 'Información Programática',
            documentos: [
              { titulo: 'a) Gasto por Categoría Programática', url: 'docs/UIPPE/2021/ipc/2022/10.-%20Gasto%20por%20categoria%20programatica.pdf' },
              { titulo: 'b) Programas y Proyectos de Inversión (NA)', tipo: 'Sin enlace' },
              { titulo: 'c) Indicadores de Resultados: OSFEM', url: 'docs/UIPPE/2022/ind/primer_trim_OSFEM_2022.pdf' },
              { titulo: 'c) Indicadores de Resultados: Contraloría', url: 'docs/UIPPE/2022/ind/primer_trim_Contraloria_2022.pdf' },
              { titulo: 'c) Indicadores de Resultados: Legislatura', url: 'docs/UIPPE/2022/ind/primer_trim_Legislatura_2022.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Segundo Trimestre',
        grupos: [
          {
            titulo: 'Información Contable',
            documentos: [
              { titulo: 'a) Estado de Actividades', url: 'docs/UIPPE/2021/ipc/2022/2t/2.-%20Estado%20de%20actividades.pdf' },
              { titulo: 'b) Estado de Situación Financiera', url: 'docs/UIPPE/2021/ipc/2022/2t/1.-%20Estado%20situacion%20financiera.pdf' },
              { titulo: 'c) Estado de Variación en la Hacienda Pública Patrimonio', url: 'docs/UIPPE/2021/ipc/2022/2t/3.-Estado%20de%20Variacion%20en%20la%20Hacienda%20Publica.pdf' },
              { titulo: 'd) Estado de Cambios en la Situación Financiera', url: 'docs/UIPPE/2021/ipc/2022/2t/22.-%20Estado%20de%20Cambios%20en%20la%20situacion%20Financiera.pdf' },
              { titulo: 'e) Estado de flujos de Efectivo', url: 'docs/UIPPE/2021/ipc/2022/2t/4.-%20Estado%20de%20flujos%20de%20efectivo.pdf' },
              { titulo: 'f) Informe sobre Pasivos Contingentes (NA)', tipo: 'Sin enlace' },
              { titulo: 'g) Notas a los Estados Financieros', url: 'docs/UIPPE/2021/ipc/2022/2t/5.-%20Notas%20a%20los%20estados%20financieros.pdf' },
              { titulo: 'h) Estado Analítico del Activo', url: 'docs/UIPPE/2021/ipc/2022/2t/6.-Estado%20Analitico%20del%20Activo.pdf' },
              { titulo: 'i) Estado analítico de la Deuda y Otros Pasivos', url: 'docs/UIPPE/2021/ipc/2022/2t/7.-%20Estado%20analitico%20de%20la%20deuda%20y%20otros%20pasivos.pdf' },
            ],
          },
          {
            titulo: 'Información Presupuestaria',
            documentos: [
              { titulo: 'a) Estado analítico de Ingresos', url: 'docs/UIPPE/2021/ipc/2022/2t/8.-%20Estado%20analitico%20de%20ingresos.pdf' },
              { titulo: 'b) Estado analítico del Presupuesto de Egresos con base en la Clasificación Administrativa', url: 'docs/UIPPE/2021/ipc/2022/2t/13.-Estado%20analitico%20por%20clasificacion%20administrativa.pdf' },
              { titulo: 'c) Estado analítico del Presupuesto de Egresos con base en la Clasificación Económica (por tipo de Gasto)', url: 'docs/UIPPE/2021/ipc/2022/2t/12.-Estado%20analitico%20por%20clasificacion%20economica%20por%20tipo%20de%20gasto.pdf' },
              { titulo: 'd) Estado analítico del Presupuesto de Egresos con base en la Clasificación por Objeto del Gasto', url: 'docs/UIPPE/2021/ipc/2022/2t/11.-%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20por%20objeto%20del%20gasto.pdf' },
              { titulo: 'e) Estado analítico del Presupuesto de Egresos con base en la Clasificación Funcional', url: 'docs/UIPPE/2021/ipc/2022/2t/14.-Estado%20analitico%20por%20clasificacion%20funcional.pdf' },
              { titulo: 'f) Endeudamiento Neto', url: 'docs/UIPPE/2021/ipc/2022/2t/15.-%20Endeudamiento%20neto.pdf' },
              { titulo: 'g) Intereses de la Deuda', url: 'docs/UIPPE/2021/ipc/2022/2t/16.-%20Intereses%20de%20la%20Deuda.pdf' },
            ],
          },
          {
            titulo: 'Información Programática',
            documentos: [
              { titulo: 'a) Gasto por Categoría Programática', url: 'docs/UIPPE/2021/ipc/2022/2t/10.-%20Gasto%20por%20categoria%20programatica.pdf' },
              { titulo: 'b) Programas y Proyectos de Inversión (NA)', tipo: 'Sin enlace' },
              { titulo: 'c) Indicadores de Resultados: OSFEM', url: 'docs/UIPPE/2022/ind/segundo_trim_OSFEM_2022.pdf' },
              { titulo: 'c) Indicadores de Resultados: Contraloría', url: 'docs/UIPPE/2022/ind/segundo_trim_Contraloria_2022.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Tercer Trimestre',
        grupos: [
          {
            titulo: 'Información Contable',
            documentos: [
              { titulo: 'a) Estado de Actividades', url: 'docs/UIPPE/2021/ipc/2022/3t/2%20Estado%20de%20actividades.pdf' },
              { titulo: 'b) Estado de Situación Financiera', url: 'docs/UIPPE/2021/ipc/2022/3t/1%20Estado%20situacion%20financiera.pdf' },
              { titulo: 'c) Estado de Variación en la Hacienda Pública Patrimonio', url: 'docs/UIPPE/2021/ipc/2022/3t/3%20Estado%20de%20variacion%20en%20la%20hacienda%20publica.pdf' },
              { titulo: 'd) Estado de Cambios en la Situación Financiera', url: 'docs/UIPPE/2021/ipc/2022/3t/22%20Estado%20de%20cambios%20en%20la%20situacion%20financiera.pdf' },
              { titulo: 'e) Estado de flujos de Efectivo', url: 'docs/UIPPE/2021/ipc/2022/3t/4%20Estado%20de%20flujos%20de%20efectivo.pdf' },
              { titulo: 'f) Informe sobre Pasivos Contingentes (NA)', tipo: 'Sin enlace' },
              { titulo: 'g) Notas a los Estados Financieros', url: 'docs/UIPPE/2021/ipc/2022/3t/5%20Notas%20a%20los%20estados%20financieros.pdf' },
              { titulo: 'h) Estado Analítico del Activo', url: 'docs/UIPPE/2021/ipc/2022/3t/6%20Estado%20analitico%20del%20activo.pdf' },
              { titulo: 'i) Estado analítico de la Deuda y Otros Pasivos', url: 'docs/UIPPE/2021/ipc/2022/3t/7%20Estado%20analitico%20de%20la%20deuda%20y%20otros%20pasivos.pdf' },
            ],
          },
          {
            titulo: 'Información Presupuestaria',
            documentos: [
              { titulo: 'a) Estado analítico de Ingresos', url: 'docs/UIPPE/2021/ipc/2022/3t/8.-%20Estado%20analitico%20de%20ingresos.pdf' },
              { titulo: 'b) Estado analítico del Presupuesto de Egresos con base en la Clasificación Administrativa', url: 'docs/UIPPE/2021/ipc/2022/3t/13%20Estado%20analitico%20por%20clasificacion%20administrativa.pdf' },
              { titulo: 'c) Estado analítico del Presupuesto de Egresos con base en la Clasificación Económica (por tipo de Gasto)', url: 'docs/UIPPE/2021/ipc/2022/3t/12%20Estado%20analitico%20por%20clasificacion%20economica%20por%20tipo%20de%20gasto.pdf' },
              { titulo: 'd) Estado analítico del Presupuesto de Egresos con base en la Clasificación por Objeto del Gasto', url: 'docs/UIPPE/2021/ipc/2022/3t/11%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20por%20objeto%20del%20gasto.pdf' },
              { titulo: 'e) Estado analítico del Presupuesto de Egresos con base en la Clasificación Funcional', url: 'docs/UIPPE/2021/ipc/2022/3t/14%20Estado%20analitico%20por%20clasificacion%20funcional.pdf' },
              { titulo: 'f) Endeudamiento Neto', url: 'docs/UIPPE/2021/ipc/2022/3t/15%20Endeudamiento%20neto.pdf' },
              { titulo: 'g) Intereses de la Deuda', url: 'docs/UIPPE/2021/ipc/2022/3t/16%20Intereses%20de%20la%20deuda.pdf' },
            ],
          },
          {
            titulo: 'Información Programática',
            documentos: [
              { titulo: 'a) Gasto por Categoría Programática', url: 'docs/UIPPE/2021/ipc/2022/3t/10%20Gasto%20por%20categoria%20programatica.pdf' },
              { titulo: 'b) Programas y Proyectos de Inversión (NA)', tipo: 'Sin enlace' },
              { titulo: 'c) Indicadores de Resultados: OSFEM', url: 'docs/UIPPE/2022/ind/OSFEM_3erTrim.pdf' },
              { titulo: 'c) Indicadores de Resultados: Contraloría', url: 'docs/UIPPE/2022/ind/CONTRALORIA_3erTrim.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Cuarto Trimestre',
        grupos: [
          {
            titulo: 'Información Contable',
            documentos: [
              { titulo: 'a) Estado de Actividades', url: 'docs/UIPPE/2021/ipc/2022/4t/2%20Estado%20de%20Actividades.pdf' },
              { titulo: 'b) Estado de Situación Financiera', url: 'docs/UIPPE/2021/ipc/2022/4t/1%20Estado%20de%20Situacion%20Financiera.pdf' },
              { titulo: 'c) Estado de Variación en la Hacienda Pública Patrimonio', url: 'docs/UIPPE/2021/ipc/2022/4t/3%20Estado%20de%20Variacion%20en%20la%20Hacienda%20Publica.pdf' },
              { titulo: 'd) Estado de Cambios en la Situación Financiera', url: 'docs/UIPPE/2021/ipc/2022/4t/22%20Estado%20de%20cambios%20en%20la%20situacion%20financiera.pdf' },
              { titulo: 'e) Estado de flujos de Efectivo', url: 'docs/UIPPE/2021/ipc/2022/4t/4%20Estado%20de%20Flujos%20de%20efectivo.pdf' },
              { titulo: 'f) Informe sobre Pasivos Contingentes (NA)', tipo: 'Sin enlace' },
              { titulo: 'g) Notas a los Estados Financieros', url: 'docs/UIPPE/2021/ipc/2022/4t/5%20Notas%20a%20los%20estados%20financieros.pdf' },
              { titulo: 'h) Estado Analítico del Activo', url: 'docs/UIPPE/2021/ipc/2022/4t/6%20Estado%20Analitico%20del%20activo.pdf' },
              { titulo: 'i) Estado analítico de la Deuda y Otros Pasivos', url: 'docs/UIPPE/2021/ipc/2022/4t/7%20Estado%20Analitico%20de%20la%20deuda%20y%20otros%20pasivos.pdf' },
            ],
          },
          {
            titulo: 'Información Presupuestaria',
            documentos: [
              { titulo: 'a) Estado analítico de Ingresos', url: 'docs/UIPPE/2021/ipc/2022/4t/8.-%20Estado%20analitico%20de%20ingresos.pdf' },
              { titulo: 'b) Estado analítico del Presupuesto de Egresos con base en la Clasificación Administrativa', url: 'docs/UIPPE/2021/ipc/2022/4t/13%20Estado%20analitico%20por%20clasificacion%20administrativa.pdf' },
              { titulo: 'c) Estado analítico del Presupuesto de Egresos con base en la Clasificación Económica (por tipo de Gasto)', url: 'docs/UIPPE/2021/ipc/2022/4t/12%20Estado%20analitico%20por%20clasificacion%20economica%20por%20tipo%20de%20gasto.pdf' },
              { titulo: 'd) Estado analítico del Presupuesto de Egresos con base en la Clasificación por Objeto del Gasto', url: 'docs/UIPPE/2021/ipc/2022/4t/11.-Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20por%20objeto%20del%20gasto.pdf' },
              { titulo: 'e) Estado analítico del Presupuesto de Egresos con base en la Clasificación Funcional', url: 'docs/UIPPE/2021/ipc/2022/4t/14%20Estado%20analitico%20por%20clasificacion%20funcional.pdf' },
              { titulo: 'f) Endeudamiento Neto', url: 'docs/UIPPE/2021/ipc/2022/4t/15%20Endeudamiento%20neto.pdf' },
              { titulo: 'g) Intereses de la Deuda', url: 'docs/UIPPE/2021/ipc/2022/4t/16%20Intereses%20de%20la%20deuda.pdf' },
            ],
          },
          {
            titulo: 'Información Programática',
            documentos: [
              { titulo: 'a) Gasto por Categoría Programática', url: 'docs/UIPPE/2021/ipc/2022/4t/10%20Gasto%20por%20categoria%20programatica.pdf' },
              { titulo: 'b) Programas y Proyectos de Inversión (NA)', tipo: 'Sin enlace' },
              { titulo: 'c) Indicadores de Resultados: OSFEM', url: 'docs/UIPPE/2022/ind/Osfem_4trim.pdf' },
              { titulo: 'c) Indicadores de Resultados: Contraloría', url: 'docs/UIPPE/2022/ind/contraloria_4trim.pdf' },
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
            titulo: 'Información Contable',
            documentos: [
              { titulo: 'a) Estado de Actividades', url: 'docs/UIPPE/2021/ipc/2.-%20Estado%20de%20actividades.pdf' },
              { titulo: 'b) Estado de Situación Financiera', url: 'docs/UIPPE/2021/ipc/1.-%20Estado%20de%20situaci%C3%B3n%20financiera.pdf' },
              { titulo: 'c) Estado de Variación en la Hacienda Pública Patrimonio', url: 'docs/UIPPE/2021/ipc/3.-%20Estado%20de%20variaci%C3%B3n%20en%20la%20hacienda%20p%C3%BAblica.pdf' },
              { titulo: 'd) Estado de Cambios en la Situación Financiera', url: 'docs/UIPPE/2021/ipc/22.-%20Estado%20de%20cambios%20en%20la%20situaci%C3%B3n%20financiera.pdf' },
              { titulo: 'e) Estado de flujos de Efectivo', url: 'docs/UIPPE/2021/ipc/4.-%20Estado%20de%20flujos%20de%20efectivo.pdf' },
              { titulo: 'f) Informe sobre Pasivos Contingentes (NA)', tipo: 'Sin enlace' },
              { titulo: 'g) Notas a los Estados Financieros', url: 'docs/UIPPE/2021/ipc/5.-%20Notas%20a%20los%20estados%20financieros.pdf' },
              { titulo: 'h) Estado Analítico del Activo', url: 'docs/UIPPE/2021/ipc/6.-%20Estado%20analitico%20del%20activo.pdf' },
              { titulo: 'i) Estado analítico de la Deuda y Otros Pasivos', url: 'docs/UIPPE/2021/ipc/7.-%20Estado%20analitico%20de%20deuda%20y%20otros%20pasivos.pdf' },
            ],
          },
          {
            titulo: 'Información Presupuestaria',
            documentos: [
              { titulo: 'a) Estado analítico de Ingresos', url: 'docs/UIPPE/2021/ipc/8.-%20Estado%20analitico%20de%20ingresos.pdf' },
              { titulo: 'b) Estado analítico del Presupuesto de Egresos con base en la Clasificación Administrativa', url: 'docs/UIPPE/2021/ipc/13-%20Estado%20anal%C3%ADtico%20por%20clasificaci%C3%B3n%20administrtativa.pdf' },
              { titulo: 'c) Estado analítico del Presupuesto de Egresos con base en la Clasificación Económica (por tipo de Gasto)', url: 'docs/UIPPE/2021/ipc/12.-%20Estado%20analitico%20clasificaci%C3%B3n%20economica%20por%20tipo%20de%20gasto.pdf' },
              { titulo: 'd) Estado analítico del Presupuesto de Egresos con base en la Clasificación por Objeto del Gasto', url: 'docs/UIPPE/2021/ipc/11.-%20Estado%20analitico%20clasificaci%C3%B3n%20por%20objeto%20del%20gasto.pdf' },
              { titulo: 'e) Estado analítico del Presupuesto de Egresos con base en la Clasificación Funcional', url: 'docs/UIPPE/2021/ipc/14.-%20Estado%20analitico%20por%20clasificaci%C3%B3n%20funcional.pdf' },
              { titulo: 'f) Endeudamiento Neto', url: 'docs/UIPPE/2021/ipc/15-%20Endeudamiento%20neto.pdf' },
              { titulo: 'g) Intereses de la Deuda', url: 'docs/UIPPE/2021/ipc/16-%20Intereses%20de%20la%20deuda.pdf' },
            ],
          },
          {
            titulo: 'Información Programática',
            documentos: [
              { titulo: 'a) Gasto por Categoría Programática', url: 'docs/UIPPE/2021/ipc/10.-%20Gastos%20por%20categoria%20programatica.pdf' },
              { titulo: 'b) Programas y Proyectos de Inversión (NA)', tipo: 'Sin enlace' },
              { titulo: 'c) Indicadores de Resultados: OSFEM', url: 'docs/UIPPE/2021/ind/primer_trimestre_osfem.pdf' },
              { titulo: 'c) Indicadores de Resultados: Contraloría', url: 'docs/UIPPE/2021/ind/primer_trimestre_contra.pdf' },
              { titulo: 'c) Indicadores de Resultados: Legislatura', url: 'docs/UIPPE/2021/ind/primer_trimestre_legis.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Segundo Trimestre',
        grupos: [
          {
            titulo: 'Información Contable',
            documentos: [
              { titulo: 'a) Estado de Actividades', url: 'docs/UIPPE/2021/ipc/2T/2.-%20Estado%20de%20actividades%20jun.pdf' },
              { titulo: 'b) Estado de Situación Financiera', url: 'docs/UIPPE/2021/ipc/2T/1.-%20Estado%20de%20situaci%C3%B3n%20financiera%20jun.pdf' },
              { titulo: 'c) Estado de Variación en la Hacienda Pública Patrimonio', url: 'docs/UIPPE/2021/ipc/2T/3.-%20Estado%20de%20variaci%C3%B3n%20en%20la%20hacienda%20p%C3%BAblica.pdf' },
              { titulo: 'd) Estado de Cambios en la Situación Financiera', url: 'docs/UIPPE/2021/ipc/2T/22.-%20Estado%20de%20cambios%20en%20la%20situaci%C3%B3n%20financiera.pdf' },
              { titulo: 'e) Estado de flujos de Efectivo', url: 'docs/UIPPE/2021/ipc/2T/4.-%20Estado%20de%20flujos%20de%20efectivo.pdf' },
              { titulo: 'f) Informe sobre Pasivos Contingentes (NA)', tipo: 'Sin enlace' },
              { titulo: 'g) Notas a los Estados Financieros', url: 'docs/UIPPE/2021/ipc/2T/5.-%20Notas%20a%20los%20estados%20financieros.pdf' },
              { titulo: 'h) Estado Analítico del Activo', url: 'docs/UIPPE/2021/ipc/2T/6.-%20Estado%20analitico%20del%20activo.pdf' },
              { titulo: 'i) Estado analítico de la Deuda y Otros Pasivos', url: 'docs/UIPPE/2021/ipc/2T/7.-%20Estado%20analitico%20de%20la%20deuda%20y%20otros%20pasivos.pdf' },
            ],
          },
          {
            titulo: 'Información Presupuestaria',
            documentos: [
              { titulo: 'a) Estado analítico de Ingresos', url: 'docs/UIPPE/2021/ipc/2T/8.-%20Estado%20analitico%20de%20ingresos%20jun.pdf' },
              { titulo: 'b) Estado analítico del Presupuesto de Egresos con base en la Clasificación Administrativa', url: 'docs/UIPPE/2021/ipc/2T/13-%20Estado%20anal%C3%ADtico%20por%20clasificaci%C3%B3n%20administrtativa.pdf' },
              { titulo: 'c) Estado analítico del Presupuesto de Egresos con base en la Clasificación Económica (por tipo de Gasto)', url: 'docs/UIPPE/2021/ipc/2T/12.-%20Estado%20analitico%20por%20clasificaci%C3%B3n%20economica%20por%20tipo%20de%20gasto.pdf' },
              { titulo: 'd) Estado analítico del Presupuesto de Egresos con base en la Clasificación por Objeto del Gasto', url: 'docs/UIPPE/2021/ipc/2T/11.-%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20por%20objeto%20del%20gasto.pdf' },
              { titulo: 'e) Estado analítico del Presupuesto de Egresos con base en la Clasificación Funcional', url: 'docs/UIPPE/2021/ipc/2T/14.-%20Estado%20analitico%20por%20clasificaci%C3%B3n%20funcional,%20finalidad%20y%20funci%C3%B3n.pdf' },
              { titulo: 'f) Endeudamiento Neto', url: 'docs/UIPPE/2021/ipc/2T/15.-%20Endeudamiento%20neto.pdf' },
              { titulo: 'g) Intereses de la Deuda', url: 'docs/UIPPE/2021/ipc/2T/16.-%20Intereses%20de%20la%20deuda.pdf' },
            ],
          },
          {
            titulo: 'Información Programática',
            documentos: [
              { titulo: 'a) Gasto por Categoría Programática', url: 'docs/UIPPE/2021/ipc/2T/10.-%20Gastos%20por%20categoria%20programatica.pdf' },
              { titulo: 'b) Programas y Proyectos de Inversión (NA)', tipo: 'Sin enlace' },
              { titulo: 'c) Indicadores de Resultados: OSFEM', url: 'docs/UIPPE/2021/ind/segundo_trimestre_osfem.pdf' },
              { titulo: 'c) Indicadores de Resultados: Contraloría', url: 'docs/UIPPE/2021/ind/segundo_trimestre_contra.pdf' },
              { titulo: 'c) Indicadores de Resultados: Legislatura', url: 'docs/UIPPE/2021/ind/segundo_trimestre_legis.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Tercer Trimestre',
        grupos: [
          {
            titulo: 'Información Contable',
            documentos: [
              { titulo: 'a) Estado de Actividades', url: 'docs/UIPPE/2021/ipc/3T/2.-%20Estado%20de%20actividades.pdf' },
              { titulo: 'b) Estado de Situación Financiera', url: 'docs/UIPPE/2021/ipc/3T/1.-%20Estado%20de%20situaci%C3%B3n%20financiera.pdf' },
              { titulo: 'c) Estado de Variación en la Hacienda Pública Patrimonio', url: 'docs/UIPPE/2021/ipc/3T/3.-%20Estado%20de%20variaci%C3%B3n%20en%20la%20hacienda%20p%C3%BAblica.pdf' },
              { titulo: 'd) Estado de Cambios en la Situación Financiera', url: 'docs/UIPPE/2021/ipc/3T/22.-%20Estado%20de%20cambios%20en%20la%20situaci%C3%B3n%20financiera1.pdf' },
              { titulo: 'e) Estado de flujos de Efectivo', url: 'docs/UIPPE/2021/ipc/3T/4.-%20Estado%20de%20flujos%20de%20efectivo.pdf' },
              { titulo: 'f) Informe sobre Pasivos Contingentes (NA)', tipo: 'Sin enlace' },
              { titulo: 'g) Notas a los Estados Financieros', url: 'docs/UIPPE/2021/ipc/3T/5.-%20Notas%20a%20los%20estados%20financieros.pdf' },
              { titulo: 'h) Estado Analítico del Activo', url: 'docs/UIPPE/2021/ipc/3T/6.-%20Estado%20analitico%20del%20activo.pdf' },
              { titulo: 'i) Estado analítico de la Deuda y Otros Pasivos', url: 'docs/UIPPE/2021/ipc/3T/7.-%20Estado%20anal%C3%ADtico%20de%20deuda%20y%20otros%20pasivos.pdf' },
            ],
          },
          {
            titulo: 'Información Presupuestaria',
            documentos: [
              { titulo: 'a) Estado analítico de Ingresos', url: 'docs/UIPPE/2021/ipc/3T/8.-%20Estado%20anal%C3%ADtico%20de%20ingresos.pdf' },
              { titulo: 'b) Estado analítico del Presupuesto de Egresos con base en la Clasificación Administrativa', url: 'docs/UIPPE/2021/ipc/3T/13-%20Estado%20anal%C3%ADtico%20por%20clasificaci%C3%B3n%20administrtativa.pdf' },
              { titulo: 'c) Estado analítico del Presupuesto de Egresos con base en la Clasificación Económica (por tipo de Gasto)', url: 'docs/UIPPE/2021/ipc/3T/12.-%20Estado%20anal%C3%ADtico%20por%20clasificaci%C3%B3n%20econ%C3%B3mica%20por%20tipo%20de%20gasto.pdf' },
              { titulo: 'd) Estado analítico del Presupuesto de Egresos con base en la Clasificación por Objeto del Gasto', url: 'docs/UIPPE/2021/ipc/3T/11.-%20Estado%20analitico%20clasificaci%C3%B3n%20por%20objeto%20del%20gasto.pdf' },
              { titulo: 'e) Estado analítico del Presupuesto de Egresos con base en la Clasificación Funcional', url: 'docs/UIPPE/2021/ipc/3T/14.-%20Estado%20anal%C3%ADtico%20por%20clasificaci%C3%B3n%20funcional,%20finalidad%20y%20funci%C3%B3n.pdf' },
              { titulo: 'f) Endeudamiento Neto', url: 'docs/UIPPE/2021/ipc/3T/15-%20Endeudamiento%20neto.pdf' },
              { titulo: 'g) Intereses de la Deuda', url: 'docs/UIPPE/2021/ipc/3T/16-%20Intereses%20de%20la%20deuda.pdf' },
            ],
          },
          {
            titulo: 'Información Programática',
            documentos: [
              { titulo: 'a) Gasto por Categoría Programática', url: 'docs/UIPPE/2021/ipc/3T/10-%20Gasto%20por%20categoria%20program%C3%A1tica.pdf' },
              { titulo: 'b) Programas y Proyectos de Inversión (NA)', tipo: 'Sin enlace' },
              { titulo: 'c) Indicadores de Resultados: OSFEM', url: 'docs/UIPPE/2021/ind/tercer_trimestre_osfem.pdf' },
              { titulo: 'c) Indicadores de Resultados: Contraloría', url: 'docs/UIPPE/2021/ind/tercer_trimestre_contra.pdf' },
              { titulo: 'c) Indicadores de Resultados: Legislatura', url: 'docs/UIPPE/2021/ind/tercer_trimestre_legis.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Cuarto Trimestre',
        grupos: [
          {
            titulo: 'Información Contable',
            documentos: [
              { titulo: 'a) Estado de Actividades', url: 'docs/UIPPE/2021/ipc/4T/2%20Estado%20de%20Actividades.pdf' },
              { titulo: 'b) Estado de Situación Financiera', url: 'docs/UIPPE/2021/ipc/4T/1%20Estado%20de%20Situacion%20Financiera.pdf' },
              { titulo: 'c) Estado de Variación en la Hacienda Pública Patrimonio', url: 'docs/UIPPE/2021/ipc/4T/3%20Estado%20de%20Variaci%C3%B3n%20en%20la%20Hacienda%20P%C3%BAblica.pdf' },
              { titulo: 'd) Estado de Cambios en la Situación Financiera', url: 'docs/UIPPE/2021/ipc/4T/22%20Estado%20de%20Cambios%20en%20la%20Situacion%20Financiera.pdf' },
              { titulo: 'e) Estado de flujos de Efectivo', url: 'docs/UIPPE/2021/ipc/4T/4%20Estado%20de%20Flujos%20de%20efectivo.pdf' },
              { titulo: 'f) Informe sobre Pasivos Contingentes (NA)', tipo: 'Sin enlace' },
              { titulo: 'g) Notas a los Estados Financieros', url: 'docs/UIPPE/2021/ipc/4T/5%20Notas%20a%20los%20estados%20financieros.pdf' },
              { titulo: 'h) Estado Analítico del Activo', url: 'docs/UIPPE/2021/ipc/4T/6%20Estado%20Analitico%20del%20activo.pdf' },
              { titulo: 'i) Estado analítico de la Deuda y Otros Pasivos', url: 'docs/UIPPE/2021/ipc/4T/7%20Estado%20Analitico%20de%20la%20deuda%20y%20otros%20pasivos.pdf' },
            ],
          },
          {
            titulo: 'Información Presupuestaria',
            documentos: [
              { titulo: 'a) Estado analítico de Ingresos', url: 'docs/UIPPE/2021/ipc/4T/8%20Estado%20analitico%20de%20ingresos.pdf' },
              { titulo: 'b) Estado analítico del Presupuesto de Egresos con base en la Clasificación Administrativa', url: 'docs/UIPPE/2021/ipc/4T/13%20Clasificaci%C3%B3n%20Administrativa.pdf' },
              { titulo: 'c) Estado analítico del Presupuesto de Egresos con base en la Clasificación Económica (por tipo de Gasto)', url: 'docs/UIPPE/2021/ipc/4T/12%20Clasificacion%20Economica%20por%20Tipo%20de%20Gasto.pdf' },
              { titulo: 'd) Estado analítico del Presupuesto de Egresos con base en la Clasificación por Objeto del Gasto', url: 'docs/UIPPE/2021/ipc/4T/11%20Clasificaci%C3%B3n%20Por%20Objeto%20del%20Gasto.pdf' },
              { titulo: 'e) Estado analítico del Presupuesto de Egresos con base en la Clasificación Funcional', url: 'docs/UIPPE/2021/ipc/4T/14%20Clasificacion%20Funcional.pdf' },
              { titulo: 'f) Endeudamiento Neto', url: 'docs/UIPPE/2021/ipc/4T/15%20Endeudamiento%20Neto.pdf' },
              { titulo: 'g) Intereses de la Deuda', url: 'docs/UIPPE/2021/ipc/4T/16%20Intereses%20de%20la%20Deuda.pdf' },
            ],
          },
          {
            titulo: 'Información Programática',
            documentos: [
              { titulo: 'a) Gasto por Categoría Programática', url: 'docs/UIPPE/2021/ipc/4T/10%20Gasto%20por%20Categoria%20Program%C3%A1tica.pdf' },
              { titulo: 'b) Programas y Proyectos de Inversión (NA)', tipo: 'Sin enlace' },
              { titulo: 'c) Indicadores de Resultados: OSFEM', url: 'docs/UIPPE/2021/ind/cuarto_trimestre_osfem.pdf' },
              { titulo: 'c) Indicadores de Resultados: Contraloría', url: 'docs/UIPPE/2021/ind/cuarto_trimestre_contra.pdf' },
              { titulo: 'c) Indicadores de Resultados: Legislatura', url: 'docs/UIPPE/2021/ind/cuarto_trimestre_legis.pdf' },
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
            titulo: 'Información Contable',
            documentos: [
              { titulo: 'a) Estado de Actividades', url: 'docs/UIPPE/2020/ipc/1t/2%20Estado%20de%20actividades.pdf' },
              { titulo: 'b) Estado de Situación Financiera', url: 'docs/UIPPE/2020/ipc/1t/1%20Estado%20de%20situacion%20financiera.pdf' },
              { titulo: 'c) Estado de Variación en la Hacienda Pública Patrimonio', url: 'docs/UIPPE/2020/ipc/1t/3%20Estado%20de%20variacion%20en%20la%20hacienda%20publica.pdf' },
              { titulo: 'd) Estado de Cambios en la Situación Financiera', url: 'docs/UIPPE/2020/ipc/1t/22%20Estado%20de%20cambios%20en%20la%20situacion%20financiera.pdf' },
              { titulo: 'e) Estado de flujos de Efectivo', url: 'docs/UIPPE/2020/ipc/1t/4%20Estado%20de%20flujos%20de%20efectivo.pdf' },
              { titulo: 'f) Informe sobre Pasivos Contingentes (NA)', tipo: 'Sin enlace' },
              { titulo: 'g) Notas a los Estados Financieros', url: 'docs/UIPPE/2020/ipc/1t/5%20Notas%20a%20los%20estados%20financieros.pdf' },
              { titulo: 'h) Estado Analítico del Activo', url: 'docs/UIPPE/2020/ipc/1t/6%20Estado%20analitico%20del%20activo.pdf' },
              { titulo: 'i) Estado analítico de la Deuda y Otros Pasivos', url: 'docs/UIPPE/2020/ipc/1t/7%20Estado%20analitico%20de%20deuda%20y%20otros%20activos.pdf' },
            ],
          },
          {
            titulo: 'Información Presupuestaria',
            documentos: [
              { titulo: 'a) Estado analítico de Ingresos', url: 'docs/UIPPE/2020/ipc/1t/8%20Estado%20analitico%20de%20ingresos.pdf' },
              { titulo: 'b) Estado analítico del Presupuesto de Egresos con base en la Clasificación Administrativa', url: 'docs/UIPPE/2020/ipc/1t/13%20Estado%20analitico%20por%20clasificacion%20administrativa.pdf' },
              { titulo: 'c) Estado analítico del Presupuesto de Egresos con base en la Clasificación Económica (por tipo de Gasto)', url: 'docs/UIPPE/2020/ipc/1t/12%20Estado%20analitico%20por%20clasificacion%20economica%20por%20tipo%20de%20gasto.pdf' },
              { titulo: 'd) Estado analítico del Presupuesto de Egresos con base en la Clasificación por Objeto del Gasto', url: 'docs/UIPPE/2020/ipc/1t/11%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20por%20objeto%20del%20gasto.pdf' },
              { titulo: 'e) Estado analítico del Presupuesto de Egresos con base en la Clasificación Funcional', url: 'docs/UIPPE/2020/ipc/1t/14%20Estado%20analitico%20por%20clasificacion%20funcional,%20finalidad%20y%20funcion.pdf' },
              { titulo: 'f) Endeudamiento Neto', url: 'docs/UIPPE/2020/ipc/1t/15%20Endeudamiento%20neto.pdf' },
              { titulo: 'g) Intereses de la Deuda', url: 'docs/UIPPE/2020/ipc/1t/16%20Intereses%20de%20la%20deuda.pdf' },
            ],
          },
          {
            titulo: 'Información Programática',
            documentos: [
              { titulo: 'a) Gasto por Categoría Programática', url: 'docs/UIPPE/2020/ipc/1t/10%20Gasto%20por%20categoria%20programatica.pdf' },
              { titulo: 'b) Programas y Proyectos de Inversión (NA)', tipo: 'Sin enlace' },
              { titulo: 'c) Indicadores de Resultados: OSFEM', url: 'docs/UIPPE/2020/ind/Osfem/1er%20trimestre/Reporte%20de%20Indicadores%20OSFEM%20trimestre1.pdf' },
              { titulo: 'c) Indicadores de Resultados: Contraloría', url: 'docs/UIPPE/2020/ind/Contraloria/1er%20trimestre/Reporte%20de%20Indicadores%20Contraloria%20trimestre1.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Segundo Trimestre',
        grupos: [
          {
            titulo: 'Información Contable',
            documentos: [
              { titulo: 'a) Estado de Actividades', url: 'docs/UIPPE/2020/ipc/2t/2%20Estado%20de%20actividades.pdf' },
              { titulo: 'b) Estado de Situación Financiera', url: 'docs/UIPPE/2020/ipc/2t/1%20Estado%20de%20situacion%20financiera.pdf' },
              { titulo: 'c) Estado de Variación en la Hacienda Pública Patrimonio', url: 'docs/UIPPE/2020/ipc/2t/3%20Estado%20de%20variacion%20en%20la%20hacienda%20publica.pdf' },
              { titulo: 'd) Estado de Cambios en la Situación Financiera', url: 'docs/UIPPE/2020/ipc/2t/22%20Estado%20de%20cambios%20en%20la%20situacion%20financiera.pdf' },
              { titulo: 'e) Estado de flujos de Efectivo', url: 'docs/UIPPE/2020/ipc/2t/4%20Estado%20de%20flujos%20de%20efectivo.pdf' },
              { titulo: 'f) Informe sobre Pasivos Contingentes (NA)', tipo: 'Sin enlace' },
              { titulo: 'g) Notas a los Estados Financieros', url: 'docs/UIPPE/2020/ipc/2t/5%20Notas%20a%20los%20estados%20financieros.pdf' },
              { titulo: 'h) Estado Analítico del Activo', url: 'docs/UIPPE/2020/ipc/2t/6%20Estado%20analitico%20del%20activo.pdf' },
              { titulo: 'i) Estado analítico de la Deuda y Otros Pasivos', url: 'docs/UIPPE/2020/ipc/2t/7%20Estado%20analitico%20de%20deuda%20y%20otros%20activos.pdf' },
            ],
          },
          {
            titulo: 'Información Presupuestaria',
            documentos: [
              { titulo: 'a) Estado analítico de Ingresos', url: 'docs/UIPPE/2020/ipc/2t/8%20Estado%20analitico%20de%20ingresos.pdf' },
              { titulo: 'b) Estado analítico del Presupuesto de Egresos con base en la Clasificación Administrativa', url: 'docs/UIPPE/2020/ipc/2t/13%20Estado%20analitico%20por%20clasificacion%20administrativa.pdf' },
              { titulo: 'c) Estado analítico del Presupuesto de Egresos con base en la Clasificación Económica (por tipo de Gasto)', url: 'docs/UIPPE/2020/ipc/2t/12%20Estado%20analitico%20por%20clasificacion%20economica%20por%20tipo%20de%20gasto.pdf' },
              { titulo: 'd) Estado analítico del Presupuesto de Egresos con base en la Clasificación por Objeto del Gasto', url: 'docs/UIPPE/2020/ipc/2t/11%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20por%20objeto%20del%20gasto.pdf' },
              { titulo: 'e) Estado analítico del Presupuesto de Egresos con base en la Clasificación Funcional', url: 'docs/UIPPE/2020/ipc/2t/14%20Estado%20analitico%20por%20clasificacion%20funcional,%20finalidad%20y%20funcion.pdf' },
              { titulo: 'f) Endeudamiento Neto', url: 'docs/UIPPE/2020/ipc/2t/15%20Endeudamiento%20neto.pdf' },
              { titulo: 'g) Intereses de la Deuda', url: 'docs/UIPPE/2020/ipc/2t/16%20Intereses%20de%20la%20deuda.pdf' },
            ],
          },
          {
            titulo: 'Información Programática',
            documentos: [
              { titulo: 'a) Gasto por Categoría Programática', url: 'docs/UIPPE/2020/ipc/2t/22%20Estado%20de%20cambios%20en%20la%20situacion%20financiera.pdf' },
              { titulo: 'b) Programas y Proyectos de Inversión (NA)', tipo: 'Sin enlace' },
              { titulo: 'c) Indicadores de Resultados: OSFEM', url: 'docs/UIPPE/2020/ind/Osfem/2do%20trimestre/Reporte%20de%20Indicadores%20Osfem%20%20trimestre2.pdf' },
              { titulo: 'c) Indicadores de Resultados: Contraloría', url: 'docs/UIPPE/2020/ind/Contraloria/2do%20trimestre/Reporte%20de%20Indicadores%20Contraloria%20trimestre2.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Tercer Trimestre',
        grupos: [
          {
            titulo: 'Información Contable',
            documentos: [
              { titulo: 'a) Estado de Actividades', url: 'docs/UIPPE/2020/ipc/3t/02%20%20ESTADO%20DE%20ACTIVIDADES.pdf' },
              { titulo: 'b) Estado de Situación Financiera', url: 'docs/UIPPE/2020/ipc/3t/01%20ESTADO%20DE%20SITUACION%20FINANCIERA.pdf' },
              { titulo: 'c) Estado de Variación en la Hacienda Pública Patrimonio', url: 'docs/UIPPE/2020/ipc/3t/03%20ESTADO%20DE%20VARIACION%20EN%20LA%20HACIENDA%20PUBLICA.pdf' },
              { titulo: 'd) Estado de Cambios en la Situación Financiera', url: 'docs/UIPPE/2020/ipc/3t/22%20ESTADO%20DE%20CAMBIOS%20EN%20LA%20SITUACION%20FINANCIERA.pdf' },
              { titulo: 'e) Estado de flujos de Efectivo', url: 'docs/UIPPE/2020/ipc/3t/04%20FLUJOS%20DE%20EFECTIVO.pdf' },
              { titulo: 'f) Informe sobre Pasivos Contingentes (NA)', tipo: 'Sin enlace' },
              { titulo: 'g) Notas a los Estados Financieros', url: 'docs/UIPPE/2020/ipc/3t/05%20NOTAS%20A%20LOS%20ESTADOS%20FINANCIEROS.pdf' },
              { titulo: 'h) Estado Analítico del Activo', url: 'docs/UIPPE/2020/ipc/3t/06%20ESTADO%20ANALITICO%20DEL%20ACTIVO.pdf' },
              { titulo: 'i) Estado analítico de la Deuda y Otros Pasivos', url: 'docs/UIPPE/2020/ipc/3t/07%20ESTADO%20ANALITICO%20DE%20LA%20DEUDA%20Y%20OTROS%20PASIVOS.pdf' },
            ],
          },
          {
            titulo: 'Información Presupuestaria',
            documentos: [
              { titulo: 'a) Estado analítico de Ingresos', url: 'docs/UIPPE/2020/ipc/3t/08%20ESTADO%20ANALITICO%20DE%20INGRESOS.pdf' },
              { titulo: 'b) Estado analítico del Presupuesto de Egresos con base en la Clasificación Administrativa', url: 'docs/UIPPE/2020/ipc/3t/13.-%20Estado%20analitico%20por%20clasificacion%20administrativa.pdf' },
              { titulo: 'c) Estado analítico del Presupuesto de Egresos con base en la Clasificación Económica (por tipo de Gasto)', url: 'docs/UIPPE/2020/ipc/3t/12.-%20Estado%20analitico%20por%20clasificaci%D0%B2n%20economica%20por%20tipo%20de%20gasto.pdf' },
              { titulo: 'd) Estado analítico del Presupuesto de Egresos con base en la Clasificación por Objeto del Gasto', url: 'docs/UIPPE/2020/ipc/3t/11.-Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20por%20objeto%20del%20gasto.pdf' },
              { titulo: 'e) Estado analítico del Presupuesto de Egresos con base en la Clasificación Funcional', url: 'docs/UIPPE/2020/ipc/3t/14.-%20Estado%20analitico%20por%20clasificaci%D0%B2n%20funcional,%20finalidad%20y%20funcion.pdf' },
              { titulo: 'f) Endeudamiento Neto', url: 'docs/UIPPE/2020/ipc/3t/15%20ENDEUDAMIENTO%20NETO.pdf' },
              { titulo: 'g) Intereses de la Deuda', url: 'docs/UIPPE/2020/ipc/3t/16%20INTERESES%20DE%20LA%20DEUDA.pdf' },
            ],
          },
          {
            titulo: 'Información Programática',
            documentos: [
              { titulo: 'a) Gasto por Categoría Programática', url: 'docs/UIPPE/2020/ipc/3t/10.-%20Gasto%20por%20categoria%20programatica.pdf' },
              { titulo: 'b) Programas y Proyectos de Inversión (NA)', tipo: 'Sin enlace' },
              { titulo: 'c) Indicadores de Resultados: OSFEM', url: 'docs/UIPPE/2020/ind/Osfem/3er%20trimestre/INDICADORES%20OSFEM.pdf' },
              { titulo: 'c) Indicadores de Resultados: Contraloría', url: 'docs/UIPPE/2020/ind/Contraloria/3er%20trimestre/Indicadores%20CONTRALORIA.pdf' },
            ],
          },
        ],
      },
      {
        titulo: 'Cuarto Trimestre',
        grupos: [
          {
            titulo: 'Información Contable',
            documentos: [
              { titulo: 'a) Estado de Actividades', url: 'docs/UIPPE/2020/ipc/4t/2-%20Estado%20de%20actividades.pdf' },
              { titulo: 'b) Estado de Situación Financiera', url: 'docs/UIPPE/2020/ipc/4t/1-%20Estado%20de%20situacion%20financiera.pdf' },
              { titulo: 'c) Estado de Variación en la Hacienda Pública Patrimonio', url: 'docs/UIPPE/2020/ipc/4t/3-%20Estado%20de%20variacion%20en%20la%20hacienda%20publica.pdf' },
              { titulo: 'd) Estado de Cambios en la Situación Financiera', url: 'docs/UIPPE/2020/ipc/4t/22-%20Estado%20de%20Cambios%20en%20la%20Situacion%20Financiera_m.pdf' },
              { titulo: 'e) Estado de flujos de Efectivo', url: 'docs/UIPPE/2020/ipc/4t/4-%20Estado%20de%20flujos%20de%20efectivo.pdf' },
              { titulo: 'f) Informe sobre Pasivos Contingentes (NA)', tipo: 'Sin enlace' },
              { titulo: 'g) Notas a los Estados Financieros', url: 'docs/UIPPE/2020/ipc/4t/5.-%20Notas%20a%20los%20estados%20financieros.pdf' },
              { titulo: 'h) Estado Analítico del Activo', url: 'docs/UIPPE/2020/ipc/4t/6-%20Estado%20analitico%20del%20activo.pdf' },
              { titulo: 'i) Estado analítico de la Deuda y Otros Pasivos', url: 'docs/UIPPE/2020/ipc/4t/7-%20Estado%20analitico%20de%20la%20deuda%20y%20otros%20pasivos.pdf' },
            ],
          },
          {
            titulo: 'Información Presupuestaria',
            documentos: [
              { titulo: 'a) Estado analítico de Ingresos', url: 'docs/UIPPE/2020/ipc/4t/8-%20Estado%20analitico%20de%20ingresos.pdf' },
              { titulo: 'b) Estado analítico del Presupuesto de Egresos con base en la Clasificación Administrativa', url: 'docs/UIPPE/2020/ipc/4t/13-%20Estado%20analitico%20por%20clasificacion%20administrtativa.pdf' },
              { titulo: 'c) Estado analítico del Presupuesto de Egresos con base en la Clasificación Económica (por tipo de Gasto)', url: 'docs/UIPPE/2020/ipc/4t/12-%20Estado%20analitico%20por%20clasificacion%20economica%20por%20tipo%20de%20gasto.pdf' },
              { titulo: 'd) Estado analítico del Presupuesto de Egresos con base en la Clasificación por Objeto del Gasto', url: 'docs/UIPPE/2020/ipc/4t/11-%20Estado%20analitico%20del%20ejercicio%20del%20presupuesto%20por%20objeto%20del%20gasto.pdf' },
              { titulo: 'e) Estado analítico del Presupuesto de Egresos con base en la Clasificación Funcional', url: 'docs/UIPPE/2020/ipc/4t/14-%20Estado%20analitico%20por%20clasificacion%20funcional%20finalidad%20y%20funcion.pdf' },
              { titulo: 'f) Endeudamiento Neto', url: 'docs/UIPPE/2020/ipc/4t/15-%20Endeudamiento%20neto.pdf' },
              { titulo: 'g) Intereses de la Deuda', url: 'docs/UIPPE/2020/ipc/4t/16-%20Intereses%20de%20la%20deuda.pdf' },
            ],
          },
          {
            titulo: 'Información Programática',
            documentos: [
              { titulo: 'a) Gasto por Categoría Programática', url: 'docs/UIPPE/2020/ipc/4t/10-%20Gasto%20por%20categoria%20programatica.pdf' },
              { titulo: 'b) Programas y Proyectos de Inversión (NA)', tipo: 'Sin enlace' },
              { titulo: 'c) Indicadores de Resultados: OSFEM', url: 'docs/UIPPE/2020/ind/Osfem/4o%20trimestre/Indicadores_Osfem_4T.pdf' },
              { titulo: 'c) Indicadores de Resultados: Contraloría', url: 'docs/UIPPE/2020/ind/Contraloria/4o%20trimestre/Indicadores_Contraloria_4T.pdf' },
            ],
          },
        ],
      },
    ],
  },
];
