import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ARTICULO_92_XXVII_B } from '../../../core/data/articulo-92-xxvii-b';
import { PaginaInterior } from '../../../shared/pagina-interior/pagina-interior';
import { Plegables } from '../../../shared/plegables/plegables';

/** Artículo 92 fracción XXVII B (antes: ece.html). La fracción XXV B está en ../ece2. */
@Component({
  selector: 'app-ece',
  imports: [PaginaInterior, Plegables],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <app-pagina-interior titulo="Artículo 92 fracción XXVII B">
      <app-plegables prefijoTitulo="Año " [secciones]="secciones" />
    </app-pagina-interior>
  `,
})
export class Ece {
  protected readonly secciones = ARTICULO_92_XXVII_B;
}
