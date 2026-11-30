import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MARCO_JURIDICO } from '../../core/data/marco-juridico';
import { Fichas } from '../../shared/fichas/fichas';
import { PaginaInterior } from '../../shared/pagina-interior/pagina-interior';

/** Marco Jurídico (antes: m_juridico.html). */
@Component({
  selector: 'app-marco-juridico',
  imports: [PaginaInterior, Fichas],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <app-pagina-interior titulo="Marco Jurídico">
      <app-fichas prefijo="mj" idFiltro="filtro-mj" ambito="categoría" [subgrupos]="false"
        etiqueta="Categorías del marco jurídico" [pestanas]="categorias" />
    </app-pagina-interior>
  `,
})
export class MarcoJuridico {
  protected readonly categorias = MARCO_JURIDICO;
}
