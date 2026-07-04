import { motion } from 'framer-motion'
import { FileText, Phone } from 'lucide-react'
import { COMPANY } from '../data/content'

export default function CTA() {
  return (
    <section className="relative overflow-hidden py-24">
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&w=2000&q=80"
          alt="CCTV security background"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-ink-950/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-600/40 to-transparent" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="container-x text-center"
      >
        <h2 className="font-display text-3xl font-bold text-white sm:text-4xl md:text-5xl">
          Need Reliable Security Solutions?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-lg text-slate-300">
          Get a free consultation and secure your property today.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a href="#contact" className="btn btn-primary btn-lg !px-7 !py-3.5">
            <FileText size={18} /> Request Quote
          </a>
          <a href={COMPANY.phoneHref} className="btn btn-outline btn-lg !px-7 !py-3.5">
            <Phone size={18} /> Call Now
          </a>
        </div>
      </motion.div>
    </section>
  )
}
