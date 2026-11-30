import { ChangeDetectionStrategy, Component } from '@angular/core';
import { TESTIGO_SOCIAL } from '../../../core/data/testigo-social';
import { Fichas } from '../../../shared/fichas/fichas';
import { PaginaInterior } from '../../../shared/pagina-interior/pagina-interior';

/** Testigo Social (antes: testigos.html). Abre en el año más reciente, como el original. */
@Component({
  selector: 'app-testigos',
  imports: [PaginaInterior, Fichas],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <app-pagina-interior titulo="Testigo Social">
      <app-fichas prefijo="t1" etiqueta="Testigo Social" inicial="ultima" [pestanas]="pestanas" />
    </app-pagina-interior>
  `,
})
export class Testigos {
  protected readonly pestanas = TESTIGO_SOCIAL;
}
