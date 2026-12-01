'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { buildPedidoWhatsappUrl, useCart, type DatosPedido, type MedioPago } from '@/lib/cart';
import { CLINICA } from '@/lib/clinica';
import { formatARS } from '@/lib/productos';
import { REVEAL_EASE } from '@/components/motion/Reveal';
import { ArrowLeftIcon, BagIcon, CheckIcon, CloseIcon, TrashIcon, WhatsAppIcon } from '@/components/Icons';
import { ProductoVisual } from './ProductoVisual';
import { QtyStepper } from './QtyStepper';

const PAGOS: MedioPago[] = ['Efectivo', 'Transferencia', 'Mercado Pago'];

const DATOS_INICIALES: DatosPedido = {
  nombre: '',
  telefono: '',
  entrega: 'retiro',
  direccion: '',
  pago: 'Efectivo',
  notas: '',
};

function Pill({ activo, onClick, children }: { activo: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <button
      type="button"
      aria-pressed={activo}
      onClick={onClick}
      className={`min-h-[40px] rounded-full border-2 border-navy px-4 text-sm font-bold transition-colors ${
        activo ? 'bg-navy text-cream' : 'bg-cream text-navy hover:bg-mint'
      }`}
    >
      {children}
    </button>
  );
}

const inputClase =
  'w-full rounded-2xl border-2 border-navy/15 bg-cream px-4 py-3 text-[15px] outline-none transition-colors placeholder:text-muted/70 focus:border-navy';

