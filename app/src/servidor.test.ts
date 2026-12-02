// Modo servidor: qué llamadas salen de cada cosa que hace el líder en Riders (sin base de datos).
// La ida y vuelta completa con la base está en app-ministerio/supabase/pruebas/riders-ida-y-vuelta.test.ts.
import { describe, expect, test } from 'vitest';
import type { AppData } from './model';
import { ejemplos, eventoVacio } from './seed';
import { nuevaVersion } from './versiones';
import { alinearConServidor, armarAppData, baseEvento, cambiosParaGuardar, versionesTrasGuardar, type Filas } from './servidor';
import { migrar } from './store';

const datos = (): AppData => ({ version: 1, ministerios: ejemplos('es'), idioma: 'es', modo: 'pro' });
const ops = (a: AppData, b: AppData) => cambiosParaGuardar(a, b).map((l) => `${l.op}${'ref' in l ? `:${l.ref}` : ''}`);

describe('qué se manda al guardar', () => {
  test('sin cambios no se manda nada', () => {
    const d = datos();
    expect(cambiosParaGuardar(d, structuredClone(d))).toEqual([]);
  });

  test('integrantes: crear, editar, mover y borrar', () => {
    const a = datos();
    const m = a.ministerios[0];
    const [i0, i1] = m.integrantes;

    const crear = structuredClone(a);
    crear.ministerios[0].integrantes.push({ id: 'int_nuevo', nombre: 'Nueva', partes: [] });
    expect(ops(a, crear)).toEqual(['crear_membresia:int_nuevo']);

    const editar = structuredClone(a);
    editar.ministerios[0].integrantes[0].nombre = 'Otro nombre';
    expect(ops(a, editar)).toEqual([`guardar_membresia:${i0.id}`]);

    const mover = structuredClone(a);
    const l = mover.ministerios[0].integrantes;
    [l[0], l[1]] = [l[1], l[0]];
    expect(ops(a, mover).sort()).toEqual([`guardar_membresia:${i0.id}`, `guardar_membresia:${i1.id}`].sort());

    const borrar = structuredClone(a);
    borrar.ministerios[0].integrantes.shift();
    expect(ops(a, borrar)).toContain(`borrar_membresia:${i0.id}`);
  });

  test('eventos: crear, duplicar, borrar; solo lo técnico manda base = null', () => {
    const a = datos();
    const ev = a.ministerios[0].eventos[0];

    const crear = structuredClone(a);
    crear.ministerios[0].eventos.push({ ...eventoVacio('Nuevo'), id: 'ev_nuevo' });
    const c = cambiosParaGuardar(a, crear);
    expect(c).toEqual([expect.objectContaining({ op: 'guardar_evento', ref: 'ev_nuevo', nuevo: true })]);

    const duplicar = structuredClone(a);
    duplicar.ministerios[0].eventos.push({ ...structuredClone(ev), id: 'ev_copia', versiones: [] });
    expect(ops(a, duplicar)).toEqual(['guardar_evento:ev_copia']);

    const tecnico = structuredClone(a);
    tecnico.ministerios[0].eventos[0].hospitalidad = 'Agua y café';
    expect(cambiosParaGuardar(a, tecnico)).toEqual([expect.objectContaining({ op: 'guardar_evento', base: null, nuevo: false })]);

    const base = structuredClone(a);
    base.ministerios[0].eventos[0].lugar = 'Otro lugar';
    const g = cambiosParaGuardar(a, base)[0];
    expect(g.op === 'guardar_evento' && g.base?.lugar).toBe('Otro lugar');

    const borrar = structuredClone(a);
    borrar.ministerios[0].eventos.shift();
    expect(ops(a, borrar)).toContain(`borrar_evento:${ev.id}`);
  });

  test('emitir una versión se manda sola, una vez', () => {
    const a = datos();
    const b = structuredClone(a);
    const m = b.ministerios[0];
    m.eventos[0].versiones.push(nuevaVersion(m, m.eventos[0], 'es'));
    expect(ops(a, b)).toEqual([`emitir_version:${m.eventos[0].id}`]);
    expect(ops(b, structuredClone(b))).toEqual([]);
  });

  test('crear y borrar un ministerio', () => {
    const a = datos();
    const b = structuredClone(a);
    const nuevo = b.ministerios.pop()!;
    expect(ops(a, b)).toEqual(['borrar_ministerio']);
    expect(ops(b, a)[0]).toBe('crear_ministerio');
    expect(ops(b, a).filter((o) => o.startsWith('crear_membresia')).length).toBe(nuevo.integrantes.length);
  });

  test('E1: guardar a un músico no manda su teléfono, y sin partes no manda instrumento', () => {
    const a = datos();
    const b = structuredClone(a);
    const l = b.ministerios[0].integrantes;
    [l[0], l[1]] = [l[1], l[0]]; // reordenar manda a los dos
    l.push({ id: 'int_sin_partes', nombre: 'Nuevo', partes: [] });
    const pz = cambiosParaGuardar(a, b).filter((x) => x.op === 'guardar_membresia' || x.op === 'crear_membresia');
    expect(pz.length).toBe(3);
    for (const x of pz) expect(JSON.parse(JSON.stringify(x.p))).not.toHaveProperty('contacto');
    const conPartes = pz.find((x) => x.op === 'guardar_membresia')!;
    expect(conPartes.p.instrumento_funcion).toBeTruthy();
    expect(JSON.parse(JSON.stringify(pz.find((x) => x.op === 'crear_membresia')!.p))).not.toHaveProperty('instrumento_funcion');
  });

  test('RC-5: un evento sin fecha no manda la marca de "fecha por revisar"', () => {
    const base = JSON.parse(JSON.stringify(baseEvento({ ...eventoVacio('X'), fecha: '' }, 0)));
    expect(base).not.toHaveProperty('fecha_por_revisar');
  });

  test('E2: tras guardar una parte, solo se adopta la versión de esa parte', () => {
    const e = { id: 'u', base: 3, rider: 5, versiones: 1 };
    const g = { id: 'u', version_base: 9, version_rider: 6 }; // Management ya había subido la base a 9
    expect(versionesTrasGuardar(e, { nuevo: false, base: null, rider: {} }, g)).toEqual({ id: 'u', base: 3, rider: 6, versiones: 1 });
    expect(versionesTrasGuardar(e, { nuevo: false, base: {}, rider: null }, { ...g, version_base: 4 })).toEqual({ id: 'u', base: 4, rider: 5, versiones: 1 });
    expect(versionesTrasGuardar(undefined, { nuevo: true, base: {}, rider: {} }, g)).toEqual({ id: 'u', base: 9, rider: 6, versiones: 0 });
  });

  test('una fecha que no es fecha se manda vacía y marcada; el texto queda en lo técnico', () => {
    const ev = { ...eventoVacio('X'), fecha: 'el sábado que viene', horarios: { llegada: 'temprano', montaje: '', prueba: '', participacion: '' } };
    expect(baseEvento(ev, 0)).toMatchObject({ fecha: null, fecha_por_revisar: true, hora_llegada: null });
    expect(baseEvento({ ...ev, fecha: '2027-02-13', horarios: { ...ev.horarios, llegada: '17:00' } }, 0)).toMatchObject({
      fecha: '2027-02-13',
      fecha_por_revisar: false,
      hora_llegada: '17:00',
    });
  });
});

