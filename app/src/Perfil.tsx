// Mi perfil (D-096): la cuenta, los ministerios del usuario, sus preferencias y sus datos.
import { useState, type ReactNode } from 'react';
import type { Usuario } from './cuentas';
import type { AppData } from './model';
import { guardarTema, leerTema } from './tema';
import { Pagina, Seg, useApp } from './ui';

export function Perfil({
  usuario,
  data,
  cambiarNombre,
  abrirMinisterio,
  desarchivar,
  nuevoMinisterio,
  idioma,
  respaldo,
  onSalir,
}: {
  usuario: Usuario;
  data: AppData;
  cambiarNombre: (n: string) => void;
  abrirMinisterio: (id: string) => void;
  desarchivar: (id: string) => void;
  nuevoMinisterio: () => void;
  idioma: ReactNode;
  respaldo: ReactNode;
  onSalir: () => void;
}) {
  const { t, lang } = useApp();
  const [nombre, setNombre] = useState(usuario.nombre);
  const [tema, setTema] = useState(leerTema);
  const desde = new Date(usuario.creado).toLocaleDateString(lang === 'es' ? 'es-MX' : 'en-US', { day: 'numeric', month: 'long', year: 'numeric' });
  const actual = data.ministerios.find((m) => m.id === data.actualId) ?? data.ministerios[0];
  return (
    <Pagina
      area="lav"
      tag={t('miPerfil')}
      titulo={usuario.nombre}
      sub={usuario.correo}
      acciones={
        <button type="button" className="btn ghost en-banda" onClick={onSalir}>
          {t('salir')}
        </button>
      }
    >
      <div className="stack angosto">
        <section className="card stack-sm">
          <h2>{t('tuCuenta')}</h2>
          <div className="grid2">
            <div className="field">
              <label htmlFor="pf-nombre">{t('entrarNombre')}</label>
              <input id="pf-nombre" value={nombre} onChange={(e) => setNombre(e.target.value)} onBlur={() => nombre.trim() && nombre.trim() !== usuario.nombre && cambiarNombre(nombre.trim())} />
            </div>
            <div className="field">
              <span className="ficha-titulo">{t('entrarCorreo')}</span>
              <span className="perfil-dato">{usuario.correo}</span>
            </div>
          </div>
          <span className="hint">{t('perfilDesde', { f: desde })}</span>
          <p className="aviso small">{t('perfilMaqueta')}</p>
        </section>

        <section className="card stack-sm">
          <div className="row-between flexwrap">
            <h2>{t('tusMinisterios')}</h2>
            <button type="button" className="btn ghost sm" onClick={nuevoMinisterio}>
              + {t('nuevoMinisterio')}
            </button>
          </div>
          {data.ministerios.map((m) => {
            const abierto = m.id === actual?.id;
            return (
              <div key={m.id} className={'perfil-min' + (abierto ? ' abierto' : '')}>
                <span className="grow stack-xs">
                  <strong>{m.nombre || t('sinNombre')}</strong>
                  <span className="muted small">
                    {t('perfilMinResumen', { i: String(m.integrantes.length), e: String(m.eventos.length) })}
                    {m.archivado ? ` · ${t('archivadoCorto')}` : ''}
                  </span>
                </span>
                {m.archivado && (
                  <button type="button" className="btn ghost sm" onClick={() => desarchivar(m.id)}>
                    {t('desarchivar')}
                  </button>
                )}
                {abierto ? (
                  <span className="badge on">{t('perfilAbierto')}</span>
                ) : (
                  <button type="button" className="btn sm" onClick={() => abrirMinisterio(m.id)}>
                    {t('perfilAbrir')}
                  </button>
                )}
              </div>
            );
          })}
        </section>

        <section className="card stack-sm">
          <h2>{t('preferencias')}</h2>
          <div className="row-between flexwrap">
            <span>{t('perfilIdioma')}</span>
            {idioma}
          </div>
          <div className="row-between flexwrap">
            <span>{t('perfilTema')}</span>
            <Seg
              label={t('perfilTema')}
              value={tema}
              options={[
                { v: 'claro', label: t('temaClaro') },
                { v: 'oscuro', label: t('temaOscuro') },
                { v: 'auto', label: t('temaAuto') },
              ]}
              onChange={(v) => {
                guardarTema(v);
                setTema(v);
              }}
            />
          </div>
        </section>

        <section className="card stack-sm">
          <h2>{t('tusDatos')}</h2>
          {respaldo}
        </section>
      </div>
    </Pagina>
  );
}
