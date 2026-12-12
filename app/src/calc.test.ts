// Los tres casos de prueba (D-052) como pruebas automáticas del cálculo.
import { describe, expect, it } from 'vitest';
import type { Evento, Ministerio, TipoParte } from './model';
import {
  avisos,
  backlineDelEvento,
  calcularMezclas,
  comitiva,
  dosEscenarios,
  equipajeDelEvento,
  outputList,
  conteos,
  equiposInalambricos,
  inputList,
  loQueTraeElMinisterio,
  monitoreoInicial,
  pedidosAlLugar,
  pedidosExtra,
  porPersona,
  requerimientosTecnicos,
  salidasExtra,
  dePlanta,
  visiblesEn,
} from './calc';
import { cambiarGenerico, canalNuevo, canalesDePreset, crearParte, nombreParte, PARTES, piezasTipicas, presetsDe } from './catalog';
import { ejemplos, eventoListo, ministerioDeEjemplo } from './seed';
import { formatoFecha, linkMaps } from './fecha';
import { anchoPlot, conservarVista, dimsPlot, encimados, escenarioChico, escenarioMinimo, escenarioPlot, escenarioBase, malPuesto, migrarTamanos, piezasSugeridas, sincronizarPlot } from './plotAuto';
import { BIB, specDe, specEl } from './plotIconos';
import { cambioDesdeEmision, comoSeEmitio, nuevaVersion } from './versiones';
import { nombreImagen, normalizar, textoBusqueda } from './bibliotecaNombres';
import { cargar } from './store';

const [kayros, chico, solista] = ejemplos('es');

describe('Caso 1 · Kayros', () => {
  const [e1, e2] = kayros.eventos;
  // Main L/R siempre cuenta desde D-086: 20 salidas de mezclas y extras + 2 de Main.
  it('evento 2 calcula 25 entradas, 22 salidas, 14 micrófonos y 7 cajas', () => {
    expect(conteos(kayros, e2)).toEqual({ entradas: 25, salidas: 22, microfonos: 14, cajas: 7, mezclas: 10 });
  });
  it('evento 1: con consola propia, al lugar no se le piden salidas', () => {
    expect(conteos(kayros, e1).salidas).toBe(0);
  });
  it('el eléctrico que canta no va al evento 2, así que su voz desaparece', () => {
    const filas = inputList(kayros, e2, 'es');
    expect(filas.some((f) => f.persona === 'Eléctrico A')).toBe(false);
    expect(inputList(kayros, e1, 'es').some((f) => f.persona === 'Eléctrico A' && f.canal === 'Voz')).toBe(true);
  });
  it('el input list sigue el orden por familias: batería primero, voces después de teclados', () => {
    const fam = inputList(kayros, e2, 'es').map((f) => f.familia);
    expect(fam[0]).toBe('Batería');
    expect(fam.lastIndexOf('Teclados')).toBeLessThan(fam.indexOf('Voces'));
  });
  it('avisa que el Eléctrico C no está en el stage plot', () => {
    expect(avisos(kayros, e2, 'es').some((a) => a.texto.includes('Eléctrico C'))).toBe(true);
  });
});

describe('Formas editables (D-058)', () => {
  it('agregar un canal a la batería y cambiar su tipo se refleja en el cálculo', () => {
    const [k] = ejemplos('es');
    const e2 = k.eventos[1];
    const acustica = k.integrantes[0].partes[0].variantes[0];
    const extra = canalNuevo('bateria', 'es');
    acustica.canales.push(extra);
    expect(conteos(k, e2)).toMatchObject({ entradas: 26, cajas: 8 });
    cambiarGenerico(extra, 'mic_tom');
    expect(conteos(k, e2)).toMatchObject({ entradas: 26, cajas: 7, microfonos: 15 });
    expect(extra.preferido).toBe('Sennheiser e 604');
  });
});

describe('Caso 2 · ministerio chico', () => {
  const [e1, e2] = chico.eventos;
  it('evento 1 (llevan todo, sin monitor): no se le pide nada técnico al lugar', () => {
    const p = pedidosAlLugar(chico, e1, 'es').map((x) => x.nombre);
    expect(p.some((n) => /micrófono|caja|consola|in-ear/i.test(n))).toBe(false);
  });
  it('evento 2 (el lugar pone todo, in-ear del lugar): 2 micrófonos, 1 caja, 2 in-ear, 6 salidas (4 de in-ear + Main L/R, D-086)', () => {
    const p = pedidosAlLugar(chico, e2, 'es');
    const cant = (re: RegExp) => p.find((x) => re.test(x.nombre))?.cantidad;
    expect(cant(/^Micrófono de voz$/)).toBe(2);
    expect(cant(/^Caja directa/)).toBe(1);
    expect(cant(/in-ear/)).toBe(2);
    expect(conteos(chico, e2).salidas).toBe(6);
  });
});

describe('Caso 3 · solista', () => {
  const [a, b, c] = solista.eventos;
  it('evento A: 5 entradas, 4 cajas (el click va por caja, D-098), 4 salidas, y el click solo a in-ear', () => {
    expect(conteos(solista, a)).toMatchObject({ entradas: 5, cajas: 4, salidas: 4 }); // 2 del in-ear + Main L/R (D-086)
    const click = inputList(solista, a, 'es').find((f) => f.canal === 'Click');
    expect(click?.notas).toContain('Nunca a la sala');
  });
  it('evento B: la pista la reproduce el sonidista y no ocupa canal', () => {
    expect(inputList(solista, b, 'es').some((f) => f.canal.startsWith('Pista'))).toBe(false);
    expect(calcularMezclas(solista, b, 'es')[0].tipo).toBe('piso');
  });
  it('evento C: teléfono en estéreo, sin monitor', () => {
    expect(conteos(solista, c)).toMatchObject({ entradas: 4, mezclas: 0 });
  });
});

describe('Opciones avanzadas (D-062, D-063)', () => {
  it('talkback FOH/MON y program agregan canales que solo van a in-ear', () => {
    const [k] = ejemplos('es');
    const e2 = k.eventos[1];
    e2.avanzado = { talkbackFOH: true, talkbackMON: true, program: true };
    const filas = inputList(k, e2, 'es');
    expect(conteos(k, e2).entradas).toBe(25 + 4);
    const prog = filas.filter((f) => f.canal.startsWith('Program'));
    expect(prog).toHaveLength(2);
    expect(prog[0].notas).toContain('Nunca a la sala');
    expect(filas[filas.length - 1].familia).toBe('Comunicación');
  });
  it('salidas extra y mezclas spare se suman a las salidas', () => {
    const [k] = ejemplos('es');
    const e2 = k.eventos[1];
    e2.avanzado = { salidaMain: true, salidaSidefills: true, mezclasSpare: 1, colchon: 6 };
    // D-107: ya no existe el drum fill (era 1 salida): antes 33, ahora 32.
    expect(conteos(k, e2).salidas).toBe(32);
    expect(salidasExtra(e2, 'es')).toHaveLength(3);
  });
  it('RF: se indica la coordinación cuando hay inalámbricos', () => {
    const [k, chico] = ejemplos('es');
    expect(equiposInalambricos(k, k.eventos[1])).toBe(4 + 10);
    expect(requerimientosTecnicos(k, k.eventos[1], 'es')[0]).toContain('14 equipo');
    expect(requerimientosTecnicos(chico, chico.eventos[0], 'es')).toHaveLength(0);
  });
  it('pedidos extra de escenario van al lugar y los de viaje no', () => {
    const [, chico] = ejemplos('es');
    const e2 = chico.eventos[1];
    chico.integrantes[0].pedidos = [
      { id: 'a', cantidad: 1, descripcion: 'Soporte de iPad', categoria: 'escenario' },
      { id: 'b', cantidad: 1, descripcion: 'Guitarra documentada', categoria: 'viaje', noNegociable: true },
    ];
    const p = pedidosAlLugar(chico, e2, 'es').map((x) => x.nombre);
    expect(p.some((n) => n.startsWith('Soporte de iPad'))).toBe(true);
    expect(p.some((n) => n.startsWith('Guitarra documentada'))).toBe(false);
    // D-109: lo de viaje de cada persona solo sale si se vuela.
    expect(pedidosExtra(chico, e2, 'viaje')).toHaveLength(0);
    e2.logistica = { viaja: true, aereo: { cubre: 'organizador' } };
    expect(pedidosExtra(chico, e2, 'viaje')).toHaveLength(1);
  });
});

describe('Lo que pone el ministerio no se pide ni se describe (D-064)', () => {
  it('si el ministerio lleva todo, no hay nota de RF ni salidas extra', () => {
    const [, chico] = ejemplos('es');
    const e1 = chico.eventos[0];
    e1.participaciones.forEach((p) => (p.monitoreo = 'inear_propio'));
    e1.avanzado = { salidaMain: true, mezclasSpare: 2 };
    // D-104: los in-ears propios no son del proveedor, así que no se le pide coordinar sus frecuencias.
    expect(equiposInalambricos(chico, e1)).toBe(0);
    expect(requerimientosTecnicos(chico, e1, 'es')).toHaveLength(0);
    expect(salidasExtra(e1, 'es')).toHaveLength(0);
    expect(calcularMezclas(chico, e1, 'es').some((m) => m.persona.startsWith('Spare'))).toBe(false);
  });
  it('las alternativas solo cuentan para el equipo que pone el lugar', () => {
    const [k] = ejemplos('es');
    const [e1, e2] = k.eventos;
    expect(inputList(k, e1, 'es').some((f) => f.loPoneLugar)).toBe(false);
    expect(inputList(k, e2, 'es').filter((f) => f.loPoneLugar).length).toBe(14 + 7);
  });
});

describe('Fecha y lugar (D-065)', () => {
  it('la fecha del calendario se muestra completa y la vieja se deja igual', () => {
    expect(formatoFecha('2027-02-13', 'es')).toBe('sábado, 13 de febrero de 2027');
    expect(formatoFecha('Sábado 13 de febrero', 'es')).toBe('Sábado 13 de febrero');
  });
  it('el link de Maps lleva el lugar codificado', () => {
    expect(linkMaps('Casa San José, Ameca')).toBe('https://www.google.com/maps/search/?api=1&query=Casa%20San%20Jos%C3%A9%2C%20Ameca');
  });
});

describe('Stage plot armado desde el roster (D-067)', () => {
  it('si se van agregando personas una por una, las del frente no se enciman', () => {
    const [k] = ejemplos('es');
    const e2 = k.eventos[1];
    const todas = e2.participaciones;
    e2.plot = [];
    e2.participaciones = [];
    for (const p of todas) {
      e2.participaciones.push(p);
      sincronizarPlot(k, e2);
    }
    const frente = e2.plot.filter((p) => p.clave?.endsWith(':main') && p.y > 45).map((p) => p.x);
    expect(frente.length).toBeGreaterThan(3);
    expect(new Set(frente).size).toBe(frente.length);
  });
  it('cada persona que va recibe su instrumento, micrófono si canta y monitor si usa piso', () => {
    const [k] = ejemplos('es');
    const e2 = k.eventos[1];
    e2.plot = [];
    sincronizarPlot(k, e2);
    const de = (nombre: string) => e2.plot.filter((p) => p.integranteId === k.integrantes.find((i) => i.nombre === nombre)!.id).map((p) => p.tipo);
    expect(de('Baterista')).toContain('bateria');
    expect(de('Tecladista')).toContain('teclado_doble');
    expect(de('Acústica 1')).toEqual(expect.arrayContaining(['guitarra_acustica', 'mic']));
    expect(de('Eléctrico A')).toHaveLength(0);
    expect(avisos(k, e2, 'es').some((a) => a.texto.includes('stage plot'))).toBe(false);
  });
  it('si cambia la forma de tocar, cambia la imagen en su mismo lugar; si alguien deja de ir, se quitan sus cosas', () => {
    const [k] = ejemplos('es');
    const e2 = k.eventos[1];
    e2.plot = [];
    sincronizarPlot(k, e2);
    const bat = k.integrantes[0];
    const kit = e2.plot.find((p) => p.clave === `${bat.id}:main`)!;
    kit.x = 10;
    kit.movido = true;
    const parte = bat.partes[0];
    e2.participaciones.find((p) => p.integranteId === bat.id)!.variantes[parte.id] = parte.variantes[1].id; // octapad / batería electrónica
    sincronizarPlot(k, e2);
    const kit2 = e2.plot.find((p) => p.clave === `${bat.id}:main`)!;
    expect(kit2.tipo).toBe('octapad');
    expect(kit2.x).toBe(10);
    e2.participaciones = e2.participaciones.filter((p) => p.integranteId !== bat.id);
    sincronizarPlot(k, e2);
    expect(e2.plot.some((p) => p.integranteId === bat.id)).toBe(false);
  });
  it('lo que se quitó a mano no regresa, y lo agregado a mano se respeta', () => {
    const [, chico] = ejemplos('es');
    const e2 = chico.eventos[1];
    e2.plot = [{ id: 'x', tipo: 'tarima', etiqueta: '', x: 10, y: 10 }];
    e2.participaciones.forEach((p) => (p.monitoreo = 'piso'));
    sincronizarPlot(chico, e2);
    const mon = e2.plot.find((p) => p.tipo === 'monitor')!;
    e2.plot = e2.plot.filter((p) => p.id !== mon.id);
    e2.plotOmitidos = [mon.clave!];
    sincronizarPlot(chico, e2);
    expect(e2.plot.filter((p) => p.tipo === 'monitor')).toHaveLength(1);
    expect(e2.plot.some((p) => p.id === 'x')).toBe(true);
  });
});

describe('Biblioteca de imágenes (D-068, D-069)', () => {
  it('todo va a escala real: una batería mide como tres monitores, y no hay imágenes de personas', () => {
    const kit = specDe('bateria');
    const mon = specDe('monitor');
    expect(kit.w / mon.w).toBeCloseTo(1.9 / 0.65, 1);
    expect(BIB.some((i) => /^(singer|people_|drummer|pianist)/.test(i.id))).toBe(false);
  });
  it('quien solo canta se dibuja como su micrófono, con su nombre', () => {
    const [k] = ejemplos('es');
    const e2 = k.eventos[1];
    e2.plot = [];
    sincronizarPlot(k, e2);
    const solo = k.integrantes.find((i) => i.partes.every((p) => p.tipo === 'voz') && e2.participaciones.some((p) => p.integranteId === i.id))!;
    const suyo = e2.plot.filter((p) => p.integranteId === solo.id);
    expect(suyo.find((p) => p.clave?.endsWith(':main'))).toMatchObject({ tipo: 'mic', etiqueta: solo.nombre });
  });
  it('cada imagen tiene nombre en español y en inglés', () => {
    const sinNombre = BIB.filter((i) => nombreImagen(i.id, 'es') === i.id.replace(/_/g, ' ') || nombreImagen(i.id, 'en') === i.id.replace(/_/g, ' '));
    expect(sinNombre.map((i) => i.id)).toEqual([]);
  });
  it('se busca en español sin acentos y en inglés', () => {
    const busca = (q: string) =>
      BIB.filter((i) =>
        normalizar(q)
          .split(' ')
          .every((p) => textoBusqueda(i.id).includes(p)),
      ).map((i) => i.id);
    expect(busca('violin')).toContain('violin_1');
    expect(busca('trompeta')).toContain('trumpet_1');
    expect(busca('microfono 58')).toContain('microphone_straight_tripod_stand_58');
    expect(busca('bateria')).toContain('drumset_2');
  });
});

describe('Escenario mínimo (D-070)', () => {
  it('se calcula por lo que toca cada quien, con 25 % de pasillos', () => {
    const [k] = ejemplos('es');
    const e2 = escenarioMinimo(k, k.eventos[1])!;
    expect(e2.detalle.find((d) => d.nombre === 'Baterista')!.m2).toBe(6.25);
    expect(e2.detalle.find((d) => d.nombre === 'Tecladista')!.m2).toBe(4);
    expect(e2.m2).toBe(39.7);
    expect([e2.ancho, e2.fondo]).toEqual([10, 4]);
  });
  it('si cambia la forma de tocar, cambia el espacio (batería acústica → octapad)', () => {
    const [k] = ejemplos('es');
    expect(escenarioMinimo(k, k.eventos[0])!.detalle.find((d) => d.nombre === 'Baterista')!.m2).toBe(2);
  });
  it('lo chico se queda en el mínimo de 3 × 2 m, y el plot cabe completo el escenario', () => {
    const [, chico, solista] = ejemplos('es');
    for (const [m, e] of [
      [chico, chico.eventos[0]],
      [solista, solista.eventos[2]],
    ] as const) {
      const esc = escenarioMinimo(m, e)!;
      expect([esc.ancho, esc.fondo]).toEqual([3, 2]);
      expect(dimsPlot(m, e).H * 0.92).toBeGreaterThanOrEqual(esc.fondo - 0.01);
    }
  });
  it('sin nadie que vaya no hay escenario que pedir', () => {
    const [k] = ejemplos('es');
    const e = { ...k.eventos[1], participaciones: [] };
    expect(escenarioMinimo(k, e)).toBeNull();
  });
});

