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
  const [enviando, setEnviando] = useState(false);
  const [reenviado, setReenviado] = useState(false);
  // Un solo envío a la vez (D-151): el botón se apaga mientras sale el link.
  const mandar = async (c: string) => {
    setError('');
    setEnviando(true);
    try {
      await entrarConCorreo(c);
      return true;
    } catch (err) {
      setError((err as Error).message);
      return false;
    } finally {
      setEnviando(false);
    }
  };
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
            if (enviando) return;
            setError('');
            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(correo.trim())) return setError(t('entrarCorreoMal'));
            if (await mandar(correo)) setEnviado(correo.trim());
          }}
        >
          {enviado ? (
            <>
              <p className="aviso-version">{t(reenviado ? 'nubeReenviado' : 'nubeRevisaCorreo', { c: enviado })}</p>
              <div className="row flexwrap">
                <button type="button" className="btn ghost" disabled={enviando} onClick={async () => setReenviado(await mandar(enviado))}>
                  {enviando ? t('nubeEnviando') : t('nubeReenviar')}
                </button>
                <button type="button" className="btn ghost" disabled={enviando} onClick={() => (setEnviado(''), setReenviado(false), setError(''))}>
                  {t('nubeCorregir')}
                </button>
              </div>
            </>
          ) : (
            <>
              <div className="field">
                <label htmlFor="nb-correo">{t('entrarCorreo')}</label>
                <input id="nb-correo" type="email" autoComplete="email" value={correo} onChange={(e) => (setCorreo(e.target.value), setError(''))} />
              </div>
              <button type="submit" className="btn grande" disabled={enviando}>
                {enviando ? t('nubeEnviando') : t('nubeEntrarCorreo')}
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
