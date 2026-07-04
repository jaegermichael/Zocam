import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  Phone,
  MessageCircle,
  Mail,
  MapPin,
  Send,
  Loader2,
} from 'lucide-react'
import SectionHeader from './SectionHeader'
import { COMPANY, SERVICE_OPTIONS } from '../data/content'

const INFO = [
  { icon: Phone, label: 'Phone', value: COMPANY.phone, href: COMPANY.phoneHref },
  { icon: MessageCircle, label: 'WhatsApp', value: 'Chat with us now', href: COMPANY.whatsapp, external: true },
  { icon: Mail, label: 'Email', value: COMPANY.email, href: COMPANY.emailHref },
  { icon: MapPin, label: 'Location', value: COMPANY.location },
]

const EMPTY = { name: '', phone: '', email: '', service: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(EMPTY)
  const [status, setStatus] = useState({ type: '', msg: '' })
  const [submitting, setSubmitting] = useState(false)

  const update = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }))

  const flash = (type, msg) => {
    setStatus({ type, msg })
    setTimeout(() => setStatus({ type: '', msg: '' }), 6000)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (Object.values(form).some((v) => !v.trim())) {
      flash('error', 'Please fill in all fields.')
      return
    }
    setSubmitting(true)
    try {
      const res = await fetch('tables/contact_submissions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, status: 'new' }),
      })
      if (!res.ok) throw new Error('Request failed')
      flash('success', 'Thank you! Your request has been received. We will contact you shortly.')
      setForm(EMPTY)
    } catch {
      flash('error', 'Something went wrong. Please call or WhatsApp us directly.')
    } finally {
      setSubmitting(false)
    }
  }

  const inputClass =
    'w-full rounded-lg border border-white/10 bg-ink-900 px-4 py-3 text-sm text-white placeholder:text-slate-500 outline-none transition-colors focus:border-brand-500'

  return (
    <section id="contact" className="bg-ink-950 py-24">
      <div className="container-x">
        <SectionHeader
          tag="Get In Touch"
          title="Contact ZOCam Security Solutions"
          subtitle="Reach out for a free site assessment and no-obligation quote."
        />

        <div className="grid gap-8 lg:grid-cols-2">
          {/* Info */}
          <motion.div
            id="contact-info"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55 }}
            className="flex flex-col gap-4"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              {INFO.map((item) => {
                const Icon = item.icon
                const content = (
                  <>
                    <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-brand-500/10 text-brand-500">
                      <Icon size={20} />
                    </span>
                    <div>
                      <h4 className="font-display text-sm font-semibold text-white">{item.label}</h4>
                      <span className="text-sm text-slate-400">{item.value}</span>
                    </div>
                  </>
                )
                return item.href ? (
                  <a
                    key={item.label}
                    href={item.href}
                    {...(item.external ? { target: '_blank', rel: 'noopener' } : {})}
                    className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-ink-800 p-4 transition-colors hover:border-brand-500/40"
                  >
                    {content}
                  </a>
                ) : (
                  <div
                    key={item.label}
                    className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-ink-800 p-4"
                  >
                    {content}
                  </div>
                )
              })}
            </div>

            <a
              href={COMPANY.whatsapp}
              target="_blank"
              rel="noopener"
              className="btn btn-lg w-full bg-[#25D366] text-white hover:brightness-110"
            >
              <MessageCircle size={18} /> Chat on WhatsApp
            </a>

            <div className="relative mt-1 overflow-hidden rounded-2xl border border-white/10">
              <img
                src="https://images.unsplash.com/photo-1524230572899-a752b3835840?auto=format&fit=crop&w=1000&q=80"
                alt="Harare, Zimbabwe location"
                className="h-56 w-full object-cover"
              />
              <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full bg-ink-950/85 px-4 py-2 text-sm text-white backdrop-blur">
                <MapPin size={16} className="text-brand-500" /> {COMPANY.location}
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.form
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.55 }}
            onSubmit={handleSubmit}
            className="rounded-2xl border border-white/10 bg-ink-800 p-7 sm:p-8"
          >
            <h3 className="font-display text-xl font-semibold text-white">Request a Free Quote</h3>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm text-slate-300">Full Name</label>
                <input name="name" value={form.name} onChange={update} placeholder="Your name" className={inputClass} />
              </div>
              <div>
                <label className="mb-1.5 block text-sm text-slate-300">Phone Number</label>
                <input name="phone" value={form.phone} onChange={update} placeholder="+263 7X XXX XXXX" className={inputClass} />
              </div>
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block text-sm text-slate-300">Email Address</label>
              <input type="email" name="email" value={form.email} onChange={update} placeholder="you@example.com" className={inputClass} />
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block text-sm text-slate-300">Service Needed</label>
              <select name="service" value={form.service} onChange={update} className={inputClass}>
                <option value="" disabled>
                  Select a service
                </option>
                {SERVICE_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            <div className="mt-4">
              <label className="mb-1.5 block text-sm text-slate-300">Message</label>
              <textarea
                name="message"
                value={form.message}
                onChange={update}
                rows={4}
                placeholder="Tell us about your property and security needs..."
                className={`${inputClass} resize-none`}
              />
            </div>

            <button type="submit" disabled={submitting} className="btn btn-primary btn-lg mt-6 w-full disabled:opacity-70">
              {submitting ? (
                <>
                  <Loader2 size={18} className="animate-spin" /> Sending...
                </>
              ) : (
                <>
                  <Send size={18} /> Send Request
                </>
              )}
            </button>

            {status.msg && (
              <p
                className={`mt-4 text-center text-sm ${
                  status.type === 'success' ? 'text-emerald-400' : 'text-red-400'
                }`}
                role="status"
              >
                {status.msg}
              </p>
            )}
          </motion.form>
        </div>
      </div>
    </section>
  )
}
