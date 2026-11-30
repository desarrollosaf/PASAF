import { ChangeDetectionStrategy, Component, input } from '@angular/core';
import { PestanaDocumentos } from '../../core/models/portal';
import { DocumentoRenglon } from '../documento/documento';

/**
 * Documentos agrupados por sección (p. ej. año) con un bloque plegable por grupo (p. ej. trimestre).
 * El encabezado de cada bloque muestra cuántos documentos contiene.
 *
 * Uso:  <app-plegables prefijoTitulo="Año " [secciones]="datos" />
 */
@Component({
  selector: 'app-plegables',
  imports: [DocumentoRenglon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    @for (s of secciones(); track s.titulo) {
      <h2>{{ prefijoTitulo() }}{{ s.titulo }}</h2>
      @for (g of s.grupos; track $index) {
        <details class="plegable">
          <summary>{{ g.titulo }} <span>{{ g.documentos.length }} {{ g.documentos.length === 1 ? 'documento' : 'documentos' }}</span></summary>
          <div class="plegable-cuerpo">
            <ul class="docs">
              @for (d of g.documentos; track $index) {
                <li class="doc" [appDocumento]="d"></li>
              }
            </ul>
          </div>
        </details>
      }
    }
  `,
})
export class Plegables {
  readonly secciones = input.required<PestanaDocumentos[]>();
  /** Texto antes del título de cada sección (p. ej. «Año ») */
  readonly prefijoTitulo = input('');
}
