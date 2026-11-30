import { PestanaDocumentos } from '../models/portal';

/** Indicadores y Matrices de Indicadores de Resultados (MIR). Cada documento es un PDF que se abre en pestaña nueva, salvo que indique otro `tipo`. */
export const INDICADORES: PestanaDocumentos[] = [
  {
    titulo: 'Árbol de Problemas y Objetivos',
    grupos: [
      {
        documentos: [
          { titulo: 'Árbol de objetivos de Contraloría', url: '/docs/UIPPE/2017/ind/ARBOL%20DE%20OBJETIVOS%20CONTRALORIA.pdf' },
          { titulo: 'Árbol de objetivos OSFEM', url: '/docs/UIPPE/2017/ind/ARBOL%20DE%20OBJETIVOS%20OSFEM.pdf' },
          { titulo: 'Árbol de problemas de Contraloría', url: '/docs/UIPPE/2017/ind/ARBOL%20DE%20PROBLEMAS%20%20CONTRALORIA%20I.pdf' },
          { titulo: 'Árbol de problemas OSFEM', url: '/docs/UIPPE/2017/ind/ARBOL%20DE%20PROBLEMAS%20OSFEM.pdf' },
        ],
      },
    ],
  },
  {
    titulo: 'Indicadores 2017',
    grupos: [
      {
        titulo: 'Primer trimestre Contraloría',
        documentos: [
          { titulo: 'Reporte Primer trimestre Contraloría 1', url: '/docs/UIPPE/2017/ind/reporte%20primer%20trim%20cont%201.pdf' },
          { titulo: 'Reporte Primer trimestre Contraloría 2', url: '/docs/UIPPE/2017/ind/reporte%20primer%20trim%20cont%202.pdf' },
          { titulo: 'Reporte Primer trimestre Contraloría 3', url: '/docs/UIPPE/2017/ind/reporte%20primer%20trim%20cont%203.pdf' },
          { titulo: 'Reporte Primer trimestre Contraloría 4', url: '/docs/UIPPE/2017/ind/reporte%20primer%20trim%20cont%204.pdf' },
        ],
      },
      {
        titulo: 'Primer trimestre OSFEM',
        documentos: [
          { titulo: 'Reporte Primer trimestre OSFEM 1', url: '/docs/UIPPE/2017/ind/reporte%20primer%20trim%20osfem%201.pdf' },
          { titulo: 'Reporte Primer trimestre OSFEM 2', url: '/docs/UIPPE/2017/ind/reporte%20primer%20trim%20osfem%202.pdf' },
          { titulo: 'Reporte Primer trimestre OSFEM 3', url: '/docs/UIPPE/2017/ind/reporte%20primer%20trim%20osfem%203.pdf' },
          { titulo: 'Reporte Primer trimestre OSFEM 4', url: '/docs/UIPPE/2017/ind/reporte%20primer%20trim%20osfem%204.pdf' },
        ],
      },
      {
        titulo: 'Segundo trimestre Contraloría',
        documentos: [
          { titulo: 'Reporte segundo trimestre Contraloría 1', url: '/docs/UIPPE/2017/ind/Reporte%20segundo%20trim%20cont%201.pdf' },
          { titulo: 'Reporte segundo trimestre Contraloría 2', url: '/docs/UIPPE/2017/ind/Reporte%20segundo%20trim%20cont%202.pdf' },
          { titulo: 'Reporte segundo trimestre Contraloría 3', url: '/docs/UIPPE/2017/ind/Reporte%20segundo%20trim%20cont%203.pdf' },
          { titulo: 'Reporte segundo trimestre Contraloría 4', url: '/docs/UIPPE/2017/ind/Reporte%20segundo%20trim%20cont%204.pdf' },
        ],
      },
      {
        titulo: 'Segundo trimestre OSFEM',
        documentos: [
          { titulo: 'Reporte segundo trimestre OSFEM 1', url: '/docs/UIPPE/2017/ind/Reporte%20segundo%20trim%20osfem%201.pdf' },
          { titulo: 'Reporte segundo trimestre OSFEM 2', url: '/docs/UIPPE/2017/ind/Reporte%20segundo%20trim%20osfem%202.pdf' },
          { titulo: 'Reporte segundo trimestre OSFEM 3', url: '/docs/UIPPE/2017/ind/Reporte%20segundo%20trim%20osfem%203.pdf' },
          { titulo: 'Reporte segundo trimestre OSFEM 4', url: '/docs/UIPPE/2017/ind/Reporte%20segundo%20trim%20osfem%204.pdf' },
        ],
      },
      {
        titulo: 'Tercer trimestre Contraloría',
        documentos: [
          { titulo: 'Reporte tercer trimestre Contraloría 1', url: '/docs/UIPPE/2017/ind/Reporte%20tercer%20trim%20CONT%201.pdf' },
          { titulo: 'Reporte tercer trimestre Contraloría 2', url: '/docs/UIPPE/2017/ind/Reporte%20tercer%20trim%20CONT%202.pdf' },
          { titulo: 'Reporte tercer trimestre Contraloría 3', url: '/docs/UIPPE/2017/ind/Reporte%20tercer%20trim%20CONT%203.pdf' },
          { titulo: 'Reporte tercer trimestre Contraloría 4', url: '/docs/UIPPE/2017/ind/Reporte%20tercer%20trim%20CONT%204.pdf' },
        ],
      },
      {
        titulo: 'Tercer trimestre OSFEM',
        documentos: [
          { titulo: 'Reporte tercer trimestre OSFEM 1', url: '/docs/UIPPE/2017/ind/Reporte%20tercer%20trim%20OSFEM%201.pdf' },
          { titulo: 'Reporte tercer trimestre OSFEM 2', url: '/docs/UIPPE/2017/ind/Reporte%20tercer%20trim%20OSFEM%202.pdf' },
          { titulo: 'Reporte tercer trimestre OSFEM 3', url: '/docs/UIPPE/2017/ind/Reporte%20tercer%20trim%20OSFEM%203.pdf' },
          { titulo: 'Reporte tercer trimestre OSFEM 4', url: '/docs/UIPPE/2017/ind/Reporte%20tercer%20trim%20OSFEM%204.pdf' },
        ],
      },
      {
        titulo: 'Cuarto trimestre Contraloría',
        documentos: [
          { titulo: 'Reporte cuarto trimestre Contraloría 1', url: '/docs/UIPPE/2017/ind/FicTecIdr%20CONT1.pdf' },
          { titulo: 'Reporte cuarto trimestre Contraloría 2', url: '/docs/UIPPE/2017/ind/FicTecIdr%20CONT%202.pdf' },
          { titulo: 'Reporte cuarto trimestre Contraloría 3', url: '/docs/UIPPE/2017/ind/FicTecIdr%20CONT%203.pdf' },
          { titulo: 'Reporte cuarto trimestre Contraloría 4', url: '/docs/UIPPE/2017/ind/FicTecIdr%20CONT%204.pdf' },
        ],
      },
      {
        titulo: 'Cuarto trimestre OSFEM',
        documentos: [
          { titulo: 'Reporte cuarto trimestre OSFEM 1', url: '/docs/UIPPE/2017/ind/FicTecIdr%20OSF%201.pdf' },
          { titulo: 'Reporte cuarto trimestre OSFEM 2', url: '/docs/UIPPE/2017/ind/FicTecIdr%20OSF%202.pdf' },
          { titulo: 'Reporte cuarto trimestre OSFEM 3', url: '/docs/UIPPE/2017/ind/FicTecIdr%20OSF%203.pdf' },
          { titulo: 'Reporte cuarto trimestre OSFEM 4', url: '/docs/UIPPE/2017/ind/FicTecIdr%20OSF%204.pdf' },
        ],
      },
    ],
  },
  {
    titulo: 'Indicadores 2018',
    grupos: [
      {
        titulo: 'Primer trimestre Contraloría',
        documentos: [
          { titulo: 'Reporte Primer trimestre Contraloría 1', url: 'docs/UIPPE/2018/ind/CONTRALORIA%201%20prim%20trim%202018.pdf' },
          { titulo: 'Reporte Primer trimestre Contraloría 2', url: 'docs/UIPPE/2018/ind/CONTRALORIA%202%20prim%20trim%202018.pdf' },
          { titulo: 'Reporte Primer trimestre Contraloría 3', url: 'docs/UIPPE/2018/ind/CONTRALORIA%203%20prim%20trim%202018.pdf' },
          { titulo: 'Reporte Primer trimestre Contraloría 4', url: 'docs/UIPPE/2018/ind/CONTRALORIA%204%20prim%20trim%202018.pdf' },
        ],
      },
      {
        titulo: 'Primer trimestre OSFEM',
        documentos: [
          { titulo: 'Reporte Primer trimestre OSFEM 1', url: 'docs/UIPPE/2018/ind/OSFEM%201%20prim%20trim%202018.pdf' },
          { titulo: 'Reporte Primer trimestre OSFEM 2', url: 'docs/UIPPE/2018/ind/OSFEM%202%20prim%20trim%202018.pdf' },
          { titulo: 'Reporte Primer trimestre OSFEM 3', url: 'docs/UIPPE/2018/ind/OSFEM%203%20prim%20trim%202018.pdf' },
          { titulo: 'Reporte Primer trimestre OSFEM 4', url: 'docs/UIPPE/2018/ind/OSFEM%204%20prim%20trim%202018.pdf' },
        ],
      },
      {
        titulo: 'Segundo trimestre Contraloría',
        documentos: [
          { titulo: 'Reporte segundo trimestre Contraloría 1', url: 'docs/UIPPE/2018/ind/CONTRALORIA%201%20segundo%20trim%202018.pdf' },
          { titulo: 'Reporte segundo trimestre Contraloría 2', url: 'docs/UIPPE/2018/ind/CONTRALORIA%202%20segundo%20trim%202018.pdf' },
          { titulo: 'Reporte segundo trimestre Contraloría 3', url: 'docs/UIPPE/2018/ind/CONTRALORIA%203%20segundo%20trim%202018.pdf' },
          { titulo: 'Reporte segundo trimestre Contraloría 4', url: 'docs/UIPPE/2018/ind/CONTRALORIA%204%20segundo%20trim%202018.pdf' },
        ],
      },
      {
        titulo: 'Segundo trimestre OSFEM',
        documentos: [
          { titulo: 'Reporte segundo trimestre OSFEM 1', url: 'docs/UIPPE/2018/ind/OSFEM%201%20segundo%20trim%202018.pdf' },
          { titulo: 'Reporte segundo trimestre OSFEM 2', url: 'docs/UIPPE/2018/ind/OSFEM%202%20segundo%20trim%202018.pdf' },
          { titulo: 'Reporte segundo trimestre OSFEM 3', url: 'docs/UIPPE/2018/ind/OSFEM%203%20segundo%20trim%202018.pdf' },
          { titulo: 'Reporte segundo trimestre OSFEM 4', url: 'docs/UIPPE/2018/ind/OSFEM%204%20segundo%20trim%202018.pdf' },
        ],
      },
      {
        titulo: 'Tercer trimestre Contraloría',
        documentos: [
          { titulo: 'Reporte tercer trimestre Contraloría 1', url: 'docs/UIPPE/2018/ind/CONTRALORiA%201%20tercer%20trimestre%202018.pdf' },
          { titulo: 'Reporte tercer trimestre Contraloría 2', url: 'docs/UIPPE/2018/ind/CONTRALORiA%202%20tercer%20trimestre%202018.pdf' },
          { titulo: 'Reporte tercer trimestre Contraloría 3', url: 'docs/UIPPE/2018/ind/CONTRALORiA%203%20tercer%20trimestre%202018.pdf' },
          { titulo: 'Reporte tercer trimestre Contraloría 4', url: 'docs/UIPPE/2018/ind/CONTRALORiA%204%20tercer%20trimestre%202018.pdf' },
        ],
      },
      {
        titulo: 'Tercer trimestre OSFEM',
        documentos: [
          { titulo: 'Reporte tercer trimestre OSFEM 1', url: 'docs/UIPPE/2018/ind/OSFEM%201%20tercer%20trimestre%202018.pdf' },
          { titulo: 'Reporte tercer trimestre OSFEM 2', url: 'docs/UIPPE/2018/ind/OSFEM%202%20tercer%20trimestre%202018.pdf' },
          { titulo: 'Reporte tercer trimestre OSFEM 3', url: 'docs/UIPPE/2018/ind/OSFEM%203%20tercer%20trimestre%202018.pdf' },
          { titulo: 'Reporte tercer trimestre OSFEM 4', url: 'docs/UIPPE/2018/ind/OSFEM%204%20tercer%20trimestre%202018.pdf' },
        ],
      },
      {
        titulo: 'Cuarto trimestre Contraloría',
        documentos: [
          { titulo: 'Reporte cuarto trimestre Contraloría 1', url: 'docs/UIPPE/2018/ind/Contraloria%201%204to%20trim%202018.pdf' },
          { titulo: 'Reporte cuarto trimestre Contraloría 2', url: 'docs/UIPPE/2018/ind/Contraloria%202%204to%20trim%202018.pdf' },
          { titulo: 'Reporte cuarto trimestre Contraloría 3', url: 'docs/UIPPE/2018/ind/Contraloria%203%204to%20trim%202018.pdf' },
          { titulo: 'Reporte cuarto trimestre Contraloría 4', url: 'docs/UIPPE/2018/ind/Contraloria%204%204to%20trim%202018.pdf' },
        ],
      },
      {
        titulo: 'Cuarto trimestre OSFEM',
        documentos: [
          { titulo: 'Reporte cuarto trimestre OSFEM 1', url: 'docs/UIPPE/2018/ind/OSFEM%201%204to%20trim%202018.pdf' },
          { titulo: 'Reporte cuarto trimestre OSFEM 2', url: 'docs/UIPPE/2018/ind/OSFEM%202%204to%20trim%202018.pdf' },
          { titulo: 'Reporte cuarto trimestre OSFEM 3', url: 'docs/UIPPE/2018/ind/OSFEM%203%204to%20trim%202018.pdf' },
          { titulo: 'Reporte cuarto trimestre OSFEM 4', url: 'docs/UIPPE/2018/ind/OSFEM%204%204to%20trim%202018.pdf' },
        ],
      },
    ],
  },
  {
    titulo: 'Indicadores 2019',
    grupos: [
      {
        titulo: 'Primer trimestre Contraloría',
        documentos: [
          { titulo: 'Reporte Primer trimestre Contraloría 1', url: 'docs/UIPPE/2019/ind/contraloria_201905161824.pdf' },
        ],
      },
      {
        titulo: 'Primer trimestre OSFEM',
        documentos: [
          { titulo: 'Reporte Primer trimestre OSFEM 1', url: 'docs/UIPPE/2019/ind/osfem_201905161825.pdf' },
        ],
      },
      {
        titulo: 'Segundo trimestre Contraloría',
        documentos: [
          { titulo: 'Reporte segundo trimestre Contraloría 1', url: 'docs/UIPPE/2019/ind/INDICADORES%20CONTRALORIA%202TRIMESTRE_201907151758.pdf' },
        ],
      },
      {
        titulo: 'Segundo trimestre OSFEM',
        documentos: [
          { titulo: 'Reporte segundo trimestre OSFEM 1', url: 'docs/UIPPE/2019/ind/INDICADORES%20OSFEM%202TRIMESTRE_201907151756.pdf' },
        ],
      },
      {
        titulo: 'Tercer trimestre Contraloría',
        documentos: [
          { titulo: 'Reporte tercer trimestre Contraloría 1', url: 'docs/UIPPE/2019/ind/FicTec%20Contraloria.pdf' },
          { titulo: 'Reporte tercer trimestre Contraloría 2', url: 'docs/UIPPE/2019/ind/FicTec%20Contraloria%202.pdf' },
          { titulo: 'Reporte tercer trimestre Contraloría 3', url: 'docs/UIPPE/2019/ind/FicTec%20Contraloria%203.pdf' },
          { titulo: 'Reporte tercer trimestre Contraloría 4', url: 'docs/UIPPE/2019/ind/FicTec%20Contraloria%204.pdf' },
        ],
      },
      {
        titulo: 'Tercer trimestre OSFEM',
        documentos: [
          { titulo: 'Reporte tercer trimestre OSFEM 1', url: 'docs/UIPPE/2019/ind/FicTec%20OSFEM%201.pdf' },
          { titulo: 'Reporte tercer trimestre OSFEM 2', url: 'docs/UIPPE/2019/ind/FicTec%20OSFEM%202.pdf' },
          { titulo: 'Reporte tercer trimestre OSFEM 3', url: 'docs/UIPPE/2019/ind/FicTec%20OSFEM%203.pdf' },
          { titulo: 'Reporte tercer trimestre OSFEM 4', url: 'docs/UIPPE/2019/ind/FicTec%20OSFEM%204.pdf' },
          { titulo: 'Reporte tercer trimestre OSFEM 5', url: 'docs/UIPPE/2019/ind/FicTec%20OSFEM%205.pdf' },
          { titulo: 'Reporte tercer trimestre OSFEM 6', url: 'docs/UIPPE/2019/ind/FicTec%20OSFEM%206.pdf' },
          { titulo: 'Reporte tercer trimestre OSFEM 7', url: 'docs/UIPPE/2019/ind/FicTec%20OSFEM%207.pdf' },
          { titulo: 'Reporte tercer trimestre OSFEM 8', url: 'docs/UIPPE/2019/ind/FicTec%20OSFEM%208.pdf' },
          { titulo: 'Reporte tercer trimestre OSFEM 9', url: 'docs/UIPPE/2019/ind/FicTec%20OSFEM%209.pdf' },
          { titulo: 'Reporte tercer trimestre OSFEM 10', url: 'docs/UIPPE/2019/ind/FicTec%20OSFEM%2010.pdf' },
          { titulo: 'Reporte tercer trimestre OSFEM 11', url: 'docs/UIPPE/2019/ind/FicTec%20OSFEM%2011.pdf' },
        ],
      },
      {
        titulo: 'Cuarto trimestre Contraloría',
        documentos: [
          { titulo: 'Reporte cuarto trimestre Contraloría 1', url: 'docs/UIPPE/2019/ind/cuartotrim/FicTec%20Contraloria.pdf' },
          { titulo: 'Reporte cuarto trimestre Contraloría 2', url: 'docs/UIPPE/2019/ind/cuartotrim/FicTec%20Contraloria%202.pdf' },
          { titulo: 'Reporte cuarto trimestre Contraloría 3', url: 'docs/UIPPE/2019/ind/cuartotrim/FicTec%20Contraloria%203.pdf' },
          { titulo: 'Reporte cuarto trimestre Contraloría 4', url: 'docs/UIPPE/2019/ind/cuartotrim/FicTec%20Contraloria%204.pdf' },
        ],
      },
      {
        titulo: 'Cuarto trimestre OSFEM',
        documentos: [
          { titulo: 'Reporte cuarto trimestre OSFEM 1', url: 'docs/UIPPE/2019/ind/cuartotrim/FicTec%20OSFEM%201.pdf' },
          { titulo: 'Reporte cuarto trimestre OSFEM 2', url: 'docs/UIPPE/2019/ind/cuartotrim/FicTec%20OSFEM%202.pdf' },
          { titulo: 'Reporte cuarto trimestre OSFEM 3', url: 'docs/UIPPE/2019/ind/cuartotrim/FicTec%20OSFEM%203.pdf' },
          { titulo: 'Reporte cuarto trimestre OSFEM 4', url: 'docs/UIPPE/2019/ind/cuartotrim/FicTec%20OSFEM%204.pdf' },
          { titulo: 'Reporte cuarto trimestre OSFEM 5', url: 'docs/UIPPE/2019/ind/cuartotrim/FicTec%20OSFEM%205.pdf' },
          { titulo: 'Reporte cuarto trimestre OSFEM 6', url: 'docs/UIPPE/2019/ind/cuartotrim/FicTec%20OSFEM%206.pdf' },
          { titulo: 'Reporte cuarto trimestre OSFEM 7', url: 'docs/UIPPE/2019/ind/cuartotrim/FicTec%20OSFEM%207.pdf' },
          { titulo: 'Reporte cuarto trimestre OSFEM 8', url: 'docs/UIPPE/2019/ind/cuartotrim/FicTec%20OSFEM%208.pdf' },
          { titulo: 'Reporte cuarto trimestre OSFEM 9', url: 'docs/UIPPE/2019/ind/cuartotrim/FicTec%20OSFEM%209.pdf' },
          { titulo: 'Reporte cuarto trimestre OSFEM 10', url: 'docs/UIPPE/2019/ind/cuartotrim/FicTec%20OSFEM%2010.pdf' },
          { titulo: 'Reporte cuarto trimestre OSFEM 11', url: 'docs/UIPPE/2019/ind/cuartotrim/FicTec%20OSFEM%2011.pdf' },
        ],
      },
    ],
  },
  {
    titulo: 'MIR',
    grupos: [
      {
        titulo: 'Matriz de Indicadores de Resultados',
        documentos: [
          { titulo: 'Contraloría', url: 'docs/UIPPE/mir/MATRIZ%20DE%20INDICADORES%20CONTRALORIA.pdf' },
          { titulo: 'OSFEM', url: 'docs/UIPPE/mir/MATRIZ%20DE%20INDICADORES%20OSFEM.pdf' },
        ],
      },
    ],
  },
  {
    titulo: 'MIR 2019',
    grupos: [
      {
        titulo: 'Matriz de Indicadores de Resultados 2019',
        documentos: [
          { titulo: 'Contraloría', tipo: 'Sin enlace' },
          { titulo: 'OSFEM', url: 'docs/UIPPE/mir/2019/MIR%20OSFEM.pdf' },
        ],
      },
    ],
  },
  {
    titulo: 'MIR 2020',
    grupos: [
      {
        titulo: 'Matriz de Indicadores de Resultados 2020',
        documentos: [
          { titulo: 'Contraloría', url: 'docs/UIPPE/mir/2020/MIR%20Contraloria.pdf' },
          { titulo: 'OSFEM', url: 'docs/UIPPE/mir/2020/MIR%20osfem.pdf' },
        ],
      },
    ],
  },
  {
    titulo: 'Indicadores 2020',
    grupos: [
      {
        titulo: 'OSFEM',
        documentos: [
          { titulo: 'Primer Trimestre', url: 'docs/UIPPE/2020/ind/Osfem/1er%20trimestre/Reporte%20de%20Indicadores%20OSFEM%20trimestre1.pdf' },
          { titulo: 'Segundo Trimestre', url: 'docs/UIPPE/2020/ind/Osfem/2do%20trimestre/Reporte%20de%20Indicadores%20Osfem%20%20trimestre2.pdf' },
          { titulo: 'Tercer Trimestre', url: 'docs/UIPPE/2020/ind/Osfem/3er%20trimestre/INDICADORES%20OSFEM.pdf' },
          { titulo: 'Cuarto Trimestre', url: 'docs/UIPPE/2020/ind/Osfem/4o%20trimestre/Indicadores_Osfem_4T.pdf' },
        ],
      },
      {
        titulo: 'Contraloría',
        documentos: [
          { titulo: 'Primer Trimestre', url: 'docs/UIPPE/2020/ind/Contraloria/1er%20trimestre/Reporte%20de%20Indicadores%20Contraloria%20trimestre1.pdf' },
          { titulo: 'Segundo Trimestre', url: 'docs/UIPPE/2020/ind/Contraloria/2do%20trimestre/Reporte%20de%20Indicadores%20Contraloria%20trimestre2.pdf' },
          { titulo: 'Tercer Trimestre', url: 'docs/UIPPE/2020/ind/Contraloria/3er%20trimestre/Indicadores%20CONTRALORIA.pdf' },
          { titulo: 'Cuarto Trimestre', url: 'docs/UIPPE/2020/ind/Contraloria/4o%20trimestre/Indicadores_Contraloria_4T.pdf' },
        ],
      },
    ],
  },
  {
    titulo: 'MIR 2021',
    grupos: [
      {
        titulo: 'Matriz de Indicadores de Resultados 2021',
        documentos: [
          { titulo: 'OSFEM', url: 'docs/UIPPE/2021/mir/MIR_osfem.pdf' },
        ],
      },
    ],
  },
  {
    titulo: 'Indicadores 2021',
    grupos: [
      {
        titulo: 'OSFEM',
        documentos: [
          { titulo: 'Primer Trimestre', url: 'docs/UIPPE/2021/ind/primer_trimestre_osfem.pdf' },
          { titulo: 'Segundo Trimestre', url: 'docs/UIPPE/2021/ind/segundo_trimestre_osfem.pdf' },
          { titulo: 'Tercer Trimestre', url: 'docs/UIPPE/2021/ind/tercer_trimestre_osfem.pdf' },
          { titulo: 'Cuarto Trimestre', url: 'docs/UIPPE/2021/ind/cuarto_trimestre_osfem.pdf' },
        ],
      },
      {
        titulo: 'Contraloría',
        documentos: [
          { titulo: 'Primer Trimestre', url: 'docs/UIPPE/2021/ind/primer_trimestre_contra.pdf' },
          { titulo: 'Segundo Trimestre', url: 'docs/UIPPE/2021/ind/segundo_trimestre_contra.pdf' },
          { titulo: 'Tercer Trimestre', url: 'docs/UIPPE/2021/ind/tercer_trimestre_contra.pdf' },
          { titulo: 'Cuarto Trimestre', url: 'docs/UIPPE/2021/ind/cuarto_trimestre_contra.pdf' },
        ],
      },
      {
        titulo: 'Legislatura',
        documentos: [
          { titulo: 'Primer Trimestre', url: 'docs/UIPPE/2021/ind/primer_trimestre_legis.pdf' },
          { titulo: 'Segundo Trimestre', url: 'docs/UIPPE/2021/ind/segundo_trimestre_legis.pdf' },
          { titulo: 'Tercer Trimestre', url: 'docs/UIPPE/2021/ind/tercer_trimestre_legis.pdf' },
          { titulo: 'Cuarto Trimestre', url: 'docs/UIPPE/2021/ind/cuarto_trimestre_legis.pdf' },
        ],
      },
    ],
  },
  {
    titulo: 'MIR 2022',
    grupos: [
      {
        titulo: 'Matriz de Indicadores de Resultados 2022',
        documentos: [
          { titulo: 'OSFEM', url: 'docs/UIPPE/2022/mir/osfem_mir_2022.pdf' },
        ],
      },
    ],
  },
  {
    titulo: 'Indicadores 2022',
    grupos: [
      {
        titulo: 'OSFEM',
        documentos: [
          { titulo: 'Primer Trimestre', url: 'docs/UIPPE/2022/ind/primer_trim_OSFEM_2022.pdf' },
          { titulo: 'Segundo Trimestre', url: 'docs/UIPPE/2022/ind/segundo_trim_OSFEM_2022.pdf' },
          { titulo: 'Tercer Trimestre', url: 'docs/UIPPE/2022/ind/OSFEM_3erTrim.pdf' },
          { titulo: 'Cuarto Trimestre', url: 'docs/UIPPE/2022/ind/Osfem_4trim.pdf' },
        ],
      },
      {
        titulo: 'Contraloría',
        documentos: [
          { titulo: 'Primer Trimestre', url: 'docs/UIPPE/2022/ind/primer_trim_Contraloria_2022.pdf' },
          { titulo: 'Segundo Trimestre', url: 'docs/UIPPE/2022/ind/segundo_trim_Contraloria_2022.pdf' },
          { titulo: 'Tercer Trimestre', url: 'docs/UIPPE/2022/ind/CONTRALORIA_3erTrim.pdf' },
          { titulo: 'Cuarto Trimestre', url: 'docs/UIPPE/2022/ind/contraloria_4trim.pdf' },
        ],
      },
      {
        titulo: 'Legislatura',
        documentos: [
          { titulo: 'Primer Trimestre', url: 'docs/UIPPE/2022/ind/primer_trim_Legislatura_2022.pdf' },
        ],
      },
    ],
  },
  {
    titulo: 'MIR 2023',
    grupos: [
      {
        titulo: 'Matriz de Indicadores de Resultados 2023',
        documentos: [
          { titulo: 'OSFEM', url: 'docs/UIPPE/2023/mir/Pbr-03a.pdf' },
        ],
      },
    ],
  },
  {
    titulo: 'Indicadores 2023',
    grupos: [
      {
        titulo: 'OSFEM',
        documentos: [
          { titulo: 'Primer Trimestre', url: 'docs/UIPPE/2023/ind/INDICADORES_OSFEM.pdf' },
          { titulo: 'Segundo Trimestre', url: 'docs/UIPPE/2023/ind/INDICADORES_OSFEM2TRIM.pdf' },
          { titulo: 'Tercer Trimestre', url: 'docs/UIPPE/2023/ind/INDICADORES_OSFEM3TRIM.pdf' },
          { titulo: 'Cuarto Trimestre', url: 'docs/UIPPE/2023/ind/INDICADORES_OSFEM4TRIM.pdf' },
        ],
      },
    ],
  },
  {
    titulo: 'MIR 2024',
    grupos: [
      {
        titulo: 'Matriz de Indicadores de Resultados 2024',
        documentos: [
          { titulo: 'OSFEM', url: 'docs/UIPPE/mir/2024/MIR_2024_OSF.pdf' },
        ],
      },
    ],
  },
  {
    titulo: 'Indicadores 2024',
    grupos: [
      {
        titulo: 'OSFEM',
        documentos: [
          { titulo: 'Primer Trimestre', url: 'docs/UIPPE/2024/ind/Indicadores%20OSFEM.pdf' },
          { titulo: 'Segundo Trimestre', url: 'docs/UIPPE/2024/ind/Indicadores%20OSFEM%202.pdf' },
          { titulo: 'Tercer Trimestre', url: 'docs/UIPPE/2024/ind/Indicadores%20OSFEM%203.pdf' },
          { titulo: 'Cuarto Trimestre', url: 'docs/UIPPE/2024/ind/INDICADORES_OSFEM4TRIM.pdf' },
        ],
      },
    ],
  },
  {
    titulo: 'MIR 2025',
    grupos: [
      {
        titulo: 'Matriz de Indicadores de Resultados 2025',
        documentos: [
          { titulo: 'OSFEM', url: 'docs/UIPPE/2025/mir/Pbr-03a.pdf' },
        ],
      },
    ],
  },
  {
    titulo: 'Indicadores 2025',
    grupos: [
      {
        titulo: 'OSFEM',
        documentos: [
          { titulo: 'Primer Trimestre', url: 'docs/UIPPE/2025/ind/Indicadores%20Primer%20Trimestre.pdf' },
          { titulo: 'Segundo Trimestre', url: 'docs/UIPPE/2025/ind/Indicadores%20Segundo%20Trimestre.pdf' },
          { titulo: 'Tercer Trimestre', url: 'docs/UIPPE/2025/ind/Indicadores%20tercer%20trimestre.pdf' },
          { titulo: 'Cuarto Trimestre', url: 'docs/UIPPE/2025/ind/indicadores%20cuarto%20trimestre.pdf' },
        ],
      },
    ],
  },
  {
    titulo: 'MIR 2026',
    grupos: [
      {
        titulo: 'Matriz de Indicadores de Resultados 2026',
        documentos: [
          { titulo: 'OSFEM', url: 'docs/UIPPE/2026/mir/Pbr-03a%20OSFEM.pdf' },
        ],
      },
    ],
  },
  {
    titulo: 'Indicadores 2026',
    grupos: [
      {
        titulo: 'OSFEM',
        documentos: [
          { titulo: 'Primer Trimestre', url: 'docs/UIPPE/2026/ind/Osfem%201er.pdf' },
          { titulo: 'Segundo Trimestre', url: 'docs/UIPPE/2026/ind/Osfem%202do.pdf' },
          { titulo: 'Tercer Trimestre', url: 'docs/UIPPE/2026/ind/Osfem%203er.pdf' },
        ],
      },
    ],
  },
];
