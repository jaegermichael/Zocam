import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { SERVICES } from '../data/content'

export default function Services() {
  return (
    <section id="services" className="bg-ink-950 py-24">
      <div className="container-x">
        <SectionHeader
          tag="Our Services"
          title="Comprehensive Security Solutions"
          subtitle="From CCTV to biometric access control, we design, install and maintain integrated security systems tailored to your property."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service, i) => {
            const Icon = service.icon
            return (
              <motion.article
                key={service.title}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="group overflow-hidden rounded-2xl border border-white/10 bg-ink-800 transition-all duration-300 hover:-translate-y-1.5 hover:border-brand-500/40 hover:shadow-card"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.img}
                    alt={service.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink-800 to-transparent" />
                  <span className="absolute bottom-3 left-3 grid h-11 w-11 place-items-center rounded-xl bg-brand-500 text-white shadow-glow">
                    <Icon size={22} />
                  </span>
                </div>
                <div className="p-6">
                  <h3 className="font-display text-lg font-semibold text-white">{service.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-slate-400">{service.desc}</p>
                  <a
                    href="#contact"
                    className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-400 transition-colors hover:text-brand-500"
                  >
                    Learn More
                    <ArrowRight size={15} className="transition-transform group-hover:translate-x-1" />
                  </a>
                </div>
              </motion.article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