describe('Plano a escala y sin encimados (D-140)', () => {
  it('con toda la banda y un nombre largo, ni las imágenes ni los nombres se enciman', () => {
    const [k] = ejemplos('es');
    const e2 = k.eventos[1];
    k.integrantes.find((i) => i.id === e2.participaciones[0].integranteId)!.nombre = 'Guitarra acústica 2 (rotacional)';
    e2.plot = [];
    sincronizarPlot(k, e2);
    expect(e2.plot.length).toBeGreaterThan(5);
    expect(encimados(k, e2)).toEqual([]);
  });
  it('lo acomodado a mano se queda como se veía (D-141): cada dibujo del mismo tamaño y en el mismo lugar', () => {
    const dims = { W: 13, H: 7 };
    const ids = ['microphone_straight_tripod_stand_58', 'stool_1', 'bench_2', 'electric_guitar_1', 'tower_1', 'power_120'];
    const hechos = () => ids.map((id, n) => ({ id, tipo: id, etiqueta: '', x: 10 + n * 12, y: 30, ...(n === 1 ? { escala: 1.5 } : {}) }));
    const a = hechos();
    conservarVista(a, dims);
    a.forEach((p, n) => {
      // Donde estaba el dibujo antes de D-140: dentro del archivo, sin su borde transparente.
      const o = hechos()[n];
      const caja = specEl(o, dims.W, dims.H, 'antes');
      const r = BIB.find((i) => i.id === p.tipo)!.img ?? [100, 100, 0, 0];
      const ahora = specEl(p, dims.W, dims.H);
      const ancho = (caja.w * 100) / r[0];
      // La escala se guarda con dos decimales: el dibujo puede cambiar hasta 1 %.
      expect(ahora.w / ancho).toBeCloseTo(1, 1);
      expect(p.x + ahora.w / 2).toBeCloseTo(o.x + (caja.w * -r[2]) / 100 + ancho / 2, 0);
      expect(p.y + ahora.h / 2).toBeCloseTo(o.y + (caja.h * -r[3]) / 100 + (caja.h * 100) / r[1] / 2, 0);
    });
    // El pedestal vuelve a verse del tamaño con que se acomodó (0.95 m), no del de hoy (0.7 m, D-143).
    expect(a[0].escala).toBeGreaterThan(1.2);
    // Lo que D-140 ya había recolocado (base y centro en su lugar) llega al mismo resultado.
    const b = hechos();
    for (const p of b) {
      const antes = specEl(p, dims.W, dims.H, 'antes');
      const v1 = specEl(p, dims.W, dims.H, 'v1');
      p.x += (antes.w - v1.w) / 2;
      p.y += antes.h - v1.h;
    }
    conservarVista(b, dims, 'v1');
    b.forEach((p, n) => {
      expect(p.escala).toBe(a[n].escala);
      expect(p.x).toBeCloseTo(a[n].x, 0);
      expect(p.y).toBeCloseTo(a[n].y, 0);
    });
    // Girada 90° y volteada: el centro del dibujo se queda en su lugar.
    const g = [{ id: 'g', tipo: 'stool_1', etiqueta: '', x: 40, y: 40, rot: 90, voltear: true }];
    const caja = specEl(g[0], dims.W, dims.H, 'antes');
    const r = BIB.find((i) => i.id === 'stool_1')!.img!;
    // Del centro de la caja al centro del dibujo, en metros; volteado cambia de lado y girado 90° pasa de x a y.
    const dx = -(((caja.w * (-r[2] + 5000 / r[0] - 50)) / 100) * dims.W) / 100;
    const dy = (((caja.h * (-r[3] + 5000 / r[1] - 50)) / 100) * dims.H) / 100;
    conservarVista(g, dims);
    const s = specEl(g[0], dims.W, dims.H);
    expect(((g[0].x + s.w / 2 - 40 - caja.w / 2) / 100) * dims.W).toBeCloseTo(-dy, 1);
    expect(((g[0].y + s.h / 2 - 40 - caja.h / 2) / 100) * dims.H).toBeCloseTo(dx, 1);
  });
  it('la migración parte de donde estén los datos: de antes de D-140 o ya recolocados por D-140, y corre una sola vez', async () => {
    const { migrar } = await import('./store');
    const datos = (yaD140: boolean) => {
      const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
      const e = m.eventos[0];
      sincronizarPlot(m, e, true);
      const dims = dimsPlot(m, e);
      // Un banco agregado a mano y el micrófono de alguien, arrastrado: los dos cambian de tamaño.
      e.plot.push({ id: 'banco', tipo: 'stool_1', etiqueta: '', x: 30, y: 30 });
      const mic = e.plot.find((x) => x.tipo === 'mic')!;
      Object.assign(mic, { x: 50, y: 30, movido: true });
      if (yaD140)
        for (const p of [e.plot[e.plot.length - 1], mic]) {
          // Lo que hizo D-140: base y centro en su lugar, con las medidas de entonces.
          const antes = specEl(p, dims.W, dims.H, 'antes');
          const v1 = specEl(p, dims.W, dims.H, 'v1');
          p.x += (antes.w - v1.w) / 2;
          p.y += antes.h - v1.h;
        }
      return migrar({ version: 1, ministerios: [m], idioma: 'es', modo: 'pro', ...(yaD140 ? { migraciones: ['d140-tamanos'] } : {}) });
    };
    const [a, b] = [datos(false), datos(true)];
    for (const d of [a, b]) expect(d.migraciones).toEqual(expect.arrayContaining(['d140-tamanos', 'd141-medidas', 'd142-real', 'd143-piso']));
    const lugar = (d: typeof a) => d.ministerios[0].eventos[0].plot.filter((x) => x.id === 'banco' || x.tipo === 'mic').map((x) => [x.tipo, x.escala, Math.round(x.x), Math.round(x.y)]);
    expect(lugar(b)).toEqual(lugar(a));
    // Todo queda a tamaño real (D-142), también el banco y el micrófono movido; el banco, con su centro donde se veía.
    const plot = a.ministerios[0].eventos[0].plot;
    expect(plot.every((x) => x.escala === undefined)).toBe(true);
    const dims = dimsPlot(a.ministerios[0], a.ministerios[0].eventos[0]);
    const visto = [{ id: 'banco', tipo: 'stool_1', etiqueta: '', x: 30, y: 30 }];
    conservarVista(visto, dims);
    const [s0, s1, banco] = [specEl(visto[0], dims.W, dims.H), specDe('stool_1', undefined, dims.W, dims.H), plot.find((x) => x.id === 'banco')!];
    expect(banco.x + s1.w / 2).toBeCloseTo(visto[0].x + s0.w / 2, 0);
    expect(banco.y + s1.h / 2).toBeCloseTo(visto[0].y + s0.h / 2, 0);
    // Volver a abrir la app no mueve nada.
    const otra = JSON.stringify(a);
    expect(JSON.stringify(migrar(a))).toBe(otra);
  });
  it('los pedestales altos miden lo que ocupan en el piso (D-143): lo puesto a mano se queda centrado y lo emitido, como salió', async () => {
    const { migrar } = await import('./store');
    const PED = 'microphone_straight_tripod_stand_58';
    const metros = (id: string) => [specDe(id).w * 0.1, specDe(id).h * 0.05625];
    // 70 cm, no 1.5 m: más chico que una guitarra (1 m de largo, en diagonal) y que la jirafa alta (1 m).
    expect(metros(PED)[1]).toBeCloseTo(0.7, 1);
    expect(metros('microphone_jiraffe_large_stand_58')[1]).toBeCloseTo(1, 1);
    expect(Math.hypot(...metros('electric_guitar_1'))).toBeGreaterThan(metros(PED)[1]);
    // El mismo pedestal sin micrófono va a la misma escala: no sale más alto ni más ancho que con él.
    expect(metros('microphone_straight_tripod_stand')[1]).toBeLessThan(metros(PED)[1]);
    const datos = (escala?: number) => {
      const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
      const e = m.eventos[0];
      sincronizarPlot(m, e, true);
      e.plot.push({ id: 'ped', tipo: PED, etiqueta: '', x: 40, y: 30, ...(escala ? { escala } : {}) });
      e.versiones = [{ numero: 1, fecha: '2026-01-01', idioma: 'es', evento: structuredClone(e) }];
      return { m, e, dims: dimsPlot(m, e) };
    };
    // Los dos estados que ya traen las medidas de D-141: a tamaño real (D-142), o todavía con el tamaño que dejó D-141.
    for (const [marcas, k] of [
      [['d140-tamanos', 'd141-medidas', 'd142-real'], undefined],
      [['d140-tamanos', 'd141-medidas'], 0.63],
    ] as const) {
      const { m, e, dims } = datos(k);
      const [antes, hoy] = [specDe(PED, undefined, dims.W, dims.H, 'v2'), specDe(PED, undefined, dims.W, dims.H)];
      const d = migrar({ version: 1, ministerios: [m], idioma: 'es', modo: 'pro', migraciones: [...marcas] });
      expect(d.migraciones).toEqual(expect.arrayContaining(['d142-real', 'd143-piso']));
      const ped = e.plot.find((x) => x.id === 'ped')!;
      expect(ped.escala).toBeUndefined();
      expect(ped.x + hoy.w / 2).toBeCloseTo(40 + ((k ?? 1) * antes.w) / 2, 0);
      expect(ped.y + hoy.h / 2).toBeCloseTo(30 + ((k ?? 1) * antes.h) / 2, 0);
      // Lo emitido no se mueve y se ve del mismo tamaño.
      const emitido = e.versiones![0].evento.plot.find((x) => x.id === 'ped')!;
      expect([emitido.x, emitido.y]).toEqual([40, 30]);
      expect(specEl(emitido, dims.W, dims.H).h / ((k ?? 1) * antes.h)).toBeCloseTo(1, 1);
      // Volver a abrir la app no mueve nada.
      const otra = JSON.stringify(d);
      expect(JSON.stringify(migrar(d))).toBe(otra);
    }
    // Quien llega sin D-141 pasa directo a las medidas de hoy en los pasos anteriores: D-143 no lo recorre otra vez.
    const viejo = datos();
    const directo = structuredClone(viejo.m);
    migrarTamanos(directo, 'antes');
    migrarTamanos(directo, 'real');
    migrar({ version: 1, ministerios: [viejo.m], idioma: 'es', modo: 'pro' });
    const lugar = (min: typeof viejo.m) => min.eventos[0].plot.filter((x) => x.id === 'ped').map((x) => [x.x, x.y, x.escala]);
    expect(lugar(viejo.m)).toEqual(lugar(directo));
  });
  it('restaurar un respaldo de antes de D-140 con una versión emitida: lo emitido se ve como salió y lo vivo queda a tamaño real', async () => {
    const { leerRespaldo, migrar } = await import('./store');
    const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
    const e = m.eventos[0];
    sincronizarPlot(m, e, true);
    e.plot.push({ id: 'banco', tipo: 'stool_1', etiqueta: '', x: 30, y: 30 });
    e.versiones = [{ numero: 1, fecha: '2026-01-01', idioma: 'es', evento: structuredClone(e) }];
    const dims = dimsPlot(m, e);
    // El respaldo no trae marcas de migración: es de antes de D-140.
    const archivo = new File([JSON.stringify({ version: 1, ministerios: [m], idioma: 'es', modo: 'pro' })], 'respaldo-viejo.json');
    const d = (await leerRespaldo(archivo))!;
    expect(d.migraciones).toEqual(expect.arrayContaining(['d140-tamanos', 'd141-medidas', 'd142-real', 'd143-piso', 'd144-antena']));
    const ev = d.ministerios[0].eventos[0];
    // Cómo se veía: el dibujo de antes de D-140 (sin el margen vacío que traía la imagen), con su tamaño y su centro.
    const visto = [{ id: 'banco', tipo: 'stool_1', etiqueta: '', x: 30, y: 30 }];
    conservarVista(visto, dims);
    // Lo emitido (D-075) se queda así: ni D-142 (tamaño real) ni D-143/D-144 lo tocan después.
    const emitido = ev.versiones![0].evento.plot.find((x) => x.id === 'banco')!;
    expect([emitido.x, emitido.y, emitido.escala]).toEqual([visto[0].x, visto[0].y, (visto[0] as { escala?: number }).escala]);
    expect(emitido.escala).toBeDefined();
    // Lo vivo, a tamaño real (D-142), con el centro del dibujo donde se veía.
    const vivo = ev.plot.find((x) => x.id === 'banco')!;
    const [s0, s1] = [specEl(visto[0], dims.W, dims.H), specDe('stool_1', undefined, dims.W, dims.H)];
    expect(vivo.escala).toBeUndefined();
    expect(vivo.x + s1.w / 2).toBeCloseTo(visto[0].x + s0.w / 2, 0);
    expect(vivo.y + s1.h / 2).toBeCloseTo(visto[0].y + s0.h / 2, 0);
    // Abrirlo otra vez no mueve nada.
    const otra = JSON.stringify(d);
    expect(JSON.stringify(migrar(d))).toBe(otra);
  });
  it('la antena en pedestal también va a medida de piso (D-144), sin volver a recorrer los pedestales', async () => {
    const { migrar } = await import('./store');
    const [ANT, PED] = ['paddle_antenna_1', 'microphone_straight_tripod_stand_58'];
    // A la misma escala que los pedestales: más baja que uno con micrófono (0.70 m).
    expect(specDe(ANT).h * 0.05625).toBeLessThan(specDe(PED).h * 0.05625);
    const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
    const e = m.eventos[0];
    sincronizarPlot(m, e, true);
    e.plot.push({ id: 'ant', tipo: ANT, etiqueta: '', x: 40, y: 30 }, { id: 'ped', tipo: PED, etiqueta: '', x: 60, y: 30 });
    e.versiones = [{ numero: 1, fecha: '2026-01-01', idioma: 'es', evento: structuredClone(e) }];
    const dims = dimsPlot(m, e);
    const [antes, hoy] = [specDe(ANT, undefined, dims.W, dims.H, 'v3'), specDe(ANT, undefined, dims.W, dims.H)];
    // Datos que ya pasaron por D-143: los pedestales ya están en su lugar.
    const d = migrar({ version: 1, ministerios: [m], idioma: 'es', modo: 'pro', migraciones: ['d140-tamanos', 'd141-medidas', 'd142-real', 'd143-piso'] });
    expect(d.migraciones).toContain('d144-antena');
    const pieza = (id: string, de = e.plot) => de.find((x) => x.id === id)!;
    expect(pieza('ant').escala).toBeUndefined();
    expect(pieza('ant').x + hoy.w / 2).toBeCloseTo(40 + antes.w / 2, 0);
    expect(pieza('ant').y + hoy.h / 2).toBeCloseTo(30 + antes.h / 2, 0);
    expect([pieza('ped').x, pieza('ped').y, pieza('ped').escala]).toEqual([60, 30, undefined]);
    // Lo emitido: la antena se ve como salió y el pedestal no se toca.
    const emitido = e.versiones[0].evento.plot;
    expect([pieza('ant', emitido).x, pieza('ant', emitido).y]).toEqual([40, 30]);
    expect(specEl(pieza('ant', emitido), dims.W, dims.H).h / antes.h).toBeCloseTo(1, 1);
    expect(pieza('ped', emitido).escala).toBeUndefined();
    const otra = JSON.stringify(d);
    expect(JSON.stringify(migrar(d))).toBe(otra);
  });
  it('D-143 no cuenta como cambio del acomodo (D-114), y lo emitido lleva su propio acomodo', async () => {
    const { eventoDeFicha } = await import('./personas');
    const { claveForma } = await import('./plotAuto');
    const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
    const e = m.eventos[0];
    const quien = m.integrantes.find((i) => i.partes.some((p) => p.tipo === 'voz'))!;
    const clave = claveForma(quien, e.participaciones.find((p) => p.integranteId === quien.id)!);
    const f = eventoDeFicha(m, quien, clave);
    quien.acomodos = { [clave]: { escenario: f.e.escenarioReal, elementos: structuredClone(f.e.plot) } };
    sincronizarPlot(m, e, true);
    const k = e.plot.find((x) => x.clave === `${quien.id}:main`)!;
    Object.assign(k, { x: 3, movido: true });
    const firma = k.firmaAcomodo;
    e.versiones = [{ numero: 1, fecha: '2026-01-01', idioma: 'es', evento: structuredClone(e), ministerio: structuredClone({ ...m, eventos: [] }) }];
    migrarTamanos(m, 'v2');
    const vivo = e.plot.find((x) => x.clave === `${quien.id}:main`)!;
    expect(vivo.movido).toBe(true);
    expect(vivo.firmaAcomodo).not.toBe(firma);
    // El acomodo emitido guarda el tamaño con que salió; el de hoy, no. Cada uno con su firma.
    const emitido = e.versiones[0].evento.plot.find((x) => x.clave === `${quien.id}:main`)!;
    expect(emitido.firmaAcomodo).not.toBe(vivo.firmaAcomodo);
    const acomodoEmitido = Object.values(e.versiones[0].ministerio!.integrantes.find((i) => i.id === quien.id)!.acomodos!)[0];
    expect(acomodoEmitido.elementos.some((x) => (x.escala ?? 1) > 2)).toBe(true);
    expect(Object.values(quien.acomodos)[0].elementos.every((x) => x.escala === undefined)).toBe(true);
  });
});