describe('armar desde el servidor', () => {
  const filas = (): Filas => ({
    ministerios: [{ id: 'u-m', ref_riders: 'min_1', nombre: 'M', contacto: '', descripcion: '', alcance: '', marca: null, archivado: false, datos: {}, version: 1 }],
    roles: [{ ministerio_id: 'u-m', rol: 'coordinador' }],
    membresias: [
      {
        id: 'u-1',
        ministerio_id: 'u-m',
        tipo: 'musico',
        ref_riders: 'u-1',
        nombre_mostrar: 'Ana',
        instrumento_funcion: 'Bajo',
        contacto: null,
        orden: 0,
        ficha: { nombre: 'Ana', partes: [] },
        solo_evento_id: 'u-e',
        version: 1,
      },
      {
        id: 'u-2',
        ministerio_id: 'u-m',
        tipo: 'equipo',
        ref_riders: 'eq_1',
        nombre_mostrar: 'Sala',
        instrumento_funcion: 'FOH',
        contacto: '555',
        orden: 1,
        ficha: { id: 'eq_1', nombre: 'Sala', funcion: 'FOH' },
        solo_evento_id: null,
        version: 1,
      },
    ],
    eventos: [
      {
        id: 'u-e',
        ministerio_id: 'u-m',
        ref_riders: 'u-e',
        nombre: 'De Management',
        lugar: 'L',
        lugar_maps_url: null,
        fecha: '2027-03-01',
        fecha_fin: null,
        hora_llegada: '18:00:00',
        notas: '',
        notas_internas: '',
        archivado: false,
        orden: 0,
        fecha_por_revisar: false,
        version: 1,
      },
    ],
    riders: [{ evento_id: 'u-e', datos: {}, version: 1 }],
    versiones: [],
  });

  test('lo que nace en Management se completa como algo nuevo de Riders', () => {
    const { data, indice } = armarAppData(filas(), { idioma: 'es', modo: 'pro' });
    const m = data.ministerios[0];
    expect(m.integrantes[0]).toMatchObject({ id: 'u-1', nombre: 'Ana', partes: [], soloEventoId: 'u-e' });
    expect(m.equipo?.[0]).toMatchObject({ id: 'eq_1', funcion: 'FOH', telefono: '555' });
    const ev = m.eventos[0];
    expect(ev).toMatchObject({ id: 'u-e', nombre: 'De Management', fecha: '2027-03-01', participaciones: [], versiones: [] });
    expect(ev.horarios.llegada).toBe('18:00');
    expect(indice.ministerios.min_1).toEqual({ id: 'u-m', version: 1, rol: 'coordinador' });
  });
});

