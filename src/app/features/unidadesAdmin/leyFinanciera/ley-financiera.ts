import { ChangeDetectionStrategy, Component } from '@angular/core';
import { LEY_DISCIPLINA_FINANCIERA } from '../../../core/data/ley-disciplina-financiera';
import { Fichas } from '../../../shared/fichas/fichas';
import { PaginaInterior } from '../../../shared/pagina-interior/pagina-interior';

/** Ley de Disciplina Financiera (antes: ldf.html). */
@Component({
  selector: 'app-ley-financiera',
  imports: [PaginaInterior, Fichas],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <app-pagina-interior titulo="Ley de Disciplina Financiera">
      <app-fichas prefijo="t1" etiqueta="Ley de Disciplina Financiera" [pestanas]="pestanas" />
    </app-pagina-interior>
  `,
})
export class LeyFinanciera {
  protected readonly pestanas = LEY_DISCIPLINA_FINANCIERA;
}
