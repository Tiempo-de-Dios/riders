// Pantalla para entrar (D-093). Cuentas de mentira: no hay servidor todavía.
import { useMemo, useState } from 'react';
import { buscarPorCorreo, entrar, hayDatosSinDueno, usuarios, type Usuario } from './cuentas';
import { makeT } from './i18n';
import type { Lang } from './model';

export function Entrar({ onEntrar, alUsarCuenta }: { onEntrar: (u: Usuario) => void; alUsarCuenta?: () => void }) {
  const [lang, setLang] = useState<Lang>('es');
  const t = useMemo(() => makeT(lang), [lang]);
  const [correo, setCorreo] = useState('');
  const [nombre, setNombre] = useState('');
  const [clave, setClave] = useState('');
  const [traer, setTraer] = useState(true);
  const [error, setError] = useState('');
  const existentes = usuarios();
  const conocido = correo.includes('@') ? buscarPorCorreo(correo) : undefined;
  const nuevo = correo.includes('@') && !conocido;
  const sinDueno = hayDatosSinDueno();
  const enviar = () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim())) return setError(t('entrarCorreoMal'));
    if (nuevo && !nombre.trim()) return setError(t('entrarFaltaNombre'));
    setClave('');
    onEntrar(entrar(correo, nombre, traer && sinDueno));
  };
  return (
    <div className="area-flame primer-pagina pagina-entrar">
      <header className="band band-simple">
        <div className="wrap band-in band-top">
          <span className="marca">
            {t('app')} <span className="marca-sub">Tiempo de Dios</span>
          </span>
          <div className="seg" role="group" aria-label="Idioma">
            {(['es', 'en'] as const).map((l) => (
              <button type="button" key={l} className={lang === l ? 'on' : ''} onClick={() => setLang(l)}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </header>
      <main className="wrap contenido">
        <form
          className="entrar card stack-sm"
          onSubmit={(e) => {
            e.preventDefault();
            enviar();
          }}
        >
          <h1>{t('entrarTitulo')}</h1>
          <p className="muted">{t('entrarTxt')}</p>
          <div className="field">
            <label htmlFor="en-correo">{t('entrarCorreo')}</label>
            <input id="en-correo" type="email" autoComplete="email" value={correo} onChange={(e) => (setCorreo(e.target.value), setError(''))} autoFocus />
          </div>
          {nuevo && (
            <div className="field">
              <label htmlFor="en-nombre">{t('entrarNombre')}</label>
              <input id="en-nombre" autoComplete="name" value={nombre} onChange={(e) => (setNombre(e.target.value), setError(''))} />
              <span className="hint">{t('entrarNuevo')}</span>
            </div>
          )}
          <div className="field">
            <label htmlFor="en-clave">{t('entrarClave')}</label>
            <input id="en-clave" type="password" autoComplete="current-password" value={clave} onChange={(e) => setClave(e.target.value)} />
          </div>
          <p className="aviso small">{t('entrarMaqueta')}</p>
          {sinDueno && (!conocido || !existentes.length) && (
            <label className="check">
              <input type="checkbox" checked={traer} onChange={(e) => setTraer(e.target.checked)} />
              {t('entrarTraer')}
            </label>
          )}
          {error && (
            <p className="aviso small" role="alert">
              {error}
            </p>
          )}
          <button type="submit" className="btn grande">
            {conocido ? t('entrarComo', { n: conocido.nombre }) : nuevo ? t('entrarCrear') : t('entrarBoton')}
          </button>
          {alUsarCuenta && (
            <button type="button" className="link alinear-izq" onClick={alUsarCuenta}>
              {t('nubeConCuenta')}
            </button>
          )}
          {existentes.length > 0 && (
            <div className="stack-xs">
              <span className="label">{t('entrarEnEsta')}</span>
              <div className="chips">
                {existentes.map((u) => (
                  <button type="button" key={u.id} className="chip" onClick={() => onEntrar(entrar(u.correo, u.nombre, false))}>
                    {u.nombre}
                  </button>
                ))}
              </div>
            </div>
          )}
        </form>
      </main>
    </div>
  );
}
