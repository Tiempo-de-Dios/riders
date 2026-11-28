// Opciones avanzadas (D-063): todo lo que hacía Live Planner, cerrado por defecto.
import type { ReactNode } from 'react';
import { CLAUSULAS_SUGERIDAS, tx } from './catalog';
import { clausulasDelEvento, renglonesCondicion } from './calc';
import type { Clausula, CondicionClausula, Evento, Ministerio, PedidoExtra } from './model';
import { uid } from './model';
import type { Clave } from './i18n';
import { Desplegable, Field, Ico, useApp } from './ui';

export function Avanzado({ titulo, children }: { titulo?: string; children: ReactNode }) {
  const { t } = useApp();
  return (
    <details className="avanzado">
      <summary>{titulo ?? t('avanzado')}</summary>
      <div className="stack-sm avanzado-body">{children}</div>
    </details>
  );
}

function Plano({ children }: { children: ReactNode }) {
  return <div className="stack-sm">{children}</div>;
}

export function PedidosEditor({
  pedidos,
  onChange,
  deAvion,
  soloEscenario,
}: {
  pedidos: PedidoExtra[];
  onChange: (fn: (p: PedidoExtra[]) => void) => void;
  deAvion?: boolean;
  soloEscenario?: boolean;
}) {
  const { t } = useApp();
  const set = (id: string, fn: (p: PedidoExtra) => void) => onChange((ps) => fn(ps.find((p) => p.id === id)!));
  return (
    <div className="stack-sm">
      {pedidos.map((p) => (
        <div key={p.id} className="pedido-row">
          <input type="number" min={1} aria-label={t('cantidad')} value={p.cantidad} onChange={(e) => set(p.id, (x) => void (x.cantidad = Math.max(1, Number(e.target.value) || 1)))} />
          <input aria-label={t('descripcion2')} placeholder={t('descripcion2')} value={p.descripcion} onChange={(e) => set(p.id, (x) => void (x.descripcion = e.target.value))} />
          {!soloEscenario && (
            <Desplegable<PedidoExtra['categoria']>
              label={t('pedidosExtra')}
              value={p.categoria}
              opciones={[
                { v: 'escenario', label: t('catEscenario') },
                { v: 'viaje', label: deAvion ? t('catViajeAvion') : t('catViaje') },
              ]}
              onChange={(v) => set(p.id, (x) => void (x.categoria = v))}
            />
          )}
          <label className="check small">
            <input type="checkbox" checked={!!p.noNegociable} onChange={(e) => set(p.id, (x) => void (x.noNegociable = e.target.checked))} />
            {t('noNegociable')}
          </label>
          <button
            type="button"
            className="btn ghost sm"
            aria-label={`${t('quitar')} ${p.descripcion}`}
            onClick={() =>
              onChange((ps) =>
                ps.splice(
                  ps.findIndex((x) => x.id === p.id),
                  1,
                ),
              )
            }
          >
            <Ico n="x" />
          </button>
        </div>
      ))}
      <button type="button" className="btn ghost sm dashed" onClick={() => onChange((ps) => void ps.push({ id: uid('ped'), cantidad: 1, descripcion: '', categoria: 'escenario' }))}>
        + {t('agregarPedido')}
      </button>
    </div>
  );
}

/** Biblioteca de cláusulas del ministerio (página Ministerio). */
export function ClausulasMinisterio({ min }: { min: Ministerio }) {
  const { t, update, lang } = useApp();
  const edit = (fn: (cs: Clausula[]) => void) =>
    update((d) => {
      const m = d.ministerios.find((x) => x.id === min.id)!;
      m.clausulas ??= [];
      fn(m.clausulas);
    });
  const cs = min.clausulas ?? [];
  return (
    <Avanzado titulo={t('clausulasVerEditar', { n: String(cs.length) })}>
      <p className="hint">{t('clausulasDatosTxt')}</p>
      {cs.map((c) => (
        <div key={c.id} className="clausula stack-sm">
          <div className="row flexwrap">
            <input className="grow" aria-label={t('titulo')} value={c.titulo} onChange={(e) => edit((x) => void (x.find((y) => y.id === c.id)!.titulo = e.target.value))} />
            <button
              type="button"
              className="btn ghost sm"
              onClick={() =>
                edit((x) =>
                  x.splice(
                    x.findIndex((y) => y.id === c.id),
                    1,
                  ),
                )
              }
            >
              {t('quitarClausula')}
            </button>
          </div>
          <textarea
            aria-label={t('texto')}
            rows={Math.min(8, Math.max(3, c.texto.split('\n').length + 1))}
            value={c.texto}
            onChange={(e) => edit((x) => void (x.find((y) => y.id === c.id)!.texto = e.target.value))}
          />
          <CuandoAplica c={c} onChange={(aplica) => edit((x) => void (x.find((y) => y.id === c.id)!.aplica = aplica))} />
        </div>
      ))}
      <div className="row flexwrap">
        <button type="button" className="btn ghost sm dashed" onClick={() => edit((x) => void x.push({ id: uid('cl'), titulo: '', texto: '' }))}>
          + {t('agregarClausula')}
        </button>
        <Desplegable
          label={t('agregarSugerida')}
          value=""
          opciones={[
            { v: '', label: t('agregarSugerida') },
            ...CLAUSULAS_SUGERIDAS.map((s, i) => ({ v: String(i), label: tx(s.titulo, lang), disabled: cs.some((c) => c.titulo === tx(s.titulo, lang)) })),
          ]}
          onChange={(v) => {
            const s = CLAUSULAS_SUGERIDAS[Number(v)];
            if (s) edit((x) => void x.push({ id: uid('cl'), titulo: tx(s.titulo, lang), texto: tx(s.texto, lang) }));
          }}
        />
      </div>
      {(min.clausulasAnteriores ?? []).length > 0 && (
        <details className="avanzado">
          <summary>{t('clausulasAnterioresT', { n: String(min.clausulasAnteriores!.length) })}</summary>
          <div className="stack-xs avanzado-body">
            <span className="hint">{t('clausulasAnterioresTxt')}</span>
            {min.clausulasAnteriores!.map((c) => (
              <div key={c.id} className="row-between flexwrap clausula-anterior">
                <span className="small">{c.titulo}</span>
                <button type="button" className="btn ghost sm" disabled={cs.some((x) => x.id === c.id)} onClick={() => edit((x) => void x.push({ id: c.id, titulo: c.titulo, texto: c.texto }))}>
                  {t('volverAgregar')}
                </button>
              </div>
            ))}
          </div>
        </details>
      )}
    </Avanzado>
  );
}

