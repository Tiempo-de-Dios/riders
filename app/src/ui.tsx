import { createContext, useContext, useEffect, useId, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react';
import { createPortal } from 'react-dom';
import type { AppData, Lang } from './model';
import type { AvisoRider } from './nube';
import { makeT } from './i18n';

export interface Ctx {
  t: ReturnType<typeof makeT>;
  lang: Lang;
  favoritos: string[];
  /** Lo que se ve ya está guardado en el navegador. */
  guardado: boolean;
  update: (fn: (d: AppData) => void) => void;
  /** Solo en modo servidor (Management): avisos del rider de un evento. Sin esto, Riders es el de siempre. */
  nube?: { avisos: (refMin: string, refEv: string) => Promise<AvisoRider[]> };
}

export const AppCtx = createContext<Ctx>(null as unknown as Ctx);
export const useApp = () => useContext(AppCtx);

/** ¿Se cumple esta media query? Cambia sola al girar el celular o achicar la ventana. */
export function useMedia(q: string) {
  const [si, setSi] = useState(() => matchMedia(q).matches);
  useEffect(() => {
    const m = matchMedia(q);
    const cambio = () => setSi(m.matches);
    cambio();
    m.addEventListener('change', cambio);
    return () => m.removeEventListener('change', cambio);
  }, [q]);
  return si;
}

/**
 * Escape cierra lo que está abierto (una ventana o un menú); con `caja`, también un clic fuera de ella.
 * Si una lista o sugerencia de adentro ya usó el Escape (lo frena), no se cierra todo.
 */
export function useCerrar(abierto: boolean, cerrar: () => void, caja?: RefObject<HTMLElement>) {
  const fn = useRef(cerrar);
  fn.current = cerrar;
  useEffect(() => {
    if (!abierto) return;
    const tecla = (e: KeyboardEvent) => e.key === 'Escape' && !e.defaultPrevented && fn.current();
    const fuera = (e: PointerEvent) => caja?.current && !caja.current.contains(e.target as Node) && fn.current();
    window.addEventListener('keydown', tecla);
    if (caja) document.addEventListener('pointerdown', fuera, true);
    return () => {
      window.removeEventListener('keydown', tecla);
      document.removeEventListener('pointerdown', fuera, true);
    };
  }, [abierto, caja]);
}

export function Seg<V extends string>({ value, options, onChange, label }: { value: V | undefined; options: { v: V; label: string }[]; onChange: (v: V) => void; label: string }) {
  return (
    <div className="seg" role="group" aria-label={label}>
      {options.map((o) => (
        <button type="button" key={o.v} className={value === o.v ? 'on' : ''} aria-pressed={value === o.v} onClick={() => onChange(o.v)}>
          {o.label}
        </button>
      ))}
    </div>
  );
}

/**
 * Abre o cierra una tarjeta larga sin que la página brinque (D-118): la tarjeta (abierta o cerrada) queda en el
 * mismo lugar de la pantalla, y si su orilla de arriba ya no se veía, queda arriba, a la vista.
 * La tarjeta se marca con `data-tarjeta={id}`.
 */
export function enSuLugar(id: string, cambio: () => void) {
  const buscar = () => document.querySelector(`[data-tarjeta="${CSS.escape(id)}"]`);
  const antes = buscar()?.getBoundingClientRect().top;
  cambio();
  requestAnimationFrame(() => {
    const el = buscar();
    if (!el || antes === undefined) return;
    const arriba = (document.querySelector('.movil-ctx')?.getBoundingClientRect().height ?? 0) + 12;
    window.scrollBy(0, el.getBoundingClientRect().top - Math.max(antes, arriba));
  });
}

export function Field({ id, label, children, hint }: { id: string; label: string; children: ReactNode; hint?: string }) {
  return (
    <div className="field">
      <label htmlFor={id}>{label}</label>
      {children}
      {hint && <span className="hint">{hint}</span>}
    </div>
  );
}

export function Nota({ children }: { children: ReactNode }) {
  return <p className="nota">{children}</p>;
}

/**
 * Una página con su encabezado (lineamientos de diseño TdD, 5.2): a la izquierda la etiqueta y el título grande;
 * a la derecha, tras una línea, los datos breves y debajo las acciones. En celular, una sola columna.
 */
export function Pagina({
  tag,
  titulo,
  sub,
  acciones,
  volver,
  ancho,
  compactaMovil,
  children,
}: {
  tag: string;
  titulo: ReactNode;
  sub?: ReactNode;
  acciones?: ReactNode;
  volver?: { texto: string; onClick: () => void };
  ancho?: boolean;
  /** En celular, cuando otra barra ya dice dónde estás (el evento), el encabezado no repite el título (D-110). */
  compactaMovil?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={'pagina' + (compactaMovil ? ' banda-compacta' : '')}>
      <header className="band no-print">
        <div className={'wrap band-in' + (ancho ? ' ancho' : '')}>
          <div className="band-titulo">
            <div className="band-arriba">
              {volver && (
                <button type="button" className="band-volver" onClick={volver.onClick}>
                  <Ico n="flechaIzq" /> {volver.texto}
                </button>
              )}
              <span className="eyebrow">{tag}</span>
            </div>
            {typeof titulo === 'string' ? <h1>{titulo}</h1> : titulo}
          </div>
          {(sub || acciones) && (
            <div className="band-lado">
              {sub && <div className="band-sub">{sub}</div>}
              {acciones && <div className="band-acciones">{acciones}</div>}
            </div>
          )}
        </div>
      </header>
      <main className={'wrap contenido' + (ancho ? ' ancho' : '')}>{children}</main>
    </div>
  );
}

/** La palabra destacada de un título (lineamientos 4.4): en Flame, sin cursiva, una sola por título. */
export function conEm(texto: string, palabra: string): ReactNode {
  const i = palabra ? texto.indexOf(palabra) : -1;
  if (i < 0) return texto;
  return (
    <>
      {texto.slice(0, i)}
      <em>{palabra}</em>
      {texto.slice(i + palabra.length)}
    </>
  );
}

/**
 * Hero de las páginas públicas (lineamientos 5.3): al cargar, solo texto a pantalla completa.
 * Lo que sigue va en un hermano con la clase "tras-hero"; el botón baja hasta ahí y deja el cursor en su primer campo.
 */
export function Hero({ app, barra, eyebrow, titulo, bajada, boton }: { app: string; barra?: ReactNode; eyebrow: string; titulo: ReactNode; bajada?: string; boton: string }) {
  const bajar = (e: React.MouseEvent<HTMLButtonElement>) => {
    const sigue = e.currentTarget.closest('.hero')?.nextElementSibling;
    sigue?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    sigue?.querySelector<HTMLElement>('input, button')?.focus({ preventScroll: true });
  };
  return (
    <header className="hero no-print">
      <div className="wrap barra-publica">
        <span className="marca">{app}</span>
        {barra}
      </div>
      <div className="wrap hero-texto">
        <span className="eyebrow">{eyebrow}</span>
        <h1>{titulo}</h1>
        {bajada && <p className="lead">{bajada}</p>}
        <button type="button" className="btn ghost" onClick={bajar}>
          {boton} <Ico n="abajo" />
        </button>
      </div>
    </header>
  );
}

/** Iconos de línea, del color del texto (manual TdD: el color viene del padre). */
export function Icono({ nombre }: { nombre: 'eventos' | 'integrantes' | 'ministerio' | 'mas' }) {
  const d: Record<typeof nombre, ReactNode> = {
    eventos: (
      <>
        <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
        <path d="M3.5 10h17M8 3v4M16 3v4" />
      </>
    ),
    integrantes: (
      <>
        <circle cx="9" cy="8.5" r="3.2" />
        <path d="M3 19.5c.8-3.3 3.2-5 6-5s5.2 1.7 6 5" />
        <circle cx="17" cy="9.5" r="2.4" />
        <path d="M16 14.6c2.4 0 4.2 1.4 5 4.4" />
      </>
    ),
    ministerio: (
      <>
        <path d="M12 3v5M9.5 5.5h5" />
        <path d="M5 21V12l7-4 7 4v9" />
        <path d="M10 21v-4.5h4V21" />
      </>
    ),
    mas: <path d="M12 5v14M5 12h14" />,
  };
  return (
    <svg className="icono" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {d[nombre]}
    </svg>
  );
}

/**
 * Lista desplegable con lo más común y "Personalizar…" para escribir otra cosa (D-091).
 * Si el valor guardado no está en la lista, se muestra como texto libre.
 */
export function SelectOtro({ opciones, valor, onChange, label, placeholder }: { opciones: string[]; valor: string; onChange: (v: string) => void; label: string; placeholder?: string }) {
  const { t } = useApp();
  const [libre, setLibre] = useState(() => !!valor && !opciones.includes(valor));
  if (!opciones.length || libre)
    return (
      <span className="select-otro">
        <input aria-label={label} placeholder={placeholder ?? label} value={valor} autoFocus={libre && !valor} onChange={(e) => onChange(e.target.value)} />
        {opciones.length > 0 && (
          <button type="button" className="ctl" title={t('volverLista')} aria-label={t('volverLista')} onClick={() => setLibre(false)}>
            ▾
          </button>
        )}
      </span>
    );
  return (
    <Desplegable
      label={label}
      value={opciones.includes(valor) ? valor : ''}
      opciones={[{ v: '', label: placeholder ?? label }, ...opciones.map((o) => ({ v: o, label: o })), { v: '__otro', label: t('personalizar') }]}
      onChange={(v) => {
        if (v === '__otro') {
          setLibre(true);
          onChange('');
        } else onChange(v);
      }}
    />
  );
}

/** Fichas para elegir varias opciones comunes, más "+ Otra" para agregar las propias (D-091). Se guarda como texto separado por comas. */
export function FichasOtro({ grupos, valor, onChange, label }: { grupos: { titulo?: string; opciones: string[] }[]; valor: string; onChange: (v: string) => void; label: string }) {
  const { t } = useApp();
  const [nueva, setNueva] = useState('');
  const elegidas = valor
    .split(/\s*,\s*/)
    .map((x) => x.trim())
    .filter(Boolean);
  const todas = grupos.flatMap((g) => g.opciones);
  const propias = elegidas.filter((x) => !todas.includes(x));
  const poner = (l: string[]) => onChange(l.join(', '));
  const alternar = (o: string) => poner(elegidas.includes(o) ? elegidas.filter((x) => x !== o) : [...elegidas, o]);
  const agregar = () => {
    const v = nueva.trim();
    if (v && !elegidas.includes(v)) poner([...elegidas, v]);
    setNueva('');
  };
  return (
    <div className="fichas-otro" role="group" aria-label={label}>
      {grupos.map((g, k) => (
        <div key={k} className="stack-xs">
          {g.titulo && <span className="hint">{g.titulo}</span>}
          <div className="chips">
            {g.opciones.map((o) => (
              <button type="button" key={o} className={'chip' + (elegidas.includes(o) ? ' on' : '')} aria-pressed={elegidas.includes(o)} onClick={() => alternar(o)}>
                {o}
              </button>
            ))}
          </div>
        </div>
      ))}
      {propias.length > 0 && (
        <div className="chips">
          {propias.map((o) => (
            <button type="button" key={o} className="chip on" aria-pressed onClick={() => alternar(o)} title={t('quitar')}>
              {o} <Ico n="x" />
            </button>
          ))}
        </div>
      )}
      <div className="row">
        <input
          aria-label={`${label}: ${t('otra')}`}
          placeholder={`+ ${t('otra')}`}
          value={nueva}
          onChange={(e) => setNueva(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), agregar())}
        />
        <button type="button" className="btn ghost sm" onClick={agregar} disabled={!nueva.trim()}>
          {t('agregar')}
        </button>
      </div>
    </div>
  );
}