describe('Escenario del lugar (D-072)', () => {
  it('si se escribe la medida real, el plot usa esa; si es más chica que el mínimo, avisa', () => {
    const [k] = ejemplos('es');
    const e = { ...k.eventos[1] };
    expect(escenarioPlot(k, e)).toMatchObject({ ancho: 10, fondo: 4, real: false });
    e.escenarioReal = { ancho: 14, fondo: 6 };
    expect(escenarioPlot(k, e)).toMatchObject({ ancho: 14, fondo: 6, real: true });
    expect(escenarioChico(k, e)).toBe(false);
    e.escenarioReal = { ancho: 8, fondo: 3 };
    expect(escenarioChico(k, e)).toBe(true);
  });
  it('el armado automático acomoda todo dentro del escenario del lugar', () => {
    const [k] = ejemplos('es');
    const e: Evento = { ...k.eventos[1], plot: [], plotOmitidos: [], escenarioReal: { ancho: 14, fondo: 6 } };
    sincronizarPlot(k, e);
    const W = anchoPlot(k, e);
    const L = ((W - 14) / W) * 50;
    expect(e.plot.every((p) => p.x >= L - 0.1 && p.x <= 100 - L)).toBe(true);
  });
});

describe('Versiones emitidas (D-075)', () => {
  it('al emitir se guarda el roster; si cambia el evento o el roster, se avisa', () => {
    const [k] = ejemplos('es');
    const ev = k.eventos[1];
    expect(cambioDesdeEmision(k, ev)).toBe(false);
    ev.versiones.push(nuevaVersion(k, ev, 'es'));
    expect(ev.versiones[0].ministerio?.integrantes.length).toBe(k.integrantes.length);
    expect(cambioDesdeEmision(k, ev)).toBe(false);
    ev.horarios.llegada = '17:00';
    expect(cambioDesdeEmision(k, ev)).toBe(true);
    ev.versiones.push(nuevaVersion(k, ev, 'es'));
    k.integrantes[0].nombre = 'Otro nombre';
    expect(cambioDesdeEmision(k, ev)).toBe(true);
  });
  it('una versión vieja se ve con el roster y el evento de ese momento', () => {
    const [k] = ejemplos('es');
    const ev = k.eventos[1];
    ev.versiones.push(nuevaVersion(k, ev, 'es'));
    const antes = k.integrantes[0].nombre;
    k.integrantes[0].nombre = 'Cambiado después';
    ev.nombre = 'Nombre nuevo';
    const v = comoSeEmitio(k, ev, 1)!;
    expect(v.min.integrantes[0].nombre).toBe(antes);
    expect(v.ev.nombre).not.toBe('Nombre nuevo');
    expect(v.ev.versiones).toHaveLength(1);
    expect(v.conRosterActual).toBe(false);
  });
});

describe('Acomodo automático del stage plot (D-076)', () => {
  /** Las piezas en metros dentro del escenario, con su nombre de persona. */
  const enMetros = (mn: typeof kayros, e0: Evento) => {
    // El acomodo ideal se mide en un escenario vacío: lo puesto a mano cuenta como ocupado (D-113).
    const e: Evento = { ...e0, plot: [] };
    const { W, H } = dimsPlot(mn, e);
    const esc = escenarioPlot(mn, e)!;
    const L = ((W - esc.ancho) / W) * 50;
    const T = Math.max(0, 92 - (esc.fondo / H) * 100);
    const piezas = piezasSugeridas(mn, e).map((p) => {
      const s = specDe(p.tipo, undefined, W, H);
      const quien = mn.integrantes.find((i) => i.id === p.integranteId)!.nombre;
      return { quien, k: p.clave.split(':')[1], rot: p.rot, x: ((p.x - L) / 100) * W, y: ((p.y - T) / 100) * H, w: (s.w * W) / 100, h: (s.h * H) / 100 };
    });
    return { piezas, esc };
  };
  it('en los tres casos nada se encima y todo queda dentro del escenario', () => {
    for (const mn of ejemplos('es'))
      for (const e of mn.eventos) {
        const { piezas, esc } = enMetros(mn, e);
        const choques: string[] = [];
        for (let i = 0; i < piezas.length; i++)
          for (let j = i + 1; j < piezas.length; j++) {
            const a = piezas[i];
            const b = piezas[j];
            if (a.x < b.x + b.w - 0.03 && b.x < a.x + a.w - 0.03 && a.y < b.y + b.h - 0.03 && b.y < a.y + a.h - 0.03) choques.push(`${a.quien}:${a.k} ↔ ${b.quien}:${b.k}`);
          }
        expect(choques, `${mn.nombre} · ${e.nombre}`).toEqual([]);
        for (const p of piezas) {
          expect(p.x).toBeGreaterThanOrEqual(-0.06);
          expect(p.y).toBeGreaterThanOrEqual(-0.06);
          expect(p.x + p.w).toBeLessThanOrEqual(esc.ancho + 0.06);
          expect(p.y + p.h).toBeLessThanOrEqual(esc.fondo + 0.06);
        }
      }
  });
  it('batería atrás a la izquierda con el bajo; percusión atrás a la derecha con el teclado; eléctricas una a cada lado (D-077)', () => {
    const { piezas, esc } = enMetros(kayros, kayros.eventos[1]);
    const main = (quien: string) => piezas.find((p) => p.quien === quien && p.k === 'main')!;
    const centro = (p: { x: number; w: number }) => p.x + p.w / 2;
    const mitad = esc.ancho / 2;
    const kit = main('Baterista');
    expect(centro(kit)).toBeLessThan(esc.ancho / 3);
    expect(kit.y).toBeLessThan(0.5);
    expect(main('Bajista').x).toBeGreaterThan(kit.x + kit.w);
    expect(centro(main('Bajista'))).toBeLessThan(mitad);
    const perc = main('Percusionista');
    expect(centro(perc)).toBeGreaterThan((esc.ancho * 2) / 3);
    expect(perc.y).toBeLessThan(0.5);
    const tec = main('Tecladista');
    expect(centro(tec)).toBeGreaterThan(mitad);
    expect(tec.x + tec.w).toBeLessThan(perc.x + 0.01);
    expect(tec.rot).toBe(14);
    // Dos eléctricas: una de cada lado.
    expect(centro(main('Eléctrico B')) > mitad).not.toBe(centro(main('Eléctrico C')) > mitad);
  });
  it('quien dirige queda al centro del frente, y voces y guitarras se reparten parejo a sus lados', () => {
    const { piezas, esc } = enMetros(kayros, kayros.eventos[1]);
    const frente = piezas.filter((p) => p.k === 'main' && ['Voz 1', 'Voz 2', 'Acústica 1', 'Acústica 2'].includes(p.quien)).sort((a, b) => a.x - b.x);
    const orden = frente.map((p) => p.quien);
    const lider = orden.indexOf('Acústica 1');
    // A cada lado de quien dirige hay una voz; la otra guitarra va en una orilla.
    expect(orden.slice(0, lider).filter((n) => n.startsWith('Voz'))).toHaveLength(1);
    expect(orden.slice(lider + 1).filter((n) => n.startsWith('Voz'))).toHaveLength(1);
    expect(Math.abs(orden.slice(0, lider).length - orden.slice(lider + 1).length)).toBeLessThanOrEqual(1);
    const l = frente[lider];
    expect(Math.abs(l.x + l.w / 2 - esc.ancho / 2)).toBeLessThan(2);
    // La fila entera queda al centro del escenario, aunque las eléctricas de los flancos no sean iguales (D-140).
    for (const ev of kayros.eventos) {
      const r = enMetros(kayros, ev);
      const fila = r.piezas.filter((p) => p.k === 'main' && /^(Voz|Acústica)/.test(p.quien));
      if (fila.length < 2) continue;
      const medio = (Math.min(...fila.map((p) => p.x)) + Math.max(...fila.map((p) => p.x + p.w))) / 2;
      expect(Math.abs(medio - r.esc.ancho / 2)).toBeLessThan(0.5);
    }
    // Las voces del frente están más cerca del público que la batería.
    expect(Math.min(...frente.map((p) => p.y))).toBeGreaterThan(piezas.find((p) => p.quien === 'Baterista' && p.k === 'main')!.y + 1);
  });
});

describe('Primer uso desde un ejemplo (D-078)', () => {
  it('el primer rider ya pide algo al lugar, lleva a todos y trae su plano', () => {
    for (const tipo of ['solista', 'duo', 'banda'] as const) {
      const m = ministerioDeEjemplo(tipo, 'Prueba', 'es');
      const e = m.eventos[0];
      sincronizarPlot(m, e);
      expect(e.participaciones).toHaveLength(m.integrantes.length);
      expect(pedidosAlLugar(m, e, 'es').length).toBeGreaterThan(2);
      expect(inputList(m, e, 'es').length).toBeGreaterThan(0);
      expect(e.plot.length).toBeGreaterThanOrEqual(m.integrantes.length);
      // Cómo se escuchan queda por elegir (D-081): todavía no hay mezclas.
      expect(e.monitoreoSinElegir).toBe(true);
      expect(calcularMezclas(m, e, 'es')).toHaveLength(0);
    }
  });
  it('empezar vacío deja un evento listo para agregar gente', () => {
    const m = ministerioDeEjemplo('cero', 'Prueba', 'es');
    expect(m.integrantes).toHaveLength(0);
    expect(eventoListo(m, 'X').quienPone.pa).toBe('lugar');
  });
});

describe('Ficha del integrante (D-079)', () => {
  const base = () => {
    const m = ministerioDeEjemplo('duo', 'Prueba', 'es');
    const e = m.eventos[0];
    return { m, e, ana: m.integrantes[0], luis: m.integrantes[1] };
  };
  const cuantos = (m: Ministerio, e: Evento, nombre: string) => pedidosAlLugar(m, e, 'es').find((p) => p.nombre === nombre)?.cantidad ?? 0;
  it('lo que alguien lleva suyo en el evento no se le pide al lugar y aparece en lo que llevamos (D-092)', () => {
    const { m, e, ana } = base();
    expect(cuantos(m, e, 'Micrófono de voz')).toBe(2);
    e.participaciones.find((p) => p.integranteId === ana.id)!.llevaSuyo = { microfono: true };
    expect(cuantos(m, e, 'Micrófono de voz')).toBe(1);
    expect(loQueTraeElMinisterio(m, e, 'es').some((x) => x.includes(ana.nombre))).toBe(true);
    expect(inputList(m, e, 'es').find((f) => f.persona === ana.nombre && f.canal === 'Voz')!.quienPone).toBe('ministerio');
  });
  it('la excepción de un canal manda sobre el evento y sobre lo que lleva suyo', () => {
    const { m, e, ana } = base();
    e.participaciones.find((p) => p.integranteId === ana.id)!.llevaSuyo = { cajas: true };
    const di = ana.partes.find((p) => p.tipo === 'guitarra_acustica')!.variantes[0].canales[0];
    expect(cuantos(m, e, 'Caja directa o entrada de instrumento')).toBe(0);
    di.loPone = 'lugar';
    expect(cuantos(m, e, 'Caja directa o entrada de instrumento')).toBe(1);
  });
  it('lo que necesita en su lugar se suma a lo que se pide y sale en la tabla por persona', () => {
    const { m, e, luis } = base();
    luis.necesidades = [{ tipo: 'soporte_ipad', cantidad: 1 }];
    expect(cuantos(m, e, 'Soporte para iPad o tableta')).toBe(1);
    const fila = porPersona(m, e, 'es').find((f) => f.nombre === luis.nombre)!;
    expect(fila.necesita.join(' ')).toContain('Soporte para iPad');
  });
  it('cómo se escuchan se decide en el evento: empieza sin elegir y quien se agrega toma lo del evento (D-080, D-081)', () => {
    const { m } = base();
    const e = eventoListo(m, 'Nuevo');
    // Nada se da por hecho (D-081): queda por elegir y hay aviso.
    expect(e.monitoreoSinElegir).toBe(true);
    expect(monitoreoInicial(m, e)).toBe('ninguno');
    expect(avisos(m, e, 'es').some((a) => a.texto.includes('cómo se escuchan'))).toBe(true);
    e.monitoreoSinElegir = undefined;
    e.monitoreoTodos = undefined;
    e.participaciones[0].monitoreo = 'inear_propio';
    expect(monitoreoInicial(m, e)).toBe('inear_propio');
    e.monitoreoTodos = 'inear_lugar';
    expect(monitoreoInicial(m, e)).toBe('inear_lugar');
  });
  it('quien dirige sin micrófono de comunicación genera un aviso', () => {
    const { m, e, ana } = base();
    ana.rol = { md: true };
    expect(avisos(m, e, 'es').some((a) => a.texto.includes('dirige la banda'))).toBe(true);
  });
  it('los presets llenan los canales esperados', () => {
    const cuenta = (tipo: TipoParte, k: number) => canalesDePreset(tipo, k, 'es').reduce((a, c) => a + (c.ancho === 'estereo' ? 2 : 1), 0);
    expect(presetsDe('bateria', 'es').map((_, k) => cuenta('bateria', k))).toEqual([4, 7, 9, 12, 2]);
    expect(cuenta('teclado', 2)).toBe(4);
    expect(canalesDePreset('pistas', 1, 'es').find((c) => c.nombre === 'Guía')!.soloInEar).toBe(true);
  });
});

describe('Backline que pide cada quien (D-084)', () => {
  const base = () => {
    const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
    const e = m.eventos[0];
    const bat = m.integrantes.find((i) => i.partes.some((p) => p.tipo === 'bateria'))!;
    const bajo = m.integrantes.find((i) => i.partes.some((p) => p.tipo === 'bajo'))!;
    return { m, e, bat, bajo, parteBat: bat.partes.find((p) => p.tipo === 'bateria')! };
  };
  it('si llevamos el backline no se pide nada ni hay aviso', () => {
    const { m, e } = base();
    e.quienPone.backline = 'ministerio';
    expect(backlineDelEvento(m, e, 'es')).toEqual([]);
    expect(avisos(m, e, 'es').some((a) => a.texto.includes('batería completa'))).toBe(false);
  });
  it('si el lugar lo pone y la batería no dice nada, se pide completa y avisa; ya no la "lleva" el baterista', () => {
    const { m, e, bat } = base();
    e.quienPone.backline = 'lugar';
    expect(pedidosAlLugar(m, e, 'es').some((p) => p.nombre.startsWith('Batería completa'))).toBe(true);
    expect(avisos(m, e, 'es').some((a) => a.texto.includes(bat.nombre) && a.texto.includes('batería completa'))).toBe(true);
    expect(
      porPersona(m, e, 'es')
        .find((f) => f.nombre === bat.nombre)!
        .lleva.join(' '),
    ).not.toContain('batería');
  });
  it('lo típico llena la lista; lo que lleva él no se pide y aparece en lo que llevamos', () => {
    const { m, e, bat, parteBat } = base();
    e.quienPone.backline = 'lugar';
    parteBat.backline = { piezas: piezasTipicas('bateria', 'es').map((x, k) => ({ id: `p${k}`, ...x })), marcas: 'DW o Tama' };
    // En este evento lleva su tarola y sus platillos (D-092).
    e.participaciones.find((p) => p.integranteId === bat.id)!.llevaSuyo = { piezas: parteBat.backline.piezas.filter((pz) => /Crash|Ride|Tarola$/.test(pz.nombre)).map((pz) => pz.id) };
    const [b] = backlineDelEvento(m, e, 'es').filter((x) => x.tipo === 'bateria');
    expect(b.piezas.some((p) => p.nombre === 'Bombo' && p.detalle?.includes('22'))).toBe(true);
    expect(b.piezas.some((p) => p.nombre === 'Crash')).toBe(false);
    expect(b.lleva).toEqual(['Tarola', 'Crash', 'Ride']);
    expect(avisos(m, e, 'es').some((a) => a.texto.includes('batería completa'))).toBe(false);
    const linea = pedidosAlLugar(m, e, 'es').find((p) => p.nombre.startsWith('Batería para'))!.nombre;
    expect(linea).toContain('bombo');
    expect(linea).not.toContain('ride');
    expect(loQueTraeElMinisterio(m, e, 'es').join(' ')).toContain(`tarola, crash, ride (${bat.nombre})`);
  });
  it('el bajista sigue llevando su bajo; el lugar pone su amplificador', () => {
    const { m, e, bajo } = base();
    e.quienPone.backline = 'lugar';
    const parte = bajo.partes.find((p) => p.tipo === 'bajo')!;
    expect(backlineDelEvento(m, e, 'es').some((b) => b.tipo === 'bajo')).toBe(false);
    parte.backline = { piezas: piezasTipicas('bajo', 'es').map((x, k) => ({ id: `b${k}`, ...x })) };
    expect(pedidosAlLugar(m, e, 'es').some((p) => p.nombre.includes('amplificador de bajo'))).toBe(true);
    expect(porPersona(m, e, 'es').find((f) => f.nombre === bajo.nombre)!.lleva[0]).toContain('bajo');
  });
  it('quien lleva su backline completo no pide nada', () => {
    const { m, e, bat } = base();
    e.quienPone.backline = 'lugar';
    e.participaciones.find((p) => p.integranteId === bat.id)!.llevaSuyo = { backline: true };
    expect(backlineDelEvento(m, e, 'es').some((b) => b.integranteId === bat.id)).toBe(false);
    expect(loQueTraeElMinisterio(m, e, 'es').join(' ')).toContain(`su backline (${bat.nombre})`);
  });
});

