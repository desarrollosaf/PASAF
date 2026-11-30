import { ChangeDetectionStrategy, Component } from '@angular/core';
import { FILOSOFIA, FILOSOFIA_ENTRADA } from '../../../core/data/filosofia';
import { ACERCA_DE } from '../../../core/data/menu';
import { PaginaInterior } from '../../../shared/pagina-interior/pagina-interior';

@Component({
  selector: 'app-filosofia',
  imports: [PaginaInterior],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <app-pagina-interior titulo="Filosofía" seccion="Acerca de la Secretaría" [hermanas]="acercaDe">
      <p class="entrada">{{ entrada }}</p>
      <div class="filo">
        @for (t of tarjetas; track t.titulo) {
          <article><h2>{{ t.titulo }}</h2><p>{{ t.texto }}</p></article>
        }
      </div>
    </app-pagina-interior>
  `,
  // Texto justificado; hyphens evita huecos grandes entre palabras (el sitio tiene lang="es")
  styles: `
    .entrada,
    .filo p {
      text-align: justify;
      hyphens: auto;
    }
  `,
})
export class Filosofia {
  protected readonly acercaDe = ACERCA_DE;
  protected readonly entrada = FILOSOFIA_ENTRADA;
  protected readonly tarjetas = FILOSOFIA;
}