describe('renovar lo confirmado sin borrar lo de otros', () => {
  test('lo que otra persona creó se agrega a la pantalla y no sale como borrado', () => {
    const vieja = datos();
    const pantalla = structuredClone(vieja);
    pantalla.ministerios[0].eventos[0].lugar = 'Cambio sin guardar';
    const nueva = structuredClone(vieja);
    nueva.ministerios[0].eventos.push({ ...eventoVacio('De Management'), id: 'ev_de_otro' });
    nueva.ministerios[0].integrantes.push({ id: 'int_de_otro', nombre: 'Otro', partes: [] });
    const r = alinearConServidor(vieja, nueva, pantalla);
    expect(r.ministerios[0].eventos.some((e) => e.id === 'ev_de_otro')).toBe(true);
    expect(r.ministerios[0].eventos[0].lugar).toBe('Cambio sin guardar');
    const llamadas = cambiosParaGuardar(nueva, r);
    expect(llamadas.map((l) => l.op)).toEqual(['guardar_evento']); // solo lo propio, nada de borrar
  });

  test('lo que otra persona borró no regresa con el siguiente guardado', () => {
    const vieja = datos();
    const [juan] = vieja.ministerios[0].integrantes;
    const [ev0] = vieja.ministerios[0].eventos;
    const pantalla = structuredClone(vieja);
    pantalla.ministerios[0].eventos[1].lugar = 'Cambio sin guardar';
    pantalla.ministerios[0].integrantes.push({ id: 'int_mio', nombre: 'Mía, sin guardar', partes: [] });
    const nueva = structuredClone(vieja);
    nueva.ministerios[0].integrantes.shift(); // otra persona borró a Juan
    nueva.ministerios[0].eventos.shift(); // y un evento
    const r = alinearConServidor(vieja, nueva, pantalla);
    expect(r.ministerios[0].integrantes.some((i) => i.id === juan.id)).toBe(false);
    expect(r.ministerios[0].eventos.some((e) => e.id === ev0.id)).toBe(false);
    expect(r.ministerios[0].integrantes.some((i) => i.id === 'int_mio')).toBe(true);
    expect(
      cambiosParaGuardar(nueva, r)
        .map((l) => `${l.op}${'ref' in l ? `:${l.ref}` : ''}`)
        .sort(),
    ).toEqual([`guardar_evento:${pantalla.ministerios[0].eventos[1].id}`, 'crear_membresia:int_mio'].sort());
  });

  test('un ministerio que otra persona borró no se vuelve a crear', () => {
    const vieja = datos();
    const nueva = structuredClone(vieja);
    const borrado = nueva.ministerios.shift()!;
    const r = alinearConServidor(vieja, nueva, structuredClone(vieja));
    expect(r.ministerios.some((m) => m.id === borrado.id)).toBe(false);
    expect(cambiosParaGuardar(nueva, r)).toEqual([]);
  });

  test('E3: lo que otra persona cambió y aquí no se tocó se toma del servidor, y el guardado no lo pisa', () => {
    const vieja = datos();
    const pantalla = structuredClone(vieja);
    pantalla.ministerios[0].eventos[1].lugar = 'Lo mío';
    const nueva = structuredClone(vieja);
    nueva.ministerios[0].eventos[0].lugar = 'Lo de Management';
    nueva.ministerios[0].integrantes[0].nombre = 'Juan (corregido en Management)';
    nueva.ministerios[0].contacto = 'Contacto nuevo';
    const choques: string[] = [];
    const r = alinearConServidor(vieja, nueva, pantalla, { choques });
    expect(choques).toEqual([]);
    expect(r.ministerios[0].eventos[0].lugar).toBe('Lo de Management');
    expect(r.ministerios[0].eventos[1].lugar).toBe('Lo mío');
    expect(r.ministerios[0].integrantes[0].nombre).toBe('Juan (corregido en Management)');
    expect(r.ministerios[0].contacto).toBe('Contacto nuevo');
    expect(ops(nueva, r)).toEqual([`guardar_evento:${vieja.ministerios[0].eventos[1].id}`]); // solo lo propio
  });

  test('E3: si las dos personas cambiaron lo mismo es choque; se queda lo mío, o lo de la otra si se elige', () => {
    const vieja = datos();
    const pantalla = structuredClone(vieja);
    pantalla.ministerios[0].eventos[0].lugar = 'Lo mío';
    pantalla.ministerios[0].eventos[1].notas = 'Nota mía, sin choque';
    const nueva = structuredClone(vieja);
    nueva.ministerios[0].eventos[0].lugar = 'Lo de la otra';
    const choques: string[] = [];
    expect(alinearConServidor(vieja, nueva, pantalla, { choques }).ministerios[0].eventos[0].lugar).toBe('Lo mío');
    expect(choques).toEqual(['evento']);
    const otra = alinearConServidor(vieja, nueva, pantalla, { preferirServidor: true });
    expect(otra.ministerios[0].eventos[0].lugar).toBe('Lo de la otra');
    expect(otra.ministerios[0].eventos[1].notas).toBe('Nota mía, sin choque'); // lo que no chocó se queda
  });

  test('CI-4: si otra persona borró un evento que aquí se cambió, se quita y se anota para avisar', () => {
    const vieja = datos();
    const pantalla = structuredClone(vieja);
    pantalla.ministerios[0].eventos[0].lugar = 'Cambio sin guardar';
    const nueva = structuredClone(vieja);
    nueva.ministerios[0].eventos.shift();
    const borrados: string[] = [];
    const r = alinearConServidor(vieja, nueva, pantalla, { borrados });
    expect(r.ministerios[0].eventos.some((e) => e.id === vieja.ministerios[0].eventos[0].id)).toBe(false);
    expect(borrados).toEqual(['evento']);
  });

  test('reordenar la lista no manda a guardar a los invitados de un evento', () => {
    const a = datos();
    a.ministerios[0].integrantes.push({ id: 'int_inv', nombre: 'Inv', partes: [], soloEventoId: 'ev_x' });
    const b = structuredClone(a);
    const l = b.ministerios[0].integrantes;
    [l[0], l[1]] = [l[1], l[0]];
    const inv = l.pop()!;
    l.splice(1, 0, inv); // el invitado cambia de lugar
    expect(cambiosParaGuardar(a, b).some((x) => 'ref' in x && x.ref === 'int_inv')).toBe(false);
  });
});

