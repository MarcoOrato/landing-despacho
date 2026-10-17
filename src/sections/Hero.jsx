import CircuitBackground from '../components/CircuitBackground.jsx'
import Reveal from '../components/Reveal.jsx'
import Button from '../components/Button.jsx'

const STEP = 0.07

export default function Hero() {
  return (
    <section id="top" className="grain relative isolate flex min-h-[100dvh] flex-col overflow-hidden bg-coal">
      {/* Navy → coal atmosphere */}
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{
          background:
            'radial-gradient(120% 80% at 50% 0%, #0B2545 0%, #0a1f3b 28%, rgb(16 22 34) 58%, #242224 100%)',
        }}
      />
      <CircuitBackground className="-z-10 text-[#4a78b0] opacity-[0.16] [mask-image:radial-gradient(80%_70%_at_50%_45%,transparent_25%,black_80%)]" />

      <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col items-center justify-center px-5 pb-24 pt-36 text-center sm:px-8">
        <Reveal immediate delay={0.1}>
          <p className="inline-flex items-center gap-3 font-sans text-[0.66rem] font-medium uppercase leading-loose tracking-[0.24em] text-olive sm:text-[0.7rem] sm:tracking-[0.28em]">
            <span className="hidden h-px w-6 bg-olive/60 sm:block" />
            Contaduría · Consultoría · Automatización
            <span className="hidden h-px w-6 bg-olive/60 sm:block" />
          </p>
        </Reveal>

        <Reveal immediate delay={0.1 + STEP} as="h1" className="mt-8 max-w-5xl font-serif font-normal text-white">
          <span className="block text-[clamp(2.9rem,7.2vw,6.75rem)] leading-[0.98] tracking-[-0.02em]">
            Claridad fiscal para decisiones que <em className="font-light italic text-white/90">escalan</em>.
          </span>
        </Reveal>

        <Reveal
          immediate
          delay={0.1 + STEP * 2}
          as="p"
          className="mt-8 max-w-xl font-sans text-base font-light leading-relaxed text-white/65 sm:text-lg"
        >
          Optimizamos tu carga tributaria, ordenamos tus finanzas y automatizamos la operación administrativa para que
          tu empresa crezca sobre cifras confiables.
        </Reveal>

        <Reveal immediate delay={0.1 + STEP * 3} className="mt-11 flex flex-col items-center gap-3 sm:flex-row">
          <Button href="#contacto" arrow>
            Agenda tu diagnóstico
          </Button>
          <Button href="#servicios" variant="ghost">
            Ver servicios
          </Button>
        </Reveal>

        <Reveal immediate delay={0.1 + STEP * 5}>
          <p className="mt-14 font-sans text-xs tracking-[0.04em] text-white/40">
            Diagnóstico inicial sin costo · Respuesta en menos de 24 h
          </p>
        </Reveal>
      </div>

      {/* Scroll cue */}
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-8 flex justify-center">
        <span className="relative h-10 w-px overflow-hidden bg-white/10">
          <span className="absolute inset-x-0 top-0 h-4 animate-[scrollcue_2.4s_cubic-bezier(0.77,0,0.175,1)_infinite] bg-white/60 motion-reduce:hidden" />
        </span>
      </div>

      {/* Hairline into next section */}
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-brown to-transparent" />
    </section>
  )
}
