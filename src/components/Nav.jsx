import { useEffect, useState } from 'react'
import { LogoInline } from './Logo.jsx'
import Button from './Button.jsx'
import { nav } from '../content.js'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const solid = scrolled || open

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-300 ease-out ${
        open
          ? 'border-brown/50 bg-coal/95 backdrop-blur-xl'
          : solid
            ? 'border-brown/50 bg-coal/70 backdrop-blur-xl backdrop-saturate-150'
            : 'border-transparent bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-18 max-w-7xl items-center justify-between px-5 sm:px-8">
        <a href="#top" className="text-white" onClick={() => setOpen(false)}>
          <LogoInline />
        </a>

        <ul className="hidden items-center gap-9 md:flex">
          {nav.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="text-[0.82rem] tracking-[0.02em] text-white/65 transition-colors duration-200 hover:text-white"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:block">
          <Button variant="small" href="#contacto">
            Agenda una consulta
          </Button>
        </div>

        <button
          type="button"
          className="relative -mr-2 grid size-10 place-items-center rounded-full text-white transition-transform duration-150 active:scale-[0.94] md:hidden"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span
            className={`absolute h-px w-5 bg-current transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              open ? 'rotate-45' : '-translate-y-[4px]'
            }`}
          />
          <span
            className={`absolute h-px w-5 bg-current transition-transform duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
              open ? '-rotate-45' : 'translate-y-[4px]'
            }`}
          />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] md:hidden ${
          open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
        }`}
      >
        <div className="overflow-hidden">
          <ul
            className={`flex flex-col gap-1 px-5 pb-8 pt-2 transition-[opacity,transform] duration-300 ${
              open ? 'translate-y-0 opacity-100' : '-translate-y-2 opacity-0'
            }`}
          >
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-brown/50 py-4 font-serif text-3xl text-white/90"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li className="pt-6">
              <Button href="#contacto" arrow className="w-full" onClick={() => setOpen(false)}>
                Agenda una consulta
              </Button>
            </li>
          </ul>
        </div>
      </div>
    </header>
  )
}
