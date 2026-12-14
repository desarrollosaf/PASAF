import { Unidad } from '../models/portal';

/** Unidades administrativas de la Secretaría. El `id` sirve como ancla (/unidades-administrativas#id). */
export const UNIDADES: Unidad[] = [
  {
    id: 'secretaria-particular',
    nombre: 'Secretaría Particular',
    parrafos: ['Apoyar a la persona titular de la Secretaría, en la organización y coordinación de actividades de la oficina y fungir como enlace con las unidades administrativas.'],
  },
  {
    id: 'secretaria-tecnica',
    nombre: 'Secretaría Técnica',
    parrafos: ['Auxiliar en la substanciación de procedimientos de adquisición de bienes, contratación de servicios, arrendamientos, adquisición de inmuebles, enajenaciones, obras y servicios relacionados con las mismas y seguimiento de acuerdos registrados en las sesiones de los órganos colegiados constituidos en la Secretaría.'],
  },
  {
    id: 'unidad-de-informacion-planeacion-programacion-y-ev',
    nombre: 'Unidad de Información, Planeación, Programación y Evaluación (UIPPE)',
    parrafos: ['Realizar acciones de planeación, programación, presupuestación, ejercicio y control, seguimiento, evaluación y rendición de cuentas de los recursos asignados al Poder Legislativo.'],
    ligas: [
      { texto: 'Información presupuestal y contable.', url: 'ipyc.html', ruta: '/informacion-presupuestal-y-contable' },
      { texto: 'Indicadores.', url: 'indicadores.html', ruta: '/indicadores' },
      { texto: 'Ley de disciplina financiera.', url: 'ldf.html', ruta: '/ley-de-disciplina-financiera' },
      { texto: 'Programa anual de evaluación.', url: 'pae.html', ruta: '/programa-anual-de-evaluacion' },
      { texto: 'Artículo 92 fracción XXV B.', url: 'ece2.html', ruta: '/articulo-92-fraccion-xxv-b' },
      { texto: 'Artículo 92 fracción XXVII B.', url: 'ece.html', ruta: '/articulo-92-fraccion-xxvii-b' },
      { texto: 'Programa anual de metas.', url: 'pam.html', ruta: '/programa-anual-de-metas' },
      { texto: 'Evaluacion de Diseño.', url: 'evaluacion.html', ruta: '/evaluacion-de-diseno' },
      { texto: 'Cuenta Pública.', url: 'cuen.html', ruta: '/cuenta-publica' },
      { texto: 'Gastos COVID-19 PLEM.', url: 'docs/UIPPE/gc/GTOS%20COVID%2005052022.pdf', externo: true },
    ],
  },
  {
    id: 'coordinacion-de-normatividad-y-desarrollo-administ',
    nombre: 'Coordinación de Normatividad, Desarrollo Administrativo y de Archivos',
    parrafos: ['Elaborar, integrar y actualizar documentos e instrumentos jurídicos y normativos que regulan los trámites y servicios de las unidades administrativas del Poder Legislativo, así como administrar y conservar el patrimonio documental..'],
  },
  {
    id: 'unidad-de-igualdad-de-genero-y-erradicacion-de-la-',
    nombre: 'Unidad de Igualdad de Género y Erradicación de la Violencia',
    parrafos: ['Implementar e institucionalizar la perspectiva de género y fungir como unidad de consulta y asesoría en la materia en el Poder Legislativo.'],
  },
  {
    id: 'direccion-de-administracion-y-desarrollo-de-person',
    nombre: 'Dirección de Administración y Desarrollo de Personal',
    parrafos: ['Planear, organizar, integrar, dirigir y controlar los movimientos de personal, pago de nómina, inducción, profesionalización, evaluación del desempeño y desarrollo de las personas servidoras públicas. Brindar los servicios de seguridad, médico, educativo, caja de ahorro, servicio social y seguro colectivo de vida para las personas servidoras públicas del Poder Legislativo, conforme a la normativa vigente.'],
  },
  {
    id: 'direccion-de-recursos-materiales',
    nombre: 'Dirección de Recursos Materiales',
    parrafos: ['Administrar, proporcionar y supervisar los recursos materiales, servicios generales y apoyo logístico; a fin de atender de manera oportuna y racional los requerimientos del Poder Legislativo.'],
  },
  {
    id: 'direccion-de-finanzas',
    nombre: 'Dirección de Finanzas',
    parrafos: ['Planear, organizar, dirigir y controlar las actividades inherentes a la liberación y generación de recursos ante las instancias que correspondan, a efecto de dar cumplimiento a las obligaciones financieras suscritas por el Poder Legislativo; asimismo, diseñar estrategias de inversión de los recursos disponibles para la obtención de rendimientos con tasas preferenciales en forma segura y por períodos sostenidos a través del tiempo.'],
  },
  {
    id: 'direccion-de-informatica',
    nombre: 'Dirección de informática',
    parrafos: ['Planear, orientar, desarrollar, aplicar y optimizar el uso de tecnologías de la información y comunicación, así como proporcionar soporte, asesoría y servicios técnicos necesarios al Poder Legislativo.'],
  },
];