describe('Ficha técnica de cada integrante (D-085)', () => {
  it('su pedazo de escenario se arma solo con lo suyo y guarda cómo lo acomodó', async () => {
    const { eventoDeFicha } = await import('./personas');
    const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
    const bat = m.integrantes.find((i) => i.partes.some((p) => p.tipo === 'bateria'))!;
    const { m: solo, e } = eventoDeFicha(m, bat);
    expect(solo.integrantes).toHaveLength(1);
    expect(e.escenarioReal!.ancho).toBeGreaterThanOrEqual(4);
    sincronizarPlot(solo, e);
    expect(e.plot.length).toBeGreaterThan(0);
    expect(e.plot.every((el) => !el.integranteId || el.integranteId === bat.id)).toBe(true);
    // Lo que acomoda se guarda en su ficha y se vuelve a leer igual.
    e.plot[0].x = 10;
    bat.acomodo = { escenario: e.escenarioReal, elementos: e.plot };
    expect(eventoDeFicha(m, bat).e.plot[0].x).toBe(10);
  });
});

describe('Detalles de Live Planner (D-086, D-087)', () => {
  const banda = () => {
    const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
    return { m, e: m.eventos[0] };
  };
  it('el micrófono de comunicación va después de las voces, el de quien dirige primero; luego click, talkbacks y program', () => {
    const { m, e } = banda();
    const [a, b] = m.integrantes.filter((i) => i.partes.some((p) => p.tipo !== 'voz'));
    for (const i of [a, b]) i.partes.push(crearParte('comunicacion', 'es', [0]));
    b.rol = { md: true };
    e.avanzado = { talkbackMON: true, program: true };
    const filas = inputList(m, e, 'es');
    const pos = (fn: (f: (typeof filas)[number]) => boolean) => filas.findIndex(fn);
    const ultimaVoz = Math.max(...filas.map((f, k) => (f.familia === 'Voces' ? k : -1)));
    const ccMD = pos((f) => f.familia === 'Comunicación' && f.persona === b.nombre);
    const cc = pos((f) => f.familia === 'Comunicación' && f.persona === a.nombre);
    expect(ccMD).toBeGreaterThan(ultimaVoz);
    expect(cc).toBe(ccMD + 1);
    expect(pos((f) => f.canal === 'Talkback MON')).toBeGreaterThan(cc);
    expect(filas[filas.length - 1].canal).toBe('Program R');
  });
  it('micrófonos de palabra: solo con nuestra consola, después de las voces y antes de la comunicación', () => {
    const { m, e } = banda();
    e.palabra = { cantidad: 2, inalambricos: true };
    e.quienPone.consola = 'lugar';
    expect(inputList(m, e, 'es').some((f) => f.canal === 'MC 1')).toBe(false);
    e.quienPone.consola = 'ministerio';
    const filas = inputList(m, e, 'es');
    const mc = filas.findIndex((f) => f.canal === 'MC 1');
    expect(filas[mc + 1].canal).toBe('MC 2');
    expect(filas[mc - 1].familia).toBe('Voces');
  });
  it('output list: Main L/R primero y cada in-ear en dos renglones; con nuestra consola, solo lo que va al equipo del lugar', () => {
    const { m, e } = banda();
    e.quienPone.consola = 'lugar';
    e.monitoreoSinElegir = undefined;
    for (const p of e.participaciones) p.monitoreo = 'inear_lugar';
    const { filas } = outputList(m, e, 'es');
    expect(filas.slice(0, 2).map((f) => f.salida)).toEqual(['Main L', 'Main R']);
    expect(filas.filter((f) => f.salida.startsWith('In-ear')).length).toBe(e.participaciones.length * 2);
    e.quienPone.consola = 'ministerio';
    e.quienPone.pa = 'lugar';
    for (const p of e.participaciones) p.monitoreo = 'inear_propio';
    expect(outputList(m, e, 'es').filas.map((f) => f.salida)).toEqual(['Main L', 'Main R']);
    // Opcional (D-095): listar todas las mezclas, aunque salgan de nuestra consola, como Live Planner.
    e.avanzado = { salidasTodas: true, mezclasSpare: 1 };
    const todas = outputList(m, e, 'es').filas;
    expect(todas.filter((f) => f.salida.startsWith('In-ear')).length).toBe((e.participaciones.length + 1) * 2);
    expect(todas[2].nota).toContain('Desde nuestra consola');
  });
  it('Program L/R como salida y canales de reserva antes del click son opcionales (D-095)', () => {
    const { m, e } = banda();
    e.quienPone.consola = 'lugar';
    const sin = outputList(m, e, 'es').filas.map((f) => f.salida);
    expect(sin).not.toContain('Program L');
    expect(inputList(m, e, 'es').some((f) => f.canal.startsWith('Spare'))).toBe(false);
    e.avanzado = { salidaProgram: true, canalesSpare: 1, program: true };
    const con = outputList(m, e, 'es').filas.map((f) => f.salida);
    expect(con.slice(0, 4)).toEqual(['Main L', 'Main R', 'Program L', 'Program R']);
    const filas = inputList(m, e, 'es');
    const spare = filas.findIndex((f) => f.canal === 'Spare 1');
    const click = filas.findIndex((f) => f.canal === 'Click');
    expect(spare).toBeGreaterThan(-1);
    if (click > -1) expect(spare).toBeLessThan(click);
    expect(filas[filas.length - 1].canal).toBe('Program R');
  });
  it('el stage plot del evento usa el acomodo que guardó cada quien', async () => {
    const { eventoDeFicha } = await import('./personas');
    const { m, e } = banda();
    const quien = m.integrantes.find((i) => i.partes.some((p) => p.tipo === 'guitarra_acustica') && i.partes.some((p) => p.tipo === 'voz'))!;
    const f = eventoDeFicha(m, quien);
    sincronizarPlot(f.m, f.e, true);
    const main = f.e.plot.find((x) => x.clave === `${quien.id}:main`)!;
    const mic = f.e.plot.find((x) => x.clave === `${quien.id}:mic`)!;
    // Acomoda el micrófono 1 m más a la izquierda de su guitarra.
    mic.x = main.x - (1 / dimsPlot(f.m, f.e).W) * 100;
    mic.movido = true;
    quien.acomodo = { escenario: f.e.escenarioReal, elementos: f.e.plot };
    sincronizarPlot(m, e, true);
    const W = dimsPlot(m, e).W;
    const g = e.plot.find((x) => x.clave === `${quien.id}:main`)!;
    const mm = e.plot.find((x) => x.clave === `${quien.id}:mic`)!;
    expect(Math.abs(((g.x - mm.x) / 100) * W - 1)).toBeLessThan(0.05);
  });
});

describe('Viaje, hospedaje y comitiva (D-088)', () => {
  it('la comitiva junta a quienes van y al equipo que no toca marcado en el evento', () => {
    const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
    const e = m.eventos[0];
    m.equipo = [
      { id: 'eq1', nombre: 'Alan', funcion: 'MON' },
      { id: 'eq2', nombre: 'Memo', funcion: 'FOH' },
    ];
    e.logistica = { viaja: true, equipo: ['eq2'] };
    const c = comitiva(m, e, 'es');
    expect(c.length).toBe(e.participaciones.length + 1);
    expect(c[c.length - 1]).toEqual({ nombre: 'Memo', rol: 'FOH', equipo: true });
    expect(c.some((x) => x.nombre === 'Alan')).toBe(false);
  });
  it('el equipaje solo sale de quienes van y lo dijeron en su ficha', () => {
    const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
    const e = m.eventos[0];
    const [a, b] = m.integrantes;
    a.equipaje = { documentadas: 1, mano: 1, instrumentos: 'guitarra en estuche rígido' };
    b.equipaje = { documentadas: 2 };
    e.participaciones = e.participaciones.filter((p) => p.integranteId !== b.id);
    expect(equipajeDelEvento(m, e)).toEqual([{ nombre: a.nombre, documentadas: 1, mano: 1, instrumentos: 'guitarra en estuche rígido' }]);
  });
});

describe('Qué lleva y qué se pide (D-091)', () => {
  it('lo de su lugar que alguien lleva en este evento no se pide y sale en lo que llevamos (D-092)', () => {
    const m = ministerioDeEjemplo('duo', 'Prueba', 'es');
    const e = m.eventos[0];
    const luis = m.integrantes[1];
    luis.necesidades = [{ tipo: 'soporte_ipad', cantidad: 1 }];
    const pedido = () => pedidosAlLugar(m, e, 'es').find((p) => p.nombre === 'Soporte para iPad o tableta')?.cantidad ?? 0;
    expect(pedido()).toBe(1);
    e.participaciones.find((p) => p.integranteId === luis.id)!.llevaSuyo = { necesidades: ['soporte_ipad'] };
    expect(pedido()).toBe(0);
    expect(loQueTraeElMinisterio(m, e, 'es').join(' ')).toContain(`soporte para iPad o tableta (${luis.nombre})`);
    expect(
      porPersona(m, e, 'es')
        .find((f) => f.nombre === luis.nombre)!
        .lleva.join(' '),
    ).toContain('soporte para iPad');
  });
  it('los dos casos en su ficha: con nuestro equipo va todo; con el del lugar se pide todo (sin "siempre", D-092)', () => {
    const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
    const bat = m.integrantes.find((i) => i.partes.some((p) => p.tipo === 'bateria'))!;
    bat.propio = { backline: true, microfono: true }; // datos viejos: ya no cuentan
    const d = dosEscenarios(bat, 'es');
    expect(d.propio.llevamos.join(' ')).toContain('batería');
    expect(d.lugar.sePide.join(' ')).toContain('batería completa');
    expect(d.lugar.sePide.join(' ')).toContain('micrófono de bombo');
    expect(d.lugar.lleva.join(' ')).not.toContain('batería');
  });
  it('lo que alguien lleva suyo es de cada evento: en otro evento se vuelve a pedir', () => {
    const m = ministerioDeEjemplo('duo', 'Prueba', 'es');
    const e1 = m.eventos[0];
    const e2 = eventoListo(m, 'Otro');
    const ana = m.integrantes[0];
    e1.participaciones.find((p) => p.integranteId === ana.id)!.llevaSuyo = { microfono: true };
    const voz = (e: Evento) => pedidosAlLugar(m, e, 'es').find((p) => p.nombre === 'Micrófono de voz')?.cantidad ?? 0;
    expect(voz(e1)).toBe(1);
    expect(voz(e2)).toBe(2);
  });
  it('octapad y batería electrónica son una sola forma de tocar', () => {
    expect(PARTES.bateria.variantes.map((v) => v.nombre.es)).toEqual(['Acústica', 'Octapad / batería electrónica']);
  });
});

describe('El click va por caja directa (D-098)', () => {
  it('datos viejos con el click como línea se corrigen al cargar', async () => {
    const { migrar } = await import('./store');
    const [, , solista] = ejemplos('es');
    const click = solista.integrantes[0].partes.find((p) => p.tipo === 'click')!.variantes[0].canales[0];
    click.conexion = 'linea';
    const d = migrar({ version: 1, ministerios: [solista], idioma: 'es', modo: 'pro' });
    expect(d.ministerios[0].integrantes[0].partes.find((p) => p.tipo === 'click')!.variantes[0].canales[0].conexion).toBe('di');
  });
  it('la parte se lee como quién lanza el click; los nombres viejos se cambian solos', async () => {
    const { migrar } = await import('./store');
    const [, , solista] = ejemplos('es');
    const parte = solista.integrantes[0].partes.find((p) => p.tipo === 'click')!;
    expect(nombreParte(parte, 'es')).toBe('Lanza el click');
    parte.variantes[0].nombre = 'Con click';
    parte.variantes[1].nombre = 'Sin click';
    migrar({ version: 1, ministerios: [solista], idioma: 'es', modo: 'pro' });
    expect(parte.variantes.map((v) => v.nombre)).toEqual(['Sí, lo lanza', 'No en este evento']);
  });
});

describe('Nombres de formas traídos de Live Planner (D-099)', () => {
  it('se limpian al cargar: sin lo técnico ni "+ voz"', async () => {
    const { migrar } = await import('./store');
    const [, , solista] = ejemplos('es');
    const v = solista.integrantes[0].partes[0].variantes[0];
    v.nombre = 'Guitarra eléctrica estéreo (gear.stereo=true, default) + voz alámbrica';
    const w = solista.integrantes[0].partes[1].variantes[0];
    w.nombre = 'Solo shakers (gear.shakers=true, gear.pads=false)';
    const x = solista.integrantes[0].partes[1].variantes[0];
    migrar({ version: 1, ministerios: [solista], idioma: 'es', modo: 'pro' });
    expect(v.nombre).toBe('Guitarra eléctrica estéreo');
    expect(x.nombre).toBe('Solo shakers');
  });
  it('un nombre escrito a mano con "+ voz" no se toca', async () => {
    const { migrar } = await import('./store');
    const [, , solista] = ejemplos('es');
    const v = solista.integrantes[0].partes[0].variantes[0];
    v.nombre = 'Guitarra + voz';
    migrar({ version: 1, ministerios: [solista], idioma: 'es', modo: 'pro' });
    expect(v.nombre).toBe('Guitarra + voz');
  });
});

describe('Cláusulas que salen solas y backline por instrumento (D-100)', () => {
  const base = () => {
    const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
    const e = m.eventos[0];
    const bat = m.integrantes.find((i) => i.partes.some((p) => p.tipo === 'bateria'))!;
    const bajo = m.integrantes.find((i) => i.partes.some((p) => p.tipo === 'bajo'))!;
    const parteBajo = bajo.partes.find((p) => p.tipo === 'bajo')!;
    parteBajo.backline = { piezas: piezasTipicas('bajo', 'es').map((x, k) => ({ id: `b${k}`, ...x })) };
    e.quienPone.backline = 'lugar';
    return { m, e, bat, bajo, parteBat: bat.partes.find((p) => p.tipo === 'bateria')!, parteBajo };
  };
  it('el instrumento que llevamos en este evento no se pide; los demás sí', () => {
    const { m, e, bat, parteBat } = base();
    e.participaciones.find((p) => p.integranteId === bat.id)!.llevaSuyo = { instrumentos: [parteBat.id] };
    const pedido = backlineDelEvento(m, e, 'es');
    expect(pedido.some((b) => b.tipo === 'bateria')).toBe(false);
    expect(pedido.some((b) => b.tipo === 'bajo')).toBe(true);
    expect(loQueTraeElMinisterio(m, e, 'es').join(' ').toLowerCase()).toContain('batería');
  });
  it('"el lugar pone backline" deja de aplicar si llevamos todos los instrumentos', async () => {
    const { cumpleCondicion } = await import('./calc');
    const { m, e, bat, bajo, parteBat, parteBajo } = base();
    expect(cumpleCondicion(m, e, 'backline_lugar')).toBe(true);
    e.participaciones.find((p) => p.integranteId === bat.id)!.llevaSuyo = { instrumentos: [parteBat.id] };
    e.participaciones.find((p) => p.integranteId === bajo.id)!.llevaSuyo = { instrumentos: [parteBajo.id] };
    const quedan = m.integrantes.filter(
      (i) => e.participaciones.some((p) => p.integranteId === i.id && !p.llevaSuyo) && i.partes.some((x) => ['teclado', 'guitarra_electrica', 'bajo', 'bateria'].includes(x.tipo)),
    );
    for (const i of quedan) e.participaciones.find((p) => p.integranteId === i.id)!.llevaSuyo = { backline: true };
    expect(cumpleCondicion(m, e, 'backline_lugar')).toBe(false);
  });
  it('las cláusulas con condición salen solas y se pueden apagar; las demás se eligen a mano', async () => {
    const { clausulasDelEvento } = await import('./calc');
    const { m, e } = base();
    e.quienPone.consola = 'lugar';
    m.clausulas = [
      { id: 'a', titulo: 'Consolas aceptadas', texto: '', aplica: ['consola_lugar'] },
      { id: 'b', titulo: 'Operación MON', texto: '', aplica: ['consola_nuestra'] },
      { id: 'c', titulo: 'Grabación', texto: '' },
    ];
    expect(clausulasDelEvento(m, e).activas.map((c) => c.id)).toEqual(['a']);
    e.avanzado = { clausulasFuera: ['a'], clausulas: ['c'] };
    expect(clausulasDelEvento(m, e).activas.map((c) => c.id)).toEqual(['c']);
    expect(clausulasDelEvento(m, e).otras.map((c) => c.id)).toEqual(['b', 'c']);
  });
  it('las cláusulas de Live Planner reciben su "cuándo aplica" al cargar', async () => {
    const { migrar } = await import('./store');
    const { m, e } = base();
    m.clausulas = [
      { id: 'cl_8', titulo: 'Backline — batería acústica (rentada)', texto: '' },
      { id: 'cl_40', titulo: 'Algo que no está en la tabla', texto: '' },
    ];
    e.avanzado = { clausulas: ['cl_8', 'cl_40'] };
    migrar({ version: 1, ministerios: [m], idioma: 'es', modo: 'pro' });
    expect(m.clausulas[0].aplica).toEqual(['backline_lugar', 'bateria_acustica']);
    expect(m.clausulas[1].aplica).toEqual([]);
    expect(e.avanzado.clausulas).toEqual(['cl_40']);
  });
});

