import { NgTemplateOutlet } from '@angular/common';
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
  imports: [PaginaInterior, NgTemplateOutlet],
  templateUrl: './directorio.html',
  styles: `
    .dir-grupos {
      display: grid;
      gap: 24px;
      list-style: none;
      margin: 0;
      padding: 0;
    }
    /* Bloque del titular: contiene su tarjeta y la de su equipo */
    .dir-grupo {
      border: 1px solid var(--linea-tarjeta);
      border-radius: var(--radio);
      background: var(--fondo);
      padding: 16px;
    }
    .dir-titular {
      border-left: 4px solid var(--guinda);
    }
    .dir-equipo {
      margin-top: 16px;
    }
    .dir-titular[hidden] + .dir-equipo {
      margin-top: 0;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
  host: { style: 'display: contents' },
})
export class Directorio {
  protected readonly acercaDe = ACERCA_DE;
  protected readonly personas = DIRECTORIO.map((p) => ({ ...p, texto: textoDe(p) }));
  /** Cada titular con las personas que le siguen en el directorio hasta el siguiente titular */
  protected readonly grupos = agrupar(this.personas);

  protected readonly filtro = signal('');
  private readonly palabras = computed(() => normalizar(this.filtro().trim()).split(/\s+/).filter(Boolean));

  /** ids de las personas que coinciden con el filtro */
  protected readonly visibles = computed(() => {
    const pal = this.palabras();
    return new Set(this.personas.filter((p) => pal.every((x) => p.texto.includes(x))).map((p) => p.id));
  });

  protected grupoVisible(g: Grupo<{ id: string }>): boolean {
    const v = this.visibles();
    return v.has(g.titular.id) || g.equipo.some((p) => v.has(p.id));
  }

  protected readonly conteo = computed(() => {
    const n = this.visibles().size;
    return `${n} ${n === 1 ? 'persona' : 'personas'}${this.palabras().length ? ' con ese término' : ''}`;
  });
}

/** Cargos que encabezan un área: su bloque contiene al equipo que le sigue (Director/a, Coordinador/a, Jefe/a de la Unidad, Secretario). */
const CARGOS_TITULARES = ['Director', 'Coordinador', 'Jefa de la Unidad', 'Jefe de la Unidad', 'Secretario '];

function esTitular(cargo: string): boolean {
  return CARGOS_TITULARES.some((c) => cargo.startsWith(c));
}

interface Grupo<T> {
  titular: T;
  equipo: T[];
}

/** Agrupa en orden: un titular abre grupo y los siguientes forman su equipo (si el primero no es titular, abre grupo igual). */
function agrupar<T extends Persona>(personas: T[]): Grupo<T>[] {
  const grupos: Grupo<T>[] = [];
  for (const p of personas) {
    const ultimo = grupos.at(-1);
    if (!ultimo || esTitular(p.puestos[0].cargo)) grupos.push({ titular: p, equipo: [] });
    else ultimo.equipo.push(p);
  }
  return grupos;
}
