import { motion } from 'framer-motion'
import { Award } from 'lucide-react'
import { WHY_US } from '../data/content'

export default function WhyUs() {
  return (
    <section id="why-us" className="bg-ink-900 py-24">
      <div className="container-x grid items-center gap-14 lg:grid-cols-2">
        {/* Media */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="relative"
        >
          <img
            src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=1000&q=80"
            alt="AI-powered CCTV control room monitoring operations"
            className="w-full rounded-3xl border border-white/10 object-cover shadow-card"
          />
          <div className="absolute -bottom-6 -right-4 flex items-center gap-3 rounded-2xl bg-brand-500 px-5 py-4 text-white shadow-glow sm:-right-6">
            <Award size={30} />
            <div className="leading-tight">
              <strong className="block font-display text-lg font-bold">15+ Years</strong>
              <span className="text-xs text-white/80">Industry Experience</span>
            </div>
          </div>
        </motion.div>

        {/* Content */}
        <div>
          <span className="section-tag">Why Choose ZOCam</span>
          <h2 className="mt-4 font-display text-3xl font-bold text-white sm:text-4xl">
            Security Expertise You Can Trust
          </h2>
          <p className="mt-4 text-slate-400">
            We combine professional-grade equipment, skilled technicians, and honest pricing to
            deliver security systems that actually work — when it matters most.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            {WHY_US.map((item, i) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: i * 0.06 }}
                  className="rounded-xl border border-white/10 bg-ink-800 p-5 transition-colors hover:border-brand-500/40"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-lg bg-brand-500/10 text-brand-500">
                    <Icon size={22} />
                  </span>
                  <h4 className="mt-3 font-display text-base font-semibold text-white">{item.title}</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{item.desc}</p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
