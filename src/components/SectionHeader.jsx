import { motion } from 'framer-motion'

export default function SectionHeader({ tag, title, subtitle, light = false, center = true }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`mb-14 max-w-2xl ${center ? 'mx-auto text-center' : ''}`}
    >
      {tag && <span className="section-tag">{tag}</span>}
      <h2
        className={`mt-4 text-3xl font-bold leading-tight sm:text-4xl md:text-[2.6rem] ${
          light ? 'text-ink-900' : 'text-white'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-4 text-base leading-relaxed ${light ? 'text-slate-600' : 'text-slate-400'}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}
