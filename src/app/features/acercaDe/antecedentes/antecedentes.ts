import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ANTECEDENTES, ANTECEDENTES_ENTRADA } from '../../../core/data/antecedentes';
import { ACERCA_DE } from '../../../core/data/menu';
import { PaginaInterior } from '../../../shared/pagina-interior/pagina-interior';

@Component({
  selector: 'app-antecedentes',
  imports: [PaginaInterior],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <app-pagina-interior titulo="Antecedentes" seccion="Acerca de la Secretaría" [hermanas]="acercaDe">
      <p class="entrada">{{ entrada }}</p>
      <ol class="cronologia">
        @for (h of hitos; track $index) {
          <li>
            <span class="fecha">{{ h.fecha }}</span>
            @for (p of h.parrafos; track $index) { <p>{{ p }}</p> }
          </li>
        }
      </ol>
    </app-pagina-interior>
  `,
   styles: `
    .entrada,
    .cronologia p {
      text-align: justify;
      hyphens: auto;
    }
  `,
})
export class Antecedentes {
  protected readonly acercaDe = ACERCA_DE;
  protected readonly entrada = ANTECEDENTES_ENTRADA;
  protected readonly hitos = ANTECEDENTES;
}
