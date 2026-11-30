import { ChangeDetectionStrategy, Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UNIDADES } from '../../core/data/unidades';
import { PaginaInterior } from '../../shared/pagina-interior/pagina-interior';

@Component({
  selector: 'app-unidades-admin',
  imports: [PaginaInterior, RouterLink],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <app-pagina-interior titulo="Unidades Administrativas">
      <div class="unidades">
        @for (u of unidades; track u.id) {
          <section class="unidad" [id]="u.id">
            <h2>{{ u.nombre }}</h2>
            @for (p of u.parrafos; track $index) { <p>{{ p }}</p> }
            @if (u.ligas?.length) {
              <ul class="ligas">
                @for (l of u.ligas; track l.url) {
                  <li>
                    @if (l.ruta) {
                      <a [routerLink]="l.ruta">{{ l.texto }}</a>
                    } @else {
                      <a [href]="l.url" [attr.target]="l.externo ? '_blank' : null" [attr.rel]="l.externo ? 'noopener' : null">{{ l.texto }}</a>
                    }
                  </li>
                }
              </ul>
            }
          </section>
        }
      </div>
    </app-pagina-interior>
  `,
})
export class UnidadesAdmin {
  protected readonly unidades = UNIDADES;
}
