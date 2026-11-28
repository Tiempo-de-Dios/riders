// Ordenar una lista arrastrando (D-128): la tarjeta sigue al dedo, las demás se hacen a un lado con suavidad,
// y al soltar (o al mover con las flechas) todo se desliza a su lugar. El orden se guarda una sola vez.
import { useLayoutEffect, useRef, useState } from 'react';

const SUAVE = 'cubic-bezier(.2, .9, .25, 1)';
const DURA = 240;

interface Arrastre {
  id: string;
  desde: number;
  hasta: number;
  /** Dónde empezó el dedo, y el desplazamiento de la página en ese momento. */
  y0: number;
  scroll0: number;
  /** Posición y alto de cada tarjeta al empezar, en coordenadas de la página. */
  tops: number[];
  altos: number[];
  /** Espacio entre tarjetas. */
  hueco: number;
  y: number;
  raf: number;
}

/**
 * `lista` es el contenedor; cada hijo directo es una tarjeta con `data-tarjeta={id}`, en el orden de `ids`.
 * Devuelve qué tarjeta se arrastra, los manejadores para el asa y un aviso para lectores de pantalla.
 */
export function useOrdenar(lista: React.RefObject<HTMLElement | null>, ids: string[], guardar: (ids: string[]) => void, nombre: (id: string) => string) {
  const arr = useRef<Arrastre | null>(null);
  /** Dónde estaba cada tarjeta justo antes de cambiar el orden, para deslizarla desde ahí. */
  const antes = useRef<Map<string, DOMRect> | null>(null);
  const [arrastrando, setArrastrando] = useState<string>();
  const [aviso, setAviso] = useState('');
  const tarjetas = () => [...(lista.current?.children ?? [])] as HTMLElement[];
  const fotos = () => new Map(tarjetas().map((el) => [el.dataset.tarjeta!, el.getBoundingClientRect()]));

  // Ya con el orden nuevo en pantalla (antes de pintarse): cada tarjeta parte de donde se veía y se desliza a su lugar.
  const clave = ids.join('|');
  useLayoutEffect(() => {
    const prev = antes.current;
    if (!prev) return;
    antes.current = null;
    for (const el of tarjetas()) {
      el.style.transition = '';
      el.style.transform = '';
    }
    for (const el of tarjetas()) {
      const r0 = prev.get(el.dataset.tarjeta!);
      if (!r0) continue;
      const dy = r0.top - el.getBoundingClientRect().top;
      if (Math.abs(dy) > 0.5 && !matchMedia('(prefers-reduced-motion: reduce)').matches)
        el.animate([{ transform: `translateY(${dy}px)` }, { transform: 'translateY(0)' }], { duration: DURA, easing: SUAVE });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [clave]);

  const anunciar = (id: string, lugar: number) => setAviso(`${nombre(id)}: ${lugar + 1} / ${ids.length}`);

  const pintar = () => {
    const a = arr.current;
    if (!a) return;
    const dy = a.y + scrollY - (a.y0 + a.scroll0);
    const centro = a.tops[a.desde] + dy + a.altos[a.desde] / 2;
    let hasta = 0;
    for (let k = 0; k < a.tops.length; k++) if (k !== a.desde && a.tops[k] + a.altos[k] / 2 < centro) hasta++;
    a.hasta = hasta;
    const paso = a.altos[a.desde] + a.hueco;
    tarjetas().forEach((el, k) => {
      if (k === a.desde) {
        el.style.transform = `translateY(${dy}px) scale(1.015)`;
        return;
      }
      const mueve = a.desde < hasta && k > a.desde && k <= hasta ? -paso : a.desde > hasta && k >= hasta && k < a.desde ? paso : 0;
      el.style.transform = mueve ? `translateY(${mueve}px)` : '';
    });
  };

  // Cada cuadro: si el dedo está cerca de la orilla, la página se desplaza (más rápido entre más cerca), y se repinta.
  const bucle = () => {
    const a = arr.current;
    if (!a) return;
    const borde = Math.min(90, innerHeight / 6);
    const v = a.y < borde ? -(borde - a.y) / 5 : a.y > innerHeight - borde ? (a.y - (innerHeight - borde)) / 5 : 0;
    if (v) scrollBy(0, Math.max(-20, Math.min(20, v)));
    pintar();
    a.raf = requestAnimationFrame(bucle);
  };

  const terminar = (cancelar: boolean) => {
    const a = arr.current;
    if (!a) return;
    cancelAnimationFrame(a.raf);
    arr.current = null;
    document.body.classList.remove('ordenando');
    removeEventListener('keydown', alEsc);
    if (!cancelar && a.hasta !== a.desde) {
      antes.current = fotos();
      const resto = ids.filter((x) => x !== a.id);
      guardar([...resto.slice(0, a.hasta), a.id, ...resto.slice(a.hasta)]);
      anunciar(a.id, a.hasta);
    } else {
      // Sin cambio: todas regresan a su lugar, con la misma suavidad.
      for (const el of tarjetas()) {
        el.style.transition = `transform ${DURA}ms ${SUAVE}`;
        el.style.transform = '';
      }
    }
    setTimeout(() => {
      setArrastrando(undefined);
      for (const el of tarjetas()) el.style.transition = '';
    }, DURA);
  };
  const alEsc = (e: KeyboardEvent) => {
    if (e.key === 'Escape') terminar(true);
  };

  const asa = (id: string) => ({
    onPointerDown: (e: React.PointerEvent<HTMLElement>) => {
      if (e.button !== 0 || arr.current) return;
      e.preventDefault();
      try {
        e.currentTarget.setPointerCapture?.(e.pointerId);
      } catch {
        /* sin captura (puntero ya suelto): el arrastre sigue igual con los eventos del asa */
      }
      const els = tarjetas();
      const desde = els.findIndex((x) => x.dataset.tarjeta === id);
      if (desde < 0) return;
      const rects = els.map((x) => x.getBoundingClientRect());
      arr.current = {
        id,
        desde,
        hasta: desde,
        y0: e.clientY,
        scroll0: scrollY,
        tops: rects.map((r) => r.top + scrollY),
        altos: rects.map((r) => r.height),
        hueco: rects.length > 1 ? Math.max(0, rects[1].top - rects[0].bottom) : 0,
        y: e.clientY,
        raf: 0,
      };
      els.forEach((el, k) => (el.style.transition = k === desde ? 'box-shadow 160ms ease' : `transform ${DURA}ms ${SUAVE}`));
      document.body.classList.add('ordenando');
      addEventListener('keydown', alEsc);
      setArrastrando(id);
      bucle();
    },
    onPointerMove: (e: React.PointerEvent) => {
      if (arr.current?.id === id) arr.current.y = e.clientY;
    },
    onPointerUp: () => terminar(false),
    onPointerCancel: () => terminar(true),
    onLostPointerCapture: () => terminar(false),
    // Flechas ↑ ↓: un lugar, deslizándose igual que al arrastrar.
    onKeyDown: (e: React.KeyboardEvent) => {
      if (e.key !== 'ArrowUp' && e.key !== 'ArrowDown') return;
      e.preventDefault();
      const k = ids.indexOf(id);
      const j = k + (e.key === 'ArrowUp' ? -1 : 1);
      if (k < 0 || j < 0 || j >= ids.length) return;
      const nuevo = [...ids];
      [nuevo[k], nuevo[j]] = [nuevo[j], nuevo[k]];
      antes.current = fotos();
      guardar(nuevo);
      anunciar(id, j);
      // Al moverse en la página, el asa puede perder el foco: se le regresa para seguir con las flechas.
      requestAnimationFrame(() => document.querySelector<HTMLElement>(`[data-asa="${id}"]`)?.focus());
    },
  });

  return { arrastrando, asa, aviso };
}
