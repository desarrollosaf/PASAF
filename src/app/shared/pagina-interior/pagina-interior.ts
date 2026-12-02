import { ChangeDetectionStrategy, Component, afterNextRender, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { Bloque, Enlace } from '../../core/models/portal';
import { DocumentoRenglon } from '../documento/documento';
import { Icono } from '../icono/icono';

/**
 * Esqueleto de las páginas interiores del portal:
 * cabecera con mural y migas, barra lateral con las páginas hermanas y el cuerpo (contenido proyectado).
 *
 * Uso:
 *   <app-pagina-interior titulo="Antecedentes" seccion="Acerca de la Secretaría" [hermanas]="acercaDe">
 *     ...contenido...
 *   </app-pagina-interior>
 */
@Component({
  selector: 'app-pagina-interior',
  imports: [RouterLink, RouterLinkActive, DocumentoRenglon, Icono],
  templateUrl: './pagina-interior.html',
  // Botón «Regresar a …» alineado arriba a la derecha del cuerpo
  styles: `.regreso { display: flex; justify-content: flex-end; }`,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
})
export class PaginaInterior {
  readonly titulo = input.required<string>();
  /** Sección a la que pertenece (aparece en las migas y en la barra lateral) */
  readonly seccion = input<string>();
  /** Páginas hermanas para la barra lateral; sin ellas la página va a una sola columna */
  readonly hermanas = input<Enlace[]>([]);
  /** Texto opcional bajo el título */
  readonly bajada = input<string>();
  /** Contenido de la página como bloques (se dibujan antes del contenido proyectado) */
  readonly bloques = input<Bloque[]>([]);
  /** Botón «Regresar a …» al inicio del cuerpo (p. ej. de una subpágina a su página principal); usa `ruta` si la hay */
  readonly regreso = input<Enlace>();

  /** En pantallas angostas la barra lateral empieza plegada */
  protected readonly lateralAbierta = !(typeof matchMedia === 'function' && matchMedia('(max-width: 940px)').matches);

  constructor() {
    // Si la dirección trae #ancla (p. ej. desde el buscador de la portada), se lleva a la vista ese elemento
    afterNextRender(() => {
      const id = decodeURIComponent(location.hash.slice(1));
      if (id) setTimeout(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }), 60);
    });
  }
}