describe('Live Planner solo rentaba la batería (D-100)', () => {
  it('al cargar, en eventos con backline del lugar, los demás instrumentos quedan como "lo llevamos" (una sola vez)', async () => {
    const { migrar } = await import('./store');
    const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
    const e = m.eventos[0];
    e.quienPone.backline = 'lugar';
    m.clausulas = [{ id: 'cl_1', titulo: 'Tiempos técnicos', texto: '' }];
    const bajo = m.integrantes.find((i) => i.partes.some((p) => p.tipo === 'bajo'))!;
    const bat = m.integrantes.find((i) => i.partes.some((p) => p.tipo === 'bateria'))!;
    const d = migrar({ version: 1, ministerios: [m], idioma: 'es', modo: 'pro' });
    expect(e.participaciones.find((p) => p.integranteId === bajo.id)!.llevaSuyo?.instrumentos).toEqual([bajo.partes.find((p) => p.tipo === 'bajo')!.id]);
    expect(e.participaciones.find((p) => p.integranteId === bat.id)!.llevaSuyo?.instrumentos ?? []).not.toContain(bat.partes.find((p) => p.tipo === 'bateria')!.id);
    // Si después se cambia a mano, no se vuelve a tocar.
    e.participaciones.find((p) => p.integranteId === bajo.id)!.llevaSuyo = undefined;
    migrar(d);
    expect(e.participaciones.find((p) => p.integranteId === bajo.id)!.llevaSuyo).toBeUndefined();
  });
});

describe('El piano fijo de Live Planner pasa al backline del teclado (D-100)', () => {
  it('ya no se pide siempre: solo si el lugar pone el teclado en ese evento', async () => {
    const { migrar } = await import('./store');
    const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
    const e = m.eventos[0];
    const tec = m.integrantes.find((i) => i.partes.some((p) => p.tipo === 'teclado'))!;
    tec.pedidos = [
      { id: 'p1', cantidad: 1, descripcion: 'piano de tecla pesada 88 teclas', categoria: 'escenario' },
      { id: 'p2', cantidad: 2, descripcion: 'base de piano', categoria: 'escenario' },
    ];
    m.clausulas = [{ id: 'cl_1', titulo: 'Tiempos técnicos', texto: '' }];
    e.quienPone.backline = 'ministerio';
    migrar({ version: 1, ministerios: [m], idioma: 'es', modo: 'pro' });
    expect(tec.pedidos).toBeUndefined();
    expect(pedidosAlLugar(m, e, 'es').some((p) => /piano/i.test(p.nombre))).toBe(false);
    e.quienPone.backline = 'lugar';
    expect(pedidosAlLugar(m, e, 'es').some((p) => /piano de tecla pesada/i.test(p.nombre))).toBe(true);
  });
});

describe('Llevar el instrumento no es llevar sus muebles (D-101)', () => {
  it('si llevamos la batería pero el lugar pone backline, el banco se sigue pidiendo; se quita solo si se marca', () => {
    const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
    const e = m.eventos[0];
    e.quienPone.backline = 'lugar';
    const bat = m.integrantes.find((i) => i.partes.some((p) => p.tipo === 'bateria'))!;
    const parte = bat.partes.find((p) => p.tipo === 'bateria')!;
    const v = parte.variantes[0];
    v.necesidades = [...(v.necesidades ?? []).filter((n) => n.tipo !== 'banco_bateria'), { tipo: 'banco_bateria', cantidad: 1 }];
    const part = e.participaciones.find((p) => p.integranteId === bat.id)!;
    part.variantes = { ...part.variantes, [parte.id]: v.id };
    part.llevaSuyo = { instrumentos: [parte.id] };
    const banco = () => pedidosAlLugar(m, e, 'es').some((p) => /banco/i.test(p.nombre));
    expect(banco()).toBe(true);
    part.llevaSuyo = { instrumentos: [parte.id], necesidades: ['banco_bateria'] };
    expect(banco()).toBe(false);
  });
});

describe('Lo que le pedimos al lugar: una sola lista, hacia los dos lados (D-102)', () => {
  const base = async () => {
    const calc = await import('./calc');
    const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
    const e = m.eventos[0];
    const bat = m.integrantes.find((i) => i.partes.some((p) => p.tipo === 'bateria'))!;
    const parte = bat.partes.find((p) => p.tipo === 'bateria')!;
    const v = parte.variantes[0];
    v.necesidades = [...(v.necesidades ?? []).filter((n) => n.tipo !== 'banco_bateria'), { tipo: 'banco_bateria', cantidad: 1 }];
    const part = e.participaciones.find((p) => p.integranteId === bat.id)!;
    part.variantes = { ...part.variantes, [parte.id]: v.id };
    const item = (clave: string) =>
      calc
        .loQuePedimos(m, e, 'es')
        .find((f) => f.integrante.id === bat.id)!
        .items.find((it) => it.clave === clave)!;
    return { calc, m, e, bat, parte, item };
  };
  it('backline nuestro de entrada, pero en este evento el lugar pone la batería y el banco', async () => {
    const { calc, m, e, parte, item } = await base();
    e.quienPone.backline = 'ministerio';
    expect(item(`inst_${parte.id}`).pide).toBe(false);
    expect(item('n_banco_bateria').pide).toBe(false);
    item(`inst_${parte.id}`).cambiar(e, true);
    item('n_banco_bateria').cambiar(e, true);
    expect(calc.backlineDelEvento(m, e, 'es').some((b) => b.tipo === 'bateria')).toBe(true);
    expect(pedidosAlLugar(m, e, 'es').some((p) => p.nombre === 'Banco de batería')).toBe(true);
  });
  it('backline del lugar de entrada, pero llevamos la batería y aun así se pide el banco', async () => {
    const { calc, m, e, parte, item } = await base();
    e.quienPone.backline = 'lugar';
    item(`inst_${parte.id}`).cambiar(e, false);
    expect(calc.backlineDelEvento(m, e, 'es').some((b) => b.tipo === 'bateria')).toBe(false);
    expect(item('n_banco_bateria').pide).toBe(true);
    item('n_banco_bateria').cambiar(e, false);
    expect(pedidosAlLugar(m, e, 'es').some((p) => p.nombre === 'Banco de batería')).toBe(false);
  });
  it('lo que alguien escribió aparte en su ficha también se puede quitar por evento', async () => {
    const { calc, m, e, bat } = await base();
    bat.pedidos = [{ id: 'x1', cantidad: 1, descripcion: 'piano de tecla pesada', categoria: 'escenario' }];
    const it = calc
      .loQuePedimos(m, e, 'es')
      .find((f) => f.integrante.id === bat.id)!
      .items.find((x) => x.clave === 'ped_x1')!;
    expect(it.pide).toBe(true);
    it.cambiar(e, false);
    expect(calc.pedidosExtra(m, e, 'escenario').length).toBe(0);
  });
});

describe('El equipo que no toca es parte del ministerio (D-103)', () => {
  it('quien va del equipo sale en la comitiva aunque no se viaje, y nunca en el escenario', async () => {
    const { equipoDelEvento } = await import('./calc');
    const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
    const e = m.eventos[0];
    m.equipo = [
      { id: 'eq1', nombre: 'Memo', funcion: 'Ingeniero de sala (FOH)' },
      { id: 'eq2', nombre: 'Alan', funcion: 'Ingeniero de monitores (MON)' },
    ];
    e.logistica = { equipo: ['eq1'] };
    expect(equipoDelEvento(m, e).map((x) => x.nombre)).toEqual(['Memo']);
    expect(comitiva(m, e, 'es').some((c) => c.nombre === 'Memo' && c.equipo)).toBe(true);
    expect(inputList(m, e, 'es').some((f) => f.persona === 'Memo')).toBe(false);
  });
});

describe('Frecuencias: solo lo que pone el proveedor (D-104)', () => {
  it('con in-ears nuestros no se pide coordinar frecuencias; con in-ears del lugar sí', () => {
    const [kayros] = ejemplos('es');
    const e = kayros.eventos[1];
    e.quienPone.microfonos = 'ministerio';
    e.participaciones.forEach((p) => (p.monitoreo = 'inear_propio'));
    expect(requerimientosTecnicos(kayros, e, 'es').some((r) => /frecuencias/i.test(r))).toBe(false);
    e.participaciones.forEach((p) => (p.monitoreo = 'inear_lugar'));
    expect(requerimientosTecnicos(kayros, e, 'es').some((r) => /frecuencias/i.test(r))).toBe(true);
  });
});

describe('Condiciones resumidas con datos que pone la app (D-105)', () => {
  it('pone los datos y quita el renglón que no aplica', async () => {
    const { renglonesCondicion } = await import('./calc');
    const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
    const e = m.eventos[0];
    e.fecha = '2026-05-29';
    e.fin = undefined;
    m.equipo = [{ id: 'eq1', nombre: 'Memo', funcion: 'Ingeniero de sala (FOH)' }];
    e.logistica = { equipo: ['eq1'] };
    const texto = 'Siempre sale.\nEvento de {dias} días.\nMonitores: los opera {mon}.\n{si:avion}Equipaje.\nPlantilla vieja {N}.';
    expect(renglonesCondicion(m, e, texto, 'es')).toEqual(['Siempre sale.', 'Monitores: los opera Memo, desde la consola de sala.']);
    e.fin = '2026-05-31';
    expect(renglonesCondicion(m, e, texto, 'es')).toContain('Evento de 3 días.');
  });
  it('las 40 cláusulas de Live Planner se cambian por las 10 y las originales se guardan', async () => {
    const { migrar } = await import('./store');
    const { cuandoAplicaLP } = await import('./clausulasLP');
    const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
    const titulos = [
      'Alcance de este documento',
      'CONDICIÓN OBLIGATORIA PREVIA',
      'Tiempos técnicos',
      'Posición FOH',
      'Prioridad pastoral',
      'Eléctrico (declaración',
      'UPS / respaldo',
      'Gear frío post-show',
      'Grabación del show',
      'Fotografía / video durante',
      'Earphones IEM',
    ];
    m.clausulas = titulos.map((x, k) => ({ id: `cl_${k}`, titulo: x, texto: 'x', aplica: cuandoAplicaLP(x) }));
    m.eventos[0].avanzado = { clausulasFuera: ['cl_1'] };
    migrar({ version: 1, ministerios: [m], idioma: 'es', modo: 'pro' });
    expect(m.clausulas.length).toBe(11);
    expect(m.clausulasAnteriores?.length).toBe(11);
    expect(m.eventos[0].avanzado?.clausulasFuera).toEqual([]);
  });
});

describe('Notas de Live Planner: al rider solo lo del organizador (D-106)', () => {
  it('separa perfil sonoro, pendientes y comentarios; quita lo que ya dicen las condiciones', async () => {
    const { limpiarNotasLP } = await import('./clausulasLP');
    const r = limpiarNotasLP(
      [
        'Estadio al aire libre.',
        'Prioridad pastoral sobre prioridad técnica: se obedece.',
        'PENDIENTE confirmar hotel.',
        'Perfil sonoro: Concierto',
        'Pendiente: ',
        'Pendiente: ',
        'Comentario del YAML.',
      ].join('\n'),
    )!;
    expect(r.notas).toBe('Estadio al aire libre.');
    expect(r.internas).toBe('PENDIENTE confirmar hotel.\nPerfil sonoro: Concierto\nComentario del YAML.');
    expect(limpiarNotasLP('Una nota normal.')).toBeUndefined();
  });
});

describe('Lo de viaje de cada persona es de avión (D-109)', () => {
  it('el objeto personal no sale si van en van o es local; sí si vuelan', () => {
    const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
    const e = m.eventos[0];
    m.integrantes[0].pedidos = [{ id: 'v1', cantidad: 1, descripcion: 'objeto personal', categoria: 'viaje' }];
    expect(pedidosExtra(m, e, 'viaje')).toHaveLength(0);
    e.logistica = { viaja: true };
    expect(pedidosExtra(m, e, 'viaje')).toHaveLength(0);
    e.logistica = { viaja: true, aereo: { cubre: 'organizador' } };
    expect(pedidosExtra(m, e, 'viaje')).toHaveLength(1);
  });
});

describe('Un acomodo por forma de tocar (D-112)', () => {
  it('cada forma usa su propio acomodo; una forma sin acomodo la arma la app', async () => {
    const { eventoDeFicha } = await import('./personas');
    const { acomodoDe, claveForma, formasDe } = await import('./plotAuto');
    const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
    const e = m.eventos[0];
    const quien = m.integrantes.find((i) => i.partes.some((p) => p.tipo === 'guitarra_acustica') && i.partes.some((p) => p.tipo === 'voz'))!;
    const gtr = quien.partes.find((p) => p.tipo === 'guitarra_acustica')!;
    // Una segunda forma de tocar la guitarra.
    gtr.variantes.push({ ...structuredClone(gtr.variantes[0]), id: 'var_otra', nombre: 'Otra forma' });
    expect(formasDe(quien).length).toBe(2);
    const claveA = claveForma(quien);
    const claveB = formasDe(quien).find((f) => f.clave !== claveA)!.clave;
    // Acomoda la forma A: micrófono 1 m a la izquierda de la guitarra.
    const f = eventoDeFicha(m, quien, claveA);
    sincronizarPlot(f.m, f.e, true);
    const main = f.e.plot.find((x) => x.clave === `${quien.id}:main`)!;
    const mic = f.e.plot.find((x) => x.clave === `${quien.id}:mic`)!;
    mic.x = main.x - (1 / dimsPlot(f.m, f.e).W) * 100;
    mic.movido = true;
    quien.acomodos = { [claveA]: { escenario: f.e.escenarioReal, elementos: f.e.plot } };
    expect(acomodoDe(quien, claveB)).toBeUndefined();
    const distancia = () => {
      sincronizarPlot(m, e, true);
      const W = dimsPlot(m, e).W;
      const g = e.plot.find((x) => x.clave === `${quien.id}:main`)!;
      const mm = e.plot.find((x) => x.clave === `${quien.id}:mic`)!;
      return ((g.x - mm.x) / 100) * W;
    };
    const part = e.participaciones.find((p) => p.integranteId === quien.id)!;
    part.variantes = { ...part.variantes, [gtr.id]: gtr.variantes[0].id };
    expect(Math.abs(distancia() - 1)).toBeLessThan(0.05);
    part.variantes = { ...part.variantes, [gtr.id]: 'var_otra' };
    expect(Math.abs(distancia() - 1)).toBeGreaterThan(0.2);
  });
  it('el acomodo de antes pasa a la forma de siempre al abrir la app', async () => {
    const { migrar } = await import('./store');
    const { acomodoDe, claveForma } = await import('./plotAuto');
    const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
    const i = m.integrantes[0];
    i.acomodo = { elementos: [{ id: 'x', tipo: 'mic', etiqueta: '', x: 1, y: 1 }] };
    migrar({ version: 1, ministerios: [m], idioma: 'es', modo: 'pro' });
    expect(i.acomodo).toBeUndefined();
    expect(acomodoDe(i, claveForma(i))?.elementos.length).toBe(1);
  });
});

describe('Nada se encima aunque se cambie un acomodo después (D-113)', () => {
  it('si alguien se movió a mano en el evento, el grupo que cambia busca lugar alrededor', async () => {
    const { eventoDeFicha } = await import('./personas');
    const { claveForma } = await import('./plotAuto');
    const { specEl } = await import('./plotIconos');
    const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
    const e = m.eventos[0];
    sincronizarPlot(m, e, true);
    const bat = m.integrantes.find((i) => i.partes.some((p) => p.tipo === 'bateria'))!;
    // Como en Ameca: el bajista y el tecladista se acomodaron a mano en el evento; los demás los acomoda la app.
    const fijos = m.integrantes.filter((i) => i.partes.some((p) => p.tipo === 'bajo' || p.tipo === 'teclado')).map((i) => i.id);
    for (const el of e.plot) if (fijos.includes(el.integranteId ?? '')) el.movido = true;
    // El baterista cambia su acomodo: batería más grande y cosas abiertas a lo ancho.
    const part = e.participaciones.find((p) => p.integranteId === bat.id)!;
    const clave = claveForma(bat, part);
    const f = eventoDeFicha(m, bat, clave);
    f.e.plot.forEach((el, k) => {
      el.x = Math.min(85, 5 + k * 20);
      el.movido = true;
    });
    const principal = f.e.plot.find((x) => x.clave?.endsWith(':main'))!;
    principal.escala = 1.5;
    bat.acomodos = { [clave]: { escenario: f.e.escenarioReal, elementos: f.e.plot } };
    sincronizarPlot(m, e);
    const { W, H } = dimsPlot(m, e);
    const cajas = e.plot.filter((x) => x.tipo !== 'texto').map((x) => ({ x, s: specEl(x, W, H) }));
    const choques: string[] = [];
    for (let a = 0; a < cajas.length; a++)
      for (let b = a + 1; b < cajas.length; b++) {
        const A = cajas[a],
          B = cajas[b];
        const ox = Math.min(A.x.x + A.s.w, B.x.x + B.s.w) - Math.max(A.x.x, B.x.x);
        const oy = Math.min(A.x.y + A.s.h, B.x.y + B.s.h) - Math.max(A.x.y, B.x.y);
        if (ox > 0.3 && oy > 0.3 && (ox * oy) / Math.min(A.s.w * A.s.h, B.s.w * B.s.h) > 0.15) choques.push(`${A.x.clave} ↔ ${B.x.clave}`);
      }
    expect(choques).toEqual([]);
  });
});

