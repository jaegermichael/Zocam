import { motion } from 'framer-motion'
import { STATS } from '../data/content'
import useCountUp from '../hooks/useCountUp'

function StatItem({ stat, index }) {
  const Icon = stat.icon
  const { ref, value } = useCountUp(stat.target)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.08 }}
      className="flex flex-col items-center text-center"
    >
      <span className="mb-3 grid h-14 w-14 place-items-center rounded-xl bg-brand-500/10 text-brand-500">
        <Icon size={26} />
      </span>
      <h3 className="font-display text-3xl font-extrabold text-white sm:text-4xl">
        {stat.display ?? `${value.toLocaleString()}${stat.suffix ?? ''}`}
      </h3>
      <p className="mt-1 text-sm text-slate-400">{stat.label}</p>
    </motion.div>
  )
}

export default function Stats() {
  return (
    <section id="trust" className="border-y border-white/5 bg-ink-900 py-16">
      <div className="container-x grid grid-cols-2 gap-10 sm:grid-cols-3 lg:grid-cols-5">
        {STATS.map((stat, i) => (
          <StatItem key={stat.label} stat={stat} index={i} />
        ))}
      </div>
    </section>
  )
}
