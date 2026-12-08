// Entrar con cuenta en línea (modo servidor, Management): link mágico al correo o Google.
// "Usar sin cuenta" regresa a Riders de siempre, con sus datos en este navegador.
import { useMemo, useState } from 'react';
import { makeT } from './i18n';
import type { Lang } from './model';
import { entrarConCorreo, entrarConGoogle } from './sesion';
import { conEm, Hero } from './ui';

export function EntrarNube({ alSinCuenta }: { alSinCuenta: () => void }) {
  const [lang, setLang] = useState<Lang>('es');
  const t = useMemo(() => makeT(lang), [lang]);
  const [correo, setCorreo] = useState('');
  const [enviado, setEnviado] = useState('');
  const [error, setError] = useState('');
  return (
    <div className="primer-pagina pagina-entrar">
      <Hero
        app={t('app')}
        eyebrow="Tiempo de Dios"
        titulo={conEm(t('entrarTitulo'), t('app'))}
        bajada={t('nubeEntrarTxt')}
        boton={t('entrarBoton')}
        barra={
          <div className="seg" role="group" aria-label="Idioma">
            {(['es', 'en'] as const).map((l) => (
              <button type="button" key={l} className={lang === l ? 'on' : ''} onClick={() => setLang(l)}>
                {l.toUpperCase()}
              </button>
            ))}
          </div>
        }
      />
      <main className="wrap contenido tras-hero">
        <form
          className="entrar card stack-sm"
          onSubmit={async (e) => {
            e.preventDefault();
            setError('');
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim())) return setError(t('entrarCorreoMal'));
            try {
              await entrarConCorreo(correo);
              setEnviado(correo.trim());
            } catch (err) {
              setError((err as Error).message);
            }
          }}
        >
          {enviado ? (
            <p className="aviso-version">{t('nubeRevisaCorreo', { c: enviado })}</p>
          ) : (
            <>
              <div className="field">
                <label htmlFor="nb-correo">{t('entrarCorreo')}</label>
                <input id="nb-correo" type="email" autoComplete="email" value={correo} onChange={(e) => (setCorreo(e.target.value), setError(''))} />
              </div>
              <button type="submit" className="btn grande">
                {t('nubeEntrarCorreo')}
              </button>
              <button type="button" className="btn ghost" onClick={() => entrarConGoogle().catch((e: Error) => setError(e.message))}>
                {t('nubeEntrarGoogle')}
              </button>
            </>
          )}
          {error && (
            <p className="aviso small" role="alert">
              {error}
            </p>
          )}
          <button type="button" className="link alinear-izq" onClick={alSinCuenta}>
            {t('nubeSinCuenta')}
          </button>
        </form>
      </main>
    </div>
  );
}