export function CartDrawer() {
  const { lineas, total, cantidadTotal, abierto, cerrar, cambiarCantidad, quitar, vaciar } = useCart();
  const reduced = useReducedMotion();
  const [paso, setPaso] = useState<'carrito' | 'datos'>('carrito');
  const [datos, setDatos] = useState<DatosPedido>(DATOS_INICIALES);
  const [error, setError] = useState('');
  const [confirmarVaciar, setConfirmarVaciar] = useState(false);
  const [enviando, setEnviando] = useState(false);
  /** Pedido registrado: se guarda el link de WhatsApp porque el carrito se vacía. */
  const [registrado, setRegistrado] = useState<{ codigo: string; total: number; whatsapp: string } | null>(null);
  const cerrarRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!abierto) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    cerrarRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setRegistrado(null);
        cerrar();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener('keydown', onKey);
    };
  }, [abierto, cerrar]);

  // Si se vacía el carrito, se vuelve al primer paso
  useEffect(() => {
    if (lineas.length === 0) setPaso('carrito');
  }, [lineas.length]);

  const set = <K extends keyof DatosPedido>(k: K, v: DatosPedido[K]) => setDatos((d) => ({ ...d, [k]: v }));
  const hayReceta = lineas.some((l) => l.producto.requiereReceta);

  const enviar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (enviando) return;
    if (!datos.nombre.trim()) return setError('Contanos tu nombre para preparar el pedido.');
    if (datos.entrega === 'envio' && !datos.direccion.trim()) return setError('Ingresá la dirección de envío.');
    setError('');
    setEnviando(true);
    try {
      const r = await fetch('/api/pedidos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ items: lineas.map((l) => ({ id: l.id, cantidad: l.cantidad })), datos }),
      });
      const d: { codigo?: string; total?: number; error?: string } = await r.json().catch(() => ({}));
      if (r.status === 404) {
        const codigoLocal = `PED-${Date.now().toString(36).toUpperCase().slice(-5)}`;
        setRegistrado({
          codigo: codigoLocal,
          total,
          whatsapp: buildPedidoWhatsappUrl(lineas, total, datos, codigoLocal),
        });
        vaciar();
        setDatos((prev) => ({ ...DATOS_INICIALES, nombre: prev.nombre, telefono: prev.telefono }));
        return;
      }
      if (!r.ok || !d.codigo) {
        setError(d.error ?? 'No pudimos registrar el pedido. Podés mandarlo directo por WhatsApp.');
        return;
      }
      setRegistrado({
        codigo: d.codigo,
        total: d.total ?? total,
        whatsapp: buildPedidoWhatsappUrl(lineas, d.total ?? total, datos, d.codigo),
      });
      vaciar();
      setDatos((prev) => ({ ...DATOS_INICIALES, nombre: prev.nombre, telefono: prev.telefono }));
    } catch {
      setError('Sin conexión. Podés mandar el pedido directo por WhatsApp.');
    } finally {
      setEnviando(false);
    }
  };

  const cerrarTodo = () => {
    setRegistrado(null);
    cerrar();
  };

  return (
    <AnimatePresence>
      {abierto && (
        <motion.div
          className="fixed inset-0 z-[60] bg-navy/40 backdrop-blur-[2px]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={cerrarTodo}
        >
          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="Carrito"
            onClick={(e) => e.stopPropagation()}
            initial={reduced ? { opacity: 0 } : { x: '100%' }}
            animate={reduced ? { opacity: 1 } : { x: 0 }}
            exit={reduced ? { opacity: 0 } : { x: '100%' }}
            transition={{ duration: 0.45, ease: REVEAL_EASE }}
            className="absolute inset-y-0 right-0 flex w-full max-w-[440px] flex-col bg-cream shadow-[-20px_0_60px_-30px_rgba(59,36,16,0.5)]"
          >
            <header className="flex items-center justify-between gap-3 border-b border-navy/10 px-5 py-4">
              <div className="flex items-center gap-2">
                {paso === 'datos' && !registrado && (
                  <button
                    type="button"
                    onClick={() => setPaso('carrito')}
                    aria-label="Volver al carrito"
                    className="grid h-9 w-9 place-items-center rounded-full hover:bg-peach"
                  >
                    <ArrowLeftIcon size={16} />
                  </button>
                )}
                <h2 className="font-display text-2xl font-extrabold">
                  {registrado ? 'Pedido enviado' : paso === 'carrito' ? 'Tu carrito' : 'Tus datos'}
                </h2>
                {cantidadTotal > 0 && (
                  <span className="grid h-6 min-w-6 place-items-center rounded-full bg-coral px-1.5 text-xs font-bold text-cream">
                    {cantidadTotal}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1">
                {paso === 'carrito' && lineas.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setConfirmarVaciar(true)}
                    className="rounded-full px-3 py-1.5 text-sm font-semibold text-muted hover:bg-peach hover:text-navy"
                  >
                    Vaciar
                  </button>
                )}
                <button
                  ref={cerrarRef}
                  type="button"
                  onClick={cerrarTodo}
                  aria-label="Cerrar carrito"
                  className="grid h-10 w-10 place-items-center rounded-full border-2 border-navy/15 hover:border-navy"
                >
                  <CloseIcon size={16} />
                </button>
              </div>
            </header>

            {/* Pasos */}
            <ol className={`flex gap-2 px-5 pt-4 text-xs font-bold ${registrado ? 'hidden' : ''}`} aria-label="Pasos del pedido">
              {['Productos', 'Datos y envío'].map((p, i) => {
                const activo = (i === 0 && paso === 'carrito') || (i === 1 && paso === 'datos');
                return (
                  <li
                    key={p}
                    aria-current={activo ? 'step' : undefined}
                    className={`flex-1 rounded-full px-3 py-1.5 text-center ${activo ? 'bg-navy text-cream' : 'bg-navy/5 text-muted'}`}
                  >
                    {i + 1}. {p}
                  </li>
                );
              })}
            </ol>

            {registrado ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                <span className="grid h-20 w-20 place-items-center rounded-full bg-navy text-cream">
                  <CheckIcon size={34} />
                </span>
                <p className="font-display text-3xl font-extrabold">¡Pedido recibido!</p>
                <p className="text-muted">
                  Tu número de pedido es <strong className="text-navy">#{registrado.codigo}</strong> por{' '}
                  <strong className="text-navy">{formatARS(registrado.total)}</strong>. Te escribimos para confirmar stock y coordinar.
                </p>
                <a
                  href={registrado.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full bg-[#25D366] font-bold"
                >
                  <WhatsAppIcon size={20} /> Avisar por WhatsApp
                </a>
                <button type="button" onClick={cerrarTodo} className="btn-navy-outline min-h-[48px] w-full font-bold">
                  Seguir mirando
                </button>
              </div>
            ) : lineas.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 px-8 text-center">
                <span className="grid h-20 w-20 place-items-center rounded-full bg-mint">
                  <BagIcon size={34} />
                </span>
                <p className="font-display text-2xl font-extrabold">Tu carrito está vacío</p>
                <p className="text-sm text-muted">Alimentos, farmacia, accesorios e higiene para tu mascota.</p>
                <Link href="/tienda" onClick={cerrar} className="btn-coral inline-flex min-h-[48px] items-center px-6 font-bold">
                  Ir a la tienda
                </Link>
              </div>
            ) : paso === 'carrito' ? (
              <>
                <ul className="flex-1 space-y-3 overflow-y-auto px-5 py-4">
                  {lineas.map((l) => (
                    <li key={l.id} className="flex gap-3 rounded-[22px] border-2 border-navy/10 p-3">
                      <ProductoVisual producto={l.producto} className="h-20 w-20 shrink-0 rounded-2xl" />
                      <div className="flex min-w-0 flex-1 flex-col">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="truncate font-bold leading-tight">{l.producto.nombre}</p>
                            <p className="truncate text-xs text-muted">
                              {l.producto.marca} · {l.producto.presentacion}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => quitar(l.id)}
                            aria-label={`Quitar ${l.producto.nombre}`}
                            className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-muted hover:bg-peach hover:text-navy"
                          >
                            <TrashIcon size={15} />
                          </button>
                        </div>
                        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
                          <QtyStepper
                            chico
                            nombre={l.producto.nombre}
                            cantidad={l.cantidad}
                            onRestar={() => cambiarCantidad(l.id, -1)}
                            onSumar={() => cambiarCantidad(l.id, 1)}
                          />
                          <span className="font-bold tabular-nums">{formatARS(l.subtotal)}</span>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>

                <footer className="space-y-3 border-t border-navy/10 px-5 py-4">
                  {hayReceta && (
                    <p className="rounded-2xl bg-sky px-4 py-2.5 text-xs font-medium">
                      Hay productos con receta: traela al retirar o envianosla por WhatsApp.
                    </p>
                  )}
                  <div className="flex items-baseline justify-between">
                    <span className="text-muted">Total</span>
                    <span className="font-display text-3xl font-extrabold tabular-nums">{formatARS(total)}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setPaso('datos')}
                    className="btn-coral flex min-h-[52px] w-full items-center justify-center text-base font-bold"
                  >
                    Continuar
                  </button>
                </footer>
              </>
            ) : (
              <form onSubmit={enviar} className="flex flex-1 flex-col overflow-hidden" noValidate>
                <div className="flex-1 space-y-5 overflow-y-auto px-5 py-4">
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-bold">Nombre *</span>
                    <input
                      className={inputClase}
                      value={datos.nombre}
                      onChange={(e) => set('nombre', e.target.value)}
                      autoComplete="name"
                      placeholder="¿Cómo te llamás?"
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1.5 block text-sm font-bold">Teléfono</span>
                    <input
                      className={inputClase}
                      value={datos.telefono}
                      onChange={(e) => set('telefono', e.target.value)}
                      autoComplete="tel"
                      inputMode="tel"
                      placeholder="11 2345-6789"
                    />
                  </label>

                  <fieldset>
                    <legend className="mb-2 text-sm font-bold">Entrega</legend>
                    <div className="flex flex-wrap gap-2">
                      <Pill activo={datos.entrega === 'retiro'} onClick={() => set('entrega', 'retiro')}>
                        Retiro en la clínica
                      </Pill>
                      <Pill activo={datos.entrega === 'envio'} onClick={() => set('entrega', 'envio')}>
                        Envío a domicilio
                      </Pill>
                    </div>
                    <p className="mt-2 text-xs text-muted">
                      {datos.entrega === 'retiro'
                        ? `${CLINICA.direccion}, ${CLINICA.barrio} · te avisamos cuando esté listo.`
                        : 'Coordinamos el costo y horario de envío por WhatsApp.'}
                    </p>
                    {datos.entrega === 'envio' && (
                      <input
                        className={`${inputClase} mt-3`}
                        value={datos.direccion}
                        onChange={(e) => set('direccion', e.target.value)}
                        autoComplete="street-address"
                        placeholder="Calle, número, piso y barrio"
                        aria-label="Dirección de envío"
                      />
                    )}
                  </fieldset>

                  <fieldset>
                    <legend className="mb-2 text-sm font-bold">Forma de pago</legend>
                    <div className="flex flex-wrap gap-2">
                      {PAGOS.map((p) => (
                        <Pill key={p} activo={datos.pago === p} onClick={() => set('pago', p)}>
                          {p}
                        </Pill>
                      ))}
                    </div>
                  </fieldset>

                  <label className="block">
                    <span className="mb-1.5 block text-sm font-bold">Notas</span>
                    <textarea
                      className={`${inputClase} min-h-[84px] resize-y`}
                      value={datos.notas}
                      onChange={(e) => set('notas', e.target.value)}
                      placeholder="Ej: lo retira mi pareja, sabor preferido…"
                    />
                  </label>
                </div>

                <footer className="space-y-3 border-t border-navy/10 px-5 py-4">
                  {error && (
                    <div role="alert" className="space-y-2 rounded-2xl bg-peach px-4 py-3 text-sm font-semibold">
                      <p>{error}</p>
                      <a
                        href={buildPedidoWhatsappUrl(lineas, total, datos)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 underline underline-offset-4"
                      >
                        <WhatsAppIcon size={16} /> Enviar por WhatsApp
                      </a>
                    </div>
                  )}
                  <div className="flex items-baseline justify-between">
                    <span className="text-muted">Total</span>
                    <span className="font-display text-3xl font-extrabold tabular-nums">{formatARS(total)}</span>
                  </div>
                  <button
                    type="submit"
                    disabled={enviando}
                    aria-busy={enviando}
                    className="btn-coral flex min-h-[52px] w-full items-center justify-center gap-2 text-base font-bold disabled:opacity-60"
                  >
                    <CheckIcon size={18} /> {enviando ? 'Enviando…' : 'Confirmar pedido'}
                  </button>
                  <p className="text-center text-xs text-muted">Pagás al retirar o cuando coordinamos el envío.</p>
                </footer>
              </form>
            )}

            {/* Confirmación de vaciar */}
            <AnimatePresence>
              {confirmarVaciar && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="absolute inset-0 grid place-items-center bg-navy/50 p-6"
                  onClick={() => setConfirmarVaciar(false)}
                >
                  <div
                    role="alertdialog"
                    aria-label="Vaciar carrito"
                    onClick={(e) => e.stopPropagation()}
                    className="w-full max-w-xs rounded-[24px] bg-cream p-6 text-center"
                  >
                    <p className="font-display text-xl font-extrabold">¿Vaciar el carrito?</p>
                    <p className="mt-1 text-sm text-muted">Se quitan todos los productos.</p>
                    <div className="mt-5 flex gap-2">
                      <button
                        type="button"
                        onClick={() => setConfirmarVaciar(false)}
                        className="btn-navy-outline min-h-[44px] flex-1 text-sm font-bold"
                      >
                        Cancelar
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          vaciar();
                          setConfirmarVaciar(false);
                        }}
                        className="btn-coral min-h-[44px] flex-1 text-sm font-bold"
                      >
                        Vaciar
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
