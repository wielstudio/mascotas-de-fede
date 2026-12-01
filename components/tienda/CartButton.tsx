'use client';

import { AnimatePresence, motion } from 'framer-motion';
import { useCart } from '@/lib/cart';
import { BagIcon } from '@/components/Icons';

export function CartButton() {
  const { cantidadTotal, abrir, listo } = useCart();
  const n = listo ? cantidadTotal : 0;

  return (
    <button
      type="button"
      onClick={abrir}
      aria-label={n > 0 ? `Abrir carrito (${n} productos)` : 'Abrir carrito'}
      title="Ver carrito"
      className="relative grid h-11 w-11 place-items-center rounded-full border-2 border-navy text-navy transition-colors hover:bg-navy hover:text-cream"
    >
      <BagIcon size={20} />
      <AnimatePresence>
        {n > 0 && (
          <motion.span
            key={n}
            initial={{ scale: 0.4 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            transition={{ type: 'spring', stiffness: 500, damping: 18 }}
            className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-coral px-1 text-[11px] font-bold text-cream"
          >
            {n}
          </motion.span>
        )}
      </AnimatePresence>
    </button>
  );
}