/** Condiciones que una cláusula puede pedir para encenderse sola en un evento (D-100). */
export const CONDICIONES: CondicionClausula[] = [
  'siempre',
  'consola_nuestra',
  'consola_lugar',
  'backline_lugar',
  'bateria_acustica',
  'bateria_lugar',
  'inear',
  'inear_lugar',
  'piso',
  'viaje',
  'avion',
  'varios_dias',
  'palabra',
];

/** "Cuándo aplica": chips. Sin nada marcado, la cláusula se elige a mano en cada evento. */
function CuandoAplica({ c, onChange }: { c: Clausula; onChange: (a: CondicionClausula[] | undefined) => void }) {
  const { t } = useApp();
  const on = new Set(c.aplica ?? []);
  const alternar = (k: CondicionClausula) => {
    const x = new Set(on);
    if (x.has(k)) x.delete(k);
    else if (k === 'siempre') (x.clear(), x.add(k));
    else (x.delete('siempre'), x.add(k));
    onChange(x.size ? CONDICIONES.filter((y) => x.has(y)) : undefined);
  };
  return (
    <div className="stack-xs">
      <span className="small">
        <strong>{t('cuandoAplica')}</strong> <span className="muted">{on.size ? t('cuandoAplicaTxt') : t('cuandoAplicaManual')}</span>
      </span>
      <div className="chips">
        {CONDICIONES.map((k) => (
          <button type="button" key={k} className={'chip' + (on.has(k) ? ' on' : '')} aria-pressed={on.has(k)} onClick={() => alternar(k)}>
            {t(`cond_${k}` as Clave)}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Cláusulas del evento (D-100): salen solas las que aplican, ya encendidas; las demás se agregan a mano. */
export function ClausulasEvento({ min, ev, edit, irMinisterio }: { min: Ministerio; ev: Evento; edit: (fn: (e: Evento) => void) => void; irMinisterio?: () => void }) {
  const { t, lang } = useApp();
  const { aplican, otras, activas } = clausulasDelEvento(min, ev);
  const on = new Set(activas.map((c) => c.id));
  const alternar = (c: Clausula, auto: boolean) =>
    edit((e) => {
      e.avanzado ??= {};
      const k = auto ? 'clausulasFuera' : 'clausulas';
      const l = new Set(e.avanzado[k] ?? []);
      // En las automáticas se guarda lo que se apaga; en las demás, lo que se enciende.
      if (auto === on.has(c.id)) l.add(c.id);
      else l.delete(c.id);
      e.avanzado[k] = l.size ? [...l] : undefined;
    });
  const fila = (c: Clausula, auto: boolean) => {
    const renglones = renglonesCondicion(min, ev, c.texto, lang);
    return (
      <label key={c.id} className={'check condicion' + (on.has(c.id) ? '' : ' apagada')}>
        <input type="checkbox" checked={on.has(c.id)} onChange={() => alternar(c, auto)} />
        <span className="stack-xs">
          <span>
            <strong>{c.titulo || '—'}</strong>
            {auto && <span className="cuando-chip">{(c.aplica ?? []).map((k) => t(`cond_${k}` as Clave).toLowerCase()).join(' + ')}</span>}
          </span>
          {on.has(c.id) && renglones.length > 0 && (
            <ul className="condicion-renglones">
              {renglones.map((r, i) => (
                <li key={i}>{r}</li>
              ))}
            </ul>
          )}
        </span>
      </label>
    );
  };
  if (!(min.clausulas ?? []).length)
    return (
      <p className="muted small">
        {t('sinClausulas')}{' '}
        {irMinisterio && (
          <button type="button" className="link" onClick={irMinisterio}>
            {t('irMinisterio')}
          </button>
        )}
      </p>
    );
  const manualesOn = otras.filter((c) => on.has(c.id)).length;
  return (
    <div className="stack-sm">
      <span className="hint">{t('clausulasAutoTxt')}</span>
      {aplican.length ? <div className="stack-xs">{aplican.map((c) => fila(c, true))}</div> : <p className="muted small">{t('clausulasNingunaAplica')}</p>}
      {otras.length > 0 && (
        <details className="avanzado" open={manualesOn > 0}>
          <summary>
            {t('clausulasOtras', { n: String(otras.length) })} {manualesOn > 0 && <span className="muted small">{t('nMarcados', { n: String(manualesOn) })}</span>}
          </summary>
          <div className="stack-xs avanzado-body">{otras.map((c) => fila(c, false))}</div>
        </details>
      )}
    </div>
  );
}

/**
 * Las salidas del evento (D-108): Main L/R siempre; lo demás se elige en cada evento, a la vista.
 * Ninguna se agrega sola.
 */
export function SalidasEvento({ ev, edit }: { ev: Evento; edit: (fn: (e: Evento) => void) => void }) {
  const { t } = useApp();
  const a = ev.avanzado ?? {};
  const ops: { k: 'salidaSidefills' | 'salidaProgram' | 'salidasTodas'; texto: string }[] = [
    { k: 'salidaSidefills', texto: t('salidaCortaSidefills') },
    { k: 'salidaProgram', texto: t('salidaCortaProgram') },
    ...(ev.quienPone.consola !== 'lugar' ? [{ k: 'salidasTodas' as const, texto: t('salidaCortaTodas') }] : []),
  ];
  return (
    <div className="stack-xs">
      <strong>{t('salidasPregunta')}</strong>
      <span className="hint">{t('salidaMainSiempre')}</span>
      <div className="chips">
        {ops.map((o) => (
          <button
            type="button"
            key={o.k}
            className={'chip' + (a[o.k] ? ' on' : '')}
            aria-pressed={!!a[o.k]}
            onClick={() =>
              edit((e) => {
                e.avanzado ??= {};
                e.avanzado[o.k] = !a[o.k] || undefined;
              })
            }
          >
            <Ico n={a[o.k] ? 'check' : 'agregar'} />
            {o.texto}
          </button>
        ))}
      </div>
    </div>
  );
}

/** Opciones avanzadas del evento (pestaña Equipo). */
export function EventoAvanzado({ ev, edit, plano }: { ev: Evento; edit: (fn: (e: Evento) => void) => void; plano?: boolean }) {
  const { t } = useApp();
  const a = ev.avanzado ?? {};
  const setA = (fn: (a: NonNullable<Evento['avanzado']>) => void) =>
    edit((e) => {
      e.avanzado ??= {};
      fn(e.avanzado);
    });
  const check = (k: 'program' | 'talkbackFOH' | 'talkbackMON' | 'salidaMain', label: string) => (
    <label className="check">
      <input type="checkbox" checked={!!a[k]} onChange={(e) => setA((x) => void (x[k] = e.target.checked))} />
      {label}
    </label>
  );
  const num = (k: 'mezclasSpare' | 'colchon' | 'canalesSpare', label: string) => (
    <Field id={`av-${k}`} label={label}>
      <input id={`av-${k}`} type="number" min={0} className="corto" value={a[k] ?? 0} onChange={(e) => setA((x) => void (x[k] = Math.max(0, Number(e.target.value) || 0)))} />
    </Field>
  );
  // Dentro de "Detalle técnico" no se anida otro plegable: máximo dos niveles (D-078).
  const Caja = plano ? Plano : Avanzado;
  return (
    <Caja>
      <span className="label">{t('canalesProduccion')}</span>
      {check('talkbackFOH', t('talkbackFOH'))}
      {check('talkbackMON', t('talkbackMON'))}
      {check('program', t('programTxt'))}
      {num('canalesSpare', t('canalesSpare'))}

      {/* Qué salidas van se elige a la vista en "El sonido" (D-108); aquí solo las reservas. */}
      <span className="label">{t('salidasReservaT')}</span>
      <div className="grid2">
        {num('mezclasSpare', t('mezclasSpare'))}
        {ev.quienPone.consola === 'lugar' && num('colchon', t('colchon'))}
      </div>
      {/* No siempre hace falta (D-121): se marca solo cuando la reserva necesita su propio in-ear. */}
      {ev.quienPone.consola === 'lugar' && (a.mezclasSpare ?? 0) > 0 && (
        <label className="check">
          <input type="checkbox" checked={!!a.spareInear} onChange={(e) => setA((x) => void (x.spareInear = e.target.checked || undefined))} />
          {t('spareInear')}
        </label>
      )}

      <span className="label">{t('pedidosExtra')}</span>
      <PedidosEditor pedidos={a.pedidos ?? []} onChange={(fn) => setA((x) => fn((x.pedidos ??= [])))} />
    </Caja>
  );
}
