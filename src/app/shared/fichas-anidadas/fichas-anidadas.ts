import { ChangeDetectionStrategy, Component, ElementRef, computed, input, signal, viewChildren } from '@angular/core';
import { PestanaAnidada } from '../../core/models/portal';
import { Fichas } from '../fichas/fichas';

/**
 * Dos niveles de pestañas: el primero (p. ej. años) y, dentro de cada uno, un <app-fichas>
 * con su propio nivel de pestañas (p. ej. trimestres), buscador y grupos de documentos.
 *
 * Uso:
 *   <app-fichas-anidadas prefijo="tc" etiqueta="Años" etiquetaSub="Trimestres de" [pestanas]="datos" />
 */
@Component({
  selector: 'app-fichas-anidadas',
  imports: [Fichas],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <div class="pestanas" role="tablist" [attr.aria-label]="etiqueta()">
      @for (p of pestanas(); track p.titulo; let i = $index) {
        <button #pestana type="button" role="tab" [id]="prefijo() + '-tab-' + i" [attr.aria-controls]="prefijo() + '-panel-' + i"
          [attr.aria-selected]="i === seleccionada()" [tabIndex]="i === seleccionada() ? 0 : -1"
          (click)="elegir(i)" (keydown)="teclaEnPestana($event, i)">
          {{ p.titulo }} <span>{{ cuentas()[i] }}</span>
        </button>
      }
    </div>

    @for (p of pestanas(); track p.titulo; let i = $index) {
      <div role="tabpanel" [id]="prefijo() + '-panel-' + i" [attr.aria-labelledby]="prefijo() + '-tab-' + i" [hidden]="i !== seleccionada()">
        <app-fichas [prefijo]="prefijo() + '-' + i" [etiqueta]="etiquetaSub() + ' ' + p.titulo" ambito="sección" [pestanas]="p.subpestanas" />
      </div>
    }
  `,
})
export class FichasAnidadas {
  readonly pestanas = input.required<PestanaAnidada[]>();
  /** Nombre accesible del primer nivel de pestañas */
  readonly etiqueta = input.required<string>();
  /** Inicio del nombre accesible del segundo nivel (se le agrega el título de la pestaña, p. ej. «Trimestres de 2026») */
  readonly etiquetaSub = input.required<string>();
  /** Prefijo de los id (por si hay más de una lista en la página) */
  readonly prefijo = input('ta');

  protected readonly seleccionada = signal(0);
  private readonly botones = viewChildren<ElementRef<HTMLButtonElement>>('pestana');

  /** Número de documentos de cada pestaña (se muestra junto al título) */
  protected readonly cuentas = computed(() =>
    this.pestanas().map((p) => p.subpestanas.reduce((s, sp) => s + sp.grupos.reduce((t, g) => t + g.documentos.length, 0), 0)),
  );

  protected elegir(i: number, conFoco = false): void {
    this.seleccionada.set(i);
    if (conFoco) this.botones()[i]?.nativeElement.focus();
  }

  protected teclaEnPestana(evento: KeyboardEvent, i: number): void {
    const n = this.pestanas().length;
    const d = evento.key === 'ArrowRight' ? 1 : evento.key === 'ArrowLeft' ? -1 : 0;
    if (evento.key === 'Home') { evento.preventDefault(); this.elegir(0, true); }
    else if (evento.key === 'End') { evento.preventDefault(); this.elegir(n - 1, true); }
    else if (d) { evento.preventDefault(); this.elegir((i + d + n) % n, true); }
  }
}
