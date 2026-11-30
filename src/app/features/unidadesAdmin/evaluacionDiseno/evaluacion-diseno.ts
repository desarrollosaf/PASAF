import { ChangeDetectionStrategy, Component } from '@angular/core';
import { EVALUACION_DISENO } from '../../../core/data/evaluacion-diseno';
import { DocumentoRenglon } from '../../../shared/documento/documento';
import { PaginaInterior } from '../../../shared/pagina-interior/pagina-interior';

/** Evaluación de Diseño (antes: evaluacion.html). */
@Component({
  selector: 'app-evaluacion-diseno',
  imports: [PaginaInterior, DocumentoRenglon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <app-pagina-interior titulo="Evaluación de Diseño">
      <ul class="docs">
        @for (d of documentos; track $index) {
          <li class="doc" [appDocumento]="d"></li>
        }
      </ul>
    </app-pagina-interior>
  `,
})
export class EvaluacionDiseno {
  protected readonly documentos = EVALUACION_DISENO;
}
