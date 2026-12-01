'use client';

import { CLINICA, FAQS, HORARIOS, type FaqItem, type Franja } from './clinica';
import { PRODUCTOS, type Producto } from './productos';
import { SERVICIOS_TURNO, type ServicioTurno } from './turnos';

export interface AdminState {
  productos: Producto[];
  serviciosTurno: ServicioTurno[];
  horarios: Franja[];
  faqs: FaqItem[];
  contacto: {
    whatsappNumero: string;
    whatsappDisplay: string;
    email: string;
    direccion: string;
    instagramUrl: string;
    facebookUrl: string;
  };
}

const SESSION_KEY = 'lmf_admin_session';
const STATE_KEY = 'lmf_admin_state_v1';

export function getDefaultAdminState(): AdminState {
  return {
    productos: PRODUCTOS.map((p) => ({ ...p })),
    serviciosTurno: SERVICIOS_TURNO.map((s) => ({ ...s })),
    horarios: HORARIOS.map((h) => (h ? ([...h] as Franja) : null)),
    faqs: FAQS.map((f) => ({ ...f })),
    contacto: {
      whatsappNumero: CLINICA.whatsappNumero,
      whatsappDisplay: CLINICA.whatsappDisplay,
      email: CLINICA.email,
      direccion: `${CLINICA.direccion}, ${CLINICA.barrio}`,
      instagramUrl: CLINICA.instagramUrl,
      facebookUrl: CLINICA.facebookUrl,
    },
  };
}

export function loadAdminState(): AdminState {
  if (typeof window === 'undefined') return getDefaultAdminState();
  try {
    const raw = window.localStorage.getItem(STATE_KEY);
    if (!raw) return getDefaultAdminState();
    const parsed = JSON.parse(raw) as Partial<AdminState>;
    const def = getDefaultAdminState();
    return {
      productos: parsed.productos ?? def.productos,
      serviciosTurno: parsed.serviciosTurno ?? def.serviciosTurno,
      horarios: parsed.horarios ?? def.horarios,
      faqs: parsed.faqs ?? def.faqs,
      contacto: { ...def.contacto, ...(parsed.contacto ?? {}) },
    };
  } catch {
    return getDefaultAdminState();
  }
}

export function saveAdminState(state: AdminState): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STATE_KEY, JSON.stringify(state));
}

export function resetAdminState(): AdminState {
  const def = getDefaultAdminState();
  saveAdminState(def);
  return def;
}

export function getAdminSession(): string | null {
  if (typeof window === 'undefined') return null;
  return window.localStorage.getItem(SESSION_KEY);
}

export function loginAdmin(usuario: string): void {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(SESSION_KEY, usuario.trim() || 'Fede');
}

export function logoutAdmin(): void {
  if (typeof window === 'undefined') return;
  window.localStorage.removeItem(SESSION_KEY);
}