describe('El acomodo pasa al rider tal cual (D-114)', () => {
  const preparar = async () => {
    const { eventoDeFicha } = await import('./personas');
    const { claveForma, escenarioPlot } = await import('./plotAuto');
    const { specEl } = await import('./plotIconos');
    const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
    const e = m.eventos[0];
    sincronizarPlot(m, e, true);
    const bat = m.integrantes.find((i) => i.partes.some((p) => p.tipo === 'bateria'))!;
    const part = e.participaciones.find((p) => p.integranteId === bat.id)!;
    const clave = claveForma(bat, part);
    /** Cada pieza de la persona, en metros y relativa a su imagen principal. */
    const relativas = (mm: typeof m, ev: typeof e) => {
      const { W, H } = dimsPlot(mm, ev);
      const esc = escenarioPlot(mm, ev)!;
      const L = ((W - esc.ancho) / W) * 50;
      const T = Math.max(0, 92 - (esc.fondo / H) * 100);
      const met = (el: (typeof ev.plot)[number]) => {
        const s = specEl(el, W, H);
        return { x: ((el.x - L) / 100) * W, y: ((el.y - T) / 100) * H, w: (s.w * W) / 100, h: (s.h * H) / 100 };
      };
      const lst = ev.plot.filter((x) => x.integranteId === bat.id || (!x.integranteId && x.tipo !== 'texto' && ev.id.startsWith('ficha_')));
      const main = met(lst.find((x) => x.clave?.endsWith(':main'))!);
      return lst
        .map((x) => {
          const q = met(x);
          // Al centímetro no: las posiciones se guardan redondeadas (±2 cm).
          return { k: x.tipo, dx: Math.round((q.x - main.x) * 20) / 20, dy: Math.round((q.y - main.y) * 20) / 20, w: +q.w.toFixed(2), h: +q.h.toFixed(2) };
        })
        .sort((a, b) => a.k.localeCompare(b.k) || a.dx - b.dx);
    };
    const guardar = (fn: (ev: typeof e) => void) => {
      const f = eventoDeFicha(m, bat, clave);
      fn(f.e);
      bat.acomodos = { [clave]: { escenario: f.e.escenarioReal, elementos: structuredClone(f.e.plot) } };
      return f;
    };
    return { m, e, bat, guardar, relativas };
  };
  it('mismas distancias y tamaños que en su ficha, aunque en el evento se hayan movido sus cosas antes', async () => {
    const { m, e, bat, guardar, relativas } = await preparar();
    // Primer acomodo: batería agrandada y girada.
    guardar((ev) => {
      const k = ev.plot.find((x) => x.clave?.endsWith(':main'))!;
      k.escala = 1.3;
      k.rot = 10;
      k.movido = true;
    });
    sincronizarPlot(m, e);
    // En el evento alguien movió a mano las cosas del baterista.
    for (const el of e.plot) if (el.integranteId === bat.id) el.movido = true;
    // Luego cambia su acomodo: tamaño normal, sin giro, y una mesa agregada a la derecha.
    const f = guardar((ev) => {
      const k = ev.plot.find((x) => x.clave?.endsWith(':main'))!;
      delete k.escala;
      delete k.rot;
      k.x = 20;
      k.movido = true;
      ev.plot.push({ id: 'mesa1', tipo: 'table_1', etiqueta: 'Mesa', x: 70, y: 40, movido: true });
    });
    sincronizarPlot(m, e);
    expect(relativas(m, e)).toEqual(relativas(f.m, f.e));
    const k = e.plot.find((x) => x.clave === `${bat.id}:main`)!;
    expect(k.escala).toBeUndefined();
    expect(k.rot).toBeUndefined();
  });
  it('lo movido a mano en el evento se respeta mientras su acomodo no cambie', async () => {
    const { m, e, bat, guardar } = await preparar();
    guardar((ev) => {
      ev.plot.find((x) => x.clave?.endsWith(':main'))!.movido = true;
    });
    sincronizarPlot(m, e);
    const k = e.plot.find((x) => x.clave === `${bat.id}:main`)!;
    k.x = 3;
    k.movido = true;
    sincronizarPlot(m, e);
    expect(e.plot.find((x) => x.clave === `${bat.id}:main`)!.x).toBe(3);
  });
  it('la migración de tamaños (D-140, D-141) no cuenta como cambio del acomodo: lo movido a mano se queda, también en lo emitido', async () => {
    const { eventoDeFicha } = await import('./personas');
    const { claveForma } = await import('./plotAuto');
    const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
    const e = m.eventos[0];
    // Alguien que canta: su pedestal es de las imágenes que cambiaron de tamaño.
    const quien = m.integrantes.find((i) => i.partes.some((p) => p.tipo === 'voz'))!;
    const clave = claveForma(quien, e.participaciones.find((p) => p.integranteId === quien.id)!);
    const f = eventoDeFicha(m, quien, clave);
    quien.acomodos = { [clave]: { escenario: f.e.escenarioReal, elementos: structuredClone(f.e.plot) } };
    sincronizarPlot(m, e, true);
    const k = e.plot.find((x) => x.clave === `${quien.id}:main`)!;
    Object.assign(k, { x: 3, movido: true });
    const firma = k.firmaAcomodo;
    e.versiones = [{ numero: 1, fecha: '2026-01-01', idioma: 'es', evento: structuredClone(e) }];
    migrarTamanos(m);
    const ahora = e.plot.find((x) => x.clave === `${quien.id}:main`)!;
    expect(ahora.firmaAcomodo).not.toBe(firma); // el acomodo sí se pasó a las medidas nuevas
    expect(ahora.movido).toBe(true);
    // La versión emitida se pasa igual que el evento, sin volver a armarla.
    const emitida = e.versiones[0].evento.plot.find((x) => x.clave === `${quien.id}:main`)!;
    expect([emitida.x, emitida.y, emitida.firmaAcomodo]).toEqual([ahora.x, ahora.y, ahora.firmaAcomodo]);
    // A tamaño real (D-142): tampoco cuenta como cambio del acomodo, y lo emitido se queda como salió.
    const salio = JSON.stringify(e.versiones[0]);
    migrarTamanos(m, 'real');
    const real = e.plot.find((x) => x.clave === `${quien.id}:main`)!;
    expect([real.movido, real.escala]).toEqual([true, undefined]);
    expect(Object.values(quien.acomodos!)[0].elementos.every((x) => x.escala === undefined)).toBe(true);
    expect(JSON.stringify(e.versiones[0])).toBe(salio);
  });
});

describe('Lo que necesita en su puesto el equipo técnico (D-115)', () => {
  it('se pide al lugar si va al evento; se quita por evento si ya hay o lo llevan', async () => {
    const { loQuePedimos } = await import('./calc');
    const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
    const e = m.eventos[0];
    m.equipo = [
      {
        id: 'eq1',
        nombre: 'Memo',
        funcion: 'Ingeniero de sala (FOH)',
        necesidades: [
          { tipo: 'mesa_foh', cantidad: 1 },
          { tipo: 'circuito', cantidad: 2 },
        ],
      },
    ];
    const mesa = () => pedidosAlLugar(m, e, 'es').some((p) => p.nombre.startsWith('Mesa para sala'));
    expect(mesa()).toBe(false); // no va
    e.logistica = { equipo: ['eq1'] };
    expect(mesa()).toBe(true);
    const fila = loQuePedimos(m, e, 'es').find((f) => f.integrante.id === 'eq1')!;
    expect(fila.integrante.nombre).toContain('Memo');
    fila.items.find((it) => it.clave === 'eq_mesa_foh')!.cambiar(e, false);
    expect(mesa()).toBe(false);
    expect(pedidosAlLugar(m, e, 'es').find((p) => p.nombre.startsWith('Circuito'))?.cantidad).toBe(2);
  });
});

describe('Colores del ministerio en el rider (D-116)', () => {
  it('un color claro se oscurece para leerse sobre blanco; uno oscuro se queda igual', async () => {
    const { contrasteBlanco, legible, estiloMarca } = await import('./marca');
    expect(contrasteBlanco(legible('#F2B33D'))).toBeGreaterThanOrEqual(4.5);
    expect(contrasteBlanco(legible('#98D5E0'))).toBeGreaterThanOrEqual(4.5);
    expect(legible('#1F4E79')).toBe('#1f4e79');
    const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
    expect((estiloMarca(m) as Record<string, string>)['--doc-1']).toBe('#FF3D1A');
    m.marca = { principal: '#2E7D32' };
    expect((estiloMarca(m) as Record<string, string>)['--doc-1']).toBe('#2E7D32');
  });
});

describe('Arreglos de la auditoría (D-119)', () => {
  const banda = () => {
    const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
    const e = m.eventos[0];
    e.quienPone.backline = 'lugar';
    const bat = m.integrantes.find((i) => i.partes.some((p) => p.tipo === 'bateria'))!;
    const parteBat = bat.partes.find((p) => p.tipo === 'bateria')!;
    e.participaciones.find((p) => p.integranteId === bat.id)!.llevaSuyo = { instrumentos: [parteBat.id] };
    return { m, e, bat };
  };
  it('la batería que lleva el baterista sale una sola vez', () => {
    const { m, e, bat } = banda();
    const lleva = porPersona(m, e, 'es').find((f) => f.nombre === bat.nombre)!.lleva;
    expect(lleva.filter((x) => x.toLowerCase().includes('batería')).length).toBe(1);
    expect(loQueTraeElMinisterio(m, e, 'es').join(' ')).not.toMatch(/Además llevamos: batería/i);
  });
  it('"el lugar pone backline" no sale si no se le pide ninguna pieza', async () => {
    const { cumpleCondicion } = await import('./calc');
    const { m, e } = banda();
    expect(backlineDelEvento(m, e, 'es').some((b) => b.piezas.length > 0)).toBe(false);
    expect(cumpleCondicion(m, e, 'backline_lugar')).toBe(false);
  });
  it('los inalámbricos con excepción "lo pone el ministerio" no se le piden coordinar al proveedor', () => {
    const [k] = ejemplos('es');
    const e2 = k.eventos[1];
    const sinMics = equiposInalambricos(k, { ...e2, quienPone: { ...e2.quienPone, microfonos: 'ministerio' } });
    expect(equiposInalambricos(k, e2)).toBeGreaterThan(sinMics);
    for (const i of k.integrantes) for (const p of i.partes) for (const v of p.variantes) for (const c of v.canales) if (c.generico === 'mic_voz_inalambrico') c.loPone = 'ministerio';
    expect(equiposInalambricos(k, e2)).toBe(sinMics);
  });
  it('"Micrófonos (n)" cuenta como se piden: un canal estéreo son dos', async () => {
    const { loQuePedimos } = await import('./calc');
    const [k] = ejemplos('es');
    const e2 = k.eventos[1];
    for (const fila of loQuePedimos(k, e2, 'es')) {
      const i = k.integrantes.find((x) => x.id === fila.integrante.id)!;
      const part = e2.participaciones.find((p) => p.integranteId === i.id)!;
      const canales = i.partes.flatMap((p) => (p.variantes.find((v) => v.id === part.variantes?.[p.id]) ?? p.variantes[0])?.canales ?? []);
      const esperado = canales.filter((c) => c.conexion === 'mic' && !c.loPone).reduce((a, c) => a + (c.ancho === 'estereo' ? 2 : 1), 0);
      const mic = fila.items.find((x) => x.clave === 'mic');
      if (esperado) expect(mic?.texto).toBe(`Micrófonos (${esperado})`);
    }
  });
  it('el link de Maps solo se usa si es https', async () => {
    const { urlSegura } = await import('./fecha');
    expect(urlSegura('javascript:alert(1)')).toBeUndefined();
    expect(urlSegura('https://maps.google.com/?cid=1')).toBe('https://maps.google.com/?cid=1');
  });
  it('las versiones no copian el logo; al verlas se usa el del ministerio', () => {
    const [k] = ejemplos('es');
    const ev = k.eventos[1];
    k.marca = { logo: 'data:image/png;base64,AAAA', principal: '#2E7D32' };
    ev.versiones.push(nuevaVersion(k, ev, 'es'));
    expect(ev.versiones[0].ministerio?.marca).toEqual({ principal: '#2E7D32' });
    expect(cambioDesdeEmision(k, ev)).toBe(false);
    expect(comoSeEmitio(k, ev, 1)!.min.marca?.logo).toBe('data:image/png;base64,AAAA');
  });
});

describe('Pendientes de la auditoría (D-120)', () => {
  it('el escenario mínimo es al menos tan ancho como el acomodo guardado de alguien', async () => {
    const pa = await import('./plotAuto');
    const { eventoDeFicha } = await import('./personas');
    const m = ministerioDeEjemplo('solista', 'X', 'es');
    const ev = m.eventos[0];
    const i = m.integrantes[0];
    const forma = pa.claveForma(i, ev.participaciones[0]);
    const f = eventoDeFicha(m, i, forma);
    pa.sincronizarPlot(f.m, f.e, true);
    // Lo abre a los dos lados de su escenario de 4 m.
    f.e.plot.forEach((el, k) => Object.assign(el, { x: k === 0 ? 2 : 85, movido: true }));
    i.acomodos = { [forma]: { escenario: f.e.escenarioReal, elementos: f.e.plot } };
    // En el evento, todo su acomodo cae dentro del escenario dibujado (antes el micrófono quedaba afuera).
    ev.plot = [];
    pa.sincronizarPlot(m, ev, true);
    const { W, H } = pa.dimsPlot(m, ev);
    const esc = pa.escenarioPlot(m, ev)!;
    const izq = ((W - esc.ancho) / W) * 50;
    const der = izq + (esc.ancho / W) * 100;
    for (const el of ev.plot) {
      const s = specEl(el, W, H);
      expect(el.x).toBeGreaterThanOrEqual(izq - 0.5);
      expect(el.x + s.w).toBeLessThanOrEqual(der + 0.5);
    }
  });
  it('el talkback no sale como instrumento que llevamos', () => {
    const m = ministerioDeEjemplo('banda', 'P', 'es');
    const e = m.eventos[0];
    m.integrantes[0].partes.push(crearParte('comunicacion', 'es', [0]));
    expect(loQueTraeElMinisterio(m, e, 'es').join(' ')).not.toMatch(/talkback/i);
  });
  it('"varios días" y {dias} usan la misma regla', async () => {
    const { cumpleCondicion, datosCondiciones } = await import('./calc');
    const m = ministerioDeEjemplo('banda', 'P', 'es');
    const e = m.eventos[0];
    Object.assign(e, { fecha: '2026-05-29', fin: '2026-05-28' });
    expect(cumpleCondicion(m, e, 'varios_dias')).toBe(false);
    expect(datosCondiciones(m, e, 'es').dias).toBeUndefined();
    e.fin = '2026-05-31';
    expect(cumpleCondicion(m, e, 'varios_dias')).toBe(true);
    expect(datosCondiciones(m, e, 'es').dias).toBe('3');
  });
  it('una pieza de backline en 0 no se pide en el perfil', () => {
    const m = ministerioDeEjemplo('banda', 'P', 'es');
    const bat = m.integrantes.find((i) => i.partes.some((p) => p.tipo === 'bateria'))!;
    const p = bat.partes.find((x) => x.tipo === 'bateria')!;
    p.backline = {
      piezas: [
        { id: 'a', cantidad: 1, nombre: 'Tarola' },
        { id: 'b', cantidad: 0, nombre: 'Crash' },
      ],
    };
    const pide = dosEscenarios(bat, 'es').lugar.sePide.join(' ').toLowerCase();
    expect(pide).toContain('tarola');
    expect(pide).not.toContain('crash');
  });
});

describe('Reserva de in-ears solo si se marca (D-121)', () => {
  it('las mezclas de reserva no piden in-ear ni coordinación hasta que se marca en el evento', async () => {
    const { pedidosAlLugar } = await import('./calc');
    const [k] = ejemplos('es');
    const e = k.eventos[1];
    e.quienPone.consola = 'lugar';
    const inear = (x: typeof e) => pedidosAlLugar(k, x, 'es').find((p) => p.nombre.startsWith('Sistema de in-ear'))?.cantidad ?? 0;
    const rf0 = equiposInalambricos(k, e);
    const in0 = inear(e);
    e.avanzado = { ...e.avanzado, mezclasSpare: 2 };
    expect(equiposInalambricos(k, e)).toBe(rf0);
    expect(inear(e)).toBe(in0);
    e.avanzado.spareInear = true;
    expect(equiposInalambricos(k, e)).toBe(rf0 + 2);
    expect(inear(e)).toBe(in0 + 2);
  });
});

describe('Cantantes antes que su instrumento, y el orden de la lista (D-125)', () => {
  const armar = () => {
    const m = ministerioDeEjemplo('banda', 'P', 'es');
    const e = m.eventos[0];
    const mk = (nombre: string, tipos: TipoParte[], extra: Partial<Ministerio['integrantes'][number]> = {}) => ({
      id: `i_${nombre}`,
      nombre,
      partes: tipos.map((t) => crearParte(t, 'es', [0])),
      ...extra,
    });
    m.integrantes = [
      mk('Bat', ['bateria']),
      mk('Alfredo', ['guitarra_electrica', 'voz'], { esCantante: false }),
      mk('Willy', ['voz']),
      mk('Gabo', ['voz', 'guitarra_acustica']),
      mk('Invitada', ['voz'], { invitado: true }),
    ];
    // Se agregan al evento al revés: el orden debe salir de la lista de Integrantes.
    const base = e.participaciones[0];
    e.participaciones = [...m.integrantes].reverse().map((i) => ({ ...base, integranteId: i.id, variantes: {}, monitoreo: 'inear_lugar' as const }));
    return { m, e };
  };
  const orden = (m: Ministerio, e: Evento) => calcularMezclas(m, e, 'es').map((x) => x.persona);
  it('la voz manda: quien canta y toca va con los cantantes, salvo que se marque músico que también canta', () => {
    const { m, e } = armar();
    expect(orden(m, e)).toEqual(['Bat', 'Alfredo', 'Willy', 'Gabo', 'Invitada']);
  });
  it('lo que se elige en la ficha manda sobre el orden de "¿Qué hace?"', () => {
    const { m, e } = armar();
    m.integrantes.find((i) => i.nombre === 'Gabo')!.esCantante = false;
    m.integrantes.find((i) => i.nombre === 'Alfredo')!.esCantante = true;
    expect(orden(m, e)).toEqual(['Bat', 'Gabo', 'Alfredo', 'Willy', 'Invitada']);
  });
  it('"lo mismo que el primero que ya va" es el primero de la lista de Integrantes', async () => {
    const { monitoreoInicial } = await import('./calc');
    const { m, e } = armar();
    e.monitoreoSinElegir = undefined;
    e.monitoreoTodos = undefined;
    e.participaciones.find((p) => p.integranteId === 'i_Bat')!.monitoreo = 'piso';
    expect(e.participaciones[0].integranteId).not.toBe('i_Bat');
    expect(monitoreoInicial(m, e)).toBe('piso');
  });
  it('en el input list, las voces de los cantantes van antes que los coros de los músicos (D-126)', () => {
    const { m, e } = armar();
    const voces = inputList(m, e, 'es')
      .filter((f) => f.familia === 'Voces')
      .map((f) => f.persona);
    expect(voces).toEqual(['Willy', 'Gabo', 'Invitada', 'Alfredo']);
  });
});

