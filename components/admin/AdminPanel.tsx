'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { DIAS } from '@/lib/clinica';
import { CATEGORIAS, formatARS, type CategoriaId, type Especie, type Producto } from '@/lib/productos';
import {
  getAdminSession,
  loadAdminState,
  loginAdmin,
  logoutAdmin,
  resetAdminState,
  saveAdminState,
  type AdminState,
} from '@/lib/adminStore';
import { PawIcon, PlusIcon, TrashIcon } from '@/components/Icons';

type TabId = 'productos' | 'turnos' | 'horarios' | 'faqs' | 'contacto';

const TABS: { id: TabId; label: string }[] = [
  { id: 'productos', label: 'Productos y precios' },
  { id: 'turnos', label: 'Turnos y servicios' },
  { id: 'horarios', label: 'Horarios' },
  { id: 'faqs', label: 'Preguntas frecuentes' },
  { id: 'contacto', label: 'Contacto y redes' },
];

const inputCls =
  'w-full rounded-2xl border-2 border-navy/15 bg-cream px-4 py-2.5 text-sm text-navy outline-none transition-colors placeholder:text-muted/60 focus:border-navy';

export function AdminPanel() {
  const [usuario, setUsuario] = useState<string | null>(null);
  const [loginUser, setLoginUser] = useState('fede');
  const [loginPass, setLoginPass] = useState('mascotas');
  const [tab, setTab] = useState<TabId>('productos');
  const [state, setState] = useState<AdminState | null>(null);
  const [guardado, setGuardado] = useState(false);
  const [filtroProd, setFiltroProd] = useState('');

  useEffect(() => {
    setUsuario(getAdminSession());
    setState(loadAdminState());
  }, []);

  const updateState = (updater: (prev: AdminState) => AdminState) => {
    setState((prev) => {
      if (!prev) return prev;
      const next = updater(prev);
      saveAdminState(next);
      setGuardado(true);
      window.setTimeout(() => setGuardado(false), 1800);
      return next;
    });
  };

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    loginAdmin(loginUser || 'Fede');
    setUsuario(loginUser || 'Fede');
  };

  const handleLogout = () => {
    logoutAdmin();
    setUsuario(null);
  };

  const exportarJson = () => {
    if (!state) return;
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'lasmascotasdefede-config.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!state) {
    return (
      <div className="mx-auto max-w-[1320px] px-5 py-16 md:px-10">
        <p className="text-sm text-muted">Cargando panel...</p>
      </div>
    );
  }

  if (!usuario) {
    return (
      <div className="mx-auto flex min-h-[70vh] max-w-md items-center px-5 py-16">
        <form
          onSubmit={handleLogin}
          className="w-full rounded-[32px] border-2 border-navy/10 bg-mint/40 p-8"
        >
          <div className="flex items-center gap-3">
            <span className="grid h-11 w-11 place-items-center rounded-full bg-navy text-cream">
              <PawIcon size={20} />
            </span>
            <div>
              <h1 className="font-display text-2xl font-extrabold text-navy">Panel de administración</h1>
              <p className="text-xs text-muted">Las Mascotas de Fede · Modo local</p>
            </div>
          </div>

          <div className="mt-6 space-y-4">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-muted">
                Usuario
              </label>
              <input
                type="text"
                value={loginUser}
                onChange={(e) => setLoginUser(e.target.value)}
                className={inputCls}
                required
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase tracking-wider text-muted">
                Contraseña
              </label>
              <input
                type="password"
                value={loginPass}
                onChange={(e) => setLoginPass(e.target.value)}
                className={inputCls}
                required
              />
            </div>
          </div>

          <button type="submit" className="btn-coral mt-6 w-full py-3 text-sm font-bold">
            Ingresar al panel
          </button>
          <p className="mt-4 text-center text-xs text-muted">
            Acceso demo precargado. Los cambios se guardan en este navegador.
          </p>
        </form>
      </div>
    );
  }

  const productosFiltrados = state.productos.filter((p) => {
    const q = filtroProd.trim().toLowerCase();
    if (!q) return true;
    return `${p.nombre} ${p.marca} ${p.categoria}`.toLowerCase().includes(q);
  });

  const agregarProducto = () => {
    const nuevo: Producto = {
      id: `prod-${Date.now().toString(36)}`,
      nombre: 'Nuevo producto',
      marca: 'Marca',
      categoria: 'alimentos',
      especie: 'ambos',
      presentacion: 'Presentación',
      descripcion: 'Descripción breve del producto.',
      precio: 10000,
    };
    updateState((prev) => ({ ...prev, productos: [nuevo, ...prev.productos] }));
  };

  return (
    <div className="mx-auto max-w-[1320px] px-5 py-10 md:px-10 md:py-14">
      {/* Cabecera */}
      <div className="flex flex-col justify-between gap-4 border-b border-navy/10 pb-6 sm:flex-row sm:items-center">
        <div>
          <span className="inline-block rounded-full bg-mint px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-navy">
            Administración · {usuario}
          </span>
          <h1 className="font-display mt-3 text-3xl font-extrabold text-navy sm:text-4xl">
            Gestión de la clínica y tienda
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {guardado && (
            <span className="rounded-full bg-mint px-3.5 py-1.5 text-xs font-bold text-navy">
              Guardado automáticamente
            </span>
          )}
          <button
            type="button"
            onClick={exportarJson}
            className="btn-navy-outline px-4 py-2 text-xs font-bold"
          >
            Exportar JSON
          </button>
          <button
            type="button"
            onClick={() => setState(resetAdminState())}
            className="rounded-full border border-navy/20 px-4 py-2 text-xs font-semibold text-muted hover:border-navy hover:text-navy"
          >
            Restablecer
          </button>
          <Link href="/" className="btn-coral px-4 py-2 text-xs font-bold">
            Ver sitio
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="rounded-full px-3 py-2 text-xs font-semibold text-muted hover:text-navy"
          >
            Salir
          </button>
        </div>
      </div>

      {/* Layout con sidebar */}
      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <nav aria-label="Secciones del panel" className="flex flex-row gap-2 overflow-x-auto pb-2 lg:flex-col lg:pb-0">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`shrink-0 rounded-2xl px-4 py-3 text-left text-sm font-bold transition-colors ${
                  tab === t.id
                    ? 'bg-navy text-cream'
                    : 'bg-peach/60 text-navy hover:bg-mint'
                }`}
              >
                {t.label}
              </button>
            ))}
          </nav>
        </aside>

        <div className="lg:col-span-9">
          {tab === 'productos' && (
            <div className="space-y-5">
              <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <input
                  type="search"
                  placeholder="Buscar producto o marca..."
                  value={filtroProd}
                  onChange={(e) => setFiltroProd(e.target.value)}
                  className={`${inputCls} sm:max-w-xs`}
                />
                <button
                  type="button"
                  onClick={agregarProducto}
                  className="btn-coral inline-flex items-center justify-center gap-2 px-5 py-2.5 text-sm font-bold"
                >
                  <PlusIcon size={16} /> Agregar producto
                </button>
              </div>

              <div className="space-y-4">
                {productosFiltrados.map((p) => (
                  <div
                    key={p.id}
                    className="rounded-[24px] border border-navy/10 bg-peach/35 p-5"
                  >
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-12">
                      <div className="sm:col-span-4">
                        <label className="mb-1 block text-[11px] font-bold uppercase text-muted">Nombre</label>
                        <input
                          type="text"
                          value={p.nombre}
                          onChange={(e) =>
                            updateState((prev) => ({
                              ...prev,
                              productos: prev.productos.map((x) =>
                                x.id === p.id ? { ...x, nombre: e.target.value } : x
                              ),
                            }))
                          }
                          className={inputCls}
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <label className="mb-1 block text-[11px] font-bold uppercase text-muted">Marca</label>
                        <input
                          type="text"
                          value={p.marca}
                          onChange={(e) =>
                            updateState((prev) => ({
                              ...prev,
                              productos: prev.productos.map((x) =>
                                x.id === p.id ? { ...x, marca: e.target.value } : x
                              ),
                            }))
                          }
                          className={inputCls}
                        />
                      </div>
                      <div className="sm:col-span-3">
                        <label className="mb-1 block text-[11px] font-bold uppercase text-muted">
                          Precio ({formatARS(p.precio)})
                        </label>
                        <input
                          type="number"
                          min={0}
                          value={p.precio}
                          onChange={(e) =>
                            updateState((prev) => ({
                              ...prev,
                              productos: prev.productos.map((x) =>
                                x.id === p.id ? { ...x, precio: Number(e.target.value) || 0 } : x
                              ),
                            }))
                          }
                          className={inputCls}
                        />
                      </div>
                      <div className="flex items-end justify-end sm:col-span-2">
                        <button
                          type="button"
                          onClick={() =>
                            updateState((prev) => ({
                              ...prev,
                              productos: prev.productos.filter((x) => x.id !== p.id),
                            }))
                          }
                          aria-label={`Eliminar ${p.nombre}`}
                          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-navy/15 text-muted hover:border-navy hover:text-navy"
                        >
                          <TrashIcon size={16} />
                        </button>
                      </div>

                      <div className="sm:col-span-4">
                        <label className="mb-1 block text-[11px] font-bold uppercase text-muted">Categoría</label>
                        <select
                          value={p.categoria}
                          onChange={(e) =>
                            updateState((prev) => ({
                              ...prev,
                              productos: prev.productos.map((x) =>
                                x.id === p.id ? { ...x, categoria: e.target.value as CategoriaId } : x
                              ),
                            }))
                          }
                          className={inputCls}
                        >
                          {CATEGORIAS.map((c) => (
                            <option key={c.id} value={c.id}>
                              {c.nombre}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div className="sm:col-span-4">
                        <label className="mb-1 block text-[11px] font-bold uppercase text-muted">Especie</label>
                        <select
                          value={p.especie}
                          onChange={(e) =>
                            updateState((prev) => ({
                              ...prev,
                              productos: prev.productos.map((x) =>
                                x.id === p.id ? { ...x, especie: e.target.value as Especie } : x
                              ),
                            }))
                          }
                          className={inputCls}
                        >
                          <option value="perro">Perro</option>
                          <option value="gato">Gato</option>
                          <option value="ambos">Perro y gato</option>
                        </select>
                      </div>
                      <div className="flex items-end gap-4 pb-2 sm:col-span-4">
                        <label className="inline-flex items-center gap-2 text-xs font-semibold text-navy">
                          <input
                            type="checkbox"
                            checked={Boolean(p.destacado)}
                            onChange={(e) =>
                              updateState((prev) => ({
                                ...prev,
                                productos: prev.productos.map((x) =>
                                  x.id === p.id ? { ...x, destacado: e.target.checked } : x
                                ),
                              }))
                            }
                          />
                          Destacado
                        </label>
                        <label className="inline-flex items-center gap-2 text-xs font-semibold text-navy">
                          <input
                            type="checkbox"
                            checked={Boolean(p.requiereReceta)}
                            onChange={(e) =>
                              updateState((prev) => ({
                                ...prev,
                                productos: prev.productos.map((x) =>
                                  x.id === p.id ? { ...x, requiereReceta: e.target.checked } : x
                                ),
                              }))
                            }
                          />
                          Con receta
                        </label>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === 'turnos' && (
            <div className="space-y-4">
              {state.serviciosTurno.map((s) => (
                <div
                  key={s.id}
                  className="grid grid-cols-1 gap-3 rounded-[24px] border border-navy/10 bg-mint/35 p-5 sm:grid-cols-12"
                >
                  <div className="sm:col-span-5">
                    <label className="mb-1 block text-[11px] font-bold uppercase text-muted">Servicio</label>
                    <input
                      type="text"
                      value={s.nombre}
                      onChange={(e) =>
                        updateState((prev) => ({
                          ...prev,
                          serviciosTurno: prev.serviciosTurno.map((x) =>
                            x.id === s.id ? { ...x, nombre: e.target.value } : x
                          ),
                        }))
                      }
                      className={inputCls}
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="mb-1 block text-[11px] font-bold uppercase text-muted">Duración (min)</label>
                    <input
                      type="number"
                      min={15}
                      step={15}
                      value={s.duracion}
                      onChange={(e) =>
                        updateState((prev) => ({
                          ...prev,
                          serviciosTurno: prev.serviciosTurno.map((x) =>
                            x.id === s.id ? { ...x, duracion: Number(e.target.value) || 30 } : x
                          ),
                        }))
                      }
                      className={inputCls}
                    />
                  </div>
                  <div className="sm:col-span-4">
                    <label className="mb-1 block text-[11px] font-bold uppercase text-muted">
                      Precio orientativo
                    </label>
                    <input
                      type="number"
                      min={0}
                      value={s.precioDesde ?? 0}
                      onChange={(e) =>
                        updateState((prev) => ({
                          ...prev,
                          serviciosTurno: prev.serviciosTurno.map((x) =>
                            x.id === s.id
                              ? { ...x, precioDesde: Number(e.target.value) || null }
                              : x
                          ),
                        }))
                      }
                      className={inputCls}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}

          {tab === 'horarios' && (
            <div className="space-y-3">
              {[1, 2, 3, 4, 5, 6, 0].map((d) => {
                const franja = state.horarios[d];
                return (
                  <div
                    key={d}
                    className="flex flex-col justify-between gap-3 rounded-[22px] border border-navy/10 bg-peach/35 p-4 sm:flex-row sm:items-center"
                  >
                    <span className="font-display text-base font-extrabold text-navy sm:w-32">
                      {DIAS[d]}
                    </span>
                    <label className="inline-flex items-center gap-2 text-sm font-semibold text-navy">
                      <input
                        type="checkbox"
                        checked={franja !== null}
                        onChange={(e) =>
                          updateState((prev) => {
                            const next = [...prev.horarios];
                            next[d] = e.target.checked ? ['10:00', '20:00'] : null;
                            return { ...prev, horarios: next };
                          })
                        }
                      />
                      Abierto
                    </label>
                    {franja ? (
                      <div className="flex items-center gap-2">
                        <input
                          type="time"
                          value={franja[0]}
                          onChange={(e) =>
                            updateState((prev) => {
                              const next = [...prev.horarios];
                              next[d] = [e.target.value, franja[1]];
                              return { ...prev, horarios: next };
                            })
                          }
                          className={`${inputCls} w-auto`}
                        />
                        <span className="text-sm text-muted">a</span>
                        <input
                          type="time"
                          value={franja[1]}
                          onChange={(e) =>
                            updateState((prev) => {
                              const next = [...prev.horarios];
                              next[d] = [franja[0], e.target.value];
                              return { ...prev, horarios: next };
                            })
                          }
                          className={`${inputCls} w-auto`}
                        />
                      </div>
                    ) : (
                      <span className="text-sm font-medium text-muted">Cerrado</span>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'faqs' && (
            <div className="space-y-4">
              {state.faqs.map((f, idx) => (
                <div key={idx} className="space-y-3 rounded-[24px] border border-navy/10 bg-mint/35 p-5">
                  <input
                    type="text"
                    value={f.pregunta}
                    onChange={(e) =>
                      updateState((prev) => ({
                        ...prev,
                        faqs: prev.faqs.map((x, i) => (i === idx ? { ...x, pregunta: e.target.value } : x)),
                      }))
                    }
                    className={`${inputCls} font-bold`}
                  />
                  <textarea
                    rows={3}
                    value={f.respuesta}
                    onChange={(e) =>
                      updateState((prev) => ({
                        ...prev,
                        faqs: prev.faqs.map((x, i) => (i === idx ? { ...x, respuesta: e.target.value } : x)),
                      }))
                    }
                    className={inputCls}
                  />
                </div>
              ))}
            </div>
          )}

          {tab === 'contacto' && (
            <div className="grid grid-cols-1 gap-4 rounded-[28px] border border-navy/10 bg-peach/35 p-6 sm:grid-cols-2">
              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-muted">WhatsApp (número)</label>
                <input
                  type="text"
                  value={state.contacto.whatsappNumero}
                  onChange={(e) =>
                    updateState((prev) => ({
                      ...prev,
                      contacto: { ...prev.contacto, whatsappNumero: e.target.value },
                    }))
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-muted">WhatsApp (visible)</label>
                <input
                  type="text"
                  value={state.contacto.whatsappDisplay}
                  onChange={(e) =>
                    updateState((prev) => ({
                      ...prev,
                      contacto: { ...prev.contacto, whatsappDisplay: e.target.value },
                    }))
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-muted">Email</label>
                <input
                  type="email"
                  value={state.contacto.email}
                  onChange={(e) =>
                    updateState((prev) => ({
                      ...prev,
                      contacto: { ...prev.contacto, email: e.target.value },
                    }))
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-muted">Dirección</label>
                <input
                  type="text"
                  value={state.contacto.direccion}
                  onChange={(e) =>
                    updateState((prev) => ({
                      ...prev,
                      contacto: { ...prev.contacto, direccion: e.target.value },
                    }))
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-muted">Instagram URL</label>
                <input
                  type="url"
                  value={state.contacto.instagramUrl}
                  onChange={(e) =>
                    updateState((prev) => ({
                      ...prev,
                      contacto: { ...prev.contacto, instagramUrl: e.target.value },
                    }))
                  }
                  className={inputCls}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-bold uppercase text-muted">Facebook URL</label>
                <input
                  type="url"
                  value={state.contacto.facebookUrl}
                  onChange={(e) =>
                    updateState((prev) => ({
                      ...prev,
                      contacto: { ...prev.contacto, facebookUrl: e.target.value },
                    }))
                  }
                  className={inputCls}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
