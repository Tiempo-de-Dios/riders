import { useState } from 'react';
import { crearParte, PARTES, TIPOS_PARTE, tx } from './catalog';
import type { Ministerio, TipoParte } from './model';
import { uid } from './model';
import { useApp } from './ui';

/** "¿Necesitas ayuda?": la guía paso a paso es opcional (D-055). Agrega una persona al roster. */
export function AyudaPersona({ min, onClose }: { min: Ministerio; onClose: () => void }) {
  const { t, lang, update } = useApp();
  const [nombre, setNombre] = useState('');
  const [partes, setPartes] = useState<TipoParte[]>([]);
  const [elec, setElec] = useState<Record<string, number>>({});
  const [paso, setPaso] = useState(0);
  const total = 2 + partes.length;
  const terminado = paso >= total;

  const guardar = () => {
    update((d) => {
      const m = d.ministerios.find((x) => x.id === min.id)!;
      m.integrantes.push({ id: uid('int'), nombre: nombre.trim() || '—', partes: partes.map((tp) => crearParte(tp, lang, [elec[tp] ?? 0])) });
    });
    setPaso(total);
  };

  let contenido;
  if (terminado) {
    contenido = <h2>{t('ayudaFin', { n: nombre.trim() || '—' })}</h2>;
  } else if (paso === 0) {
    contenido = (
      <>
        <h2>
          <label htmlFor="ay-nombre">{t('ayudaPersona')}</label>
        </h2>
        <input id="ay-nombre" autoFocus value={nombre} onChange={(e) => setNombre(e.target.value)} />
      </>
    );
  } else if (paso === 1) {
    contenido = (
      <>
        <h2>{t('ayudaPartes')}</h2>
        <div className="chips">
          {TIPOS_PARTE.map((tp) => {
            const on = partes.includes(tp);
            return (
              <button type="button" key={tp} className={'chip' + (on ? ' on' : '')} aria-pressed={on} onClick={() => setPartes(on ? partes.filter((x) => x !== tp) : [...partes, tp])}>
                {tx(PARTES[tp].nombre, lang)}
              </button>
            );
          })}
        </div>
      </>
    );
  } else {
    const tp = partes[paso - 2];
    const pl = PARTES[tp];
    contenido = (
      <>
        <span className="label">{tx(pl.nombre, lang)}</span>
        <h2>{t('ayudaVariante')}</h2>
        <div className="stack-sm">
          {pl.variantes.map((v, i) => (
            <label key={i} className={'opcion' + ((elec[tp] ?? 0) === i ? ' on' : '')}>
              <input type="radio" name={`ay-${tp}`} checked={(elec[tp] ?? 0) === i} onChange={() => setElec({ ...elec, [tp]: i })} />
              {tx(v.nombre, lang)}
            </label>
          ))}
        </div>
        <div className="guia">
          <span className="label">{t('ayudaPorQue')}</span>
          <p>{tx(pl.recordatorio, lang)}</p>
          <p className="muted small">{t('ayudaOtraVez')}</p>
        </div>
      </>
    );
  }

  return (
    <div className="modal-fondo" role="dialog" aria-modal="true" aria-label={t('ayuda')}>
      <div className="modal stack">
        <div className="row-between">
          <span className="label">
            {t('ayuda')} {!terminado && `· ${paso + 1}/${total}`}
          </span>
          <button type="button" className="link" onClick={onClose}>
            {t('salirAyuda')}
          </button>
        </div>
        {contenido}
        <div className="row">
          {terminado ? (
            <button type="button" className="btn" onClick={onClose}>
              {t('listo')}
            </button>
          ) : (
            <>
              {paso > 0 && (
                <button type="button" className="btn" onClick={() => setPaso(paso - 1)}>
                  {t('atras')}
                </button>
              )}
              <button
                type="button"
                className="btn"
                disabled={paso === 0 && !nombre.trim()}
                onClick={() => (paso === total - 1 ? guardar() : setPaso(paso + 1))}
              >
                {paso === total - 1 ? t('listo') : t('siguiente')}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
