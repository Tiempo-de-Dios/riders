import { NECESIDADES, tx } from './catalog';
import { estiloMarca } from './marca';
import {
  backlineDelEvento,
  calcularMezclas,
  clausulasDelEvento,
  necesidadesPuesto,
  renglonesCondicion,
  comitiva,
  equipajeDelEvento,
  equipoDelEvento,
  inputList,
  loQueTraeElMinisterio,
  notasDelEvento,
  pedidosAlLugar,
  pedidosExtra,
  outputList,
  porPersona,
  quienesVan,
  requerimientosTecnicos,
} from './calc';
import type { Evento, Ministerio } from './model';
import { PlotView } from './Plot';
import { dimsPlot, escenarioPlot, escenarioMinimo } from './plotAuto';
import { fechasEvento, linkMaps, urlSegura } from './fecha';
import { useApp } from './ui';

/**
 * El rider (D-078): una sola fuente y una hoja por lector.
 * - Hoja 1, para quien organiza: en palabras sencillas, qué necesitamos, cuándo y a quién llamar.
 * - Hoja 2, para quien opera el sonido: plano del escenario primero y la lista de canales.
 * Las dos llevan versión, fecha y contacto. Lo que está vacío no se imprime.
 * Siempre técnico completo (D-090): modelos, alternativas, salidas y condiciones, cuando se llenaron.
 */
