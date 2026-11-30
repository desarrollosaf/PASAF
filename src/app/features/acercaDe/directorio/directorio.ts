import { ChangeDetectionStrategy, Component, computed, signal } from '@angular/core';
import { DIRECTORIO } from '../../../core/data/directorio';
import { ACERCA_DE } from '../../../core/data/menu';
import { Persona } from '../../../core/models/portal';
import { PaginaInterior } from '../../../shared/pagina-interior/pagina-interior';

/** Quita acentos y pasa a minúsculas para comparar. */
function normalizar(texto: string): string {
  return texto.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
}

/** Todo el texto visible de la tarjeta, para que el filtro busque igual que en el portal anterior. */
function textoDe(p: Persona): string {
  return normalizar([p.nombre, p.area, ...p.puestos.flatMap((q) => [q.cargo, q.telefono ?? '', q.correo ?? ''])].join(' '));
}

@Component({
  selector: 'app-directorio',
  imports: [PaginaInterior],
  templateUrl: './directorio.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
})
export class Directorio {
  protected readonly acercaDe = ACERCA_DE;
  protected readonly personas = DIRECTORIO.map((p) => ({ ...p, texto: textoDe(p) }));

  protected readonly filtro = signal('');
  private readonly palabras = computed(() => normalizar(this.filtro().trim()).split(/\s+/).filter(Boolean));

  /** ids de las personas que coinciden con el filtro */
  protected readonly visibles = computed(() => {
    const pal = this.palabras();
    return new Set(this.personas.filter((p) => pal.every((x) => p.texto.includes(x))).map((p) => p.id));
  });

  protected readonly conteo = computed(() => {
    const n = this.visibles().size;
    return `${n} ${n === 1 ? 'persona' : 'personas'}${this.palabras().length ? ' con ese término' : ''}`;
  });
}
