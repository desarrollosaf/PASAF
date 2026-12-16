import { Enlace } from '../models/portal';

/**
 * Simulador de Pensión (subpágina de la Dirección de Administración y Desarrollo de Personal).
 * Reproduce el simulador de la app Mi ISSEMyM; el cálculo está en core/pension/simulador-pension.ts.
 */
export const SIMULADOR_PENSION_TITULO = 'Simulador de Pensión';
export const SIMULADOR_PENSION_BAJADA = 'Estima tu pensión con base en tus datos de cotización al ISSEMyM.';

export interface ParametrosPension {
  /** Quincenas que se promedian: los últimos 8 meses (art. 86) */
  quincenas: number;
  /** Días de esos 8 meses (art. 86) */
  dias: number;
  /** % del sueldo sujeto a cotización que va al sistema solidario de reparto (art. 5, fr. XV) */
  porcentaje_ssc: number;
  /** 12 salarios mínimos diarios (arts. 86 y 87) */
  tope_diario: number;
  /** 1 salario mínimo diario (art. 68) */
  minimo_diario: number;
}

/**
 * Parámetros vigentes en 2026.
 * ACTUALIZAR CADA 1 DE ENERO con el nuevo salario mínimo (CONASAMI): minimo_diario = salario mínimo, tope_diario = 12 × minimo_diario.
 */
export const PARAMETROS_PENSION: ParametrosPension = {
  quincenas: 16,
  dias: 243.33,
  porcentaje_ssc: 75,
  tope_diario: 3780.48,
  minimo_diario: 315.04,
};

/** Tasa de reemplazo (%) por años de servicio: artículos 92 y 101 de la ley. */
export const TASAS_DE_REEMPLAZO: Record<number, number> = {
  15: 40, 16: 42, 17: 44, 18: 46, 19: 48, 20: 50, 21: 52, 22: 54, 23: 56, 24: 58, 25: 60,
  26: 63, 27: 66, 28: 69, 29: 72, 30: 75, 31: 79, 32: 83, 33: 87, 34: 91, 35: 95,
};

/** Nombre de cada código de régimen (lectura de las siglas; la app solo muestra el código). */
export const REGIMENES_PENSION: Record<string, string> = {
  'PJ-69-83': 'Pensión por jubilación, leyes de 1969 y 1983',
  'PREYTS-94': 'Pensión de retiro por edad y tiempo de servicios, ley de 1994',
  'PREA-94': 'Pensión de retiro en edad avanzada, ley de 1994',
  'PJ-94': 'Pensión por jubilación, ley de 1994',
  'PEA-94': 'Pensión por edad avanzada, ley de 1994',
  'PJ-02': 'Pensión por jubilación, ley de 2002',
  'PREYTS-02': 'Pensión de retiro por edad y tiempo de servicios, ley de 2002',
  'PREA-02': 'Pensión de retiro en edad avanzada, ley de 2002',
  'PTS-02': 'Pensión por tiempo de servicios, ley de 2002',
  'PEA-02': 'Pensión por edad avanzada, ley de 2002',
  'EA-12': 'Edad avanzada, reforma de 2012',
  'ART91-12': 'Artículo 91, reforma de 2012',
  'GEN': 'General',
};

/** Preguntas frecuentes (textos de la app Mi ISSEMyM). */
export const PREGUNTAS_PENSION: { pregunta: string; respuesta: string[] }[] = [
  { pregunta: '¿Qué tipo de pensión puedo consultar a través del simulador de pensión?', respuesta: ['Pensión por Jubilación.', 'Pensión de Retiro por Edad y Tiempo de Servicios.'] },
  { pregunta: '¿Cómo se determina el monto diario de mi pensión?', respuesta: ['Multiplicando el sueldo de referencia por la tasa de reemplazo prevista en la Ley de Seguridad Social.'] },
  { pregunta: '¿Qué fecha de ingreso debo colocar en el simulador?', respuesta: ['La fecha de ingreso por primera vez al servicio público, pero deberás considerar que, si hubo interrupciones en el servicio de manera posterior, estas no son tomadas en cuenta.'] },
  { pregunta: '¿Cuál es el sueldo sujeto a cotización del sistema solidario de reparto?', respuesta: ['Es el resultado de multiplicar el sueldo sujeto a cotización por el 75%.'] },
  { pregunta: '¿Qué es la tasa de reemplazo y cómo me aplica?', respuesta: ['Es el porcentaje que se aplica sobre el sueldo de referencia para determinar el monto diario de una pensión, la cual corresponde a los años de cotizados al sistema solidario de reparto.'] },
  { pregunta: '¿Qué es el sueldo de referencia?', respuesta: ['Es el promedio del sueldo sujeto a cotización del sistema solidario de reparto, aplicado como base para el cálculo del monto diario de una pensión.'] },
  {
    pregunta: '¿Cuántos años debo tener para acceder a una pensión?',
    respuesta: [
      'Jubilación: 35 años de cotización y 62 años de edad, si te aplica Ley 2002; 30 años de cotización, sin requisito de edad, si te aplica Ley 1994.',
      'Retiro por edad y tiempo de servicios: 15 años de cotización y 50 años de edad (Ley de 1969); 15 años de cotización y 55 años de edad (Ley de 1994); 17 años de servicio y 62 años de edad (Ley de 2002).',
    ],
  },
  { pregunta: '¿Cuánto es el importe diario mínimo y máximo que puedo obtener por mi pensión?', respuesta: ['El importe mínimo es el equivalente a un salario mínimo y el importe máximo diario no podrá ser superior al equivalente a 12 veces el salario mínimo.'] },
  { pregunta: '¿Por qué me aplican requisitos de Ley 2002 o reforma posterior, si mi ingreso al servicio público fue anterior a la entrada en vigor de dicha Ley?', respuesta: ['Porque el último ingreso al servicio público fue después de una separación del servicio de al menos 6 meses un día posterior a la Ley 2002.'] },
];

/** Normativa y documentos de consulta. */
export const SIMULADOR_PENSION_LIGAS: Enlace[] = [
  {
    texto: 'Ley de Seguridad Social para los Servidores Públicos del Estado de México y Municipios (texto vigente)',
    url: 'https://legislacion.edomex.gob.mx/sites/legislacion.edomex.gob.mx/files/files/pdf/ley/vig/leyvig016.pdf',
    externo: true,
  },
  { texto: 'Prontuario del ISSEMyM', url: 'https://www.issemym.gob.mx/sites/www.issemym.gob.mx/files/PRONTUARIO%20DIGITAL-3_0.pdf', externo: true },
];
