import Reveal from '../components/Reveal.jsx'
import { Isotype } from '../components/Logo.jsx'
import { principles, contact } from '../content.js'

export default function Philosophy() {
  return (
    <section id="filosofia" className="relative isolate scroll-mt-16 overflow-hidden bg-white py-32 text-coal sm:py-48">
      <Isotype className="pointer-events-none absolute -right-40 top-1/2 -z-10 size-[42rem] -translate-y-1/2 text-coal/[0.035]" />

      <div className="mx-auto grid max-w-7xl gap-20 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8">
        <div className="lg:col-span-6">
          <Reveal>
            <p className="font-sans text-[0.7rem] font-medium uppercase tracking-[0.28em] text-brown/80">
              Filosofía · Desde {contact.since}
            </p>
          </Reveal>
          <Reveal delay={0.06} as="blockquote" className="mt-10">
            <p className="font-serif text-[clamp(2.3rem,4.4vw,3.9rem)] font-light leading-[1.08] tracking-[-0.015em]">
              “Los números cuentan la historia de una empresa. Nuestro oficio es que{' '}
              <em className="italic text-brown">esa historia sea clara</em>, verdadera y conduzca a algún lugar.”
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="mt-12 flex items-center gap-4">
              <span className="h-px w-10 bg-brown/40" />
              <p className="font-sans text-sm text-brown">Socios fundadores, Orato y Asociados</p>
            </div>
          </Reveal>
        </div>

        <div className="lg:col-span-5 lg:col-start-8 lg:pt-24">
          <ul>
            {principles.map((p, i) => (
              <Reveal as="li" key={p.title} delay={i * 0.07} className="border-t border-brown/20 py-9 last:border-b">
                <div className="flex items-baseline gap-6">
                  <span className="font-sans text-xs tabular-nums tracking-[0.18em] text-olive">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                  <div>
                    <h3 className="font-serif text-3xl font-normal">{p.title}</h3>
                    <p className="mt-3 max-w-md font-sans text-[0.95rem] font-light leading-relaxed text-coal/65">
                      {p.text}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
