import { ChangeDetectionStrategy, Component } from '@angular/core';
import { PROGRAMAS } from '../../../core/data/programas';
import { DocumentoRenglon } from '../../../shared/documento/documento';
import { PaginaInterior } from '../../../shared/pagina-interior/pagina-interior';

/** Programas (antes: programas.html). */
@Component({
  selector: 'app-programas',
  imports: [PaginaInterior, DocumentoRenglon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <app-pagina-interior titulo="Programas">
      <ul class="docs">
        @for (d of programas; track $index) {
          <li class="doc" [appDocumento]="d"></li>
        }
      </ul>
    </app-pagina-interior>
  `,
})
export class Programas {
  protected readonly programas = PROGRAMAS;
}
