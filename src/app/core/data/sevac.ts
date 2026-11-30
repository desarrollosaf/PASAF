import { Bloque } from '../models/portal';

/** SEvAC y Auditorías Externas, en el orden en que se muestran. */
export const SEVAC: Bloque[] = [
  { tipo: 'parrafo', texto: 'A partir del consenso entre la Auditoría Superior de la Federación y la Secretaría de Hacienda y Crédito Público se determinó con base en las Reglas de Operación de los Consejos de Armonización Contable de las Entidades Federativas que la revisión de avances en la armonización conforme a la Ley General de Contabilidad Gubernamental y normas contables emitidas por el CONAC se llevará a cabo con una Guía de Evaluación a través del Sistema de Evaluaciones de la Armonización Contable (SEvAC), iniciando el segundo trimestre 2017.' },
  { tipo: 'parrafo', texto: 'Ésta sirve para determinar el grado de cumplimiento de la entidad federativa, permitiendo facilitar la revisión a través de tecnologías de la información, realizar diversas encuestas con distintas periodicidades y generar informes generales, por entidad federativa y por ente público.' },
  { tipo: 'parrafo', texto: 'El SEvAC evalúa cinco apartados principales en relación a la información financiera armonizada:' },
  {
    tipo: 'vinetas',
    negritas: true,
    elementos: [
      'Registros contables.',
      'Registros presupuestarios.',
      'Registros administrativos.',
      'Transparencia.',
      'Cuenta pública.',
    ],
  },
  { tipo: 'parrafo', texto: 'Cada uno de estos apartados, de acuerdo con la Ley General de Contabilidad Gubernamental, contiene información trimestral, semestral y anual, los cuales serán objeto de evaluación según corresponda el periodo:' },
  {
    tipo: 'tabla',
    encabezados: ['Enero - marzo', 'Abril - junio', 'Julio - septiembre', 'Octubre - diciembre'],
    filas: [
      ['Primer período', 'Segundo período', 'Tercer período', 'Cuarto período'],
      ['Transparencia', '• Registros Contables\n• Registros Presupuestarios\n• Registros Administrativos\n• Transparencia', '• Transparencia\n• Cuenta Pública', '• Registros Contables\n• Registros Presupuestarios\n• Registros Administrativos\n• Transparencia'],
    ],
  },
  { tipo: 'parrafo', texto: 'Grado de cumplimiento del Poder Legislativo del Estado de México 2017.' },
  {
    tipo: 'documentos',
    documentos: [
      { titulo: 'SEVaC segundo periodo 2017', url: 'SERVICIOS/2019/Reportes_SEvAC/SEVaC%202017/SEVaC_2o_periodo_2017.pdf', mismaPestana: true },
      { titulo: 'SEVaC tercer periodo 2017', url: 'SERVICIOS/2019/Reportes_SEvAC/SEVaC%202017/SEVaC_3er_periodo_2017.pdf', mismaPestana: true },
      { titulo: 'SEVaC cuarto periodo 2017', url: 'SERVICIOS/2019/Reportes_SEvAC/SEVaC%202017/SEVaC_4o_periodo_2017.pdf', mismaPestana: true },
    ],
  },
  { tipo: 'parrafo', texto: 'Grado de cumplimiento del Poder Legislativo del Estado de México 2018.' },
  {
    tipo: 'documentos',
    documentos: [
      { titulo: 'SEVaC primer periodo 2018', url: 'SERVICIOS/2019/Reportes_SEvAC/SEVaC%202018/SEVaC_1er_periodo_2018.pdf', mismaPestana: true },
      { titulo: 'SEVaC segundo periodo 2018', url: 'SERVICIOS/2019/Reportes_SEvAC/SEVaC%202018/SEVaC_2o_periodo_2018.pdf', mismaPestana: true },
      { titulo: 'SEVaC tercer periodo 2018', url: 'SERVICIOS/2019/Reportes_SEvAC/SEVaC%202018/SEVaC_3er_periodo_2018.pdf', mismaPestana: true },
      { titulo: 'SEVaC cuarto periodo 2018', url: 'SERVICIOS/2019/Reportes_SEvAC/SEVaC%202018/SEVaC_4o_periodo_2018.pdf', mismaPestana: true },
    ],
  },
  { tipo: 'parrafo', texto: 'Grado de cumplimiento del Poder Legislativo del Estado de México 2019.' },
  {
    tipo: 'documentos',
    documentos: [
      { titulo: 'SEVaC primer periodo 2019', url: 'SERVICIOS/2019/Reportes_SEvAC/SEVaC%202019/SEVaC_1o_periodo_2019.pdf', mismaPestana: true },
      { titulo: 'SEVaC segundo periodo 2019', url: 'SERVICIOS/2019/Reportes_SEvAC/SEVaC%202019/SEVaC_2o_periodo_2019.pdf', mismaPestana: true },
      { titulo: 'SEVaC tercer periodo 2019', url: 'SERVICIOS/2019/Reportes_SEvAC/SEVaC%202019/SEVaC_3er_periodo_2019.pdf', mismaPestana: true },
      { titulo: 'SEVaC cuarto periodo 2019', url: 'SERVICIOS/2019/Reportes_SEvAC/SEVaC%202019/SEVaC_4to_periodo_2019.pdf', mismaPestana: true },
    ],
  },
  { tipo: 'parrafo', texto: 'Grado de cumplimiento del Poder Legislativo del Estado de México 2020.' },
  {
    tipo: 'documentos',
    documentos: [
      { titulo: 'SEVaC primer periodo 2020', url: 'SERVICIOS/2019/Reportes_SEvAC/SEVaC%202020/SEVaC_1o_periodo_2020.pdf', mismaPestana: true },
      { titulo: 'SEVaC segundo periodo 2020', url: 'SERVICIOS/2019/Reportes_SEvAC/SEVaC%202020/SEVaC_2o_periodo_2020.pdf', mismaPestana: true },
      { titulo: 'SEVaC tercer periodo 2020', url: 'SERVICIOS/2019/Reportes_SEvAC/SEVaC%202020/SEVaC_3o_periodo_2020.pdf', mismaPestana: true },
      { titulo: 'SEVaC cuarto periodo 2020', url: 'SERVICIOS/2019/Reportes_SEvAC/SEVaC%202020/SEVaC_4o_periodo_2020.pdf', mismaPestana: true },
    ],
  },
  { tipo: 'parrafo', texto: 'Grado de cumplimiento del Poder Legislativo del Estado de México 2021' },
  {
    tipo: 'documentos',
    documentos: [
      { titulo: 'SEVaC Evaluación única 2021', url: 'SERVICIOS/2019/Reportes_SEvAC/SEVaC%202021/Portal_Sevac_2021.pdf', mismaPestana: true },
    ],
  },
  { tipo: 'parrafo', texto: 'Grado de cumplimiento del Poder Legislativo del Estado de México 2022' },
  {
    tipo: 'documentos',
    documentos: [
      { titulo: 'SEVaC Primer evaluación 2022', url: 'SERVICIOS/2019/Reportes_SEvAC/SEVaC%202022/SEVAC%20PRIMER%20PERIODO%202022.pdf', mismaPestana: true },
      { titulo: 'SEVaC Segunda evaluación 2022', url: 'SERVICIOS/2019/Reportes_SEvAC/SEVaC%202022/SEVAC%20Segundo%20periodo%202022.pdf', mismaPestana: true },
      { titulo: 'SEVaC Tercera evaluación 2022', url: 'SERVICIOS/2019/Reportes_SEvAC/SEVaC%202022/SEVAC%203%20PERIODO%202022.pdf', mismaPestana: true },
    ],
  },
  { tipo: 'parrafo', texto: 'Grado de cumplimiento del Poder Legislativo del Estado de México 2023' },
  {
    tipo: 'documentos',
    documentos: [
      { titulo: 'SEVaC Primer evaluación 2023', url: 'SERVICIOS/2023/Reportes_SEvAC/SEVaC_2023/SEVAC%20Primer%20evaluación%202023.pdf', mismaPestana: true },
      { titulo: 'SEVaC Segunda evaluación 2023', url: 'SERVICIOS/2023/Reportes_SEvAC/SEVaC_2023/SEVac%20Segunda%20evaluación%202023.pdf', mismaPestana: true },
      { titulo: 'SEVaC Tercera evaluación 2023', url: 'SERVICIOS/2023/Reportes_SEvAC/SEVaC_2023/SEVAC_Tercera_evaluacion_2023.pdf', mismaPestana: true },
      { titulo: 'SEVaC Cuarta evaluación 2023', url: 'SERVICIOS/2023/Reportes_SEvAC/SEVaC_2023/SEVAC_Cuarta_evaluación_2024.pdf', mismaPestana: true },
    ],
  },
  { tipo: 'parrafo', texto: 'Grado de cumplimiento del Poder Legislativo del Estado de México 2024' },
  {
    tipo: 'documentos',
    documentos: [
      { titulo: 'SEVaC Primer evaluación 2024', url: 'SERVICIOS/2024/Reportes_SEvAC/SEVaC_2024/SEVaC%20Primer%20evaluación%202024.pdf', mismaPestana: true },
      { titulo: 'SEVaC Segunda evaluación 2024', url: 'SERVICIOS/2024/Reportes_SEvAC/SEVaC_2024/SEVaC%20Segunda%20evaluacion%202024.pdf', mismaPestana: true },
      { titulo: 'SEVaC Tercera evaluación 2024', url: 'SERVICIOS/2024/Reportes_SEvAC/SEVaC_2024/SEVaC%20Tercera%20evaluación%202024.pdf', mismaPestana: true },
      { titulo: 'SEVaC Cuarta evaluación 2024', url: 'SERVICIOS/2024/Reportes_SEvAC/SEVaC_2024/SEVaC%20Cuarta%20evaluación%202024.pdf', mismaPestana: true },
    ],
  },
  { tipo: 'parrafo', texto: 'Grado de cumplimiento del Congreso del Estado de México 2025' },
  {
    tipo: 'documentos',
    documentos: [
      { titulo: 'SEVaC Primer evaluación 2025', url: 'SERVICIOS/2025/Reportes_SEvAC/SEVaC_2025/SEVaC%20Primer%20evaluación%202025.pdf' },
      { titulo: 'SEVaC Segunda evaluación 2025', url: 'SERVICIOS/2025/Reportes_SEvAC/SEVaC_2025/SEVaC%20Segunda%20evaluación%202025.pdf' },
      { titulo: 'SEVaC Tercera evaluación 2025', url: 'SERVICIOS/2025/Reportes_SEvAC/SEVaC_2025/SEVaC%20Tercera%20evaluación%202025.pdf' },
      { titulo: 'SEVaC Cuarta evaluación 2025', url: 'SERVICIOS/2025/Reportes_SEvAC/SEVaC_2025/SEVaC%20Cuarta%20evaluación%202025.pdf' },
    ],
  },
  { tipo: 'parrafo', texto: 'Grado de cumplimiento del Congreso del Estado de México 2026' },
  {
    tipo: 'documentos',
    documentos: [
      { titulo: 'SEVaC Primer evaluación 2026', url: 'SERVICIOS/2026/Reportes_SEvAC/SEVaC_2026/SEVaC%20Primer%20evaluacion%202026.pdf' },
      { titulo: 'SEVaC Segunda evaluación 2026', url: 'SERVICIOS/2026/Reportes_SEvAC/SEVaC_2026/SEVaC%20Segunda%20evaluacion%202026.pdf' },
    ],
  },
  { tipo: 'titulo', texto: 'Auditorías externas a los estados financieros del Poder Legislativo del Estado de México' },
  { tipo: 'parrafo', texto: 'Los estados financieros del Poder Legislativo han sido revisados y auditados por instancias externas, quienes han determinado el cumplimiento de las disposiciones normativas aplicables.' },
  { tipo: 'parrafo', texto: 'Estos estados han sido publicados en la plataforma de transparencia del Poder Legislativo en el rubro Resultados de la dictaminación de estados financieros.' },
  {
    tipo: 'tabla',
    encabezados: ['Año', 'Despacho', 'Periodo', 'Observaciones'],
    filas: [
      ['2015', 'Fernández Menchaca\nContadores Públicos y Asociados', '01 enero al 31 de diciembre', 'Sin observaciones'],
      ['2016', 'Fernández Menchaca\nContadores Públicos y Asociados', '01 enero al 31 de diciembre', 'Sin observaciones'],
      ['2017', 'Fernández Menchaca\nContadores Públicos y Asociados', '01 enero al 31 de diciembre', 'Sin observaciones'],
      ['2018', 'Segura Sánchez\nContadores y Auditores, S.C.', '01 de enero al 31 de julio', 'Sin observaciones'],
      ['2018', 'Segura Sánchez\nContadores y Auditores, S.C.', '01 de enero al 31 de diciembre', 'Sin observaciones'],
      ['2019', 'Segura Sánchez\nContadores y Auditores, S.C.', '01 de enero al 31 de diciembre', 'Sin observaciones'],
      ['2020', 'Segura Sánchez\nContadores y Auditores, S.C.', '01 de enero al 31 de diciembre', 'Sin observaciones'],
      ['2021', 'Segura Sánchez\nContadores y Auditores, S.C.', '01 de enero al 31 de diciembre', 'Sin observaciones'],
      ['2022', 'Molina Martínez\nContadores Públicos y Consultores, S.C.', '01 de enero al 31 de diciembre', 'Sin observaciones'],
      ['2023', 'Molina Martínez\nContadores Públicos y Consultores, S.C.', '01 de enero al 31 de diciembre', 'Sin observaciones'],
      ['2024', 'Despacho Ramírez y Asociados S.C.', '01 de enero al 31 de julio', 'Sin observaciones'],
      ['2024', 'Despacho Ramírez y Asociados S.C.', '01 de enero al 31 de diciembre', 'Sin observaciones'],
      ['2025', 'Despacho Ramírez y Asociados S.C.', '01 de enero al 31 de diciembre', 'Sin observaciones'],
    ],
  },
  {
    tipo: 'documentos',
    documentos: [
      { titulo: 'Informe de estados financieros del Poder Legislativo 2015.', url: 'SERVICIOS/2019/Dictamenes_auditoria_externa/Dictamen_ene_dic_2015.pdf', mismaPestana: true },
      { titulo: 'Informe de estados financieros del Poder Legislativo 2016.', url: 'SERVICIOS/2019/Dictamenes_auditoria_externa/Dictamen_ene_dic_2016.pdf', mismaPestana: true },
      { titulo: 'Informe de estados financieros del Poder Legislativo 2017.', url: 'SERVICIOS/2019/Dictamenes_auditoria_externa/Dictamen_ene_dic_2017.pdf', mismaPestana: true },
      { titulo: 'Informe de estados financieros del Poder Legislativo, junio 2018.', url: 'SERVICIOS/2019/Dictamenes_auditoria_externa/Dictamen_ene_jul_2018.pdf', mismaPestana: true },
      { titulo: 'Informe de estados financieros del Poder Legislativo 2018.', url: 'SERVICIOS/2019/Dictamenes_auditoria_externa/Dictamen_ene_dic_2018.pdf', mismaPestana: true },
      { titulo: 'Informe de estados financieros del Poder Legislativo 2019.', url: 'SERVICIOS/2019/Dictamenes_auditoria_externa/Dictamen_ene_dic_2019.pdf', mismaPestana: true },
      { titulo: 'Informe de estados financieros del Poder Legislativo 2020.', url: 'SERVICIOS/2019/Dictamenes_auditoria_externa/Dictamen%202020%20portal.pdf', mismaPestana: true },
      { titulo: 'Informe de estados financieros del Poder Legislativo, Julio 2021.', url: 'SERVICIOS/2019/Dictamenes_auditoria_externa/Dictaminacion%20de%20estados%20financieros%20del%20Poder%20Legislativo,%20julio%202021.pdf', mismaPestana: true },
      { titulo: 'Informe de estados financieros del Poder Legislativo 2021.', url: 'SERVICIOS/2019/Dictamenes_auditoria_externa/Dictaminacion_de_estados_financieros_del_Poder_Legislativo_2021.pdf', mismaPestana: true },
      { titulo: 'Informe de estados financieros del Poder Legislativo 2022.', url: 'SERVICIOS/2019/Dictamenes_auditoria_externa/Informe%20estados%20financieros%202022.pdf', mismaPestana: true },
      { titulo: 'Informe de estados financieros del Poder Legislativo 2023.', url: 'SERVICIOS/2019/Dictamenes_auditoria_externa/Informe%20de%20estados%20financieros%202023.pdf', mismaPestana: true },
      { titulo: 'Informe de estados financieros del Poder Legislativo, julio 2024.', url: 'SERVICIOS/2024/Dictamenes_auditoria_externa/Estados%20Financieros%20al%2031%20de%20Julio%202024_.pdf', mismaPestana: true },
      { titulo: 'Informe de estados financieros del Poder Legislativo 2024.', url: 'SERVICIOS/2024/Dictamenes_auditoria_externa/Informe%20de%20estados%20financieros%20del%20Poder%20Legislativo%202024.pdf', mismaPestana: true },
      { titulo: 'Informe de estados financieros del Poder Legislativo 2025.', url: 'SERVICIOS/2025/Dictamenes_auditoria_externa/Informe%20de%20estados%20financieros%20del%20Poder%20Legislativo%202025.pdf', mismaPestana: true },
    ],
  },
  { tipo: 'titulo', texto: 'Entidades de fiscalización superiores locales' },
  {
    tipo: 'documentos',
    documentos: [
      { titulo: 'Oficio de resultados de auditoría 111/2020 ejercicio 2019.', url: 'SERVICIOS/2024/Dictamenes_auditoria_externa/OSFEM-US-DSB2-0521-2021.pdf', mismaPestana: true },
    ],
  },
];
