import { useEffect, useState } from 'react'
import { ShieldCheck, Phone, Menu, X } from 'lucide-react'
import { COMPANY, NAV_LINKS } from '../data/content'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((l) => l.href.slice(1))
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      let current = '#home'
      sectionIds.forEach((id) => {
        const el = document.getElementById(id)
        if (el && window.scrollY >= el.offsetTop - 140) current = `#${id}`
      })
      setActive(current)
    }
    window.addEventListener('scroll', onScroll)
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const close = () => setOpen(false)

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-ink-950/90 shadow-card backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="container-x flex h-[74px] items-center justify-between">
        {/* Logo */}
        <a href="#home" onClick={close} className="flex items-center gap-2.5">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-500 text-white shadow-glow">
            <ShieldCheck size={22} />
          </span>
          <span className="leading-none">
            <span className="font-display text-lg font-extrabold text-white">
              ZO<span className="text-brand-500">Cam</span>
            </span>
            <span className="block text-[10px] uppercase tracking-[0.22em] text-slate-400">
              {COMPANY.tagline}
            </span>
          </span>
        </a>

        {/* Desktop links */}
        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-brand-400 ${
                  active === link.href ? 'text-brand-400' : 'text-slate-300'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Desktop actions */}
        <div className="hidden items-center gap-4 lg:flex">
          <a
            href={COMPANY.phoneHref}
            className="flex items-center gap-2 text-sm font-medium text-slate-300 hover:text-brand-400"
          >
            <Phone size={16} /> {COMPANY.phone}
          </a>
          <a href="#contact" className="btn btn-primary !px-5 !py-2.5">
            Get a Quote
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          className="grid h-10 w-10 place-items-center rounded-lg border border-white/15 text-white lg:hidden"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        className={`overflow-hidden border-t border-white/10 bg-ink-950/95 backdrop-blur-md transition-[max-height] duration-300 lg:hidden ${
          open ? 'max-h-[520px]' : 'max-h-0'
        }`}
      >
        <ul className="container-x flex flex-col gap-1 py-4">
          {NAV_LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={close}
                className={`block rounded-lg px-3 py-2.5 text-sm font-medium ${
                  active === link.href ? 'bg-brand-500/10 text-brand-400' : 'text-slate-300'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="mt-2 flex flex-col gap-3 px-3">
            <a href={COMPANY.phoneHref} className="flex items-center gap-2 text-sm text-slate-300">
              <Phone size={16} /> {COMPANY.phone}
            </a>
            <a href="#contact" onClick={close} className="btn btn-primary w-full">
              Get a Quote
            </a>
          </li>
        </ul>
      </div>
    </header>
  )
}
