import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ARCHIVO_DOCUMENTOS, ARCHIVO_FUNCIONES, ARCHIVO_OBJETIVO, ARCHIVO_TITULO } from '../../../core/data/archivo-general';
import { DocumentoRenglon } from '../../../shared/documento/documento';
import { PaginaInterior } from '../../../shared/pagina-interior/pagina-interior';

/** Archivo General: Unidad Coordinadora de Gestión Documental y Administración de Archivos (antes: archivo_g.html). */
@Component({
  selector: 'app-archivo',
  imports: [PaginaInterior, DocumentoRenglon],
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
  template: `
    <app-pagina-interior [titulo]="titulo">
      <h2>Objetivo Principal</h2>
      <p>{{ objetivo }}</p>
      <h2>Funciones</h2>
      @for (f of funciones; track $index) { <p>{{ f }}</p> }
      @for (g of documentos; track g.titulo) {
        <h2>{{ g.titulo }}</h2>
        <ul class="docs">
          @for (d of g.documentos; track $index) {
            <li class="doc" [appDocumento]="d"></li>
          }
        </ul>
      }
    </app-pagina-interior>
  `,
})
export class Archivo {
  protected readonly titulo = ARCHIVO_TITULO;
  protected readonly objetivo = ARCHIVO_OBJETIVO;
  protected readonly funciones = ARCHIVO_FUNCIONES;
  protected readonly documentos = ARCHIVO_DOCUMENTOS;
}