export interface OpcionD<V extends string> {
  v: V;
  label: string;
  disabled?: boolean;
}

const sinAcentos = (x: string) => x.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

/**
 * Dónde va una lista que se abre bajo un campo (D-123): debajo; arriba si no cabe; nunca fuera de la pantalla.
 * Se recoloca al desplazar la página o cambiar el tamaño de la ventana.
 */
function usePosLista(ancla: React.RefObject<HTMLElement | null>, abierta: boolean, n: number): React.CSSProperties {
  const [pos, setPos] = useState<React.CSSProperties>({});
  useLayoutEffect(() => {
    if (!abierta) return;
    const colocar = () => {
      const r = ancla.current?.getBoundingClientRect();
      if (!r) return;
      const abajo = innerHeight - r.bottom - 12;
      const arriba = r.top - 12;
      const alto = Math.min(340, n * 40 + 14);
      const haciaArriba = abajo < alto && arriba > abajo;
      const ancho = Math.max(r.width, 200);
      setPos({
        left: Math.max(8, Math.min(r.left, innerWidth - ancho - 8)),
        minWidth: r.width,
        maxWidth: Math.max(ancho, Math.min(420, innerWidth - 16)),
        ...(haciaArriba ? { bottom: innerHeight - r.top + 4, maxHeight: Math.min(340, arriba) } : { top: r.bottom + 4, maxHeight: Math.min(340, abajo) }),
      });
    };
    colocar();
    window.addEventListener('resize', colocar);
    window.addEventListener('scroll', colocar, true);
    return () => {
      window.removeEventListener('resize', colocar);
      window.removeEventListener('scroll', colocar, true);
    };
  }, [ancla, abierta, n]);
  return pos;
}

