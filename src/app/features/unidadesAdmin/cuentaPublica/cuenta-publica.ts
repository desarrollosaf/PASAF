import { ChangeDetectionStrategy, Component } from '@angular/core';
import { CUENTA_PUBLICA } from '../../../core/data/cuenta-publica';
import { DocumentoRenglon } from '../../../shared/documento/documento';
import { PaginaInterior } from '../../../shared/pagina-interior/pagina-interior';

/** Cuenta Pública (antes: cuen.html). */
@Component({
  selector: 'app-cuenta-publica',
  imports: [PaginaInterior, DocumentoRenglon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <app-pagina-interior titulo="Cuenta Pública">
      <ul class="docs">
        @for (d of documentos; track d.url) {
          <li class="doc" [appDocumento]="d"></li>
        }
      </ul>
    </app-pagina-interior>
  `,
})
export class CuentaPublica {
  protected readonly documentos = CUENTA_PUBLICA;
}
