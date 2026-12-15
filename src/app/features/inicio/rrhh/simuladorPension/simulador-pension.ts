import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { REGRESO_GESTION_RRHH } from '../../../../core/data/gestion-rrhh';
import {
  ANIOS_JUBILACION,
  PORCENTAJE_JUBILACION,
  SIMULADOR_PENSION_LIGAS,
  SIMULADOR_PENSION_TITULO,
  TABLA_RETIRO,
} from '../../../../core/data/simulador-pension';
import { PaginaInterior } from '../../../../shared/pagina-interior/pagina-interior';

type Resultado =
  | { tipo: 'vacio' }
  | { tipo: 'sin-dato'; anios: number }
  | { tipo: 'pension'; nombre: string; porcentaje: number; mensual: number };

/** Simulador de Pensión: explicación del cálculo y estimación (subpágina de la Dirección de Administración y Desarrollo de Personal). */
@Component({
  selector: 'app-simulador-pension',
  imports: [PaginaInterior, CurrencyPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  styles: `
    .pasos { padding-left: 1.25rem; }
    .pasos li + li { margin-top: 8px; }
    .resultado { border: 1px solid var(--linea-tarjeta); border-left: 4px solid var(--guinda); border-radius: var(--radio); background: var(--blanco); padding: 20px 24px; margin: 8px 0 16px; }
    .resultado strong.monto { display: block; font-size: var(--t-titulo); line-height: 1.2; color: var(--guinda); }
    .nota { font-size: var(--t-pie); color: var(--gris); }
  `,
  template: `
    <app-pagina-interior [titulo]="titulo" seccion="Dirección de Administración y Desarrollo de Personal" [regreso]="regreso">
      <p>
        Las personas servidoras públicas del Poder Legislativo del Estado de México cotizan al ISSEMyM. El monto de la
        pensión se calcula con la Ley de Seguridad Social para los Servidores Públicos del Estado de México y Municipios.
        Estos son los pasos para estimarla:
      </p>

      <h2>¿Cómo se calcula?</h2>
      <ol class="pasos">
        <li>
          <strong>Sueldo de referencia.</strong> Es el promedio del sueldo sujeto a cotización de los últimos 3 años. No es todo
          lo que cobras: solo cuenta el sueldo por el que se pagan aportaciones al ISSEMyM (lo ves en tu recibo de nómina).
        </li>
        <li>
          <strong>Años de servicio.</strong> Suma el tiempo que has cotizado al ISSEMyM.
        </li>
        <li>
          <strong>Tipo de pensión y porcentaje.</strong>
          Con {{ aniosJubilacion }} años de servicio o más (y la edad que pida la ley) corresponde la <em>pensión por jubilación</em>,
          del {{ porcentajeJubilacion }} % del sueldo de referencia. Con menos años, la <em>pensión por retiro por edad y tiempo de
          servicios</em> va del 40 % (hasta 15 años) al 60 % (25 años), 2 puntos más por cada año.
        </li>
        <li>
          <strong>Monto mensual.</strong> Sueldo de referencia × porcentaje. Por ejemplo: $20,000 × 95 % = $19,000 al mes.
        </li>
      </ol>

      <h2>Simulador</h2>
      <div class="filtros">
        <div>
          <label for="sp-sueldo">Sueldo de referencia mensual (promedio de los últimos 3 años)</label>
          <input id="sp-sueldo" type="number" min="0" step="100" inputmode="decimal" placeholder="Por ejemplo: 20000"
            [value]="sueldo() ?? ''" (input)="sueldo.set(numero($any($event.target).value))">
        </div>
        <div>
          <label for="sp-anios">Años de servicio</label>
          <input id="sp-anios" type="number" min="0" max="60" step="1" inputmode="numeric" placeholder="Por ejemplo: 25"
            [value]="anios() ?? ''" (input)="anios.set(numero($any($event.target).value))">
        </div>
      </div>

      <div class="resultado" aria-live="polite">
        @switch (resultado().tipo) {
          @case ('vacio') {
            <p>Escribe tu sueldo de referencia y tus años de servicio para ver la estimación.</p>
          }
          @case ('sin-dato') {
            <p>Para {{ $any(resultado()).anios }} años de servicio consulta el porcentaje con el ISSEMyM o con el Departamento de Personal.</p>
          }
          @case ('pension') {
            @let r = $any(resultado());
            <p>{{ r.nombre }} · {{ r.porcentaje }} % del sueldo de referencia</p>
            <strong class="monto">{{ r.mensual | currency: 'MXN' : 'symbol-narrow' : '1.2-2' }} al mes</strong>
          }
        }
      </div>

      <p class="nota">
        Este resultado es solo una estimación. Los años y la edad que se piden, y los porcentajes, cambian según la fecha en que
        empezaste a cotizar y la versión de la ley que te corresponde. Para el cálculo oficial acude al ISSEMyM o al
        Departamento de Personal.
      </p>

      <h2>Para saber más</h2>
      <ul>
        @for (l of ligas; track l.url) {
          <li><a [href]="l.url" target="_blank" rel="noopener">{{ l.texto }}<span class="vh"> (se abre en pestaña nueva)</span></a></li>
        }
      </ul>
    </app-pagina-interior>
  `,
})
export class SimuladorPension {
  protected readonly titulo = SIMULADOR_PENSION_TITULO;
  protected readonly regreso = REGRESO_GESTION_RRHH;
  protected readonly ligas = SIMULADOR_PENSION_LIGAS;
  protected readonly aniosJubilacion = ANIOS_JUBILACION;
  protected readonly porcentajeJubilacion = PORCENTAJE_JUBILACION;

  protected readonly sueldo = signal<number | null>(null);
  protected readonly anios = signal<number | null>(null);

  protected readonly resultado = computed<Resultado>(() => {
    const sueldo = this.sueldo();
    const anios = this.anios() === null ? null : Math.floor(this.anios()!);
    if (!sueldo || sueldo <= 0 || !anios || anios <= 0) return { tipo: 'vacio' };
    if (anios >= ANIOS_JUBILACION) {
      return { tipo: 'pension', nombre: 'Pensión por jubilación', porcentaje: PORCENTAJE_JUBILACION, mensual: (sueldo * PORCENTAJE_JUBILACION) / 100 };
    }
    const porcentaje = TABLA_RETIRO[anios];
    if (porcentaje === undefined) return { tipo: 'sin-dato', anios };
    return { tipo: 'pension', nombre: 'Pensión por retiro por edad y tiempo de servicios', porcentaje, mensual: (sueldo * porcentaje) / 100 };
  });

  protected numero(valor: string): number | null {
    const n = Number(valor);
    return valor === '' || Number.isNaN(n) ? null : n;
  }
}
