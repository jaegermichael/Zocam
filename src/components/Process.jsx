import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader'
import { PROCESS } from '../data/content'

export default function Process() {
  return (
    <section id="process" className="bg-ink-950 py-24">
      <div className="container-x">
        <SectionHeader
          tag="Our Process"
          title="How It Works"
          subtitle="A clear, proven process from first contact to ongoing protection."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {PROCESS.map((step, i) => {
            const Icon = step.icon
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
                className="group relative overflow-hidden rounded-2xl border border-white/10 bg-ink-800 p-7 transition-colors hover:border-brand-500/40"
              >
                <span className="pointer-events-none absolute -right-2 -top-4 font-display text-7xl font-extrabold text-white/5 transition-colors group-hover:text-brand-500/10">
                  {step.num}
                </span>
                <span className="grid h-12 w-12 place-items-center rounded-xl bg-brand-500/10 text-brand-500">
                  <Icon size={24} />
                </span>
                <h3 className="mt-4 font-display text-lg font-semibold text-white">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{step.desc}</p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