/** Donde se dibujan las listas: encima de todo, también en pantalla completa. */
const destinoListas = () => (typeof document !== 'undefined' ? (document.fullscreenElement ?? document.body) : null);

/**
 * Lista desplegable con el diseño de TdD, en lugar del menú del sistema (D-123).
 * Se usa como un <select>: valor, opciones y onChange. Funciona con mouse, dedo y teclado
 * (flechas, Inicio/Fin, Enter o espacio, Esc, y escribir la primera letra para saltar).
 */
export function Desplegable<V extends string>({
  value,
  onChange,
  opciones,
  className,
  id,
  label,
}: {
  value: V;
  onChange: (v: V) => void;
  opciones: OpcionD<V>[];
  className?: string;
  id?: string;
  /** Nombre para lectores de pantalla (como aria-label). */
  label?: string;
}) {
  const [abierto, setAbierto] = useState(false);
  const [activo, setActivo] = useState(0);
  const boton = useRef<HTMLButtonElement>(null);
  const lista = useRef<HTMLUListElement>(null);
  const buscado = useRef({ texto: '', hasta: 0 });
  const base = useId();
  const elegida = opciones.find((o) => o.v === value) ?? opciones[0];

  const pos = usePosLista(boton, abierto, opciones.length);
  const habilitada = (i: number, paso: 1 | -1) => {
    for (let k = i; k >= 0 && k < opciones.length; k += paso) if (!opciones[k].disabled) return k;
    return -1;
  };
  const abrir = () => {
    const i = opciones.findIndex((o) => o.v === value);
    setActivo(i >= 0 && !opciones[i].disabled ? i : Math.max(0, habilitada(0, 1)));
    setAbierto(true);
  };
  const cerrar = (foco = true) => {
    setAbierto(false);
    if (foco) boton.current?.focus();
  };
  const elegir = (i: number) => {
    const o = opciones[i];
    if (!o || o.disabled) return;
    cerrar();
    if (o.v !== value) onChange(o.v);
  };

  useEffect(() => {
    if (!abierto) return;
    lista.current?.focus({ preventScroll: true });
    const fuera = (e: PointerEvent) => {
      const n = e.target as Node;
      if (!lista.current?.contains(n) && !boton.current?.contains(n)) cerrar(false);
    };
    document.addEventListener('pointerdown', fuera, true);
    return () => document.removeEventListener('pointerdown', fuera, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [abierto]);
  useEffect(() => {
    if (abierto) lista.current?.querySelector('.activo')?.scrollIntoView({ block: 'nearest' });
  }, [abierto, activo]);

  const teclaLista = (e: React.KeyboardEvent) => {
    const mover = (i: number) => i >= 0 && setActivo(i);
    let hecho = true;
    if (e.key === 'ArrowDown') mover(habilitada(activo + 1, 1));
    else if (e.key === 'ArrowUp') mover(habilitada(activo - 1, -1));
    else if (e.key === 'Home') mover(habilitada(0, 1));
    else if (e.key === 'End') mover(habilitada(opciones.length - 1, -1));
    else if (e.key === 'Enter' || e.key === ' ') elegir(activo);
    else if (e.key === 'Escape') cerrar();
    else if (e.key === 'Tab') {
      cerrar(false);
      hecho = false;
    } else if (e.key.length === 1 && !e.metaKey && !e.ctrlKey) {
      // Escribir salta a la opción que empieza así.
      const b = buscado.current;
      b.texto = (Date.now() < b.hasta ? b.texto : '') + sinAcentos(e.key);
      b.hasta = Date.now() + 700;
      const n = opciones.length;
      for (let k = 1; k <= n; k++) {
        const i = (activo + (b.texto.length > 1 ? 0 : 1) + k - 1) % n;
        if (
          !opciones[i].disabled &&
          sinAcentos(opciones[i].label)
            .replace(/^[+\s]+/, '')
            .startsWith(b.texto)
        ) {
          setActivo(i);
          break;
        }
      }
    } else hecho = false;
    if (hecho) {
      e.preventDefault();
      e.stopPropagation();
    }
  };

  const destino = destinoListas();
  return (
    <>
      <button
        ref={boton}
        type="button"
        id={id}
        className={'despl' + (className ? ` ${className}` : '') + (abierto ? ' abierto' : '')}
        aria-haspopup="listbox"
        aria-expanded={abierto}
        aria-label={label ? `${label}: ${elegida?.label ?? ''}` : undefined}
        onClick={(e) => {
          e.stopPropagation();
          if (abierto) cerrar();
          else abrir();
        }}
        onKeyDown={(e) => {
          if (['ArrowDown', 'ArrowUp', 'Enter', ' '].includes(e.key)) {
            e.preventDefault();
            e.stopPropagation();
            abrir();
          }
        }}
      >
        <span className="despl-texto">{elegida?.label}</span>
        <svg className="despl-flecha" viewBox="0 0 12 12" aria-hidden="true">
          <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
      {abierto &&
        destino &&
        createPortal(
          <ul ref={lista} className="despl-lista" role="listbox" tabIndex={-1} aria-label={label} aria-activedescendant={`${base}-${activo}`} style={pos} onKeyDown={teclaLista}>
            {opciones.map((o, i) => (
              <li
                key={`${o.v}-${i}`}
                id={`${base}-${i}`}
                role="option"
                aria-selected={o.v === value}
                aria-disabled={o.disabled || undefined}
                className={'despl-op' + (i === activo ? ' activo' : '') + (o.v === value ? ' elegida' : '')}
                onPointerEnter={() => !o.disabled && setActivo(i)}
                onClick={(e) => {
                  e.stopPropagation();
                  elegir(i);
                }}
              >
                <span>{o.label}</span>
                {o.v === value && (
                  <svg className="despl-palomita" viewBox="0 0 12 12" aria-hidden="true">
                    <path d="M2.5 6.2 5 8.6l4.5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </li>
            ))}
          </ul>,
          destino,
        )}
    </>
  );
}

/**
 * Campo de texto con sugerencias en la lista de TdD (D-123), en lugar de la del sistema (<datalist>).
 * Se puede escribir cualquier cosa; la lista solo ayuda. Flechas para recorrerla, Enter para elegir, Esc para cerrarla.
 */
export function ConSugerencias({
  value,
  onChange,
  sugerencias,
  onKeyDown,
  onFocus,
  onBlur,
  ...resto
}: Omit<React.InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange' | 'list'> & { value: string; onChange: (v: string) => void; sugerencias: string[] }) {
  const [enfocado, setEnfocado] = useState(false);
  const [cerrada, setCerrada] = useState(false);
  const [activo, setActivo] = useState(-1);
  /** Al entrar al campo se ven todas; ya escribiendo, solo las que coinciden. */
  const [escribio, setEscribio] = useState(false);
  const campo = useRef<HTMLInputElement>(null);
  const lista = useRef<HTMLUListElement>(null);
  const base = useId();
  const q = sinAcentos(value.trim());
  const visibles = escribio && q ? sugerencias.filter((x) => sinAcentos(x).includes(q) && sinAcentos(x) !== q) : sugerencias;
  const abierta = enfocado && !cerrada && visibles.length > 0;
  const pos = usePosLista(campo, abierta, visibles.length);
  useEffect(() => {
    if (abierta && activo >= 0) lista.current?.children[activo]?.scrollIntoView({ block: 'nearest' });
  }, [abierta, activo]);
  const elegir = (x: string) => {
    onChange(x);
    setCerrada(true);
    setActivo(-1);
  };
  const destino = destinoListas();
  return (
    <>
      <input
        {...resto}
        ref={campo}
        value={value}
        role="combobox"
        aria-autocomplete="list"
        aria-expanded={abierta}
        aria-controls={abierta ? `${base}-l` : undefined}
        aria-activedescendant={abierta && activo >= 0 ? `${base}-${activo}` : undefined}
        autoComplete="off"
        onChange={(e) => {
          onChange(e.target.value);
          setEscribio(true);
          setCerrada(false);
          setActivo(-1);
        }}
        onFocus={(e) => {
          setEnfocado(true);
          setEscribio(false);
          setCerrada(false);
          onFocus?.(e);
        }}
        onBlur={(e) => {
          setEnfocado(false);
          setActivo(-1);
          onBlur?.(e);
        }}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
            e.preventDefault();
            e.stopPropagation();
            if (!abierta) setCerrada(false);
            else setActivo((a) => (e.key === 'ArrowDown' ? Math.min(visibles.length - 1, a + 1) : Math.max(-1, a - 1)));
            return;
          }
          if (abierta && e.key === 'Enter' && activo >= 0) {
            e.preventDefault();
            e.stopPropagation();
            elegir(visibles[activo]);
            return;
          }
          if (abierta && e.key === 'Escape') {
            e.preventDefault();
            e.stopPropagation();
            setCerrada(true);
            return;
          }
          onKeyDown?.(e);
        }}
      />
      {abierta &&
        destino &&
        createPortal(
          <ul ref={lista} id={`${base}-l`} className="despl-lista" role="listbox" style={pos}>
            {visibles.map((x, i) => (
              <li
                key={x}
                id={`${base}-${i}`}
                role="option"
                aria-selected={i === activo}
                className={'despl-op' + (i === activo ? ' activo' : '') + (x === value ? ' elegida' : '')}
                // Sin quitarle el foco al campo, para seguir escribiendo.
                onPointerDown={(e) => e.preventDefault()}
                onPointerEnter={() => setActivo(i)}
                onClick={() => elegir(x)}
              >
                <span>{x}</span>
              </li>
            ))}
          </ul>,
          destino,
        )}
    </>
  );
}

/*
 * Íconos de línea (prueba unslop): un solo juego, 16 px, trazo 1.5, del color del texto.
 * Trazos del juego lucide (licencia ISC), copiados aquí para no agregar dependencias.
 */
const ICONOS = {
  x: <path d="M18 6 6 18M6 6l12 12" />,
  check: <path d="M20 6 9 17l-5-5" />,
  agregar: <path d="M5 12h14M12 5v14" />,
  copiar: (
    <>
      <rect width="14" height="14" x="8" y="8" rx="2" />
      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
    </>
  ),
  girarIzq: <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8M3 3v5h5" />,
  girarDer: <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8M21 3v5h-5" />,
  voltear: <path d="m3 7 5 5-5 5V7M21 7l-5 5 5 5V7M12 20v2M12 14v2M12 8v2M12 2v2" />,
  arriba: <path d="m5 12 7-7 7 7M12 19V5" />,
  abajo: <path d="M12 5v14M19 12l-7 7-7-7" />,
  mas: (
    <>
      <circle cx="12" cy="12" r="1" />
      <circle cx="19" cy="12" r="1" />
      <circle cx="5" cy="12" r="1" />
    </>
  ),
  deshacer: <path d="M9 14 4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11" />,
  rehacer: <path d="m15 14 5-5-5-5M20 9H9.5a5.5 5.5 0 0 0 0 11H13" />,
  rearmar: <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8M3 3v5h5" />,
  maximizar: <path d="M8 3H5a2 2 0 0 0-2 2v3M21 8V5a2 2 0 0 0-2-2h-3M3 16v3a2 2 0 0 0 2 2h3M16 21h3a2 2 0 0 0 2-2v-3" />,
  panel: (
    <>
      <rect width="18" height="18" x="3" y="3" rx="2" />
      <path d="M9 3v18" />
    </>
  ),
  estrella: <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />,
  flechaDer: <path d="M5 12h14M12 5l7 7-7 7" />,
  flechaIzq: <path d="M19 12H5M12 19l-7-7 7-7" />,
  asistente: <path d="M10 6h11M10 12h11M10 18h11M3 6l1.5 1.5L7 5M3 12l1.5 1.5L7 11M3 18l1.5 1.5L7 17" />,
} as const;

export function Ico({ n, lleno }: { n: keyof typeof ICONOS; lleno?: boolean }) {
  return (
    <svg
      className={'ico ico-' + n}
      viewBox="0 0 24 24"
      width="16"
      height="16"
      fill={lleno ? 'currentColor' : 'none'}
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {ICONOS[n]}
    </svg>
  );
}
