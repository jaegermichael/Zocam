import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { SERVICES } from '../data/content'

// Bento layout (LockPoint-style): interlocking tiles of varying size.
// Pattern tiles 9 services cleanly into a 4-column / 4-row grid on desktop.
const LAYOUT = [
  { span: 'lg:col-span-2 lg:row-span-2', featured: true }, // CCTV — hero tile
  { span: 'lg:col-span-1 lg:row-span-1', featured: false }, // Alarm
  { span: 'lg:col-span-1 lg:row-span-1', featured: false }, // Access Control
  { span: 'lg:col-span-2 lg:row-span-1', featured: true }, // Biometric — wide
  { span: 'lg:col-span-1 lg:row-span-2', featured: true }, // Electric Fencing — tall
  { span: 'lg:col-span-1 lg:row-span-1', featured: false }, // GPS
  { span: 'lg:col-span-2 lg:row-span-1', featured: true }, // Intercom — wide
  { span: 'lg:col-span-1 lg:row-span-1', featured: false }, // Cabling
  { span: 'lg:col-span-2 lg:row-span-1', featured: true }, // Maintenance — wide
]

export default function Services() {
  return (
    <section id="services" className="bg-ink-950 py-24">
      <div className="container-x">
        <SectionHeader
          tag="Our Services"
          title="Comprehensive Security Solutions"
          subtitle="From CCTV to biometric access control, we design, install and maintain integrated security systems tailored to your property."
        />

        <div className="grid auto-rows-[240px] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-flow-dense lg:auto-rows-[215px] lg:grid-cols-4">
          {SERVICES.map((service, i) => {
            const Icon = service.icon
            const { span, featured } = LAYOUT[i]
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, scale: 0.96 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.07 }}
                className={`group relative overflow-hidden rounded-2xl border border-white/10 ${span}`}
              >
                {/* Full-bleed image */}
                <img
                  src={service.img}
                  alt={service.title}
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/45 to-transparent" />

                {/* Corner icon chip */}
                <span className="absolute right-3 top-3 grid h-10 w-10 place-items-center rounded-xl bg-brand-500 text-white shadow-glow transition-transform duration-300 group-hover:-translate-y-0.5">
                  <Icon size={20} />
                </span>

                {/* Frosted glass text panel */}
                <div className="absolute inset-x-3 bottom-3">
                  <div className="rounded-xl border border-white/15 bg-white/10 p-4 backdrop-blur-md transition-colors duration-300 group-hover:border-brand-500/40">
                    <div className="flex items-start justify-between gap-2">
                      <h3
                        className={`font-display font-semibold leading-snug text-white ${
                          featured ? 'text-lg' : 'text-[0.95rem]'
                        }`}
                      >
                        {service.title}
                      </h3>
                      <ArrowUpRight
                        size={18}
                        className="mt-0.5 shrink-0 text-brand-400 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                      />
                    </div>
                    {featured && (
                      <p className="mt-1.5 line-clamp-2 text-sm leading-relaxed text-slate-200/90">
                        {service.desc}
                      </p>
                    )}
                  </div>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
