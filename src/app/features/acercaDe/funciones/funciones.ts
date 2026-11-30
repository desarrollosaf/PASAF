import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FUNCIONES, FUNCIONES_OBJETIVO } from '../../../core/data/funciones';
import { ACERCA_DE } from '../../../core/data/menu';
import { PaginaInterior } from '../../../shared/pagina-interior/pagina-interior';

@Component({
  selector: 'app-funciones',
  imports: [PaginaInterior],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <app-pagina-interior titulo="Funciones" seccion="Acerca de la Secretaría" [hermanas]="acercaDe">
      <div class="destacado"><h2>Objetivo</h2><p>{{ objetivo }}</p></div>
      <h2>Funciones</h2>
      <ul class="lista-inst">
        @for (f of funciones; track $index) { <li>{{ f }}</li> }
      </ul>
    </app-pagina-interior>
  `,
})
export class Funciones {
  protected readonly acercaDe = ACERCA_DE;
  protected readonly objetivo = FUNCIONES_OBJETIVO;
  protected readonly funciones = FUNCIONES;
}
