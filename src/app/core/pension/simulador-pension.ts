/*
 * Simulador de pensión del ISSEMyM: cálculo.
 *
 * Traducción a TypeScript de la implementación de referencia (simulador_pension.js), que reproduce el simulador
 * de la app Mi ISSEMyM. Da el mismo resultado al centavo: se comprobó con sus 3,111 casos de prueba.
 * No cambiar el orden de las operaciones ni la forma de contar fechas sin volver a correr esas pruebas.
 *
 * Los parámetros (salario mínimo y tope) y la tabla de tasas están en core/data/simulador-pension.ts.
 */
import { PARAMETROS_PENSION, ParametrosPension, TASAS_DE_REEMPLAZO } from '../data/simulador-pension';

export interface EntradaSimulador {
  /** AAAA-MM-DD */
  fechaIngreso: string;
  sueldoQuincenal: number;
  /** AAAA-MM-DD */
  fechaNacimiento?: string;
  /** Alternativa a la fecha de nacimiento (caracteres 5 a 10 = AAMMDD) */
  curp?: string;
  edad?: number;
  /** AAAA-MM-DD; si no viene, hoy */
  fechaCalculo?: string;
  parametros?: ParametrosPension;
  tasas?: Record<number | string, number>;
}

export interface ResultadoSimulador {
  fecha_calculo: string;
  edad: number;
  anios_servicio: number;
  meses_servicio: number;
  dias_servicio: number;
  anios_calculados: number;
  tiene_derecho: boolean;
  regimen: string;
  mensaje: string;
  porcentaje: number;
  /** Pensión quincenal sin redondear */
  monto_pension: number;
  /** '' | 'Salario Mínimo' | 'Tope Máximo' */
  referencia: string;
}

export type SalidaSimulador = ResultadoSimulador | { error: string };

const MENSAJE_EDAD_Y_TIEMPO = 'No cumple con los requisitos de edad y tiempo de servicio.';
const MENSAJE_EDAD = 'No cumple con los requisitos de edad.';
const MENSAJE_TIEMPO = 'No cumple con los requisitos de tiempo de servicio.';
const MENSAJE_ART91 =
  'De acuerdo a los datos ingresados no se cumple con el mínimo de años de antigüedad ' +
  'necesario para tener acceso a una pensión, de acuerdo a lo establecido en el artículo 91 de la Ley.';

// ---- Fechas (siempre en UTC, sin hora) ----

/** Arma una fecha; si el día o el mes se pasan, se recorre a la fecha que sigue (31 de febrero = 3 de marzo), igual que en Go. */
function fecha(anio: number, mes: number, dia: number): Date {
  const f = new Date(Date.UTC(2000, 0, 1));
  f.setUTCFullYear(anio, mes - 1, dia);
  return f;
}

function sumar(f: Date, anios: number, meses: number, dias: number): Date {
  return fecha(f.getUTCFullYear() + anios, f.getUTCMonth() + 1 + meses, f.getUTCDate() + dias);
}

const despues = (a: Date, b: Date) => a.getTime() > b.getTime();
const antes = (a: Date, b: Date) => a.getTime() < b.getTime();

/** Lee 'AAAA-MM-DD' y rechaza fechas que no existen (30 de febrero). */
export function leerFecha(texto: unknown): Date | null {
  if (typeof texto !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(texto)) return null;
  const a = Number(texto.slice(0, 4));
  const m = Number(texto.slice(5, 7));
  const d = Number(texto.slice(8, 10));
  if (m < 1 || m > 12 || d < 1) return null;
  const f = fecha(a, m, d);
  if (f.getUTCMonth() + 1 !== m || f.getUTCDate() !== d) return null;
  return f;
}

function aTexto(f: Date): string {
  const a = String(f.getUTCFullYear()).padStart(4, '0');
  const m = String(f.getUTCMonth() + 1).padStart(2, '0');
  const d = String(f.getUTCDate()).padStart(2, '0');
  return `${a}-${m}-${d}`;
}

/** La fecha de hoy según el reloj del equipo. */
function hoyLocal(): Date {
  const ahora = new Date();
  return fecha(ahora.getFullYear(), ahora.getMonth() + 1, ahora.getDate());
}

/** Años, meses y días completos entre inicio (incluido) y fin (excluido): suma años, luego meses y luego días. */
export function diferenciaFechas(inicio: Date, fin: Date): { anios: number; meses: number; dias: number } {
  let cursor = inicio;
  let anios = 0;
  let meses = 0;
  let dias = 0;
  let siguiente: Date;
  while (!despues((siguiente = sumar(cursor, 1, 0, 0)), fin)) { cursor = siguiente; anios++; }
  while (!despues((siguiente = sumar(cursor, 0, 1, 0)), fin)) { cursor = siguiente; meses++; }
  while (!despues((siguiente = sumar(cursor, 0, 0, 1)), fin)) { cursor = siguiente; dias++; }
  return { anios, meses, dias };
}

