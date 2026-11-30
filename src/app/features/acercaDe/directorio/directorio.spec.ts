import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { DIRECTORIO } from '../../../core/data/directorio';
import { Directorio } from './directorio';

describe('Directorio', () => {
  async function crear() {
    await TestBed.configureTestingModule({ imports: [Directorio], providers: [provideRouter([])] }).compileComponents();
    const fixture = TestBed.createComponent(Directorio);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    const filtrar = async (texto: string) => {
      const input = el.querySelector<HTMLInputElement>('#filtro-dir')!;
      input.value = texto;
      input.dispatchEvent(new Event('input'));
      await fixture.whenStable();
    };
    const visibles = () => el.querySelectorAll('.persona:not([hidden])').length;
    const conteo = () => el.querySelector('.conteo')!.textContent!.trim();
    const vacioOculto = () => el.querySelector<HTMLElement>('.vacio-lista')!.hidden;
    return { filtrar, visibles, conteo, vacioOculto };
  }

  it('muestra a todas las personas al inicio', async () => {
    const { visibles, conteo, vacioOculto } = await crear();
    expect(visibles()).toBe(DIRECTORIO.length);
    expect(conteo()).toBe(`${DIRECTORIO.length} personas`);
    expect(vacioOculto()).toBe(true);
  });

  it('filtra sin importar acentos ni mayúsculas', async () => {
    const { filtrar, visibles, conteo } = await crear();
    await filtrar('CESAR rangel');
    expect(visibles()).toBe(1);
    expect(conteo()).toBe('1 persona con ese término');
  });

  it('busca por extensión y por cargo', async () => {
    const { filtrar, visibles } = await crear();
    await filtrar('6307'); // segundo puesto de Héctor Luciano (OSFEM)
    expect(visibles()).toBe(1);
    await filtrar('directora');
    expect(visibles()).toBe(DIRECTORIO.filter((p) => p.puestos.some((q) => /directora/i.test(q.cargo))).length);
  });

  it('avisa cuando no hay resultados', async () => {
    const { filtrar, visibles, conteo, vacioOculto } = await crear();
    await filtrar('zzzz');
    expect(visibles()).toBe(0);
    expect(conteo()).toBe('0 personas con ese término');
    expect(vacioOculto()).toBe(false);
  });
});
