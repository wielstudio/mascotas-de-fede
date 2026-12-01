'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { buildWhatsappUrl } from '@/lib/clinica';
import { PREGUNTAS_RAPIDAS, SALUDO, getReply, type BotLink } from '@/lib/botReplies';
import { REVEAL_EASE } from '@/components/motion/Reveal';
import { ChatIcon, CloseIcon, PawIcon, SendIcon, WhatsAppIcon } from '@/components/Icons';

interface Mensaje {
  de: 'bot' | 'usuario';
  texto: string;
  links?: BotLink[];
}

function Enlace({ link, onNavegar }: { link: BotLink; onNavegar: () => void }) {
  const clase =
    'inline-flex min-h-[34px] items-center rounded-full border-2 border-navy bg-cream px-3.5 text-xs font-bold transition-colors hover:bg-navy hover:text-cream';
  return link.externo ? (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className={clase}>
      {link.label}
    </a>
  ) : (
    <Link href={link.href} className={clase} onClick={onNavegar}>
      {link.label}
    </Link>
  );
}

/** Botones flotantes: chat con el asistente, WhatsApp y volver arriba. */
export function FloatingActions() {
  const reduced = useReducedMotion();
  const [chatAbierto, setChatAbierto] = useState(false);
  const [mostrarArriba, setMostrarArriba] = useState(false);
  const [mensajes, setMensajes] = useState<Mensaje[]>([{ de: 'bot', texto: SALUDO }]);
  const [input, setInput] = useState('');
  const [escribiendo, setEscribiendo] = useState(false);
  const finRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);

  useEffect(() => {
    const onScroll = () => setMostrarArriba(window.scrollY > 600);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    finRef.current?.scrollIntoView({ block: 'end', behavior: reduced ? 'auto' : 'smooth' });
  }, [mensajes, escribiendo, chatAbierto, reduced]);

  useEffect(() => {
    if (!chatAbierto) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setChatAbierto(false);
    document.addEventListener('keydown', onKey);
    const t = setTimeout(() => inputRef.current?.focus({ preventScroll: true }), 250);
    return () => {
      document.removeEventListener('keydown', onKey);
      clearTimeout(t);
    };
  }, [chatAbierto]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const preguntar = (texto: string) => {
    if (!texto.trim() || escribiendo) return;
    const respuesta = getReply(texto);
    setMensajes((m) => [...m, { de: 'usuario', texto }]);
    setEscribiendo(true);
    // Más texto = un poco más de "pensar"
    timer.current = setTimeout(() => {
      setMensajes((m) => [...m, { de: 'bot', texto: respuesta.text, links: respuesta.links }]);
      setEscribiendo(false);
    }, Math.min(1200, 450 + respuesta.text.length * 3));
  };

  return (
    <>
      <AnimatePresence>
        {chatAbierto && (
          <motion.section
            role="dialog"
            aria-label="Chat con el asistente de Las Mascotas de Fede"
            initial={reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            animate={reduced ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
            exit={reduced ? { opacity: 0 } : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.3, ease: REVEAL_EASE }}
            style={{ transformOrigin: 'bottom right' }}
            className="fixed inset-x-3 bottom-[88px] z-50 flex max-h-[min(620px,calc(100dvh-110px))] flex-col overflow-hidden rounded-[28px] border-2 border-navy/10 bg-cream shadow-[0_24px_60px_-24px_rgba(59,36,16,0.5)] sm:inset-x-auto sm:right-6 sm:w-[380px]"
          >
            <header className="flex items-center justify-between gap-3 bg-navy px-5 py-4 text-cream">
              <div className="flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-full bg-mint text-navy" aria-hidden="true">
                  <PawIcon size={22} />
                </span>
                <div>
                  <p className="font-display text-lg font-extrabold leading-tight">Asistente de Fede</p>
                  <p className="text-xs text-mint">Respuestas al instante · 24 hs</p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setChatAbierto(false)}
                aria-label="Cerrar chat"
                className="grid h-9 w-9 place-items-center rounded-full hover:bg-cream/10"
              >
                <CloseIcon size={16} />
              </button>
            </header>

            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4" aria-live="polite">
              {mensajes.map((m, i) => (
                <div key={i} className={`flex flex-col ${m.de === 'usuario' ? 'items-end' : 'items-start'}`}>
                  <p
                    className={`max-w-[85%] whitespace-pre-line rounded-[20px] px-4 py-2.5 text-sm leading-relaxed ${
                      m.de === 'usuario' ? 'rounded-br-md bg-navy text-cream' : 'rounded-bl-md bg-mint'
                    }`}
                  >
                    {m.texto}
                  </p>
                  {m.links && (
                    <div className="mt-2 flex max-w-[90%] flex-wrap gap-1.5">
                      {m.links.map((l) => (
                        <Enlace key={l.label} link={l} onNavegar={() => setChatAbierto(false)} />
                      ))}
                    </div>
                  )}
                </div>
              ))}
              {escribiendo && (
                <div className="flex w-fit gap-1 rounded-[20px] rounded-bl-md bg-mint px-4 py-3.5" aria-label="Escribiendo">
                  {[0, 1, 2].map((i) => (
                    <span
                      key={i}
                      className="h-2 w-2 animate-bounce rounded-full bg-navy/50"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </div>
              )}
              <div ref={finRef} />
            </div>

            <div className="no-scrollbar flex gap-1.5 overflow-x-auto px-4 pb-2">
              {PREGUNTAS_RAPIDAS.map((q) => (
                <button
                  key={q}
                  type="button"
                  disabled={escribiendo}
                  onClick={() => preguntar(q)}
                  className="min-h-[34px] shrink-0 rounded-full bg-peach px-3.5 text-xs font-bold transition-colors hover:bg-navy hover:text-cream disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                preguntar(input);
                setInput('');
              }}
              className="flex items-center gap-2 border-t border-navy/10 p-3"
            >
              <input
                ref={inputRef}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Escribí tu consulta…"
                aria-label="Escribí tu consulta"
                maxLength={300}
                className="min-h-[44px] flex-1 rounded-full border-2 border-navy/15 bg-cream px-4 text-sm outline-none focus:border-navy"
              />
              <button
                type="submit"
                disabled={!input.trim() || escribiendo}
                aria-label="Enviar"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-coral text-cream transition-colors hover:bg-coral-hover disabled:opacity-40"
              >
                <SendIcon size={17} />
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 md:bottom-6 md:right-6">
        <AnimatePresence>
          {mostrarArriba && !chatAbierto && (
            <motion.button
              type="button"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              onClick={() => window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })}
              aria-label="Volver arriba"
              className="grid h-11 w-11 place-items-center rounded-full border-2 border-navy/15 bg-cream text-navy shadow-sm transition-colors hover:border-navy"
            >
              <span className="rotate-90 text-lg font-bold" aria-hidden="true">
                ←
              </span>
            </motion.button>
          )}
        </AnimatePresence>

        <div className="flex items-center gap-3">
          <a
            href={buildWhatsappUrl('Hola Las Mascotas de Fede, quiero hacer una consulta.')}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Escribir por WhatsApp"
            className="group inline-flex h-14 items-center gap-2 rounded-full bg-whatsapp pl-4 pr-4 font-bold text-navy shadow-[0_12px_30px_-12px_rgba(37,211,102,0.8)] transition-transform duration-300 ease-[var(--ease-tactile)] hover:-translate-y-0.5 sm:pr-5"
          >
            <WhatsAppIcon size={24} />
            <span className="hidden text-sm sm:inline">WhatsApp</span>
          </a>
          <button
            type="button"
            onClick={() => setChatAbierto((a) => !a)}
            aria-expanded={chatAbierto}
            aria-label={chatAbierto ? 'Cerrar chat' : 'Abrir chat con el asistente'}
            className="relative grid h-14 w-14 place-items-center rounded-full bg-navy text-cream shadow-[0_12px_30px_-12px_rgba(59,36,16,0.8)] transition-transform duration-300 ease-[var(--ease-tactile)] hover:-translate-y-0.5"
          >
            {chatAbierto ? <CloseIcon size={20} /> : <ChatIcon size={24} />}
            {!chatAbierto && mensajes.length === 1 && (
              <span className="absolute right-0 top-0 h-3.5 w-3.5 rounded-full border-2 border-cream bg-coral" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </>
  );
}
