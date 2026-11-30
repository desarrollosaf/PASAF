import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component, ElementRef, computed, input, linkedSignal, signal, viewChildren } from '@angular/core';
import { Documento, PestanaDocumentos } from '../../core/models/portal';
import { DocumentoRenglon, tipoDe } from '../documento/documento';

/** Quita acentos y pasa a minúsculas para comparar. */
function normalizar(texto: string): string {
  return texto.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

/** Texto en el que busca el filtro: el mismo que veía el filtro del portal anterior en cada renglón. */
function textoDe(d: Documento): string {
  if (!d.url) return normalizar(`${d.titulo} ${tipoDe(d)}`);
  return normalizar(`${d.titulo} ${tipoDe(d)} Ver: ${d.titulo}${d.mismaPestana ? '' : ' (se abre en pestaña nueva)'}`);
}

/**
 * Lista de documentos con pestañas, filtro de texto y conteo (antes: `data-lista` en portal.js).
 * El filtro busca solo dentro de la pestaña elegida; los grupos sin resultados se ocultan.
 *
 * Uso:
 *   <app-fichas prefijo="t1" etiqueta="Información presupuestal y contable" [pestanas]="datos" />
 */
@Component({
  selector: 'app-fichas',
  imports: [NgTemplateOutlet, DocumentoRenglon],
  templateUrl: './fichas.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
})
export class Fichas {
  readonly pestanas = input.required<PestanaDocumentos[]>();
  /** Nombre accesible de la lista de pestañas */
  readonly etiqueta = input.required<string>();
  /** Prefijo de los id (por si hay más de una lista en la página) */
  readonly prefijo = input('t1');
  readonly singular = input('documento');
  readonly plural = input('documentos');
  /** Cómo se llama cada pestaña en los textos («pestaña», «categoría»…) */
  readonly ambito = input('pestaña');
  /** id del campo de búsqueda (por omisión, `<prefijo>-filtro`) */
  readonly idFiltro = input<string>();
  /** false = cada pestaña es una sola lista, sin contenedores de subgrupo (como Marco Jurídico) */
  readonly subgrupos = input(true);
  /** Pestaña abierta al entrar: un índice, o 'ultima' (p. ej. el año más reciente al final de la lista) */
  readonly inicial = input<number | 'ultima'>(0);

  protected readonly idDelFiltro = computed(() => this.idFiltro() ?? `${this.prefijo()}-filtro`);

  protected readonly seleccionada = linkedSignal(() => {
    const i = this.inicial();
    return i === 'ultima' ? Math.max(this.pestanas().length - 1, 0) : i;
  });
  protected readonly filtro = signal('');
  private readonly botones = viewChildren<ElementRef<HTMLButtonElement>>('pestana');

  /** Número de documentos de cada pestaña (se muestra junto al título) */
  protected readonly cuentas = computed(() =>
    this.pestanas().map((p) => p.grupos.reduce((s, g) => s + g.documentos.length, 0)),
  );

  private readonly palabras = computed(() => normalizar(this.filtro().trim()).split(/\s+/).filter(Boolean));

  /** Por pestaña y grupo, qué documentos coinciden con el filtro (solo se calcula la pestaña elegida). */
  protected readonly visibles = computed(() => {
    const pal = this.palabras();
    const p = this.pestanas()[this.seleccionada()];
    return p.grupos.map((g) => g.documentos.map((d) => !pal.length || pal.every((x) => textoDe(d).includes(x))));
  });

  protected readonly total = computed(() => this.visibles().flat().filter(Boolean).length);

  protected readonly conteo = computed(() => {
    const n = this.total();
    return `${n} ${n === 1 ? this.singular() : this.plural()}${this.palabras().length ? ' con ese término' : ''}`;
  });

  protected elegir(i: number, conFoco = false): void {
    this.seleccionada.set(i);
    if (conFoco) this.botones()[i]?.nativeElement.focus();
  }

  protected teclaEnPestana(evento: KeyboardEvent, i: number): void {
    const n = this.pestanas().length;
    const d = evento.key === 'ArrowRight' ? 1 : evento.key === 'ArrowLeft' ? -1 : 0;
    if (evento.key === 'Home') { evento.preventDefault(); this.elegir(0, true); }
    else if (evento.key === 'End') { evento.preventDefault(); this.elegir(n - 1, true); }
    else if (d) { evento.preventDefault(); this.elegir((i + d + n) % n, true); }
  }

  /** ¿El documento d del grupo g de la pestaña p está visible? (las demás pestañas ya están ocultas completas) */
  protected esVisible(p: number, g: number, d: number): boolean {
    return p !== this.seleccionada() || this.visibles()[g][d];
  }

  protected grupoVisible(p: number, g: number): boolean {
    return p !== this.seleccionada() || this.visibles()[g].some(Boolean);
  }
}
