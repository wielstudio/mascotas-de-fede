'use client';

import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CLINICA, buildWhatsappUrl } from '@/lib/clinica';
import { formatARS } from '@/lib/productos';
import { ahoraEnClinica, formatearFecha, franjaDelDia } from '@/lib/tiempo';
import {
  ESPECIES_MASCOTA,
  SERVICIOS_TURNO,
  estaLibre,
  getServicioTurno,
  horariosDelDia,
  proximosDias,
  validarTurno,
  type Ocupado,
  type SolicitudTurno,
} from '@/lib/turnos';
import { REVEAL_EASE } from '@/components/motion/Reveal';
import { ArrowLeftIcon, CalendarIcon, CheckIcon, WhatsAppIcon } from '@/components/Icons';

type Paso = 0 | 1 | 2 | 3;
const PASOS = ['Servicio', 'Día y hora', 'Tus datos', 'Confirmar'];
const FONDOS = { mint: 'bg-mint', peach: 'bg-peach', sky: 'bg-sky' } as const;

const inputClase =
  'w-full rounded-2xl border-2 border-navy/15 bg-cream px-4 py-3 text-[15px] outline-none transition-colors placeholder:text-muted/70 focus:border-navy';

function mensajeWhatsapp(s: SolicitudTurno, codigo?: string) {
  const servicio = getServicioTurno(s.servicioId)!;
  return [
    `¡Hola ${CLINICA.nombre}! Quiero ${codigo ? 'confirmar' : 'pedir'} este turno${codigo ? ` (#${codigo})` : ''}:`,
    `• Servicio: ${servicio.nombre}`,
    `• Día: ${formatearFecha(s.fecha)} a las ${s.hora} hs`,
    `• Mascota: ${s.mascota.trim()} (${s.especie})`,
    `• Mi nombre: ${s.nombre.trim()} · Tel. ${s.telefono.trim()}`,
    s.notas.trim() ? `• Notas: ${s.notas.trim()}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}

export function Agenda({ servicioInicial }: { servicioInicial?: string }) {
  const reduced = useReducedMotion();
  const searchParams = useSearchParams();
  const servParam = searchParams.get('servicio') ?? undefined;
  const inicial = servicioInicial ?? servParam;
  const [paso, setPaso] = useState<Paso>(getServicioTurno(inicial) ? 1 : 0);

  useEffect(() => {
    const valid = getServicioTurno(servParam);
    if (valid) {
      setS((p) => ({ ...p, servicioId: valid.id }));
      setPaso(1);
    }
  }, [servParam]);
  const [ahora, setAhora] = useState<ReturnType<typeof ahoraEnClinica> | null>(null);
  const [ocupados, setOcupados] = useState<Ocupado[]>([]);
  const [enviando, setEnviando] = useState(false);
  const [recarga, setRecarga] = useState(0);
  const [error, setError] = useState('');
  const [confirmado, setConfirmado] = useState<{ codigo?: string } | null>(null);
  const [s, setS] = useState<SolicitudTurno>({
    servicioId: getServicioTurno(servicioInicial)?.id ?? '',
    fecha: '',
    hora: '',
    nombre: '',
    telefono: '',
    email: '',
    mascota: '',
    especie: 'Perro',
    notas: '',
  });

  // "Hoy" se calcula en el cliente para que el server y el navegador no difieran.
  useEffect(() => setAhora(ahoraEnClinica()), []);

  const servicio = getServicioTurno(s.servicioId);
  const dias = useMemo(() => (ahora ? proximosDias(ahora) : []), [ahora]);

  // Primer día con horarios disponibles, preseleccionado al entrar al paso 2.
  useEffect(() => {
    if (!ahora || !servicio || s.fecha) return;
    const primero = dias.find((d) => horariosDelDia(d, servicio.duracion, ahora).length > 0);
    if (primero) setS((p) => ({ ...p, fecha: primero }));
  }, [ahora, servicio, dias, s.fecha]);

  const horarios = useMemo(() => {
    if (!ahora || !servicio || !s.fecha) return [];
    return horariosDelDia(s.fecha, servicio.duracion, ahora).map((h) => ({
      hora: h,
      libre: estaLibre(h, servicio.duracion, ocupados),
    }));
  }, [ahora, servicio, s.fecha, ocupados]);

  const set = <K extends keyof SolicitudTurno>(k: K, v: SolicitudTurno[K]) => {
    setError('');
    setS((p) => ({ ...p, [k]: v }));
  };

  const irA = (p: Paso) => {
    setError('');
    setPaso(p);
    document.getElementById('agenda')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
  };

  const validarDatos = () => {
    const e = validarTurno(s, ahora ?? undefined);
    if (e) {
      setError(e);
      return false;
    }
    return true;
  };

  // Horarios ya tomados del día elegido (se consulta a la API).
  useEffect(() => {
    if (!s.fecha) return;
    const ctrl = new AbortController();
    setOcupados([]);
    fetch(`/api/turnos/disponibilidad?fecha=${s.fecha}`, { signal: ctrl.signal, cache: 'no-store' })
      .then((r) => (r.ok ? r.json() : { ocupados: [] }))
      .then((d: { ocupados?: Ocupado[] }) => setOcupados(d.ocupados ?? []))
      .catch(() => undefined);
    return () => ctrl.abort();
  }, [s.fecha, recarga]);

  // Si el horario elegido quedó ocupado, se deselecciona.
  useEffect(() => {
    if (s.hora && servicio && !estaLibre(s.hora, servicio.duracion, ocupados)) setS((p) => ({ ...p, hora: '' }));
  }, [ocupados, s.hora, servicio]);

  const confirmar = async () => {
    if (!validarDatos() || enviando) return;
    setEnviando(true);
    try {
      const r = await fetch('/api/turnos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(s),
      });
      const d: { codigo?: string; error?: string; ocupado?: boolean } = await r.json().catch(() => ({}));
      if (r.status === 404) {
        const codigoLocal = `TUR-${Date.now().toString(36).toUpperCase().slice(-5)}`;
        setConfirmado({ codigo: codigoLocal });
        return;
      }
      if (r.ok && d.codigo) {
        setConfirmado({ codigo: d.codigo });
        return;
      }
      if (d.ocupado) {
        setRecarga((n) => n + 1);
        setS((p) => ({ ...p, hora: '' }));
        setPaso(1);
      }
      setError(d.error ?? 'No pudimos guardar el turno. Probá de nuevo o pedilo por WhatsApp.');
    } catch {
      setError('Sin conexión. Probá de nuevo o pedí el turno por WhatsApp.');
    } finally {
      setEnviando(false);
    }
  };

  const reiniciar = () => {
    setConfirmado(null);
    setS((p) => ({ ...p, servicioId: '', fecha: '', hora: '', notas: '' }));
    irA(0);
  };

  const anim = {
    initial: reduced ? { opacity: 0 } : { opacity: 0, x: 24 },
    animate: reduced ? { opacity: 1 } : { opacity: 1, x: 0 },
    exit: reduced ? { opacity: 0 } : { opacity: 0, x: -24 },
    transition: { duration: 0.35, ease: REVEAL_EASE },
  };

  if (confirmado) {
    return (
      <div id="agenda" className="rounded-[36px] bg-mint p-8 text-center sm:p-14">
        <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-navy text-cream">
          <CheckIcon size={36} />
        </span>
        <h2 className="font-display mt-6 text-[clamp(2rem,4vw,3rem)] font-extrabold">¡Listo, {s.nombre.split(' ')[0]}!</h2>
        <p className="mx-auto mt-3 max-w-[48ch] text-muted">
          Te esperamos con {s.mascota} el <strong className="text-navy">{formatearFecha(s.fecha)}</strong> a las{' '}
          <strong className="text-navy">{s.hora} hs</strong> para {servicio?.nombre.toLowerCase()}.
          {confirmado.codigo && <> Tu código de turno es <strong className="text-navy">#{confirmado.codigo}</strong>.</>}
        </p>
        <p className="mt-2 text-sm text-muted">
          {CLINICA.direccion}, {CLINICA.barrio}
        </p>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <a
            href={buildWhatsappUrl(mensajeWhatsapp(s, confirmado.codigo))}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 font-bold"
          >
            <WhatsAppIcon size={20} /> Avisar por WhatsApp
          </a>
          <button type="button" onClick={reiniciar} className="btn-navy-outline min-h-[52px] px-7 font-bold">
            Sacar otro turno
          </button>
        </div>
      </div>
    );
  }

  return (
    <div id="agenda" className="scroll-mt-28">
      {/* Indicador de pasos */}
      <ol className="grid grid-cols-4 gap-2" aria-label="Pasos para sacar turno">
        {PASOS.map((nombre, i) => {
          const estado = i < paso ? 'hecho' : i === paso ? 'actual' : 'pendiente';
          return (
            <li key={nombre} aria-current={estado === 'actual' ? 'step' : undefined}>
              <button
                type="button"
                disabled={i > paso}
                onClick={() => i < paso && irA(i as Paso)}
                className="flex w-full flex-col gap-2 text-left disabled:cursor-default"
              >
                <span
                  className={`h-2 rounded-full transition-colors duration-300 ${
                    estado === 'pendiente' ? 'bg-navy/10' : estado === 'actual' ? 'bg-coral' : 'bg-navy'
                  }`}
                />
                <span className={`text-xs font-bold sm:text-sm ${estado === 'pendiente' ? 'text-muted' : 'text-navy'}`}>
                  <span className="hidden sm:inline">{i + 1}. </span>
                  {nombre}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <AnimatePresence mode="wait" initial={false}>
            {paso === 0 && (
              <motion.div key="p0" {...anim}>
                <h2 className="font-display text-3xl font-extrabold">¿Qué necesita tu mascota?</h2>
                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {SERVICIOS_TURNO.map((sv) => {
                    const activo = sv.id === s.servicioId;
                    return (
                      <button
                        key={sv.id}
                        type="button"
                        aria-pressed={activo}
                        onClick={() => {
                          setS((p) => ({ ...p, servicioId: sv.id, fecha: '', hora: '' }));
                          irA(1);
                        }}
                        className={`group flex flex-col rounded-[24px] border-2 p-5 text-left transition-all duration-200 hover:-translate-y-0.5 ${
                          activo ? 'border-navy' : 'border-transparent'
                        } ${FONDOS[sv.color]}`}
                      >
                        <span className="font-display text-xl font-extrabold">{sv.nombre}</span>
                        <span className="mt-1 text-sm text-navy/75">{sv.descripcion}</span>
                        <span className="mt-4 flex items-center justify-between text-sm font-bold">
                          <span>
                            {sv.duracion} min · {sv.precioDesde ? `desde ${formatARS(sv.precioDesde)}` : 'a cotizar'}
                          </span>
                          <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">
                            →
                          </span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {paso === 1 && servicio && (
              <motion.div key="p1" {...anim}>
                <h2 className="font-display text-3xl font-extrabold">Elegí día y horario</h2>
                <p className="mt-2 text-muted">
                  {servicio.nombre} · {servicio.duracion} minutos
                </p>

                {!ahora ? (
                  <div className="mt-6 h-40 animate-pulse rounded-[24px] bg-navy/5" />
                ) : (
                  <>
                    <div className="no-scrollbar -mx-5 mt-6 flex gap-2 overflow-x-auto px-5 pb-2 md:mx-0 md:px-0" role="group" aria-label="Día">
                      {dias.map((d) => {
                        const cerrado = !franjaDelDia(d);
                        const sinHorarios = horariosDelDia(d, servicio.duracion, ahora).length === 0;
                        const activo = d === s.fecha;
                        return (
                          <button
                            key={d}
                            type="button"
                            disabled={sinHorarios}
                            aria-pressed={activo}
                            aria-label={`${formatearFecha(d)}${cerrado ? ', cerrado' : sinHorarios ? ', sin horarios' : ''}`}
                            onClick={() => {
                              set('fecha', d);
                              set('hora', '');
                            }}
                            className={`flex w-[68px] shrink-0 flex-col items-center rounded-[20px] border-2 py-3 transition-colors disabled:cursor-not-allowed disabled:opacity-35 ${
                              activo ? 'border-navy bg-navy text-cream' : 'border-navy/15 hover:border-navy'
                            }`}
                          >
                            <span className="text-[11px] font-bold uppercase">
                              {d === ahora.fecha ? 'Hoy' : formatearFecha(d, { weekday: 'short' }).replace('.', '')}
                            </span>
                            <span className="font-display text-2xl font-extrabold">{Number(d.slice(8))}</span>
                            <span className="text-[11px]">{formatearFecha(d, { month: 'short' }).replace('.', '')}</span>
                          </button>
                        );
                      })}
                    </div>

                    {s.fecha && (
                      <div className="mt-6">
                        <p className="text-sm font-bold first-letter:uppercase">{formatearFecha(s.fecha)}</p>
                        <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5 md:grid-cols-6" role="group" aria-label="Horario">
                          {horarios.map(({ hora, libre }) => (
                            <button
                              key={hora}
                              type="button"
                              disabled={!libre}
                              aria-pressed={s.hora === hora}
                              onClick={() => set('hora', hora)}
                              className={`min-h-[44px] rounded-full border-2 text-sm font-bold tabular-nums transition-colors disabled:cursor-not-allowed disabled:border-transparent disabled:bg-navy/5 disabled:text-muted/60 disabled:line-through ${
                                s.hora === hora ? 'border-coral bg-coral text-cream' : 'border-navy/15 hover:border-navy'
                              }`}
                            >
                              {hora}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </>
                )}

                {error && (
                  <p role="alert" className="mt-6 rounded-2xl bg-peach px-4 py-3 text-sm font-semibold">
                    {error}
                  </p>
                )}

                <div className="mt-8 flex gap-3">
                  <button type="button" onClick={() => irA(0)} className="btn-navy-outline inline-flex min-h-[50px] items-center gap-1 px-5 font-bold">
                    <ArrowLeftIcon size={16} /> Servicio
                  </button>
                  <button
                    type="button"
                    disabled={!s.hora}
                    onClick={() => irA(2)}
                    className="btn-coral min-h-[50px] flex-1 px-6 font-bold disabled:cursor-not-allowed disabled:opacity-40 sm:flex-none"
                  >
                    Continuar
                  </button>
                </div>
              </motion.div>
            )}

            {paso === 2 && (
              <motion.form
                key="p2"
                {...anim}
                noValidate
                onSubmit={(e) => {
                  e.preventDefault();
                  if (validarDatos()) irA(3);
                }}
              >
                <h2 className="font-display text-3xl font-extrabold">Contanos de ustedes</h2>
                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-bold">Tu nombre *</span>
                    <input className={inputClase} value={s.nombre} onChange={(e) => set('nombre', e.target.value)} autoComplete="name" />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-bold">Teléfono / WhatsApp *</span>
                    <input
                      className={inputClase}
                      value={s.telefono}
                      onChange={(e) => set('telefono', e.target.value)}
                      autoComplete="tel"
                      inputMode="tel"
                      placeholder="11 2345-6789"
                    />
                  </label>
                  <label className="block sm:col-span-2">
                    <span className="mb-1.5 block text-sm font-bold">Email (opcional)</span>
                    <input
                      className={inputClase}
                      type="email"
                      value={s.email}
                      onChange={(e) => set('email', e.target.value)}
                      autoComplete="email"
                      placeholder="tu@email.com"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-bold">Nombre de tu mascota *</span>
                    <input className={inputClase} value={s.mascota} onChange={(e) => set('mascota', e.target.value)} />
                  </label>
                  <fieldset>
                    <legend className="mb-1.5 text-sm font-bold">Especie *</legend>
                    <div className="flex gap-2">
                      {ESPECIES_MASCOTA.map((e) => (
                        <button
                          key={e}
                          type="button"
                          aria-pressed={s.especie === e}
                          onClick={() => set('especie', e)}
                          className={`min-h-[50px] flex-1 rounded-full border-2 border-navy text-sm font-bold transition-colors ${
                            s.especie === e ? 'bg-navy text-cream' : 'hover:bg-mint'
                          }`}
                        >
                          {e}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                  <label className="block sm:col-span-2">
                    <span className="mb-1.5 block text-sm font-bold">¿Algo que debamos saber?</span>
                    <textarea
                      className={`${inputClase} min-h-[96px] resize-y`}
                      value={s.notas}
                      onChange={(e) => set('notas', e.target.value)}
                      placeholder="Síntomas, edad, si es la primera vez que viene…"
                    />
                  </label>
                </div>

                {error && (
                  <p role="alert" className="mt-4 rounded-2xl bg-peach px-4 py-3 text-sm font-semibold">
                    {error}
                  </p>
                )}

                <div className="mt-8 flex gap-3">
                  <button type="button" onClick={() => irA(1)} className="btn-navy-outline inline-flex min-h-[50px] items-center gap-1 px-5 font-bold">
                    <ArrowLeftIcon size={16} /> Horario
                  </button>
                  <button type="submit" className="btn-coral min-h-[50px] flex-1 px-6 font-bold sm:flex-none">
                    Revisar turno
                  </button>
                </div>
              </motion.form>
            )}

            {paso === 3 && servicio && (
              <motion.div key="p3" {...anim}>
                <h2 className="font-display text-3xl font-extrabold">¿Está todo bien?</h2>
                <dl className="mt-6 divide-y divide-navy/10 rounded-[24px] border-2 border-navy/10">
                  {[
                    ['Servicio', `${servicio.nombre} (${servicio.duracion} min)`, 0],
                    ['Día', `${formatearFecha(s.fecha)} · ${s.hora} hs`, 1],
                    ['Mascota', `${s.mascota} (${s.especie})`, 2],
                    ['Contacto', `${s.nombre} · ${s.telefono}${s.email ? ` · ${s.email}` : ''}`, 2],
                    ...(s.notas.trim() ? [['Notas', s.notas, 2] as const] : []),
                  ].map(([k, v, destino]) => (
                    <div key={k as string} className="flex items-start justify-between gap-4 px-5 py-4">
                      <div>
                        <dt className="text-xs font-bold uppercase tracking-wider text-muted">{k}</dt>
                        <dd className="mt-0.5 font-semibold first-letter:uppercase">{v}</dd>
                      </div>
                      <button
                        type="button"
                        onClick={() => irA(destino as Paso)}
                        className="shrink-0 text-sm font-bold text-coral underline-offset-4 hover:underline"
                      >
                        Cambiar
                      </button>
                    </div>
                  ))}
                </dl>

                {error && (
                  <p role="alert" className="mt-4 rounded-2xl bg-peach px-4 py-3 text-sm font-semibold">
                    {error}
                  </p>
                )}

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <button type="button" onClick={() => irA(2)} className="btn-navy-outline inline-flex min-h-[52px] items-center justify-center gap-1 px-5 font-bold">
                    <ArrowLeftIcon size={16} /> Datos
                  </button>
                  <button
                    type="button"
                    onClick={confirmar}
                    disabled={enviando}
                    aria-busy={enviando}
                    className="btn-coral inline-flex min-h-[52px] flex-1 items-center justify-center gap-2 px-7 font-bold disabled:opacity-60 sm:flex-none"
                  >
                    <CheckIcon size={18} /> {enviando ? 'Reservando…' : 'Confirmar turno'}
                  </button>
                  {error && (
                    <a
                      href={buildWhatsappUrl(mensajeWhatsapp(s))}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[52px] items-center justify-center gap-2 rounded-full bg-[#25D366] px-6 font-bold"
                    >
                      <WhatsAppIcon size={18} /> Pedirlo por WhatsApp
                    </a>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Resumen lateral */}
        <aside className="lg:col-span-4">
          <div className="sticky top-28 rounded-[28px] bg-peach p-6">
            <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider">
              <CalendarIcon size={16} /> Tu turno
            </p>
            <dl className="mt-4 space-y-3 text-sm">
              <div>
                <dt className="text-muted">Servicio</dt>
                <dd className="font-bold">{servicio?.nombre ?? '—'}</dd>
              </div>
              <div>
                <dt className="text-muted">Día y hora</dt>
                <dd className="font-bold first-letter:uppercase">
                  {s.fecha ? `${formatearFecha(s.fecha)}${s.hora ? ` · ${s.hora} hs` : ''}` : '—'}
                </dd>
              </div>
              {servicio && (
                <div>
                  <dt className="text-muted">Valor orientativo</dt>
                  <dd className="font-bold">{servicio.precioDesde ? `desde ${formatARS(servicio.precioDesde)}` : 'Se cotiza en la consulta'}</dd>
                </div>
              )}
            </dl>
            <p className="mt-5 border-t border-navy/10 pt-4 text-xs leading-relaxed text-muted">
              Pagás en la clínica. Si no podés venir, avisanos por WhatsApp con un par de horas de anticipación.
            </p>
          </div>
        </aside>
      </div>
    </div>
  );
}
