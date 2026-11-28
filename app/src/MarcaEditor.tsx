// Logo y colores del ministerio para sus riders (D-116), en la página Ministerio.
import { useEffect, useRef, useState } from 'react';
import { APOYO_RIDERS, coloresDelLogo, contrasteBlanco, estiloMarca, leerLogo, MUESTRAS, PRINCIPAL_RIDERS } from './marca';
import type { Ministerio } from './model';
import { useApp } from './ui';

export function MarcaEditor({ min }: { min: Ministerio }) {
  const { t, update } = useApp();
  const marca = min.marca ?? {};
  const archivo = useRef<HTMLInputElement>(null);
  const [error, setError] = useState('');
  const [delLogo, setDelLogo] = useState<string[]>([]);
  const edit = (fn: (m: NonNullable<Ministerio['marca']>) => void) =>
    update((d) => {
      const m = d.ministerios.find((x) => x.id === min.id)!;
      const x = { ...m.marca };
      fn(x);
      m.marca = x.logo || x.principal || x.apoyo ? x : undefined;
    });
  useEffect(() => {
    if (marca.logo) void coloresDelLogo(marca.logo).then(setDelLogo);
    else setDelLogo([]);
  }, [marca.logo]);

  const subir = async (f: File | undefined) => {
    if (!f) return;
    setError('');
    try {
      const logo = await leerLogo(f);
      edit((m) => void (m.logo = logo));
    } catch {
      setError(t('marcaError'));
    }
  };
  const principal = marca.principal || PRINCIPAL_RIDERS;
  const apoyo = marca.apoyo || APOYO_RIDERS;

  const elegirColor = (campo: 'principal' | 'apoyo', valor: string, etiqueta: string) => (
    <div className="stack-xs marca-color">
      <span className="small">
        <strong>{etiqueta}</strong> <span className="muted">{campo === 'principal' ? t('marcaPrincipalTxt') : t('marcaApoyoTxt')}</span>
      </span>
      <div className="row flexwrap marca-muestras">
        <label className="marca-propio" title={t('marcaOtro')}>
          <input type="color" value={valor} onChange={(e) => edit((m) => void (m[campo] = e.target.value))} aria-label={etiqueta} />
        </label>
        {[...delLogo, ...MUESTRAS.filter((x) => !delLogo.includes(x.toLowerCase()))].map((c) => (
          <button
            type="button"
            key={c}
            className={'marca-muestra' + (c.toLowerCase() === valor.toLowerCase() ? ' on' : '') + (delLogo.includes(c) ? ' del-logo' : '')}
            style={{ background: c }}
            aria-label={c}
            title={delLogo.includes(c) ? `${c} · ${t('marcaDelLogo')}` : c}
            onClick={() => edit((m) => void (m[campo] = c))}
          />
        ))}
      </div>
      {campo === 'principal' && contrasteBlanco(valor) < 4.5 && <span className="hint">{t('marcaClaroTxt')}</span>}
    </div>
  );

  return (
    <div className="stack-sm">
      <div className="marca-fila">
        <div className="marca-logo">
          {marca.logo ? <img src={marca.logo} alt={t('marcaLogo')} /> : <span className="muted small">{t('marcaSinLogo')}</span>}
        </div>
        <div className="stack-xs">
          <strong>{t('marcaLogo')}</strong>
          <span className="hint">{t('marcaLogoTxt')}</span>
          <div className="row flexwrap">
            <button type="button" className="btn ghost sm" onClick={() => archivo.current?.click()}>
              {marca.logo ? t('marcaCambiar') : t('marcaSubir')}
            </button>
            {marca.logo && (
              <button type="button" className="btn ghost sm" onClick={() => edit((m) => void (m.logo = undefined))}>
                {t('quitar')}
              </button>
            )}
          </div>
          <input ref={archivo} type="file" accept="image/png,image/jpeg,image/webp,image/svg+xml" hidden onChange={(e) => void subir(e.target.files?.[0]).then(() => (e.target.value = ''))} />
          {error && <span className="hint marca-error">{error}</span>}
        </div>
      </div>

      {delLogo.length > 0 && <span className="hint">{t('marcaDelLogoTxt')}</span>}
      {elegirColor('principal', principal, t('marcaPrincipal'))}
      {elegirColor('apoyo', apoyo, t('marcaApoyo'))}
      {(marca.principal || marca.apoyo) && (
        <button type="button" className="link small alinear-izq" onClick={() => edit((m) => void ((m.principal = undefined), (m.apoyo = undefined)))}>
          {t('marcaVolver')}
        </button>
      )}

      {/* Así se ve el encabezado del rider. */}
      <div className="marca-vista hoja" style={estiloMarca(min)}>
        <header className="doc-head">
          <div className="doc-head-izq">
            {marca.logo && <img className="doc-logo" src={marca.logo} alt="" />}
            <div className="stack-xs">
              <span className="doc-para">{t('docParaAnfitrion')}</span>
              <strong className="marca-vista-nombre">{min.nombre}</strong>
            </div>
          </div>
        </header>
        <div className="doc-bloque destacado">
          <strong>{t('docNecesitamos')}</strong>
          <ul className="doc-pedidos">
            <li>
              <strong>2</strong>
              <span>{t('marcaEjemplo')}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
