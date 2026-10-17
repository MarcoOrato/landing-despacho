import Reveal from '../components/Reveal.jsx'
import Button from '../components/Button.jsx'
import { LogoInline } from '../components/Logo.jsx'
import { contact, services, socials } from '../content.js'

function Column({ title, children }) {
  return (
    <div>
      <p className="font-sans text-[0.68rem] font-medium uppercase tracking-[0.24em] text-olive">{title}</p>
      <ul className="mt-6 space-y-3.5 font-sans text-sm text-white/65">{children}</ul>
    </div>
  )
}

const link = 'transition-colors duration-200 hover:text-white'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer id="contacto" className="grain relative isolate scroll-mt-16 overflow-hidden bg-navy-deep text-white">
      <div
        aria-hidden
        className="absolute inset-0 -z-10"
        style={{ background: 'radial-gradient(90% 60% at 50% 0%, rgb(11 37 69) 0%, #071A33 70%)' }}
      />

      {/* CTA strip */}
      <div className="mx-auto max-w-7xl px-5 pb-24 pt-28 sm:px-8 sm:pb-32 sm:pt-36">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <Reveal className="lg:col-span-8">
            <h2 className="font-serif text-[clamp(2.5rem,5.4vw,4.75rem)] font-normal leading-[1] tracking-[-0.02em]">
              Hablemos de lo que tus números <em className="font-light italic text-white/85">pueden lograr</em>.
            </h2>
          </Reveal>
          <Reveal delay={0.08} className="flex flex-col gap-3 sm:flex-row lg:col-span-4 lg:justify-end">
            <Button variant="light" href={`mailto:${contact.email}`} arrow>
              Agenda tu diagnóstico
            </Button>
          </Reveal>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="h-px bg-olive/20" />

        <div className="grid gap-14 py-20 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="sm:col-span-2 lg:col-span-4">
            <LogoInline />
            <p className="mt-6 max-w-xs font-sans text-sm font-light leading-relaxed text-white/55">
              Contaduría pública, consultoría de negocios y automatización de procesos para empresas que buscan crecer
              con certeza.
            </p>
          </div>

          <div className="lg:col-span-2 lg:col-start-6">
            <Column title="Servicios">
              {services.map((s) => (
                <li key={s.id}>
                  <a href="#servicios" className={link}>
                    {s.title}
                  </a>
                </li>
              ))}
            </Column>
          </div>

          <div className="lg:col-span-2">
            <Column title="Firma">
              <li>
                <a href="#filosofia" className={link}>
                  Nosotros
                </a>
              </li>
              <li>
                <a href="#contacto" className={link}>
                  Contacto
                </a>
              </li>
              <li>
                <a href="#" className={link}>
                  Aviso de privacidad
                </a>
              </li>
            </Column>
          </div>

          <div className="lg:col-span-3">
            <Column title="Contacto">
              <li>
                <a href={`mailto:${contact.email}`} className={`${link} break-all`}>
                  {contact.email}
                </a>
              </li>
              <li>
                <a href={contact.phoneHref} className={`${link} tabular-nums`}>
                  {contact.phone}
                </a>
              </li>
              <li className="leading-relaxed text-white/50">
                {contact.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </li>
            </Column>
          </div>
        </div>

        <div className="flex flex-col gap-5 border-t border-olive/20 py-8 font-sans text-xs text-white/40 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Orato y Asociados. Todos los derechos reservados.</p>
          <ul className="flex gap-6">
            {socials.map((s) => (
              <li key={s.label}>
                <a href={s.href} className={link}>
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}
