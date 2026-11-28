import { createContext, useContext, useState, type ReactNode } from 'react';
import type { AppData, Lang, Modo } from './model';
import { makeT } from './i18n';

export interface Ctx {
  t: ReturnType<typeof makeT>;
  lang: Lang;
  modo: Modo;
  favoritos: string[];
  /** Lo que se ve ya está guardado en el navegador. */
  guardado: boolean;
  update: (fn: (d: AppData) => void) => void;
}

export const AppCtx = createContext<Ctx>(null as unknown as Ctx);
export const useApp = () => useContext(AppCtx);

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

/** Color de área de cada sección, según el manual de diseño de Tiempo de Dios. */
export type Area = 'flame' | 'sea' | 'rosa' | 'sol' | 'baby' | 'lav';

/**
 * Una página con su banda (manual de diseño TdD, 4.1): fondo Night, borde inferior del color de área,
 * etiqueta de área, título grande y datos en monoespaciada. El color de área tiñe botones y acentos de la página.
 */
export function Pagina({
  area,
  tag,
  titulo,
  sub,
  acciones,
  volver,
  ancho,
  compactaMovil,
  children,
}: {
  area: Area;
  tag: string;
  titulo: ReactNode;
  sub?: ReactNode;
  acciones?: ReactNode;
  volver?: { texto: string; onClick: () => void };
  ancho?: boolean;
  /** En celular, cuando otra barra ya dice dónde estás (el evento), la banda no repite el título (D-110). */
  compactaMovil?: boolean;
  children: ReactNode;
}) {
  return (
    <div className={`pagina area-${area}` + (compactaMovil ? ' banda-compacta' : '')}>
      <header className="band no-print">
        <div className={'wrap band-in' + (ancho ? ' ancho' : '')}>
          <div className="band-arriba">
            {volver && (
              <button type="button" className="band-volver" onClick={volver.onClick}>
                ← {volver.texto}
              </button>
            )}
            <span className="area-tag">{tag}</span>
          </div>
          <div className="band-fila">
            <div className="band-titulo">
              {typeof titulo === 'string' ? <h1>{titulo}</h1> : titulo}
              {sub && <div className="band-sub">{sub}</div>}
            </div>
            {acciones && <div className="band-acciones">{acciones}</div>}
          </div>
        </div>
      </header>
      <main className={'wrap contenido' + (ancho ? ' ancho' : '')}>{children}</main>
    </div>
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
    <select
      aria-label={label}
      value={opciones.includes(valor) ? valor : ''}
      onChange={(e) => {
        if (e.target.value === '__otro') {
          setLibre(true);
          onChange('');
        } else onChange(e.target.value);
      }}
    >
      <option value="">{placeholder ?? label}</option>
      {opciones.map((o) => (
        <option key={o} value={o}>
          {o}
        </option>
      ))}
      <option value="__otro">{t('personalizar')}</option>
    </select>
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
              {o} ✕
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
