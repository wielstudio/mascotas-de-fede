'use client';

import { MinusIcon, PlusIcon } from '@/components/Icons';

interface Props {
  cantidad: number;
  onRestar: () => void;
  onSumar: () => void;
  nombre: string;
  chico?: boolean;
}

export function QtyStepper({ cantidad, onRestar, onSumar, nombre, chico = false }: Props) {
  const btn = `grid place-items-center rounded-full transition-colors active:scale-95 ${
    chico ? 'h-8 w-8' : 'h-10 w-10'
  }`;
  return (
    <div className={`inline-flex items-center gap-1 rounded-full border-2 border-navy bg-cream p-0.5 ${chico ? 'text-sm' : ''}`}>
      <button type="button" onClick={onRestar} aria-label={`Quitar uno de ${nombre}`} className={`${btn} hover:bg-peach`}>
        <MinusIcon size={chico ? 14 : 16} />
      </button>
      <span className="min-w-[1.75rem] text-center font-bold tabular-nums" aria-live="polite">
        {cantidad}
      </span>
      <button type="button" onClick={onSumar} aria-label={`Agregar uno de ${nombre}`} className={`${btn} hover:bg-mint`}>
        <PlusIcon size={chico ? 14 : 16} />
      </button>
    </div>
  );
}
