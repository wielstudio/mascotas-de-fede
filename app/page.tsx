import { Reveal } from '@/components/motion/Reveal';

export default function HomePage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-[1320px] flex-col justify-center gap-6 px-5 md:px-10">
      <Reveal>
        <h1 className="font-display text-[clamp(2.7rem,6vw,5.1rem)] font-extrabold">
          Las Mascotas de Fede{' '}
          <span className="inline-block rounded-2xl bg-mint px-3 py-1">en Next.js</span>
        </h1>
      </Reveal>
      <Reveal delay={0.08}>
        <p className="max-w-[52ch] text-lg leading-relaxed text-muted">
          Base del proyecto lista: tokens de marca, tipografías y animaciones.
        </p>
      </Reveal>
      <Reveal delay={0.14}>
        <div className="flex gap-3">
          <span className="btn-coral inline-flex min-h-[52px] items-center px-7 font-bold">Botón coral</span>
          <span className="btn-navy-outline inline-flex min-h-[52px] items-center px-7 font-bold">Botón navy</span>
        </div>
      </Reveal>
    </main>
  );
}
