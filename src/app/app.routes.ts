import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    title: 'Secretaría de Administración y Finanzas',
    loadComponent: () => import('./features/inicio/inicio').then((m) => m.Inicio),
  },
  {
    path: 'antecedentes',
    title: 'Antecedentes · Secretaría de Administración y Finanzas',
    loadComponent: () => import('./features/acercaDe/antecedentes/antecedentes').then((m) => m.Antecedentes),
  },
  {
    path: 'filosofia',
    title: 'Filosofía · Secretaría de Administración y Finanzas',
    loadComponent: () => import('./features/acercaDe/filosofia/filosofia').then((m) => m.Filosofia),
  },
  {
    path: 'funciones',
    title: 'Funciones · Secretaría de Administración y Finanzas',
    loadComponent: () => import('./features/acercaDe/funciones/funciones').then((m) => m.Funciones),
  },
  {
    path: 'directorio',
    title: 'Directorio · Secretaría de Administración y Finanzas',
    loadComponent: () => import('./features/acercaDe/directorio/directorio').then((m) => m.Directorio),
  },
  {
    path: 'unidades-administrativas',
    title: 'Unidades Administrativas · Secretaría de Administración y Finanzas',
    loadComponent: () => import('./features/unidadesAdmin/unidades-admin').then((m) => m.UnidadesAdmin),
  },
  {
    path: 'informacion-presupuestal-y-contable',
    title: 'Información presupuestal y contable · Secretaría de Administración y Finanzas',
    loadComponent: () =>
      import('./features/unidadesAdmin/informePresupuestalContable/informe-presupuestal-contable').then((m) => m.InformePresupuestalContable),
  },
  {
    path: 'articulo-92-fraccion-xxvii-b',
    title: 'Artículo 92 fracción XXVII B · Secretaría de Administración y Finanzas',
    loadComponent: () => import('./features/unidadesAdmin/ece/ece').then((m) => m.Ece),
  },
  {
    path: 'articulo-92-fraccion-xxv-b',
    title: 'Artículo 92 fracción XXV B · Secretaría de Administración y Finanzas',
    loadComponent: () => import('./features/unidadesAdmin/ece2/ece2').then((m) => m.Ece2),
  },
  {
    path: 'cuenta-publica',
    title: 'Cuenta Pública · Secretaría de Administración y Finanzas',
    loadComponent: () => import('./features/unidadesAdmin/cuentaPublica/cuenta-publica').then((m) => m.CuentaPublica),
  },
  {
    path: 'indicadores',
    title: 'Indicadores · Secretaría de Administración y Finanzas',
    loadComponent: () => import('./features/unidadesAdmin/indicadores/indicadores').then((m) => m.Indicadores),
  },
  {
    path: 'ley-de-disciplina-financiera',
    title: 'Ley de Disciplina Financiera · Secretaría de Administración y Finanzas',
    loadComponent: () => import('./features/unidadesAdmin/leyFinanciera/ley-financiera').then((m) => m.LeyFinanciera),
  },
  {
    path: 'programa-anual-de-metas',
    title: 'Programa Anual de Metas · Secretaría de Administración y Finanzas',
    loadComponent: () => import('./features/unidadesAdmin/anualMetas/anual-metas').then((m) => m.AnualMetas),
  },
  {
    path: 'programa-anual-de-evaluacion',
    title: 'Programa Anual de Evaluación · Secretaría de Administración y Finanzas',
    loadComponent: () => import('./features/unidadesAdmin/anualEvaluacion/anual-evaluacion').then((m) => m.AnualEvaluacion),
  },
  {
    path: 'evaluacion-de-diseno',
    title: 'Evaluación de Diseño · Secretaría de Administración y Finanzas',
    loadComponent: () => import('./features/unidadesAdmin/evaluacionDiseno/evaluacion-diseno').then((m) => m.EvaluacionDiseno),
  },
  {
    path: 'marco-juridico',
    title: 'Marco Jurídico · Secretaría de Administración y Finanzas',
    loadComponent: () => import('./features/marcoJuridico/marco-juridico').then((m) => m.MarcoJuridico),
  },
  {
    path: 'gestion-rrhh',
    title: 'Dirección de Administración y Desarrollo de Personal · Secretaría de Administración y Finanzas',
    loadComponent: () => import('./features/inicio/rrhh/rrhh').then((m) => m.Rrhh),
  },
  {
    path: 'gestion-rrhh/departamento-de-personal',
    title: 'Departamento de Personal · Secretaría de Administración y Finanzas',
    loadComponent: () =>
      import('./features/inicio/rrhh/departamentoPersonal/departamento-personal').then((m) => m.DepartamentoPersonal),
  },
  {
    path: 'gestion-rrhh/simulador-de-pension',
    title: 'Simulador de Pensión · Secretaría de Administración y Finanzas',
    loadComponent: () =>
      import('./features/inicio/rrhh/simuladorPension/simulador-pension').then((m) => m.SimuladorPension),
  },
  {
    path: 'gestion-rrhh/servicio-social',
    title: 'Servicio Social · Secretaría de Administración y Finanzas',
    loadComponent: () => import('./features/inicio/rrhh/servicioSocial/servicio-social').then((m) => m.ServicioSocial),
  },
  {
    path: 'archivo-general',
    title: 'Archivo General · Secretaría de Administración y Finanzas',
    loadComponent: () => import('./features/inicio/archivo/archivo').then((m) => m.Archivo),
  },
  {
    path: 'programas',
    title: 'Programas · Secretaría de Administración y Finanzas',
    loadComponent: () => import('./features/inicio/programas/programas').then((m) => m.Programas),
  },
  {
    path: 'testigo-social',
    title: 'Testigo Social · Secretaría de Administración y Finanzas',
    loadComponent: () => import('./features/inicio/testigos/testigos').then((m) => m.Testigos),
  },
  {
    path: 'sevac',
    title: 'SEvAC y Auditorías Externas · Secretaría de Administración y Finanzas',
    loadComponent: () => import('./features/inicio/sevac/sevac').then((m) => m.Sevac),
  },
  {
    path: 'avisos-de-privacidad',
    title: 'Avisos de Privacidad · Secretaría de Administración y Finanzas',
    loadComponent: () => import('./features/inicio/privacidad/privacidad').then((m) => m.Privacidad),
  },
  {
    path: 'transparencia',
    title: 'Numeralia en Transparencia · Secretaría de Administración y Finanzas',
    loadComponent: () => import('./features/inicio/transparencia/transparencia').then((m) => m.Transparencia),
  },
  {
    path: 'transparencia/verificacion-infoem',
    title: 'Transparencia · Secretaría de Administración y Finanzas',
    loadComponent: () => import('./features/inicio/transparencia/detalle/detalle').then((m) => m.TransparenciaDetalle),
  },
  {
    path: 'transparencia-financiera',
    title: 'Transparencia Financiera · Secretaría de Administración y Finanzas',
    data: { sinMenu: true },
    loadComponent: () =>
      import('./features/transparenciaFinanciera/transparencia-financiera').then((m) => m.TransparenciaFinanciera),
  },
  {
    path: 'transparencia-financiera/titulo-cuarto',
    title: 'Cumplimiento al Título Cuarto · Secretaría de Administración y Finanzas',
    data: { sinMenu: true },
    loadComponent: () =>
      import('./features/transparenciaFinanciera/cumplimientoCuarto/cumplimiento-cuarto').then((m) => m.CumplimientoCuarto),
  },
  {
    path: 'transparencia-financiera/titulo-quinto',
    title: 'Cumplimiento al Título Quinto · Secretaría de Administración y Finanzas',
    data: { sinMenu: true },
    loadComponent: () =>
      import('./features/transparenciaFinanciera/cumplimientoQuinto/cumplimiento-quinto').then((m) => m.CumplimientoQuinto),
  },
  {
    path: 'transparencia-financiera/ley-de-disciplina-financiera',
    title: 'Ley de Disciplina Financiera · Transparencia Financiera · Secretaría de Administración y Finanzas',
    data: { sinMenu: true },
    loadComponent: () => import('./features/transparenciaFinanciera/ley/ley').then((m) => m.TransparenciaLey),
  },
  {
    path: 'transparencia-financiera/otras-obligaciones',
    title: 'Otras obligaciones · Secretaría de Administración y Finanzas',
    data: { sinMenu: true },
    loadComponent: () =>
      import('./features/transparenciaFinanciera/otrasObligaciones/otras-obligaciones').then((m) => m.OtrasObligaciones),
  },
  // Direcciones del portal anterior que ya tienen versión en Angular
  { path: 'antecedentes.html', redirectTo: 'antecedentes' },
  { path: 'filosofia.html', redirectTo: 'filosofia' },
  { path: 'funciones.html', redirectTo: 'funciones' },
  { path: 'directorio.html', redirectTo: 'directorio' },
  { path: 'u_admin.html', redirectTo: 'unidades-administrativas' },
  { path: 'ipyc.html', redirectTo: 'informacion-presupuestal-y-contable' },
  { path: 'ece.html', redirectTo: 'articulo-92-fraccion-xxvii-b' },
  { path: 'ece2.html', redirectTo: 'articulo-92-fraccion-xxv-b' },
  { path: 'cuen.html', redirectTo: 'cuenta-publica' },
  { path: 'indicadores.html', redirectTo: 'indicadores' },
  { path: 'ldf.html', redirectTo: 'ley-de-disciplina-financiera' },
  { path: 'pam.html', redirectTo: 'programa-anual-de-metas' },
  { path: 'pae.html', redirectTo: 'programa-anual-de-evaluacion' },
  { path: 'evaluacion.html', redirectTo: 'evaluacion-de-diseno' },
  { path: 'm_juridico.html', redirectTo: 'marco-juridico' },
  { path: 'SIPDP.html', redirectTo: 'gestion-rrhh' },
  { path: 'archivo_g.html', redirectTo: 'archivo-general' },
  { path: 'programas.html', redirectTo: 'programas' },
  { path: 'testigos.html', redirectTo: 'testigo-social' },
  { path: 'sevac.html', redirectTo: 'sevac' },
  { path: 'a_priv.html', redirectTo: 'avisos-de-privacidad' },
  { path: 'trans.html', redirectTo: 'transparencia' },
  { path: 'trans_rev.html', redirectTo: 'transparencia/verificacion-infoem' },
  { path: 'transparenciafinanciera', redirectTo: 'transparencia-financiera' },
  // Páginas del portal que aún no se migran a Angular
  {
    path: '**',
    title: 'Sección en preparación · Secretaría de Administración y Finanzas',
    loadComponent: () => import('./features/pendiente/pendiente').then((m) => m.Pendiente),
  },
];