// ---- Edad ----

/** Como strconv.Atoi de Go con 2 caracteres: acepta signo y dígitos. */
function entero(texto: string): number | null {
  return /^[+-]?\d+$/.test(texto) ? parseInt(texto, 10) : null;
}

/** Edad desde la CURP, como en la app: AA menor que el año en curso (2 dígitos) = 20AA; si no, 19AA. */
export function edadDesdeCURP(curp: unknown, hoy: Date): number {
  if (typeof curp !== 'string' || curp.length < 10) throw new Error('la CURP es inválida para calcular la edad');
  const yy = entero(curp.slice(4, 6));
  const mm = entero(curp.slice(6, 8));
  const dd = entero(curp.slice(8, 10));
  if (yy === null || mm === null || dd === null || mm < 1 || mm > 12 || dd < 1 || dd > 31) {
    throw new Error('la CURP es inválida para calcular la edad');
  }
  const siglo = yy < hoy.getUTCFullYear() % 100 ? 2000 : 1900;
  const nacimiento = fecha(siglo + yy, mm, dd);
  if (despues(nacimiento, hoy)) throw new Error('la fecha de nacimiento derivada de la CURP es inválida');
  return diferenciaFechas(nacimiento, sumar(hoy, 0, 0, 1)).anios;
}

/** Edad desde la fecha de nacimiento: los mismos años cumplidos que la app. */
export function edadDesdeNacimiento(nacimiento: Date, hoy: Date): number {
  if (despues(nacimiento, hoy)) throw new Error('la fecha de nacimiento es posterior a la fecha de cálculo');
  return diferenciaFechas(nacimiento, sumar(hoy, 0, 0, 1)).anios;
}

// ---- Régimen por fecha de ingreso (mismo orden de preguntas que la app) ----

interface Regimen {
  tieneDerecho: boolean;
  regimen: string;
  mensaje: string;
  porcentajeFijo: number | null;
}

const sinDerecho = (regimen: string, mensaje: string): Regimen => ({ tieneDerecho: false, regimen, mensaje, porcentajeFijo: null });
const cienPorCiento = (regimen: string): Regimen => ({ tieneDerecho: true, regimen, mensaje: '', porcentajeFijo: 100 });
const segunTabla = (regimen: string): Regimen => ({ tieneDerecho: true, regimen, mensaje: '', porcentajeFijo: null });

export function determinarRegimen(ingreso: Date, edad: number, anios: number, hoy: Date): Regimen {
  // Ingreso del 24/08/1969 al 18/10/1994.
  if (despues(ingreso, fecha(1969, 8, 23)) && antes(ingreso, fecha(1994, 10, 19))) {
    if (edad < 50 && anios < 15) return sinDerecho('PJ-69-83', MENSAJE_EDAD_Y_TIEMPO);
    if (anios >= 30) return cienPorCiento('PJ-69-83');
    return segunTabla('PJ-69-83');
  }
  // Ingreso del 21/10/1994 al 30/06/2002.
  if (despues(ingreso, fecha(1994, 10, 20)) && antes(ingreso, fecha(2002, 7, 1))) {
    if (edad < 55 && anios < 15) return sinDerecho('PREYTS-94', MENSAJE_EDAD_Y_TIEMPO);
    if (edad < 60 && anios < 12) return sinDerecho('PREA-94', MENSAJE_EDAD_Y_TIEMPO);
    if (anios < 15) return sinDerecho('PJ-94', MENSAJE_EDAD_Y_TIEMPO);
    if (edad < 55) return sinDerecho('PEA-94', MENSAJE_EDAD);
    if (anios >= 30) return cienPorCiento('PJ-94');
    return segunTabla('PJ-94');
  }
  // Ingreso del 01/07/2002 al 18/12/2012.
  if (despues(ingreso, fecha(2002, 6, 30)) && antes(ingreso, fecha(2012, 12, 19))) {
    if (anios < 35 && edad < 57) {
      if (anios >= 17) return sinDerecho('PJ-02', MENSAJE_EDAD);
      return sinDerecho('PJ-02', MENSAJE_EDAD_Y_TIEMPO);
    }
    if (anios < 17 && edad < 60) return sinDerecho('PREYTS-02', MENSAJE_EDAD_Y_TIEMPO);
    if (edad < 65 && anios < 15) return sinDerecho('PREA-02', MENSAJE_EDAD_Y_TIEMPO);
    if (anios < 15) return sinDerecho('PTS-02', MENSAJE_TIEMPO);
    if (edad < 65) return sinDerecho('PEA-02', MENSAJE_EDAD);
    if (anios > 35) return cienPorCiento('PJ-02');
    return segunTabla('PJ-02');
  }
  // Ingreso del 22/12/2012 a ayer: hoy nadie tiene derecho.
  if (despues(ingreso, fecha(2012, 12, 21)) && antes(ingreso, hoy)) {
    if (edad <= 62) return sinDerecho('EA-12', MENSAJE_EDAD);
    return sinDerecho('ART91-12', MENSAJE_ART91);
  }
  // Cualquier otra fecha (antes del 24/08/1969, 19 y 20/10/1994, del 19 al 21/12/2012 y el mismo día del cálculo).
  return sinDerecho('GEN', MENSAJE_ART91);
}

