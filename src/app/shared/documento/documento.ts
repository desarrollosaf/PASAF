import { ChangeDetectionStrategy, Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Documento } from '../../core/models/portal';

/**
 * Renglón de una lista de documentos: título, etiqueta (PDF, Imagen, Enlace…) y botón «Ver».
 * Se usa como atributo sobre el <li> para conservar la estructura `ul.docs > li.doc` que espera portal.css.
 *
 * Uso:  <li class="doc" [appDocumento]="d"></li>
 */
@Component({
  selector: 'li[appDocumento]',
  imports: [RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <span>{{ doc().titulo }}</span>
    <span class="tipo" [class.tipo-pdf]="tipo() === 'PDF'">{{ tipo() }}</span>
    @if (doc().ruta) {
      <!-- Página ya migrada a Angular: navega sin recargar -->
      <a class="btn" [routerLink]="doc().ruta">Ver<span class="vh">: {{ doc().titulo }}</span></a>
    } @else if (!doc().url) {
      <!-- Sin enlace: solo se lista -->
    } @else if (doc().mismaPestana) {
      <a class="btn" [href]="doc().url">Ver<span class="vh">: {{ doc().titulo }}</span></a>
    } @else {
      <a class="btn" [href]="doc().url" target="_blank" rel="noopener">Ver<span class="vh">: {{ doc().titulo }} (se abre en pestaña nueva)</span></a>
    }
  `,
})
export class DocumentoRenglon {
  readonly doc = input.required<Documento>({ alias: 'appDocumento' });
  protected readonly tipo = computed(() => tipoDe(this.doc()));
}

/** Tipo que se muestra del documento (por omisión, PDF). */
export function tipoDe(d: Documento): string {
  return d.tipo ?? 'PDF';
}