describe('Detalles de pantalla (D-129)', () => {
  it('la toma movida a mano no le tapa el nombre ni el instrumento a su dueño', () => {
    const [k] = ejemplos('es');
    const e = k.eventos.find((x) => {
      sincronizarPlot(k, x, true);
      return x.plot.some((p) => p.clave?.endsWith(':toma'));
    })!;
    expect(e).toBeTruthy();
    const { W, H } = dimsPlot(k, e);
    const toma = e.plot.find((p) => p.clave?.endsWith(':toma'))!;
    const dueno = toma.clave!.split(':')[0];
    const main = () => e.plot.find((p) => p.clave === `${dueno}:main`)!;
    // Se pone la toma justo donde va el nombre, como si se hubiera arrastrado ahí.
    const m0 = main();
    const s0 = specEl(m0, W, H);
    Object.assign(toma, { x: m0.x + s0.w / 2 - 1, y: m0.y + s0.h, movido: true });
    sincronizarPlot(k, e);
    const m1 = main();
    const s1 = specEl(m1, W, H);
    const st = specEl(toma, W, H);
    const nombre = { x: m1.x - 2, y: m1.y + s1.h, w: s1.w + 4, h: 5 };
    const instrumento = { x: m1.x, y: m1.y, w: s1.w, h: s1.h };
    const cruza = (a: typeof nombre) => a.x < toma.x + st.w && toma.x < a.x + a.w && a.y < toma.y + st.h && toma.y < a.y + a.h;
    expect(cruza(nombre)).toBe(false);
    expect(cruza(instrumento)).toBe(false);
  });
});

describe('invitados de un solo evento (Management)', () => {
  const min = () => {
    const m = ejemplos('es')[0];
    m.integrantes.push({ id: 'int_invitada', nombre: 'Invitada', partes: [], soloEventoId: 'ev_otro' });
    return m;
  };
  it('no cuentan como del ministerio y solo se ven en su evento', () => {
    const m = min();
    expect(dePlanta(m).some((i) => i.id === 'int_invitada')).toBe(false);
    expect(dePlanta(m).length).toBe(m.integrantes.length - 1);
    expect(visiblesEn(m.integrantes, 'ev_otro').some((i) => i.id === 'int_invitada')).toBe(true);
    expect(visiblesEn(m.integrantes, 'ev_este').some((i) => i.id === 'int_invitada')).toBe(false);
  });
  it('un evento nuevo no los marca', () => {
    const ev = eventoListo(min(), 'Nuevo');
    expect(ev.participaciones.some((p) => p.integranteId === 'int_invitada')).toBe(false);
  });
  it('sin invitados, todo queda igual que antes', () => {
    const m = ejemplos('es')[0];
    expect(dePlanta(m)).toEqual(m.integrantes);
    expect(visiblesEn(m.integrantes, 'x')).toEqual(m.integrantes);
  });
});

describe('D-135: lo guardado que no abre no se borra', () => {
  const KEY = 'riders-v0:u:prueba';
  /** localStorage de mentira; con `lleno`, el navegador no deja escribir. */
  function almacen(inicial: Record<string, string>, lleno = false) {
    const m = new Map(Object.entries(inicial));
    (globalThis as { localStorage?: unknown }).localStorage = {
      getItem: (k: string) => m.get(k) ?? null,
      setItem: (k: string, v: string) => {
        if (lleno) throw new Error('QuotaExceededError');
        m.set(k, v);
      },
      get length() {
        return m.size;
      },
      key: (i: number) => [...m.keys()][i] ?? null,
    };
    return m;
  }

  it('RC-7: el aviso vuelve a salir en las siguientes cargas mientras la copia no se descargue', () => {
    const m = almacen({ [KEY]: 'roto' });
    const primera = cargar(KEY).rescate!;
    m.set(KEY, JSON.stringify({ version: 1, ministerios: [], idioma: 'es', modo: 'sencillo' })); // la app ya escribió encima
    expect(cargar(KEY).rescate).toEqual({ raw: 'roto', clave: primera.clave });
    m.set(`${primera.clave}:descargada`, '1');
    expect(cargar(KEY).rescate).toBeNull();
    expect(m.get(primera.clave!)).toBe('roto'); // la copia se queda
  });

  it('guarda una copia aparte y deja lo original sin tocar', () => {
    const m = almacen({ [KEY]: '{"version":2,"ministerios":[' });
    const r = cargar(KEY);
    expect(r.data.ministerios).toEqual([]);
    expect(r.rescate?.raw).toBe('{"version":2,"ministerios":[');
    expect(r.rescate?.clave?.startsWith(`${KEY}:rescate:`)).toBe(true);
    expect(m.get(r.rescate!.clave!)).toBe('{"version":2,"ministerios":[');
    expect(m.get(KEY)).toBe('{"version":2,"ministerios":[');
  });

  it('si no se puede copiar, lo dice (y useStore ya no escribe)', () => {
    almacen({ [KEY]: 'no es json' }, true);
    expect(cargar(KEY).rescate).toEqual({ raw: 'no es json', clave: null });
  });

  it('datos buenos o sin datos: no hay rescate', () => {
    almacen({ [KEY]: JSON.stringify({ version: 1, ministerios: [], idioma: 'es', modo: 'sencillo' }) });
    expect(cargar(KEY).rescate).toBeNull();
    almacen({});
    const nuevo = cargar(KEY);
    expect(nuevo).toMatchObject({ data: { version: 1, ministerios: [], idioma: 'es', modo: 'sencillo' }, rescate: null });
    // Una cuenta nueva nace con las marcas de una sola vez: lo que acomode hoy no se "migra" al recargar (D-142).
    const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
    const e = m.eventos[0];
    sincronizarPlot(m, e, true);
    e.plot.push({ id: 'banco', tipo: 'stool_1', etiqueta: '', x: 30, y: 30, escala: 1.5 });
    Object.assign(e.plot.find((x) => x.tipo === 'mic')!, { x: 50, y: 30, movido: true });
    nuevo.data.ministerios.push(m);
    const guardado = JSON.stringify(nuevo.data);
    almacen({ [KEY]: guardado });
    expect(JSON.stringify(cargar(KEY).data)).toBe(guardado);
  });
});

describe('Plano parejo: cada quien con lo suyo junto (D-147)', () => {
  /** Metros libres entre dos cajas (0 si se tocan). */
  const separacion = (a: { x: number; y: number; w: number; h: number }, b: typeof a) =>
    Math.hypot(Math.max(0, a.x - (b.x + b.w), b.x - (a.x + a.w)), Math.max(0, a.y - (b.y + b.h), b.y - (a.y + a.h)));

  it('la toma, el amplificador y la mesa de cada quien quedan pegados a lo suyo, no sueltos por el escenario', async () => {
    const { cajasPuestas } = await import('./plotAuto');
    let revisadas = 0;
    for (const mn of ejemplos('es'))
      for (const e0 of mn.eventos) {
        const e: Evento = { ...e0, plot: [] };
        sincronizarPlot(mn, e, true);
        const cajas = cajasPuestas(mn, e);
        for (const c of cajas.filter(({ el }) => /:(toma|amp|laptop)$/.test(el.clave ?? ''))) {
          const suyas = cajas.filter((o) => o !== c && o.el.integranteId === c.el.integranteId);
          expect(Math.min(...suyas.map((o) => separacion(c.img, o.img))), `${mn.nombre} · ${e.nombre} · ${c.el.clave}`).toBeLessThanOrEqual(0.25);
          revisadas++;
        }
      }
    expect(revisadas).toBeGreaterThan(3);
  });

  it('una mesa girada en el acomodo de alguien no se sale del escenario (lo girado se mide como de verdad queda)', async () => {
    const { eventoDeFicha } = await import('./personas');
    const { claveForma } = await import('./plotAuto');
    const { specEl } = await import('./plotIconos');
    const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
    const e = m.eventos[0];
    const bat = m.integrantes.find((i) => i.partes.some((p) => p.tipo === 'bateria'))!;
    const clave = claveForma(bat, e.participaciones.find((p) => p.integranteId === bat.id)!);
    const f = eventoDeFicha(m, bat, clave);
    // Como Chester en Charros: una mesa de pie (girada 90°) cuya orilla de arriba es lo más alto de su acomodo.
    const kit = f.e.plot.find((x) => x.clave?.endsWith(':main'))!;
    f.e.plot.push({ id: 'mesa', tipo: 'mesa_laptop', x: kit.x + 30, y: kit.y, rot: 90, etiqueta: '' });
    bat.acomodos = { [clave]: { escenario: f.e.escenarioReal, elementos: f.e.plot } };
    sincronizarPlot(m, e, true);
    const { W, H } = dimsPlot(m, e);
    const esc = escenarioPlot(m, e)!;
    const T = Math.max(0, 92 - (esc.fondo / H) * 100);
    const mesa = e.plot.find((x) => x.clave === `${bat.id}:ac_mesa`)!;
    const s = specEl(mesa, W, H);
    // Girada 90°, de alto ocupa lo que mide de ancho.
    const centroY = ((mesa.y - T) / 100) * H + (s.h * H) / 200;
    expect(centroY - (s.w * W) / 200).toBeGreaterThanOrEqual(-0.01);
  });

  it('el escenario mínimo mide lo girado como de verdad queda (cambia D-113 y D-120)', async () => {
    const { eventoDeFicha } = await import('./personas');
    const { claveForma } = await import('./plotAuto');
    const m2Con = (rot: number) => {
      const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
      const e = m.eventos[0];
      const bat = m.integrantes.find((i) => i.partes.some((p) => p.tipo === 'bateria'))!;
      const clave = claveForma(bat, e.participaciones.find((p) => p.integranteId === bat.id)!);
      const f = eventoDeFicha(m, bat, clave);
      const kit = f.e.plot.find((x) => x.clave?.endsWith(':main'))!;
      // Una mesa grande a la derecha de la batería: acostada ensancha el acomodo; de pie lo hace más hondo.
      f.e.plot.push({ id: 'mesa', tipo: 'mesa_laptop', x: kit.x + 50, y: kit.y, rot, escala: 2, etiqueta: '' });
      bat.acomodos = { [clave]: { escenario: f.e.escenarioReal, elementos: f.e.plot } };
      return escenarioMinimo(m, e)!.detalle.find((d) => d.nombre === bat.nombre)!.m2;
    };
    expect(m2Con(90)).toBeGreaterThan(m2Con(0) + 1);
  });

  it('el nombre va centrado bajo su imagen, y solo se recarga si centrado se saldría del plano', async () => {
    const { ladoNombre } = await import('./plotAuto');
    expect(ladoNombre('Manu', 2, 19, 10)).toBe('');
    expect(ladoNombre('Guitarra acústica 2', 0, 3, 10)).toBe(' a-la-izq');
    expect(ladoNombre('Guitarra acústica 2', 97, 3, 10)).toBe(' a-la-der');
  });
});

