import Reveal from '../components/Reveal.jsx'
import { services } from '../content.js'

const icons = {
  contabilidad: (
    <>
      <rect x="5" y="3.5" width="14" height="17" rx="1.5" />
      <path d="M8.5 8h7M8.5 11.5h7M8.5 15h4" />
    </>
  ),
  consultoria: (
    <>
      <path d="M4 19.5h16" />
      <path d="M6 16l4-4.5 3 2.5 5-6" />
      <path d="M15 8h3v3" />
    </>
  ),
  automatizacion: (
    <>
      <rect x="8" y="8" width="8" height="8" rx="1" />
      <path d="M10.5 8V4.5M13.5 8V4.5M8 10.5H4.5M8 13.5H4.5M16 10.5h3.5M16 13.5h3.5M10.5 16v3.5M13.5 16v3.5" />
    </>
  ),
}

function onMove(e) {
  const el = e.currentTarget
  const r = el.getBoundingClientRect()
  el.style.setProperty('--mx', `${e.clientX - r.left}px`)
  el.style.setProperty('--my', `${e.clientY - r.top}px`)
}

function ServiceCard({ service, index }) {
  return (
    <article
      onPointerMove={onMove}
      className="card-glow group relative flex h-full flex-col rounded-2xl border border-brown bg-white/[0.018] p-8 backdrop-blur-sm transition-[border-color,transform] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] [@media(hover:hover)]:hover:-translate-y-0.5 [@media(hover:hover)]:hover:border-olive/60 sm:p-10"
    >
      <div className="flex items-start justify-between">
        <span className="grid size-11 place-items-center rounded-xl border border-brown bg-coal/60 text-white/80 transition-colors duration-300 group-hover:text-white">
          <svg viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
            {icons[service.id]}
          </svg>
        </span>
        <span className="font-sans text-xs tabular-nums tracking-[0.18em] text-olive">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>

      <h3 className="mt-12 font-serif text-[2rem] font-normal leading-[1.05] tracking-[-0.01em] text-white">
        {service.title}
      </h3>
      <p className="mt-4 pb-10 font-sans text-[0.95rem] font-light leading-relaxed text-white/60">
        {service.description}
      </p>

      <ul className="mt-auto space-y-3 border-t border-brown/70 pt-7">
        {service.points.map((p) => (
          <li key={p} className="flex items-center gap-3 font-sans text-sm text-white/75">
            <span className="size-1 shrink-0 rounded-full bg-olive" />
            {p}
          </li>
        ))}
      </ul>
    </article>
  )
}

export default function Services() {
  return (
    <section id="servicios" className="relative scroll-mt-16 bg-coal py-28 sm:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <Reveal className="md:col-span-7">
            <p className="font-sans text-[0.7rem] font-medium uppercase tracking-[0.28em] text-olive">Servicios</p>
            <h2 className="mt-6 font-serif text-[clamp(2.4rem,4.6vw,4rem)] font-normal leading-[1.02] tracking-[-0.015em]">
              Tres disciplinas, <em className="font-light italic">una sola</em> visión financiera.
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="md:col-span-4 md:col-start-9">
            <p className="font-sans text-base font-light leading-relaxed text-white/55">
              Desde el registro diario hasta la estrategia de largo plazo, acompañamos cada etapa con precisión técnica
              y criterio de negocio.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-5 sm:mt-20 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.id} delay={i * 0.07} className="h-full">
              <ServiceCard service={s} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