describe('D-136: las migraciones llegan a los datos del servidor', () => {
  test('las de cada carga se aplican y suben con el siguiente guardado, y no vuelven a cambiar nada', () => {
    const crudo = datos();
    const dueno = crudo.ministerios[0].integrantes[0];
    dueno.partes[0].variantes[0].nombre = 'Sencilla (gear.stereo=true, default)'; // como lo traía Live Planner, antes de D-099
    const migrada = migrar(structuredClone(crudo), true);
    expect(migrada.ministerios[0].integrantes[0].partes[0].variantes[0].nombre).toBe('Sencilla');
    expect(ops(crudo, migrada)).toEqual([`guardar_membresia:${dueno.id}`]);
    expect(cambiosParaGuardar(migrada, migrar(structuredClone(migrada), true))).toEqual([]);
  });

  test('las de una sola vez no corren en el servidor (sus marcas viven en cada navegador)', () => {
    const d = datos();
    d.ministerios[0].clausulas = [{ id: 'cl_1', titulo: 'Earphones IEM del proveedor', texto: '', aplica: ['inear'] }];
    expect(migrar(structuredClone(d)).ministerios[0].clausulas?.[0].aplica).toEqual(['inear_lugar']); // en el navegador sí (D-104)
    const s = migrar(structuredClone(d), true);
    expect(s.ministerios[0].clausulas?.[0].aplica).toEqual(['inear']);
    expect(s.migraciones).toBeUndefined();
  });
});
