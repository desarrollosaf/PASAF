import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROGRAMA_ANUAL_EVALUACION } from '../../../core/data/programa-anual-evaluacion';
import { DocumentoRenglon } from '../../../shared/documento/documento';
import { PaginaInterior } from '../../../shared/pagina-interior/pagina-interior';

/** Programa Anual de Evaluación (antes: pae.html). */
@Component({
  selector: 'app-anual-evaluacion',
  imports: [PaginaInterior, DocumentoRenglon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <app-pagina-interior titulo="Programa Anual de Evaluación">
      <ul class="docs">
        @for (d of documentos; track $index) {
          <li class="doc" [appDocumento]="d"></li>
        }
      </ul>
    </app-pagina-interior>
  `,
})
export class AnualEvaluacion {
  protected readonly documentos = PROGRAMA_ANUAL_EVALUACION;
}
