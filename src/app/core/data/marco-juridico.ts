import { PestanaDocumentos } from '../models/portal';

/** Marco Jurídico por categoría. Cada documento es un PDF que se abre en pestaña nueva, salvo que indique otro `tipo`. */
export const MARCO_JURIDICO: PestanaDocumentos[] = [
  {
    titulo: 'Legislación Federal',
    grupos: [
      {
        documentos: [
          { titulo: 'Constitución Política de los Estados Unidos Mexicanos.', url: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/CPEUM.pdf' },
          { titulo: 'Ley Federal del Trabajo.', url: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/LFT.pdf' },
          { titulo: 'Ley General de Archivos.', url: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/LGA.pdf' },
          { titulo: 'Ley General de Contabilidad Gubernamental.', url: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/LGCG.pdf' },
          { titulo: 'Ley de Coordinación Fiscal.', url: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/LCF.pdf' },
          { titulo: 'Ley General de Responsabilidades Administrativas.', url: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/LGRA.pdf' },
          { titulo: 'Ley General del Sistema Nacional Anticorrupción.', url: 'http://www.diputados.gob.mx/LeyesBiblio/pdf/LGSNA_200521.pdf' },
          { titulo: 'Ley General de Títulos y Operaciones de Crédito.', url: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/LGTOC.pdf' },
          { titulo: 'Ley General de Transparencia y Acceso a la Información Pública.', url: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/LGTAIP.pdf' },
          { titulo: 'Ley de Adquisiciones, Arrendamiento y Servicios del Sector Público.', url: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/LAASSP.pdf' },
          { titulo: 'Ley de Coordinación Fiscal.', url: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/LCF.pdf' },
          { titulo: 'Ley de Obras Públicas y Servicios Relacionados con las mismas.', url: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/LOPSRM.pdf' },
          { titulo: 'Código Fiscal de la Federación.', url: 'https://www.diputados.gob.mx/LeyesBiblio/pdf/CFF.pdf' },
        ],
      },
    ],
  },
  {
    titulo: 'Legislación Local',
    grupos: [
      {
        documentos: [
          { titulo: 'Constitución Política del Estado Libre y soberano de México.', url: 'http://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/ley/vig/leyvig001.pdf' },
          { titulo: 'Ley de Acceso de las Mujeres a una Vida Libre de Violencia del Estado de México.', url: 'http://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/ley/vig/leyvig139.pdf' },
          { titulo: 'Ley de Bienes del Estado de México y sus Municipios.', url: 'http://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/ley/vig/leyvig085.pdf' },
          { titulo: 'Ley de Contratación Pública del Estado de México y Municipios.', url: 'http://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/ley/vig/leyvig192.pdf' },
          { titulo: 'Ley de Archivos y Administración de Documentos del Estado de México.', url: 'https://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/ley/vig/leyvig266.pdf' },
          { titulo: 'Ley de Fiscalización Superior del Estado de México.', url: 'http://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/ley/vig/leyvig096.pdf' },
          { titulo: 'Ley de Gobierno Digital del Estado de México y Municipios.', url: 'http://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/ley/vig/leyvig228.pdf' },
          { titulo: 'Ley de Igualdad de Trato y Oportunidades entre Mujeres y Hombres del Estado de México.', url: 'http://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/ley/vig/leyvig154.pdf' },
          { titulo: 'Ley de los Derechos de Niñas, Niños y Adolescentes del Estado de México.', url: 'http://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/ley/vig/leyvig098.pdf' },
          { titulo: 'Ley de Planeación del Estado de México y Municipios.', url: 'http://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/ley/vig/leyvig087.pdf' },
          { titulo: 'Ley de Prestación de Servicios para la Atención, Cuidado y Desarrollo Integral Infantil en el Estado de México', url: 'http://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/ley/vig/leyvig203.pdf' },
          { titulo: 'Ley de Protección de Datos Personales en Posesión de Sujetos Obligados del Estado de México y Municipios.', url: 'http://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/ley/vig/leyvig244.pdf' },
          { titulo: 'Ley de Responsabilidades Administrativas del Estado de México y Municipios', url: 'http://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/ley/vig/leyvig241.pdf' },
          { titulo: 'Ley de Seguridad Social para los Servidores Públicos del Estado de México y Municipios', url: 'http://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/ley/vig/leyvig016.pdf' },
          { titulo: 'Ley de Transparencia y Acceso a la Información Pública del Estado de México y Municipios.', url: 'http://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/ley/vig/leyvig233.pdf' },
          { titulo: 'Ley del Sistema Anticorrupción del Estado de México y Municipios.', url: 'http://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/ley/vig/leyvig240.pdf' },
          { titulo: 'Ley del Trabajo de los Servidores Públicos del Estado y Municipios.', url: 'http://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/ley/vig/leyvig083.pdf' },
          { titulo: 'Ley Orgánica de la Administración Pública del Estado de México.', url: 'http://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/ley/vig/leyvig017.pdf' },
          { titulo: 'Ley Orgánica del Poder Legislativo del Estado Libre y Soberano de México.', url: 'http://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/ley/vig/leyvig021.pdf' },
          { titulo: 'Ley de Ingresos del Estado de México para el ejercicio fiscal 2025.', url: 'https://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/ley/vig/leyvig284.pdf' },
        ],
      },
    ],
  },
  {
    titulo: 'Códigos',
    grupos: [
      {
        documentos: [
          { titulo: 'Código Administrativo del Estado de México.', url: 'http://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/cod/vig/codvig008.pdf' },
          { titulo: 'Código Financiero del Estado de México y Municipios.', url: 'http://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/cod/vig/codvig007.pdf' },
          { titulo: 'Código de Procedimientos Administrativos del Estado de México.', url: 'http://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/cod/vig/codvig002.pdf' },
          { titulo: 'Código de Ética y Conducta del Poder Legislativo del Estado de México.', url: 'https://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/gct/2019/dic191.pdf' },
        ],
      },
    ],
  },
  {
    titulo: 'Reglamentos',
    grupos: [
      {
        documentos: [
          { titulo: 'Reglamento de la Ley de Contratación Pública del Estado de México y Municipios.', url: 'http://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/rgl/vig/rglvig106.pdf' },
          { titulo: 'Reglamento de la Ley de Planeación del Estado de México y Municipios.', url: 'https://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/rglvig044.pdf' },
          { titulo: 'Reglamento de la Ley de Prestación de Servicios para la Atención, Cuidado y Desarrollo Integral Infantil en el Estado de México.', url: 'http://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/rgl/vig/rglvig587.pdf' },
          { titulo: 'Reglamento de Salud del Estado de México.', url: 'http://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/rgl/vig/rglvig070.pdf' },
          { titulo: 'Reglamento del Libro Décimo Segundo del Código Administrativo del Estado de México.', url: 'http://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/rgl/vig/rglvig104.pdf' },
          { titulo: 'Reglamento del Poder Legislativo del Estado Libre y Soberano de México.', url: 'http://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/rgl/vig/rglvig111.pdf' },
          { titulo: 'Reglamento de las Condiciones Generales de Trabajo del Poder Legislativo del Estado de México.', url: 'docs/ley/Reglamento%20de%20las%20CGTPL%202023%20con%20acuerdo.pdf' },
          { titulo: 'Reglamento Interno de la Secretaría de Administración y Finanzas del Poder Legislativo del Estado de México.', url: 'https://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/rgl/vig/rglvig762.pdf' },
        ],
      },
    ],
  },
  {
    titulo: 'Normas',
    grupos: [
      {
        documentos: [
          { titulo: 'Proyecto de Norma Mexicana PROY-NMX-F-605-NORMEX-2018, Alimentos-Manejo Higiénico en el Servicio de Alimentos preparados para la Obtención del Distintivo "H".', url: 'http://dof.gob.mx/nota_detalle.php?codigo=5534421&fecha=10/08/2018', tipo: 'Enlace' },
          { titulo: 'Norma Oficial Mexicana NOM-168-SSA1-1998, Del expediente clínico.', url: 'http://www.salud.gob.mx/unidades/cdi/nom/168ssa18.html', tipo: 'Enlace' },
          { titulo: 'Norma Oficial Mexicana NOM-004-SSA3-2012, Del expediente clínico.', url: 'https://www.farmacopea.org.mx/Repositorio/LegislacionFiles/NOM-004-SSA3-2012_15oct12.pdf' },
          { titulo: 'Norma Oficial Mexicana NOM-031-SSA2-1999, Para la atención a la salud del niño.', url: 'http://www.salud.gob.mx/unidades/cdi/nom/031ssa29.html', tipo: 'Enlace' },
          { titulo: 'Norma Oficial Mexicana NOM-031-SSA3-2012, Asistencia social. Prestación de servicios de asistencia social a adultos y adultos mayores en situación de riesgo y vulnerabilidad.', url: 'https://www.gob.mx/cms/uploads/attachment/file/35896/NOM-031-SSA3-2012.pdf' },
          { titulo: 'No0rma Oficial Mexicana NOM-161-SEMARNAT-2011, Que establece los criterios para clasificar a los Residuos de Manejo Especial y determinar cuáles están sujetos a Plan de Manejo; el listado de los mismos, el procedimiento para la inclusión o exclusión a dicho listado; así como los elementos y procedimientos para la formulación de los planes de manejo.', url: 'http://www.dof.gob.mx/nota_detalle.php?codigo=5286505&fecha=01/02/2013', tipo: 'Enlace' },
          { titulo: 'Norma Oficial Mexicana NOM-251-SSA1-2009, “Prácticas de higiene para el proceso de alimentos, bebidas o suplementos alimenticios”.', url: 'http://www.dof.gob.mx/normasOficiales/3980/salud/salud.htm', tipo: 'Enlace' },
          { titulo: 'Acuerdo por el que el Secretario de la Contraloría del Gobierno del Estado de México, expide los lineamientos para el registro de Empresas y/o Personas Físicas Objetadas y Sancionadas y el registro del Procedimiento Administrativo Sancionador.', url: 'http://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/gct/2016/mar081.PDF' },
          { titulo: 'Normas Administrativas del Poder Legislativo del Estado de México.', url: 'https://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/gct/2026/abril/abr091/abr091a.pdf' },
          { titulo: 'Normas de Acceso, Operación y Permanencia del Jardín de Niños Poder Legislativo.', url: 'http://administracionyfinanzasplem.gob.mx/docs/norma/Normas%20de%20Acceso,%20Operación%20y%20Permanencia%20del%20Jardín%20de%20Niños%20Poder%20Legislativo.pdf' },
          { titulo: 'Normas de Seguridad y Vigilancia del Poder Legislativo.', url: 'http://administracionyfinanzasplem.gob.mx/docs/norma/NORMAS%20DE%20SEGURIDAD%20Y%20VIGILANCIA%20DEL%20PODER%20LEGISLATIVO%20.pdf' },
        ],
      },
    ],
  },
  {
    titulo: 'Manuales Administrativos',
    grupos: [
      {
        documentos: [
          { titulo: 'Manual General de Organización de la Secretaría de Administración y Finanzas.', url: 'docs/ley/MGO%20Secretaría%20de%20Administración%20y%20Finanzas%20del%20Poder%20Legislativo.pdf' },
          { titulo: 'Manual de Integración, Funcionamiento y Operación del Comité de Adquisiciones y Servicios del Poder Legislativo del Estado Libre y Soberano de México.', url: 'https://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/gct/2014/nov122.PDF' },
          { titulo: 'Manual de Integración, Funcionamiento y Operación del Comité de Arrendamientos, Adquisiciones de Inmuebles y Enajenaciones del Poder Legislativo del Estado Libre y Soberano de México.', url: 'http://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/gct/2015/mar041.PDF' },
          { titulo: 'Manual de Integración, Funcionamiento y Operación del Comité Interno de Obra del Poder Legislativo del Estado Libre y Soberano de México.', url: 'http://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/gct/2015/mar041.PDF' },
          { titulo: 'Manual de Normas y Políticas para el Gasto Público del Gobierno del Estado de México.', url: 'https://normatecainterna.edugem.gob.mx/verdocumento.action?IDOCUMENTO=MANU_033.PDF', tipo: 'Enlace' },
          { titulo: 'Manual Único de Contabilidad Gubernamental para los Entes Públicos del Gobierno y Municipios del Estado de México 2025', url: 'https://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/gct/2025/ene102.pdf' },
          { titulo: 'Manual de Integración, Funcionamiento y Operación del Comité de Bienes Muebles e Inmuebles del Poder Legislativo del Estado de México.', url: 'https://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/gct/2025/enero/ene161/ene161b.pdf' },
          { titulo: 'Guía técnica para la elaboración de Manuales de Procedimientos.', url: 'http://administracionyfinanzasplem.gob.mx/uinfosec/DirRaiz/Public/Guía%20técnica%20para%20la%20elaboración%20de%20manuales%20de%20procedimientos%202025.pdf' },
          { titulo: 'Guía técnica para la elaboración de Manuales de Organización.', url: 'http://administracionyfinanzasplem.gob.mx/uinfosec/DirRaiz/Public/SDvD63av_Gu%C3%ADa_T%C3%A9cnica_para_la_Elaboraci%C3%B3n_de_Man_Gral_de_Org.pdf' },
          { titulo: 'Manual de Integración, Funciones y Funcionamiento del Comité de Depuración de Saldos de Cuentas Contables del Poder Legislativo del Estado de México.', url: 'https://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/gct/2025/noviembre/nov121/nov121a.pdf' },
        ],
      },
    ],
  },
  {
    titulo: 'Políticas',
    grupos: [
      {
        documentos: [
          { titulo: 'Políticas para la Integración, Elaboración y Ejecución del Programa Anual de Adquisiciones y Servicios y Programa Anual de Arrendamientos, Adquisición de Inmuebles y Enajenaciones del Poder Legislativo del Estado de México.', url: 'http://administracionyfinanzasplem.gob.mx/SERVICIOS/2025/marco/Políticas%20para%20la%20Integración%20y%20Elaboración%20del%20%20Programa%20Anual%20de%20Adquisiciones%20y%20Servicios%20y%20Arrendamientos%202025.pdf' },
          { titulo: 'Políticas para la elaboración del estudio de mercado en materia de adquisiciones y servicios.', url: 'http://administracionyfinanzasplem.gob.mx/SERVICIOS/2025/marco/Politicas%20para%20la%20Integración%20y%20Elaboracion%20del%20Estudio%20del%20Mercado%202025.pdf' },
          { titulo: 'Políticas para la contratación de servicios profesionales.', url: 'http://administracionyfinanzasplem.gob.mx/SERVICIOS/2025/marco/POLITICASPARALACONTRATACIONDESERVICIOSPROFESIONALES2025.pdf' },
          { titulo: 'Acciones de mejora del Comité de Adquisiciones y Servicios de la Secretaría de Administración y Finanzas para revisión, análisis y evaluación de propuestas en procedimientos de licitación pública, invitación restringida y adjudicación directa del Poder Legislativo del Estado de México', url: 'https://administracionyfinanzasplem.gob.mx/SERVICIOS/2026/marco/Acciones%20de%20Mejora%20CAS.pdf' },
        ],
      },
    ],
  },
];
