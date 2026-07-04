import { motion } from 'framer-motion'
import SectionHeader from './SectionHeader'
import { PROJECTS } from '../data/content'

export default function Projects() {
  return (
    <section id="projects" className="bg-ink-900 py-24">
      <div className="container-x">
        <SectionHeader
          tag="Our Work"
          title="Featured Projects"
          subtitle="A selection of security installations delivered for our clients across Zimbabwe."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PROJECTS.map((project, i) => (
            <motion.article
              key={project.title}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group overflow-hidden rounded-2xl border border-white/10 bg-ink-800"
            >
              <div className="relative h-52 overflow-hidden">
                <img
                  src={project.img}
                  alt={project.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-800/90 to-transparent" />
                <span className="absolute left-3 top-3 rounded-full bg-brand-500 px-3 py-1 text-xs font-semibold text-white">
                  {project.tag}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-display text-base font-semibold leading-snug text-white">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">{project.desc}</p>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
