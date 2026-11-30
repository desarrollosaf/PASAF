import { TestBed } from '@angular/core/testing';
import { PestanaDocumentos } from '../../core/models/portal';
import { Fichas } from './fichas';

const DATOS: PestanaDocumentos[] = [
  {
    titulo: '2016',
    grupos: [
      { titulo: 'Primer trimestre', documentos: [
        { titulo: '1.- Estado situación financiera.', url: 'a.pdf' },
        { titulo: '2.- Estado de actividades.', url: 'b.pdf' },
      ] },
      { titulo: 'Segundo trimestre', documentos: [
        { titulo: '1.- Estado analítico de ingresos.', url: 'c.pdf' },
      ] },
    ],
  },
  {
    titulo: '2017',
    grupos: [{ titulo: 'Primer trimestre', documentos: [
      { titulo: 'Carpeta', url: 'docs/', tipo: 'Enlace', mismaPestana: true },
      { titulo: 'Contraloría', tipo: 'Sin enlace' },
    ] }],
  },
];

describe('Fichas', () => {
  async function crear() {
    await TestBed.configureTestingModule({ imports: [Fichas] }).compileComponents();
    const fixture = TestBed.createComponent(Fichas);
    fixture.componentRef.setInput('pestanas', DATOS);
    fixture.componentRef.setInput('etiqueta', 'Prueba');
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    return {
      el,
      fixture,
      filtrar: async (t: string) => {
        const i = el.querySelector<HTMLInputElement>('input[type=search]')!;
        i.value = t;
        i.dispatchEvent(new Event('input'));
        await fixture.whenStable();
      },
      pestana: async (n: number) => {
        el.querySelectorAll<HTMLButtonElement>('[role=tab]')[n].click();
        await fixture.whenStable();
      },
      visibles: () => [...el.querySelectorAll<HTMLElement>('.doc')].filter((d) => !d.hidden && !d.closest('[hidden]')).length,
      conteo: () => el.querySelector('.conteo')!.textContent!.trim(),
    };
  }

  it('muestra la primera pestaña con su conteo', async () => {
    const { el, visibles, conteo } = await crear();
    expect(el.querySelectorAll('[role=tab]')[0].textContent).toContain('3');
    expect(el.querySelectorAll('[role=tab]')[0].getAttribute('aria-selected')).toBe('true');
    expect(visibles()).toBe(3);
    expect(conteo()).toBe('3 documentos');
  });

  it('filtra sin acentos y oculta los grupos vacíos', async () => {
    const { el, filtrar, visibles, conteo } = await crear();
    await filtrar('ANALITICO');
    expect(visibles()).toBe(1);
    expect(conteo()).toBe('1 documento con ese término');
    const grupos = el.querySelectorAll<HTMLElement>('[role=tabpanel]:not([hidden]) > div');
    expect(grupos[0].hidden).toBe(true);
    expect(grupos[1].hidden).toBe(false);
  });

  it('el filtro sigue aplicado al cambiar de pestaña', async () => {
    const { el, filtrar, pestana, visibles, conteo } = await crear();
    await filtrar('analitico');
    await pestana(1);
    expect(visibles()).toBe(0);
    expect(conteo()).toBe('0 documentos con ese término');
    expect(el.querySelector<HTMLElement>('.vacio-lista')!.hidden).toBe(false);
  });

  it('respeta el tipo y si se abre en la misma pestaña', async () => {
    const { el, pestana } = await crear();
    await pestana(1);
    const doc = el.querySelector('[role=tabpanel]:not([hidden]) .doc')!;
    expect(doc.querySelector('.tipo')!.textContent).toBe('Enlace');
    expect(doc.querySelector('.tipo')!.classList.contains('tipo-pdf')).toBe(false);
    expect(doc.querySelector('a')!.hasAttribute('target')).toBe(false);
  });

  it('sin subgrupos y con otro ámbito: lista directa y textos de «categoría»', async () => {
    const { el, fixture, filtrar } = await crear();
    fixture.componentRef.setInput('subgrupos', false);
    fixture.componentRef.setInput('ambito', 'categoría');
    fixture.componentRef.setInput('idFiltro', 'filtro-mj');
    await fixture.whenStable();
    expect(el.querySelector('[role=tabpanel] > ul.docs')).toBeTruthy();
    expect(el.querySelector('label')!.textContent).toBe('Buscar en la categoría');
    expect(el.querySelector('label')!.getAttribute('for')).toBe('filtro-mj');
    expect(el.querySelector('#filtro-mj')).toBeTruthy();
    await filtrar('zzzz');
    expect(el.querySelector('.vacio-lista')!.textContent).toBe('No hay documentos con ese término en esta categoría.');
  });

  it('puede abrir en la última pestaña', async () => {
    const { el, fixture, visibles } = await crear();
    fixture.componentRef.setInput('inicial', 'ultima');
    await fixture.whenStable();
    const tabs = el.querySelectorAll('[role=tab]');
    expect(tabs[1].getAttribute('aria-selected')).toBe('true');
    expect(tabs[0].getAttribute('aria-selected')).toBe('false');
    expect(visibles()).toBe(2);
  });

  it('lista sin botón los documentos sin enlace, y el filtro los encuentra', async () => {
    const { el, pestana, filtrar, visibles } = await crear();
    await pestana(1);
    const docs = el.querySelectorAll('[role=tabpanel]:not([hidden]) .doc');
    expect(docs[1].querySelector('.tipo')!.textContent).toBe('Sin enlace');
    expect(docs[1].querySelector('a')).toBeNull();
    await filtrar('sin enlace');
    expect(visibles()).toBe(1);
  });
});