export function Documento({ min, ev, cambios }: { min: Ministerio; ev: Evento; cambios?: boolean }) {
  const { t, lang } = useApp();
  const es = lang === 'es';
  const ultima = ev.versiones[ev.versiones.length - 1];
  const van = quienesVan(min, ev);
  const fichas = porPersona(min, ev, lang);
  const filas = inputList(min, ev, lang);
  const mezclas = calcularMezclas(min, ev, lang);
  const pedidos = pedidosAlLugar(min, ev, lang);
  const trae = loQueTraeElMinisterio(min, ev, lang);
  const notasTec = notasDelEvento(min, ev, lang);
  const esc = escenarioPlot(min, ev);
  const minimo = escenarioMinimo(min, ev);
  const dims = dimsPlot(min, ev);
  const reqs = requerimientosTecnicos(min, ev, lang);
  const backline = backlineDelEvento(min, ev, lang);
  const salidas = outputList(min, ev, lang);
  const log = ev.logistica ?? {};
  const comi = comitiva(min, ev, lang);
  // El equipo que no toca (D-103): va en las dos hojas, para que el organizador y el técnico sepan con quién tratan.
  const equipoVa = equipoDelEvento(min, ev);
  const EquipoTecnico = () =>
    equipoVa.length ? (
      <section className="doc-equipo">
        <h2>
          {t('docEquipoTecnico')} · {equipoVa.length}
        </h2>
        <ul>
          {equipoVa.map((m) => (
            <li key={m.id}>
              <strong>{m.nombre || '—'}</strong>
              {m.funcion && <span> · {m.funcion}</span>}
              {m.telefono && <span className="muted"> · {m.telefono}</span>}
              {/* Lo que necesita en su puesto (D-115), para que se sepa que la mesa es para sala y no para el escenario. */}
              {necesidadesPuesto(m, ev).length > 0 && (
                <span className="doc-puesto">
                  {' '}
                  · {t('puestoNecesita')}:{' '}
                  {necesidadesPuesto(m, ev)
                    .map((x) => `${x.cantidad} ${tx(NECESIDADES[x.tipo].nombre, lang)}`)
                    .join(', ')}
                </span>
              )}
            </li>
          ))}
        </ul>
      </section>
    ) : null;
  const equipaje = equipajeDelEvento(min, ev);
  const hayLogistica = !!log.viaja || !!log.comidas?.porDia || !!log.comidas?.restricciones || !!log.greenRoom?.requerido || !!ev.hospitalidad.trim();
  const viaje = pedidosExtra(min, ev, 'viaje');
  const clausulas = clausulasDelEvento(min, ev).activas;
  const hayBase = filas.some((f) => f.base);
  const hayNotas = filas.some((f) => f.notas);
  const hayQuienPone = filas.some((f) => f.quienPone);
  // Lo que pone el ministerio no se describe (D-064): alternativas solo si el lugar pone ese equipo; salidas solo si pone la consola.
  const hayAlternativas = filas.some((f) => f.loPoneLugar && f.alternativas?.length);
  const consolaLugar = ev.quienPone.consola === 'lugar';
  const h = ev.horarios;
  const horarios = (
    [
      [t('llegada'), h.llegada],
      [t('montaje'), h.montaje],
      [t('prueba'), h.prueba],
      [t('participacion'), h.participacion],
    ] as [string, string][]
  ).filter(([, v]) => v.trim());
  const fechaVer = ultima ? new Date(ultima.fecha).toLocaleDateString(es ? 'es-MX' : 'en-US', { day: 'numeric', month: 'short', year: 'numeric' }) : '';
  const estado = ultima && cambios ? t('docBorradorCambios', { n: String(ultima.numero), f: fechaVer }) : ultima ? t('docVersion', { n: String(ultima.numero), f: fechaVer }) : t('docBorrador');
  const contacto = [ev.contactoDia, min.contacto].map((x) => x.trim()).filter(Boolean);
  const n = (x: number) => x.toLocaleString(es ? 'es-MX' : 'en-US');
  const cuando = [fechasEvento(ev, lang), ev.lugar].filter(Boolean).join(' · ');
  /** Al imprimir, una tabla o lista corta no se parte entre dos páginas; una larga sí, entre renglones (D-140). */
  const junta = (renglones: number) => (renglones <= 12 ? ' junta' : '');

  /** Encabezado común: quién, para qué evento, qué versión y a quién llamar. */
  const Encabezado = ({ para }: { para: string }) => (
    <header className="doc-head">
      <div className="doc-head-izq">
        {/* El logo del ministerio (D-116). */}
        {min.marca?.logo && <img className="doc-logo" src={min.marca.logo} alt={min.nombre} />}
        <div className="stack-xs">
          <span className="doc-para">{para}</span>
          <h1>{min.nombre}</h1>
          <span className="doc-evento">{ev.nombre || t('eventoSinNombre')}</span>
          {cuando && <span>{cuando}</span>}
          {ev.lugar.trim() && (
            <a className="small no-print" href={urlSegura(ev.lugarMapsUrl) ?? linkMaps(ev.lugar)} target="_blank" rel="noreferrer">
              {t('verMaps')}
            </a>
          )}
        </div>
      </div>
      <div className="doc-sello">
        <span className={'doc-estado' + (ultima && !cambios ? ' ok' : '')}>{estado}</span>
        {contacto.length > 0 && (
          <span className="doc-contacto">
            <strong>{t('docContacto')}</strong>
            {contacto
              .flatMap((c) => c.split(/\s·\s/))
              .map((c, i) => (
                <span key={i}>{c}</span>
              ))}
          </span>
        )}
      </div>
    </header>
  );

  return (
    <article className="doc" style={estiloMarca(min)}>
      {/* ---------- Hoja 1: para quien organiza ---------- */}
      <section className="hoja doc-sec-anfitrion">
        <Encabezado para={t('docParaAnfitrion')} />

        <div className="doc-bloque destacado">
          <h2>{t('docNecesitamos')}</h2>
          {pedidos.length ? (
            <ul className="doc-pedidos">
              {pedidos.map((p, i) => (
                <li key={i}>
                  <strong>{p.cantidad}</strong>
                  <span>{p.nombre}</span>
                </li>
              ))}
            </ul>
          ) : (
            <p>{t('docNoPedimosEquipo')}</p>
          )}
          {esc && (
            <p className="doc-espacio">
              <strong>{t('docEspacio')}</strong> {esc.real ? t('docEscenarioReal', { a: n(esc.ancho), f: n(esc.fondo) }) : t('docEscenarioMin', { a: n(esc.ancho), f: n(esc.fondo) })}
              {esc.real && minimo ? ` ${t('docEscenarioMinRef', { a: n(minimo.ancho), f: n(minimo.fondo) })}` : ''}
            </p>
          )}
        </div>

        {van.length > 0 && (
          <section className={junta(van.length)}>
            <h2>
              {t('docPorPersona')} · {van.length}
            </h2>
            <div className="table-wrap">
              <table className="tabla rayada por-persona">
                <thead>
                  <tr>
                    <th>{es ? 'Quién' : 'Who'}</th>
                    <th>{t('docQueHace')}</th>
                    <th>{t('docNecesitaLugar')}</th>
                    <th>{t('docLlevaPropio')}</th>
                  </tr>
                </thead>
                <tbody>
                  {fichas.map((f, i) => (
                    <tr key={i}>
                      <td>
                        <strong>{f.nombre}</strong>
                        {f.rol && <span className="doc-rol">{f.rol}</span>}
                      </td>
                      <td>{f.hace}</td>
                      <td>{f.necesita.join(', ') || '—'}</td>
                      <td>{f.lleva.join(', ') || '—'}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
        <EquipoTecnico />
        {trae.length > 0 && (
          <section className={junta(trae.length)}>
            <h2>{t('docLlevamos')}</h2>
            <ul>
              {trae.map((x, i) => (
                <li key={i}>{x}</li>
              ))}
            </ul>
          </section>
        )}

        {horarios.length > 0 && (
          <div className="doc-grid junta">
            {horarios.length > 0 && (
              <section>
                <h2>{t('docHorarios')}</h2>
                <table className="tabla">
                  <tbody>
                    {horarios.map(([k, v]) => (
                      <tr key={k}>
                        <td>{k}</td>
                        <td className="num">{v}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </section>
            )}
          </div>
        )}

        {/* Viaje, hospedaje y alimentos (D-088), como la carta al organizador de Live Planner. */}
        {hayLogistica && (
          <section className="doc-logistica">
            <h2>{t('docLogistica')}</h2>
            <ul>
              {log.viaja && (
                <li>
                  <strong>{t('docComitiva')}:</strong> {t('docPersonas', { n: String(comi.length) })} · {comi.map((c) => `${c.nombre}${c.rol ? ` (${c.rol})` : ''}`).join(', ')}
                </li>
              )}
              {log.viaja && log.hospedaje?.cubre && (
                <li>
                  <strong>{t('hospedajeT')}:</strong>{' '}
                  {[
                    t(log.hospedaje.cubre === 'organizador' ? 'cubreOrganizador' : 'cubreNosotros'),
                    log.hospedaje.cubre === 'organizador' && log.hospedaje.cuartos ? t('docCuartos', { n: String(log.hospedaje.cuartos) }) : '',
                    log.hospedaje.cubre === 'organizador' ? log.hospedaje.acomodo : '',
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </li>
              )}
              {log.viaja && log.aereo?.cubre && (
                <li>
                  <strong>{t('aereoT')}:</strong>{' '}
                  {[
                    t(log.aereo.cubre === 'organizador' ? 'cubreOrganizador' : 'cubreNosotros'),
                    log.aereo.cubre === 'organizador' ? t('docBoletos', { n: String(log.aereo.boletos ?? comi.length) }) : '',
                    log.aereo.notas,
                  ]
                    .filter(Boolean)
                    .join(' · ')}
                </li>
              )}
              {log.viaja && (log.terrestre?.aeropuerto || log.terrestre?.alLugar || log.terrestre?.notas) && (
                <li>
                  <strong>{t('terrestreT')}:</strong>{' '}
                  {[log.terrestre?.aeropuerto && t('trasladoAeropuerto'), log.terrestre?.alLugar && t('trasladoLugar'), log.terrestre?.notas].filter(Boolean).join(' · ')}
                </li>
              )}
              {(log.comidas?.porDia || log.comidas?.restricciones) && (
                <li>
                  <strong>{t('comidasT')}:</strong> {[log.comidas.porDia ? t('docComidas', { n: String(log.comidas.porDia) }) : '', log.comidas.restricciones].filter(Boolean).join(' · ')}
                </li>
              )}
              {log.greenRoom?.requerido && (
                <li>
                  <strong>{t('greenRoomT')}:</strong> {[t('greenRoomSi'), log.greenRoom.notas].filter(Boolean).join(' · ')}
                </li>
              )}
              {ev.hospitalidad.trim() && (
                <li>
                  <strong>{t('hospitalidad')}:</strong> {ev.hospitalidad}
                </li>
              )}
              {log.viaja && log.contacto && (
                <li>
                  <strong>{t('docContactoLog')}:</strong> {log.contacto}
                </li>
              )}
            </ul>
            {log.viaja && log.aereo?.cubre === 'organizador' && (
              <>
                <p className="destacado-linea">
                  <strong>{t('docEquipajeClausula')}</strong>
                </p>
                {equipaje.length > 0 && (
                  <div className={junta(equipaje.length)}>
                    <h3>{t('docEquipaje')}</h3>
                    <div className="table-wrap">
                      <table className="tabla rayada">
                        <thead>
                          <tr>
                            <th>{es ? 'Quién' : 'Who'}</th>
                            <th>{t('documentadas')}</th>
                            <th>{t('deMano')}</th>
                            <th>{t('instrumentosDoc')}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {equipaje.map((x) => (
                            <tr key={x.nombre}>
                              <td>{x.nombre}</td>
                              <td className="num">{x.documentadas || '—'}</td>
                              <td className="num">{x.mano || '—'}</td>
                              <td>{x.instrumentos}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </>
            )}
          </section>
        )}

        {viaje.length > 0 && (
          <section className={junta(viaje.length)}>
            <h2>{t('docViaje')}</h2>
            <table className="tabla">
              <tbody>
                {viaje.map(({ quien, p }) => (
                  <tr key={p.id}>
                    <td>{quien ?? '—'}</td>
                    <td>
                      {p.descripcion}
                      {p.noNegociable ? <strong>{es ? ' · no negociable' : ' · non-negotiable'}</strong> : null}
                    </td>
                    <td className="num">{p.cantidad}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}

        {clausulas.length > 0 && (
          <section className="stack-sm">
            <h2>{t('docCondiciones')}</h2>
            {clausulas.map((c) => {
              const r = renglonesCondicion(min, ev, c.texto, lang);
              return r.length ? (
                <div key={c.id} className="doc-condicion">
                  <strong>{c.titulo}</strong>
                  {r.length === 1 ? (
                    <p>{r[0]}</p>
                  ) : (
                    <ul>
                      {r.map((x, i) => (
                        <li key={i}>{x}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ) : null;
            })}
          </section>
        )}

        {ev.notas.trim() && (
          <section className="junta">
            <h2>{t('notas')}</h2>
            <p>{ev.notas}</p>
          </section>
        )}

        <p className="doc-alcance">
          {[min.descripcion, min.alcance, ev.palabra?.cantidad && ev.quienPone.consola === 'ministerio' ? t('palabraDoc', { n: String(ev.palabra.cantidad) }) : ''].filter(Boolean).join(' ')}
        </p>
        <footer className="doc-foot">
          <span>{[min.nombre, ev.nombre].filter(Boolean).join(' · ')}</span>
          <span>{estado}</span>
        </footer>
      </section>

      {/* ---------- Hoja 2: para quien opera el sonido ---------- */}
      <section className="hoja doc-sec-tecnica">
        <Encabezado para={t('docParaTecnico')} />
        <EquipoTecnico />

        <section className="doc-sec-plot">
          <h2>
            {t('docPlano')} <span className="termino">(stage plot)</span>
          </h2>
          <div className="plot-stage doc-plot" style={{ aspectRatio: `${dims.W} / ${dims.H}` }}>
            <PlotView min={min} ev={ev} />
          </div>
          <p className="muted small">{t('docPlanoPie')}</p>
        </section>

        <section className="doc-sec-lista">
          <h2>
            {t('docCanales')} <span className="termino">(input list)</span> · {filas.length}
          </h2>
          {filas.length ? (
            <div className="table-wrap">
              <table className="tabla rayada canales">
                <thead>
                  <tr>
                    <th className="c-num">#</th>
                    <th className="c-canal">{t('canal')}</th>
                    <th className="c-quien">{es ? 'Quién' : 'Who'}</th>
                    <th>{t('preferido')}</th>
                    {hayAlternativas && <th className="c-alt">{es ? 'Alternativas' : 'Alternatives'}</th>}
                    <th className="c-48">48V</th>
                    {hayBase && <th className="c-base">{t('baseCanal')}</th>}
                    {hayQuienPone && <th className="c-pone">{t('docLoPone')}</th>}
                    {hayNotas && <th className="c-notas">{t('notas')}</th>}
                  </tr>
                </thead>
                <tbody>
                  {filas.map((f) => (
                    <tr key={f.numero}>
                      <td className="num">{f.numero}</td>
                      <td>{f.canal}</td>
                      <td>{f.persona}</td>
                      <td>{f.preferido}</td>
                      {hayAlternativas && <td>{f.loPoneLugar ? f.alternativas?.join(' · ') : ''}</td>}
                      <td>{f.phantom ? '48V' : '—'}</td>
                      {hayBase && <td>{f.base}</td>}
                      {hayQuienPone && <td className={f.quienPone === 'ministerio' ? 'nosotros' : undefined}>{f.quienPone ? t(f.quienPone === 'lugar' ? 'elLugar' : 'nosotros') : '—'}</td>}
                      {hayNotas && <td>{f.notas && <strong>{f.notas}</strong>}</td>}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <p className="muted">{t('docSinCanales')}</p>
          )}
        </section>

        {/* Output list completo (D-086): un renglón por salida física, como Live Planner. */}
        {salidas.filas.length > 0 && (
          <section className={'doc-sec-lista' + junta(salidas.filas.length)}>
            <h2>
              {t('docSalidas')} <span className="termino">(output list)</span> · {salidas.filas.length}
            </h2>
            <div className="table-wrap">
              <table className="tabla rayada salidas">
                <thead>
                  <tr>
                    <th className="c-num">#</th>
                    <th className="c-salida">{t('docSalida')}</th>
                    <th className="c-para">{es ? 'Para' : 'For'}</th>
                    <th>{es ? 'Qué necesita oír / notas' : 'What they need to hear / notes'}</th>
                  </tr>
                </thead>
                <tbody>
                  {salidas.filas.map((f) => (
                    <tr key={f.numero}>
                      <td className="num">{f.numero}</td>
                      <td>{f.salida}</td>
                      <td>{f.para}</td>
                      <td>{f.nota}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {salidas.reserva > 0 && <p className="small">{t('docReserva', { n: String(salidas.reserva) })}</p>}
          </section>
        )}
        {/* Con nuestra consola, si no se listan todas las salidas (D-095), nuestras mezclas se describen aparte. */}
        {!consolaLugar && !ev.avanzado?.salidasTodas && mezclas.some((m) => !(m.tipo === 'inear' && !m.propio) && !(m.tipo === 'piso' && ev.quienPone.pa === 'lugar')) && (
          <section className={'doc-sec-lista' + junta(mezclas.length)}>
            <h2>{t('docMezclasNuestras')}</h2>
            <div className="table-wrap">
              <table className="tabla rayada">
                <thead>
                  <tr>
                    <th>{es ? 'Para' : 'For'}</th>
                    <th>{es ? 'Cómo se escucha' : 'How they hear'}</th>
                    <th>{es ? 'Qué necesita oír' : 'What they need to hear'}</th>
                  </tr>
                </thead>
                <tbody>
                  {mezclas
                    .filter((m) => !(m.tipo === 'inear' && !m.propio) && !(m.tipo === 'piso' && ev.quienPone.pa === 'lugar'))
                    .map((m) => (
                      <tr key={m.numero}>
                        <td>{m.persona}</td>
                        <td>{m.tipo === 'inear' ? t('mon_inear_propio') : t('mon_piso')}</td>
                        <td>{m.contenido}</td>
                      </tr>
                    ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Backline que pone el lugar (D-084): lo que pidió cada quien en su ficha. */}
        {backline.some((b) => b.piezas.length) && (
          <section className="doc-backline">
            <h2>{t('docBackline')}</h2>
            {backline
              .filter((b) => b.piezas.length)
              .map((b) => (
                <div key={b.parteId} className="doc-backline-item">
                  <h3>
                    {b.instrumento} · {b.quien}
                  </h3>
                  <div className="table-wrap">
                    <table className="tabla rayada">
                      <tbody>
                        {b.piezas.map((p, k) => (
                          <tr key={k}>
                            <td className="num">{p.cantidad}</td>
                            <td>{p.nombre}</td>
                            <td className="muted">{p.detalle}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  {(b.marcas || b.condiciones || b.lleva.length > 0) && (
                    <ul className="small">
                      {b.marcas && (
                        <li>
                          <strong>{t('docPrefiere')}:</strong> {b.marcas}
                        </li>
                      )}
                      {b.condiciones && (
                        <li>
                          <strong>{t('blCondiciones')}:</strong> {b.condiciones}
                        </li>
                      )}
                      {b.lleva.length > 0 && (
                        <li>
                          <strong>{t('docLleva')}:</strong> {b.lleva.join(', ')}
                        </li>
                      )}
                    </ul>
                  )}
                </div>
              ))}
          </section>
        )}

        {(reqs.length > 0 || notasTec.length > 0 || consolaLugar || ev.quienPone.backline === 'lugar') && (
          <section className={junta(reqs.length + notasTec.length + 3)}>
            <h2>{t('docRequerimientos')}</h2>
            <ul>
              {reqs.map((r, i) => (
                <li key={`r${i}`}>{r}</li>
              ))}
              {consolaLugar && (ev.pro.consolaSeparadas || ev.pro.consolaUna) && (
                <li>
                  <strong>{es ? 'Consolas aceptables: ' : 'Acceptable consoles: '}</strong>
                  {[ev.pro.consolaSeparadas && t('consolaSeparadas'), ev.pro.consolaUna && t('consolaUna')].filter(Boolean).join(es ? ' o ' : ' or ')}
                </li>
              )}
              {consolaLugar && ev.pro.consolaModelos && (
                <li>
                  <strong>{es ? 'Modelos aceptables: ' : 'Acceptable models: '}</strong>
                  {ev.pro.consolaModelos}
                </li>
              )}
              {ev.quienPone.backline === 'lugar' && ev.pro.backline && <li>{ev.pro.backline}</li>}
              {notasTec.map((x, i) => (
                <li key={`n${i}`}>{x}</li>
              ))}
            </ul>
          </section>
        )}

        <footer className="doc-foot">
          <span>{[min.nombre, ev.nombre].filter(Boolean).join(' · ')}</span>
          <span>{estado}</span>
        </footer>
      </section>
    </article>
  );
}