// ---- Cálculo completo ----

export function simular(e: EntradaSimulador): SalidaSimulador {
  const p = e.parametros ?? PARAMETROS_PENSION;
  const tasas = e.tasas ?? TASAS_DE_REEMPLAZO;

  let hoy = hoyLocal();
  if (e.fechaCalculo) {
    const f = leerFecha(e.fechaCalculo);
    if (!f) return { error: 'la fecha de cálculo es inválida, use el formato AAAA-MM-DD' };
    hoy = f;
  }

  if (!(e.sueldoQuincenal > 0)) return { error: 'el sueldo quincenal sujeto a cotización es requerido' };

  const ingreso = leerFecha(e.fechaIngreso);
  if (!ingreso) return { error: 'la fecha de ingreso es inválida, use el formato AAAA-MM-DD' };

  let edad: number;
  try {
    if (e.curp) {
      edad = edadDesdeCURP(e.curp, hoy);
    } else if (e.fechaNacimiento) {
      const nacimiento = leerFecha(e.fechaNacimiento);
      if (!nacimiento) return { error: 'la fecha de nacimiento es inválida, use el formato AAAA-MM-DD' };
      edad = edadDesdeNacimiento(nacimiento, hoy);
    } else if (typeof e.edad === 'number' && e.edad >= 0 && Math.floor(e.edad) === e.edad) {
      edad = e.edad;
    } else {
      return { error: 'falta la fecha de nacimiento o la CURP' };
    }
  } catch (err) {
    return { error: (err as Error).message };
  }

  const fin = sumar(hoy, 0, 0, 1);
  if (!antes(ingreso, fin)) return { error: 'la fecha de ingreso debe ser anterior a hoy' };

  const t = diferenciaFechas(ingreso, fin);
  // Una fracción de 6 meses y al menos 1 día cuenta como año (art. 79, como lo aplica la app).
  const aniosCalculados = t.meses >= 6 && t.dias >= 1 ? t.anios + 1 : t.anios;

  const reg = determinarRegimen(ingreso, edad, aniosCalculados, hoy);
  const resultado: ResultadoSimulador = {
    fecha_calculo: aTexto(hoy),
    edad,
    anios_servicio: t.anios,
    meses_servicio: t.meses,
    dias_servicio: t.dias,
    anios_calculados: aniosCalculados,
    tiene_derecho: reg.tieneDerecho,
    regimen: reg.regimen,
    mensaje: reg.mensaje,
    porcentaje: 0,
    monto_pension: 0,
    referencia: '',
  };
  if (!reg.tieneDerecho) return resultado;

  let porcentaje: number;
  if (reg.porcentajeFijo !== null) {
    porcentaje = reg.porcentajeFijo;
  } else {
    if (!Object.prototype.hasOwnProperty.call(tasas, String(aniosCalculados))) {
      return { error: 'no hay un porcentaje de pensión configurado para ' + aniosCalculados + ' años de servicio' };
    }
    porcentaje = tasas[aniosCalculados];
  }

  // El orden de las operaciones importa para que los centavos salgan iguales.
  const sueldoReferencia = (((e.sueldoQuincenal * p.quincenas) * p.porcentaje_ssc) / p.dias) / 100;

  let montoDiario: number;
  let referencia = '';
  if (sueldoReferencia < p.tope_diario) {
    montoDiario = (sueldoReferencia * porcentaje) / 100;
    if (montoDiario <= p.minimo_diario) {
      montoDiario = p.minimo_diario;
      referencia = 'Salario Mínimo';
    }
  } else {
    montoDiario = (p.tope_diario * porcentaje) / 100;
    referencia = 'Tope Máximo';
  }

  resultado.porcentaje = porcentaje;
  resultado.monto_pension = montoDiario * 15;
  resultado.referencia = referencia;
  return resultado;
}
