'use client';

import { useId, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Reveal, REVEAL_EASE } from '@/components/motion/Reveal';
import { PlusIcon } from '@/components/Icons';
import { CLINICA } from '@/lib/clinica';

const PREGUNTAS = [
  {
    p: '¿Atienden urgencias sin turno?',
    r: `Sí, dentro del horario de atención priorizamos las urgencias. Si podés, avisanos por WhatsApp (${CLINICA.whatsappDisplay}) mientras venís para que te estemos esperando.`,
  },
  {
    p: '¿Cómo saco un turno?',
    r: 'Desde la sección Turnos elegís servicio, día y horario en un minuto. También podés pedirlo por WhatsApp o llamando a la clínica.',
  },
  {
    p: '¿Qué pasa si no puedo ir al turno?',
    r: 'Escribinos por WhatsApp con un par de horas de anticipación y lo reprogramamos sin problema. Así liberamos el horario para otra mascota.',
  },
  {
    p: '¿Cómo funciona la tienda online?',
    r: 'Armás tu carrito, elegís retirar en la clínica o envío a domicilio y confirmás el pedido. Te escribimos para confirmar stock y coordinar el pago.',
  },
  {
    p: '¿Qué medios de pago aceptan?',
    r: 'Efectivo, transferencia y Mercado Pago, tanto en consultas como en la tienda.',
  },
  {
    p: '¿Venden medicamentos con receta?',
    r: 'Sí. Los medicamentos que requieren receta te los preparamos y los entregamos al presentarla (o si la emitió uno de nuestros veterinarios).',
  },
  {
    p: '¿Atienden otras especies además de perros y gatos?',
    r: 'Nuestra especialidad son perros y gatos. Si tenés otra mascota, consultanos por WhatsApp y te orientamos.',
  },
];

function Item({ p, r }: { p: string; r: string }) {
  const [abierto, setAbierto] = useState(false);
  const reduced = useReducedMotion();
  const id = useId();

  return (
    <div className="border-b-2 border-navy/10">
      <h3>
        <button
          type="button"
          aria-expanded={abierto}
          aria-controls={id}
          onClick={() => setAbierto((a) => !a)}
          className="flex w-full items-center justify-between gap-6 py-5 text-left text-lg font-bold transition-colors hover:text-coral md:text-xl"
        >
          {p}
          <span
            className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 border-navy transition-transform duration-300 ${
              abierto ? 'rotate-45 bg-navy text-cream' : ''
            }`}
          >
            <PlusIcon size={16} />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false}>
        {abierto && (
          <motion.div
            id={id}
            role="region"
            initial={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
            animate={reduced ? { opacity: 1 } : { height: 'auto', opacity: 1 }}
            exit={reduced ? { opacity: 0 } : { height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: REVEAL_EASE }}
            className="overflow-hidden"
          >
            <p className="max-w-[70ch] pb-6 leading-relaxed text-muted">{r}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export function Faq() {
  return (
    <section id="preguntas" className="py-16 md:py-24">
      <div className="mx-auto grid max-w-[1320px] grid-cols-1 gap-10 px-5 md:px-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <Reveal>
            <h2 className="font-display text-[clamp(2.25rem,4.4vw,3.5rem)] font-extrabold">
              Preguntas <span className="text-coral">frecuentes</span>
            </h2>
            <p className="mt-4 text-muted">¿No encontrás lo que buscás? Preguntale a nuestro asistente o escribinos por WhatsApp.</p>
          </Reveal>
        </div>
        <div className="lg:col-span-8">
          <Reveal delay={0.06}>
            <div className="border-t-2 border-navy/10">
              {PREGUNTAS.map((q) => (
                <Item key={q.p} {...q} />
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
