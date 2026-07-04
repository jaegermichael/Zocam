import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader'
import { INDUSTRIES } from '../data/content'

export default function Industries() {
  return (
    <section id="industries" className="bg-ink-950 py-24">
      <div className="container-x">
        <SectionHeader
          tag="Industries We Serve"
          title="Security Solutions For Every Sector"
          subtitle="Wherever you need protection, ZOCam has a solution built for your environment."
        />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
          {INDUSTRIES.map((ind, i) => {
            const Icon = ind.icon
            return (
              <motion.div
                key={ind.label}
                initial={{ opacity: 0, scale: 0.92 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                className="group flex flex-col items-center gap-3 rounded-2xl border border-white/10 bg-ink-800 px-4 py-8 text-center transition-all duration-300 hover:-translate-y-1 hover:border-brand-500/40 hover:bg-ink-700"
              >
                <span className="grid h-14 w-14 place-items-center rounded-full bg-brand-500/10 text-brand-500 transition-colors group-hover:bg-brand-500 group-hover:text-white">
                  <Icon size={26} />
                </span>
                <span className="font-display text-sm font-semibold text-white">{ind.label}</span>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
