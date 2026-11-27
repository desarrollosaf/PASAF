import { ChangeDetectionStrategy, Component, ElementRef, HostListener, computed, inject, signal } from '@angular/core';
import { BUSQUEDA_SECCIONES } from '../../../core/data/busqueda-secciones';
import { EntradaBusqueda } from '../../../core/models/entrada-busqueda';

interface GrupoResultados {
  nombre: string;
  entradas: { entrada: EntradaBusqueda; indice: number }[];
}

const GRUPOS: [NonNullable<EntradaBusqueda['c']>, string][] = [
  ['s', 'Secciones'],
  ['p', 'Personas'],
  ['d', 'Documentos'],
];
const MAX_POR_GRUPO = 5;

/** Quita acentos y pasa a minúsculas para comparar. */
function normalizar(texto: string): string {
  return texto.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

@Component({
  selector: 'app-buscador',
  templateUrl: './buscador.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
})
export class Buscador {
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  /** Secciones: llegan con la página. Personas y documentos: se cargan al usar el buscador. */
  private readonly indice = signal<EntradaBusqueda[]>(BUSQUEDA_SECCIONES);
  private contenidoPedido = false;

  protected readonly consulta = signal('');
  protected readonly abierto = signal(false);
  protected readonly activo = signal(-1);

  protected readonly grupos = computed<GrupoResultados[]>(() => {
    const t = normalizar(this.consulta().trim());
    if (!t) return [];
    const palabras = t.split(/\s+/);
    const porGrupo: Record<string, EntradaBusqueda[]> = { s: [], p: [], d: [] };
    for (const e of this.indice()) {
      const lista = porGrupo[e.c ?? 's'];
      if (lista.length >= MAX_POR_GRUPO) continue;
      const pajar = normalizar(`${e.t} ${e.g ?? ''} ${e.k ?? ''}`);
      if (palabras.every((p) => pajar.includes(p))) lista.push(e);
    }
    let n = 0;
    return GRUPOS.filter(([c]) => porGrupo[c].length).map(([c, nombre]) => ({
      nombre,
      entradas: porGrupo[c].map((entrada) => ({ entrada, indice: n++ })),
    }));
  });

  protected readonly total = computed(() => this.grupos().reduce((s, g) => s + g.entradas.length, 0));
  protected readonly visible = computed(() => this.abierto() && this.consulta().trim() !== '');

  protected alEscribir(valor: string): void {
    this.consulta.set(valor);
    this.activo.set(-1);
    this.abierto.set(true);
  }

  protected alEnfocar(): void {
    this.pedirContenido();
    if (this.consulta().trim()) this.abierto.set(true);
  }

  private async pedirContenido(): Promise<void> {
    if (this.contenidoPedido) return;
    this.contenidoPedido = true;
    const { BUSQUEDA_CONTENIDO } = await import('../../../core/data/busqueda-contenido');
    this.indice.update((actual) => [...actual, ...BUSQUEDA_CONTENIDO]);
  }

  protected alTeclear(evento: KeyboardEvent): void {
    if (evento.key === 'Escape') {
      this.ocultar();
      return;
    }
    const total = this.total();
    if (!total || (evento.key !== 'ArrowDown' && evento.key !== 'ArrowUp')) return;
    evento.preventDefault();
    this.abierto.set(true);
    const a = this.activo();
    this.activo.set(evento.key === 'ArrowDown' ? (a + 1) % total : (a - 1 + total) % total);
    this.opcion(this.activo())?.scrollIntoView({ block: 'nearest' });
  }

  /* «Buscar» o Enter: abre el resultado marcado (o el primero) */
  protected alEnviar(evento: Event): void {
    evento.preventDefault();
    this.abierto.set(true);
    this.opcion(Math.max(this.activo(), 0))?.click();
  }

  private opcion(i: number): HTMLAnchorElement | null {
    return this.host.nativeElement.querySelector<HTMLAnchorElement>(`#res-${i}`);
  }

  private ocultar(): void {
    this.abierto.set(false);
    this.activo.set(-1);
  }

  @HostListener('document:click', ['$event.target'])
  protected clicFuera(destino: EventTarget | null): void {
    if (!this.host.nativeElement.querySelector('form')?.contains(destino as Node)) this.ocultar();
  }
}
