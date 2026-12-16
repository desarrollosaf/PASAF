import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { REGRESO_GESTION_RRHH } from '../../../../core/data/gestion-rrhh';
import {
  PARAMETROS_PENSION,
  PREGUNTAS_PENSION,
  REGIMENES_PENSION,
  SIMULADOR_PENSION_BAJADA,
  SIMULADOR_PENSION_LIGAS,
  SIMULADOR_PENSION_TITULO,
} from '../../../../core/data/simulador-pension';
import { ResultadoSimulador, simular } from '../../../../core/pension/simulador-pension';
import { Icono } from '../../../../shared/icono/icono';
import { PaginaInterior } from '../../../../shared/pagina-interior/pagina-interior';

/** Simulador de Pensión (subpágina de la Dirección de Administración y Desarrollo de Personal). */
@Component({
  selector: 'app-simulador-pension',
  imports: [PaginaInterior, Icono, DecimalPipe],
  templateUrl: './simulador-pension.html',
  styleUrl: './simulador-pension.css',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
})
export class SimuladorPension {
  protected readonly titulo = SIMULADOR_PENSION_TITULO;
  protected readonly bajada = SIMULADOR_PENSION_BAJADA;
  protected readonly regreso = REGRESO_GESTION_RRHH;
  protected readonly ligas = SIMULADOR_PENSION_LIGAS;
  protected readonly preguntas = PREGUNTAS_PENSION;
  protected readonly regimenes = REGIMENES_PENSION;
  protected readonly p = PARAMETROS_PENSION;
  /** Hoy en AAAA-MM-DD (hora local) para el máximo de los calendarios */
  protected readonly hoy = (() => {
    const d = new Date();
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  })();

  // Campos del formulario
  protected readonly nacimiento = signal('');
  protected readonly ingreso = signal('');
  protected readonly sueldo = signal('');
  protected readonly error = signal('');
  protected readonly resultado = signal<ResultadoSimulador | null>(null);

  protected calcular(): void {
    this.resultado.set(null);
    if (!this.nacimiento()) return this.error.set('Selecciona tu fecha de nacimiento.');
    if (!this.ingreso()) return this.error.set('Selecciona tu fecha de ingreso.');
    const texto = this.sueldo().replace(/[$\s,]|MXN/gi, '');
    if (!texto) return this.error.set('Captura tu sueldo quincenal sujeto a cotización');
    const sueldo = Number(texto);
    if (!Number.isFinite(sueldo) || sueldo <= 0) return this.error.set('Captura un monto válido');

    const r = simular({ fechaNacimiento: this.nacimiento(), fechaIngreso: this.ingreso(), sueldoQuincenal: sueldo });
    if ('error' in r) {
      // Los errores del cálculo vienen en minúsculas: se muestran como oración
      return this.error.set(r.error.charAt(0).toUpperCase() + r.error.slice(1) + '.');
    }
    this.error.set('');
    this.resultado.set(r);
  }

  protected limpiar(): void {
    this.nacimiento.set('');
    this.ingreso.set('');
    this.sueldo.set('');
    this.error.set('');
    this.resultado.set(null);
  }
}