describe('Escenario mínimo: crece si el plano no cabe (D-148)', () => {
  /** Lo que está mal en el plano de un evento armado desde cero en su escenario mínimo. */
  const fallas = (m: Ministerio, e: Evento): string[] => {
    sincronizarPlot(m, e, true);
    return malPuesto(m, e);
  };
  /** ¿Avisaría de escenario chico si el lugar midiera ancho × fondo? */
  const chicoCon = (m: Ministerio, e: Evento, ancho: number, fondo: number): boolean => {
    e.escenarioReal = { ancho, fondo };
    const chico = escenarioChico(m, e);
    delete e.escenarioReal;
    return chico;
  };

  it('con cualquier banda y cualquier acomodo personal, el plano sale limpio en su escenario mínimo', async () => {
    const { crearParte } = await import('./catalog');
    const { ministerioVacio } = await import('./seed');
    const { eventoDeFicha } = await import('./personas');
    const { claveForma } = await import('./plotAuto');
    // Azar repetible: siempre las mismas 120 bandas.
    let s = 2026;
    const azar = () => {
      s = (s + 0x6d2b79f5) >>> 0;
      let t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const uno = <T>(xs: T[]): T => xs[Math.floor(azar() * xs.length)];
    const veces = (n: number, f: () => void) => {
      for (let k = 0; k < n; k++) f();
    };
    const nombre = () => 'abcdefghij klmnñopqrstuvwxyz abcdefg'.slice(0, uno([3, 4, 5, 5, 6, 7, 9, 12, 16, 24, 34])).trim();
    const veo = { igual: 0, fondo: 0, ancho: 0, otro: 0 };
    for (let caso = 0; caso < 120; caso++) {
      const m = ministerioVacio('Azar', 'es');
      const p = (partes: TipoParte[]) => m.integrantes.push({ id: `i${m.integrantes.length}`, nombre: nombre(), partes: partes.map((t) => crearParte(t, 'es')) });
      const conVoz = (t: TipoParte): TipoParte[] => (azar() < 0.3 ? [t, 'voz'] : [t]);
      veces(uno([0, 1, 1, 1, 1, 2]), () => p(conVoz('bateria')));
      veces(uno([0, 0, 1, 1, 2]), () => p(conVoz('percusion')));
      veces(uno([0, 1, 1, 1, 2]), () => p(conVoz('bajo')));
      veces(uno([0, 1, 1, 2, 3]), () => p(conVoz('teclado')));
      veces(uno([0, 1, 2, 2, 3, 4]), () => p(conVoz('guitarra_electrica')));
      veces(uno([0, 1, 1, 2, 3]), () => p(azar() < 0.7 ? ['voz', 'guitarra_acustica'] : ['guitarra_acustica']));
      veces(uno([0, 1, 2, 3, 4, 6, 9, 12]), () => p(['voz']));
      veces(uno([0, 0, 0, 1]), () => p(['otro']));
      if (!m.integrantes.length) p(['voz']);
      for (const i of m.integrantes) if (azar() < 0.15) i.partes.push(crearParte('pistas', 'es'));
      const e = eventoListo(m, 'Azar');
      m.eventos = [e];
      for (const part of e.participaciones) {
        const i = m.integrantes.find((x) => x.id === part.integranteId)!;
        for (const parte of i.partes) part.variantes[parte.id] = uno(parte.variantes).id;
        part.monitoreo = uno(['ninguno', 'piso', 'piso', 'inear_propio']);
        if (azar() < 0.5) continue;
        // Su acomodo personal: lo suyo movido, girado y agrandado, y cosas de más.
        const clave = claveForma(i, part);
        const f = eventoDeFicha(m, i, clave);
        for (const el of f.e.plot) {
          el.x = Math.max(0, Math.min(90, el.x + (azar() - 0.5) * 30));
          el.y = Math.max(0, Math.min(80, el.y + (azar() - 0.5) * 30));
          if (azar() < 0.2) el.rot = uno([14, 45, 90, 180, 270]);
          if (azar() < 0.15) el.escala = uno([0.7, 1.5, 2]);
        }
        veces(uno([0, 0, 1, 2, 4]), () =>
          f.e.plot.push({
            id: `x${f.e.plot.length}`,
            tipo: uno(['mesa_laptop', 'toma', 'monitor', 'amplificador', 'mic', 'atril', 'tarima']),
            etiqueta: azar() < 0.3 ? nombre() : '',
            x: azar() * 85,
            y: azar() * 75,
            ...(azar() < 0.4 ? { rot: uno([14, 45, 90, 270]) } : {}),
            ...(azar() < 0.2 ? { escala: uno([1.5, 2]) } : {}),
          }),
        );
        i.acomodos = { [clave]: { escenario: f.e.escenarioReal, elementos: f.e.plot } };
      }
      const esc = escenarioMinimo(m, e)!;
      const base = escenarioBase(m, e)!;
      expect([...new Set(fallas(m, e))], `banda ${caso}, de ${m.integrantes.length} personas, en ${esc.ancho} × ${esc.fondo}`).toEqual([]);
      // Nunca menos que lo que se pedía antes, de ancho ni de fondo.
      expect(esc.ancho >= base.ancho && esc.fondo >= base.fondo, `banda ${caso}`).toBe(true);
      // El aviso de escenario chico no salta en el mínimo ni en un lugar más grande.
      expect([chicoCon(m, e, esc.ancho, esc.fondo), chicoCon(m, e, esc.ancho + 4, esc.fondo + 1)], `banda ${caso}`).toEqual([false, false]);
      const solo = esc.ancho === base.ancho ? (esc.fondo === base.fondo ? 'igual' : 'fondo') : esc.fondo === base.fondo ? 'ancho' : 'otro';
      veo[solo]++;
      // Lo menos posible, mientras crezca hasta 4 m: con medio metro menos de lo que creció, el plano no cabe y el aviso salta.
      if (esc.fondo - base.fondo > 4 || esc.ancho - base.ancho > 4) continue;
      if (solo === 'fondo') expect(chicoCon(m, e, esc.ancho, esc.fondo - 0.5), `banda ${caso}: ${esc.ancho} × ${esc.fondo}`).toBe(true);
      if (solo === 'ancho') expect(chicoCon(m, e, esc.ancho - 0.5, esc.fondo), `banda ${caso}: ${esc.ancho} × ${esc.fondo}`).toBe(true);
    }
    // Hay de todo: bandas que piden lo de antes, que crecen solo de fondo y solo de ancho.
    expect(veo.igual > 0 && veo.fondo > 0 && veo.ancho > 0, JSON.stringify(veo)).toBe(true);
  });

  it('en los ejemplos, donde el plano ya sale limpio, el mínimo sigue siendo el del área (D-070)', async () => {
    const { perfil } = await import('./plotAuto');
    let revisados = 0;
    for (const m of ejemplos('es'))
      for (const e of m.eventos) {
        const esc = escenarioMinimo(m, e);
        if (!esc) continue;
        const atras = e.participaciones.some((p) => ['bateria', 'percusion'].includes(perfil(m.integrantes.find((i) => i.id === p.integranteId)!, p).zona));
        const fondo = esc.m2 <= 6 ? 2 : atras ? 4 : 2.5;
        expect({ ancho: esc.ancho, fondo: esc.fondo }, `${m.nombre} · ${e.nombre}`).toEqual({ ancho: esc.m2 <= 6 ? 3 : Math.max(3, Math.ceil(esc.m2 / fondo)), fondo });
        expect(fallas(m, e), `${m.nombre} · ${e.nombre}`).toEqual([]);
        revisados++;
      }
    expect(revisados).toBeGreaterThan(4);
  });

  it('si el plano no cabe en lo que pide el área, el mínimo crece solo de fondo, y el aviso de escenario chico usa la misma medida', async () => {
    const { crearParte } = await import('./catalog');
    const { eventoDeFicha } = await import('./personas');
    const { claveForma } = await import('./plotAuto');
    // Una banda con dos guitarras eléctricas: una queda en el flanco de la batería, delante de ella.
    const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
    m.integrantes.push({ id: 'g2', nombre: 'Segunda guitarra', partes: [crearParte('guitarra_electrica', 'es')] });
    const e = eventoListo(m, 'Con dos guitarras');
    m.eventos = [e];
    expect(escenarioMinimo(m, e)).toMatchObject({ ancho: 8, fondo: 4 });
    // Como Manu: la batería hacia el público y una mesa detrás de ella. Ya ocupa los 4 m de fondo.
    const bat = m.integrantes.find((i) => i.partes.some((p) => p.tipo === 'bateria'))!;
    const clave = claveForma(bat, e.participaciones.find((p) => p.integranteId === bat.id)!);
    const f = eventoDeFicha(m, bat, clave);
    const kit = f.e.plot.find((x) => x.clave?.endsWith(':main'))!;
    for (const x of f.e.plot) x.y += 45;
    f.e.plot.push({ id: 'mesa', tipo: 'mesa_laptop', x: kit.x, y: 0, etiqueta: '' });
    bat.acomodos = { [clave]: { escenario: f.e.escenarioReal, elementos: f.e.plot } };
    // Con su acomodo, lo de antes ya pedía 7 × 4.5 (D-113): no alcanza para que la guitarra quepa delante de la batería. Sube solo el fondo.
    expect(escenarioBase(m, e)).toEqual({ ancho: 7, fondo: 4.5 });
    expect(escenarioMinimo(m, e)).toMatchObject({ ancho: 7, fondo: 6.5 });
    expect(fallas(m, e)).toEqual([]);
    // Lo movido a mano en el evento no cambia lo que se pide.
    e.plot[0].x += 20;
    e.plot[0].movido = true;
    expect(escenarioMinimo(m, e)).toMatchObject({ ancho: 7, fondo: 6.5 });
    // El aviso: medio metro menos de fondo no alcanza; el mínimo y algo más grande, sí.
    expect([chicoCon(m, e, 7, 6), chicoCon(m, e, 7, 6.5), chicoCon(m, e, 12, 7.5)]).toEqual([true, false, false]);
    // Con m² de sobra también avisa si el plano no cabe: un lugar ancho pero corto, o uno hondo pero angosto.
    expect([chicoCon(m, e, 20, 4), chicoCon(m, e, 4, 10)]).toEqual([true, true]);
    // Y uno más angosto que el mínimo pero donde el plano sí cabe, no avisa.
    expect(chicoCon(m, e, 6, 10)).toBe(false);
  });

  it('una versión emitida se sigue viendo con el escenario con que se emitió (D-075)', async () => {
    const { crearParte } = await import('./catalog');
    const { eventoDeFicha } = await import('./personas');
    const { claveForma } = await import('./plotAuto');
    const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
    m.integrantes.push({ id: 'g2', nombre: 'Segunda guitarra', partes: [crearParte('guitarra_electrica', 'es')] });
    const e = eventoListo(m, 'Con dos guitarras');
    m.eventos = [e];
    const bat = m.integrantes.find((i) => i.partes.some((p) => p.tipo === 'bateria'))!;
    const clave = claveForma(bat, e.participaciones.find((p) => p.integranteId === bat.id)!);
    const f = eventoDeFicha(m, bat, clave);
    const kit = f.e.plot.find((x) => x.clave?.endsWith(':main'))!;
    for (const x of f.e.plot) x.y += 45;
    f.e.plot.push({ id: 'mesa', tipo: 'mesa_laptop', x: kit.x, y: 0, etiqueta: '' });
    bat.acomodos = { [clave]: { escenario: f.e.escenarioReal, elementos: f.e.plot } };
    // Se emite pidiendo 7 × 6.5 m, y queda escrito en la versión.
    e.versiones.push(nuevaVersion(m, e, 'es'));
    expect(e.versiones[0].escenario).toEqual({ ancho: 7, fondo: 6.5 });
    // Después el baterista quita su acomodo: el evento pide 8 × 4 m, la versión emitida se sigue viendo en 7 × 6.5.
    delete bat.acomodos;
    expect(escenarioMinimo(m, e)).toMatchObject({ ancho: 8, fondo: 4 });
    const v1 = comoSeEmitio(m, e, 1)!;
    expect(escenarioMinimo(v1.min, v1.ev)).toMatchObject({ ancho: 7, fondo: 6.5 });
    expect(escenarioPlot(v1.min, v1.ev)).toMatchObject({ ancho: 7, fondo: 6.5, real: false });
    // Una versión de antes de D-148 no lo trae escrito: se ve con lo que se pedía entonces, 7 × 4.5 (el área y el fondo de su acomodo).
    delete e.versiones[0].escenario;
    const vieja = comoSeEmitio(m, e, 1)!;
    expect(escenarioMinimo(vieja.min, vieja.ev)).toMatchObject({ ancho: 7, fondo: 4.5 });
    // Y lo emitido no cuenta como cambio.
    expect(cambioDesdeEmision(m, e)).toBe(true); // el acomodo que se quitó
    bat.acomodos = structuredClone(e.versiones[0].ministerio!.integrantes.find((i) => i.id === bat.id)!.acomodos);
    expect(cambioDesdeEmision(m, e)).toBe(false);
  });

  it('un coro queda en líneas, como en gradas; y si sus nombres no caben, pide el fondo que hace falta', async () => {
    const { crearParte } = await import('./catalog');
    const { ministerioVacio } = await import('./seed');
    const { cajasPuestas } = await import('./plotAuto');
    const coro = (voces: number, nombre: (k: number) => string) => {
      const m = ministerioVacio('Coro', 'es');
      for (let k = 0; k < voces; k++) m.integrantes.push({ id: `v${k}`, nombre: nombre(k), partes: [crearParte('voz', 'es')] });
      const e = eventoListo(m, 'Coro');
      m.eventos = [e];
      return { m, e };
    };
    const corista = (k: number) => `Corista ${String(k).padStart(2, '0')}`;
    // 12 voces caben en una línea: se pide lo del área.
    const doce = coro(12, corista);
    expect(escenarioMinimo(doce.m, doce.e)).toMatchObject({ ancho: 12, fondo: 2.5 });
    expect(fallas(doce.m, doce.e)).toEqual([]);
    // 24 voces son 60 m², 24 × 2.5 m. No caben en una línea, pero sí en varias: se sigue pidiendo lo del área.
    const { m, e } = coro(24, corista);
    expect(escenarioBase(m, e)).toEqual({ ancho: 24, fondo: 2.5 });
    expect(escenarioMinimo(m, e)).toMatchObject({ ancho: 24, fondo: 2.5 });
    expect(fallas(m, e)).toEqual([]);
    const lineas = new Set(
      cajasPuestas(m, e)
        .filter((c) => c.el.clave?.endsWith(':main'))
        .map((c) => (c.img.y + c.img.h).toFixed(1)),
    );
    expect(lineas.size).toBeGreaterThan(1);
    // Con nombres más largos, los nombres ya no caben en 2.5 m de fondo: el mínimo crece hasta que caben.
    const largas = coro(24, () => 'María Guadalupe');
    expect(escenarioBase(largas.m, largas.e)).toEqual({ ancho: 24, fondo: 2.5 });
    expect(escenarioMinimo(largas.m, largas.e)).toMatchObject({ ancho: 24, fondo: 5.5 });
    expect(fallas(largas.m, largas.e)).toEqual([]);
    expect([chicoCon(largas.m, largas.e, 24, 5.5), chicoCon(largas.m, largas.e, 24, 5)]).toEqual([false, true]);
  });

  it('si ni con 4 m más de fondo o de ancho cabe, se parte de lo que mide el plano sobre el papel', async () => {
    const { crearParte } = await import('./catalog');
    const { ministerioVacio } = await import('./seed');
    const m = ministerioVacio('Coro', 'es');
    for (let k = 0; k < 24; k++) m.integrantes.push({ id: `v${k}`, nombre: `Corista ${String(k).padStart(2, '0')} de la Santísima Trinida`, partes: [crearParte('voz', 'es')] });
    const e = eventoListo(m, 'Coro');
    m.eventos = [e];
    // Nombres de 34 letras: ni 6.5 m de fondo ni 28 m de ancho alcanzan. Se pide lo que mide el plano, 6 m más de fondo que el área.
    expect(escenarioBase(m, e)).toEqual({ ancho: 24, fondo: 2.5 });
    expect([chicoCon(m, e, 24, 6.5), chicoCon(m, e, 28, 2.5)]).toEqual([true, true]);
    expect(escenarioMinimo(m, e)).toMatchObject({ ancho: 24, fondo: 8.5 });
    expect(fallas(m, e)).toEqual([]);
    expect(chicoCon(m, e, 24, 8.5)).toBe(false);
  });

  it('si el plano no cabe en ninguna medida que se prueba, se pide lo de antes y no más (límite conocido: coros de más de unas 40 voces)', async () => {
    const { crearParte } = await import('./catalog');
    const { ministerioVacio } = await import('./seed');
    const m = ministerioVacio('Coro', 'es');
    for (let k = 0; k < 50; k++) m.integrantes.push({ id: `v${k}`, nombre: `Corista ${String(k).padStart(2, '0')}`, partes: [crearParte('voz', 'es')] });
    const e = eventoListo(m, 'Coro');
    m.eventos = [e];
    // En un plano de 50 m de ancho la letra es tan grande que los nombres no caben ni con más fondo. Pedir más no lo arregla.
    expect(escenarioMinimo(m, e)).toMatchObject({ ancho: 50, fondo: 2.5 });
    expect(fallas(m, e).length).toBeGreaterThan(0);
    expect(chicoCon(m, e, 50, 2.5)).toBe(false);
  });
});

describe('Correcciones de la auditoría (D-149)', () => {
  it('"hoy" es la fecha del calendario de quien usa la app, no la de Greenwich', async () => {
    const { hoyLocal } = await import('./fecha');
    const antes = process.env.TZ;
    process.env.TZ = 'America/Mexico_City';
    try {
      // 19:30 del 12 de diciembre en México = 01:30 del 13 en UTC: el evento de hoy no debe desaparecer de Inicio.
      const noche = new Date('2026-12-13T01:30:00Z');
      expect(noche.toISOString().slice(0, 10)).toBe('2026-12-13');
      expect(hoyLocal(noche)).toBe('2026-12-12');
      expect(hoyLocal(new Date('2027-01-01T06:05:00Z'))).toBe('2027-01-01');
    } finally {
      if (antes === undefined) delete process.env.TZ;
      else process.env.TZ = antes;
    }
  });

  it('el Asistente recuerda la pregunta por su nombre, aunque aparezcan o desaparezcan otras', async () => {
    const { indicePaso } = await import('./Guiado');
    const conBackline = ['cuando', 'donde', 'quien', 'sonido', 'backline', 'monitoreo', 'talkback', 'revision'];
    const sinBackline = conBackline.filter((id) => id !== 'backline');
    // Por número, el 5 era "monitoreo" y luego "talkback": por nombre se queda en la misma pregunta.
    expect(conBackline[indicePaso(conBackline, 'monitoreo')]).toBe('monitoreo');
    expect(sinBackline[indicePaso(sinBackline, 'monitoreo')]).toBe('monitoreo');
    // Si la pregunta ya no está (nadie lleva backline), vuelve a la primera en vez de romperse.
    expect(indicePaso(sinBackline, 'backline')).toBe(0);
    expect(indicePaso(sinBackline, undefined)).toBe(0);
  });
});

describe('Resumen rápido y monitoreo en tres opciones (D-153)', () => {
  it('se ofrecen tres formas de escucharse, en orden; "sin monitores" solo si el evento ya lo tenía', async () => {
    const { MONITOREOS, monitoreosCon } = await import('./secciones');
    expect(MONITOREOS).toEqual(['inear_propio', 'inear_lugar', 'piso']);
    expect(monitoreosCon(undefined)).toEqual(MONITOREOS);
    expect(monitoreosCon('piso')).toEqual(MONITOREOS);
    expect(monitoreosCon('ninguno')).toEqual([...MONITOREOS, 'ninguno']);
  });
  it('un evento nuevo que pasa a "cada quien" no da por elegido "sin monitores": cada persona queda por elegir', async () => {
    const { cambiarModoMonitoreo, faltaElegir, monitoreoUnificado, ponerMonitoreoPersona } = await import('./secciones');
    const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
    const e = eventoListo(m, 'Nuevo');
    const editP = (fn: (x: Evento) => void) => fn(e);
    expect(monitoreoUnificado(e)).toBe(true);
    cambiarModoMonitoreo(editP, e, undefined);
    expect(monitoreoUnificado(e)).toBe(false);
    // Sigue pendiente: el aviso y "falta" siguen, y nadie aparece con "sin monitores" elegido.
    expect(e.monitoreoSinElegir).toBe(true);
    expect(avisos(m, e, 'es').some((a) => a.texto.includes('cómo se escuchan'))).toBe(true);
    expect(e.participaciones.every((p) => faltaElegir(e, p.monitoreo))).toBe(true);
    // Elegir a todos menos uno no lo da por terminado; al elegir al último, sí.
    const [ultimo, ...resto] = e.participaciones;
    for (const p of resto) ponerMonitoreoPersona(e, p.integranteId, 'piso');
    expect(e.monitoreoSinElegir).toBe(true);
    ponerMonitoreoPersona(e, ultimo.integranteId, 'inear_propio');
    expect(e.monitoreoSinElegir).toBeUndefined();
    expect(monitoreoUnificado(e)).toBe(false);
    // Regresar a "todos igual" desde pendiente lo deja pendiente, no en "sin monitores".
    const f = eventoListo(m, 'Otro');
    const editF = (fn: (x: Evento) => void) => fn(f);
    cambiarModoMonitoreo(editF, f, undefined);
    cambiarModoMonitoreo(editF, f, undefined);
    expect(monitoreoUnificado(f)).toBe(true);
    expect(f.monitoreoSinElegir).toBe(true);
    expect(f.monitoreoTodos).toBeUndefined();
  });
  it('las secciones van en el orden de armar una fecha, y el resumen junta el estado de las demás', async () => {
    const { SECCIONES, estadosEvento } = await import('./secciones');
    expect(SECCIONES).toEqual(['resumen', 'dia', 'quien', 'sonido', 'escenario', 'viaje', 'clausulas']);
    const m = ministerioDeEjemplo('banda', 'Prueba', 'es');
    const e = m.eventos[0];
    const est = estadosEvento(m, e, 'es');
    const otras = SECCIONES.filter((s) => s !== 'resumen').map((s) => est[s]);
    expect(est.resumen).toBe(otras.includes('aviso') ? 'aviso' : otras.includes('falta') ? 'falta' : 'ok');
    // Un evento sin nadie le falta algo: el resumen no puede decir "listo".
    e.participaciones = [];
    expect(estadosEvento(m, e, 'es').resumen).not.toBe('ok');
  });
});
