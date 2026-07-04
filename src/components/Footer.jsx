import {
  ShieldCheck,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
  MessageCircle,
  MapPin,
  Phone,
  Mail,
  Clock,
} from 'lucide-react'
import { COMPANY } from '../data/content'

const QUICK_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Services', href: '#services' },
  { label: 'Why Choose Us', href: '#why-us' },
  { label: 'Projects', href: '#projects' },
  { label: 'Testimonials', href: '#testimonials' },
  { label: 'Contact', href: '#contact' },
]

const SERVICE_LINKS = [
  'CCTV Installation',
  'Access Control',
  'Alarm Systems',
  'Electric Fencing',
  'GPS Tracking',
  'Structured Cabling',
]

const SOCIALS = [
  { icon: Facebook, label: 'Facebook', href: '#' },
  { icon: Twitter, label: 'Twitter / X', href: '#' },
  { icon: Linkedin, label: 'LinkedIn', href: '#' },
  { icon: Instagram, label: 'Instagram', href: '#' },
  { icon: MessageCircle, label: 'WhatsApp', href: COMPANY.whatsapp },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-white/5 bg-ink-900">
      <div className="container-x grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        {/* About */}
        <div>
          <a href="#home" className="flex items-center gap-2.5">
            <span className="grid h-10 w-10 place-items-center rounded-lg bg-brand-500 text-white">
              <ShieldCheck size={22} />
            </span>
            <span className="font-display text-lg font-extrabold text-white">
              ZO<span className="text-brand-500">Cam</span>
            </span>
          </a>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            ZOCam Security Solutions delivers professional CCTV, access control, alarm and
            surveillance systems for homes, businesses, schools and industry across Zimbabwe.
            Trusted. Reliable. Advanced.
          </p>
          <div className="mt-5 flex gap-3">
            {SOCIALS.map((s) => {
              const Icon = s.icon
              return (
                <a
                  key={s.label}
                  href={s.href}
                  aria-label={s.label}
                  {...(s.href.startsWith('http') ? { target: '_blank', rel: 'noopener' } : {})}
                  className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-slate-300 transition-colors hover:border-brand-500 hover:bg-brand-500 hover:text-white"
                >
                  <Icon size={17} />
                </a>
              )
            })}
          </div>
        </div>

        {/* Quick links */}
        <div>
          <h4 className="font-display text-base font-semibold text-white">Quick Links</h4>
          <ul className="mt-4 space-y-2.5">
            {QUICK_LINKS.map((l) => (
              <li key={l.label}>
                <a href={l.href} className="text-sm text-slate-400 transition-colors hover:text-brand-400">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div>
          <h4 className="font-display text-base font-semibold text-white">Services</h4>
          <ul className="mt-4 space-y-2.5">
            {SERVICE_LINKS.map((s) => (
              <li key={s}>
                <a href="#services" className="text-sm text-slate-400 transition-colors hover:text-brand-400">
                  {s}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact info */}
        <div>
          <h4 className="font-display text-base font-semibold text-white">Contact Info</h4>
          <ul className="mt-4 space-y-3 text-sm text-slate-400">
            <li className="flex items-center gap-2.5">
              <MapPin size={16} className="text-brand-500" /> {COMPANY.location}
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={16} className="text-brand-500" />
              <a href={COMPANY.phoneHref} className="hover:text-brand-400">
                {COMPANY.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <MessageCircle size={16} className="text-brand-500" />
              <a href={COMPANY.whatsapp} target="_blank" rel="noopener" className="hover:text-brand-400">
                {COMPANY.phone}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail size={16} className="text-brand-500" />
              <a href={COMPANY.emailHref} className="hover:text-brand-400">
                {COMPANY.email}
              </a>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock size={16} className="text-brand-500" /> 24/7 Monitoring &amp; Support
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/5 py-6">
        <div className="container-x flex flex-col items-center justify-between gap-2 text-center text-sm text-slate-500 sm:flex-row sm:text-left">
          <p>© {year} ZOCam Security Solutions. All Rights Reserved.</p>
          <p>Designed for total peace of mind across Zimbabwe.</p>
        </div>
      </div>
    </footer>
  )
}
