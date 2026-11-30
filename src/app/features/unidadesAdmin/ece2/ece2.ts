import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ARTICULO_92_XXV_B } from '../../../core/data/articulo-92-xxv-b';
import { Fichas } from '../../../shared/fichas/fichas';
import { PaginaInterior } from '../../../shared/pagina-interior/pagina-interior';

/** Artículo 92 fracción XXV B (antes: ece2.html). */
@Component({
  selector: 'app-ece2',
  imports: [PaginaInterior, Fichas],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <app-pagina-interior titulo="Artículo 92 fracción XXV B">
      <app-fichas prefijo="t1" etiqueta="Artículo 92 fracción XXV B" [pestanas]="pestanas" />
    </app-pagina-interior>
  `,
})
export class Ece2 {
  protected readonly pestanas = ARTICULO_92_XXV_B;
}
