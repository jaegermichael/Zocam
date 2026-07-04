import { motion } from 'framer-motion'
import { CircleCheck, FileText, PhoneCall, ArrowRight } from 'lucide-react'
import { CATEGORIES } from '../data/content'

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-[74px]">
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <img
          src="https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=2000&q=80"
          alt="Security monitoring control room with CCTV surveillance"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-ink-950/95 via-ink-950/85 to-ink-950" />
        <div className="absolute inset-0 bg-grid-lines [background-size:44px_44px] opacity-40" />
      </div>

      <div className="container-x flex min-h-[calc(100vh-74px)] flex-col justify-center py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          <span className="section-tag">
            <CircleCheck size={14} /> Zimbabwe's Trusted Security Partner Since 2010
          </span>
          <h1 className="mt-6 font-display text-4xl font-extrabold leading-[1.05] text-white sm:text-6xl md:text-7xl">
            Protecting What <span className="text-brand-500">Matters Most</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
            Professional security solutions for homes, businesses, schools, and industrial
            facilities across Zimbabwe.
          </p>
          <div className="mt-9 flex flex-wrap gap-4">
            <a href="#contact" className="btn btn-primary btn-lg !px-7 !py-3.5">
              <FileText size={18} /> Get a Free Quote
            </a>
            <a href="#contact" className="btn btn-outline btn-lg !px-7 !py-3.5">
              <PhoneCall size={18} /> Contact Us
            </a>
          </div>
        </motion.div>

        {/* Category tiles (Custo style) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.25, ease: 'easeOut' }}
          className="mt-16 grid grid-cols-2 gap-4 md:grid-cols-4"
        >
          {CATEGORIES.map((cat) => {
            const Icon = cat.icon
            return (
              <a
                key={cat.title}
                href="#services"
                className="group relative overflow-hidden rounded-2xl border border-white/10"
              >
                <img
                  src={cat.img}
                  alt={cat.title}
                  className="h-36 w-full object-cover transition-transform duration-500 group-hover:scale-110 sm:h-44"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-ink-950 via-ink-950/40 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-center gap-2.5 p-4">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-brand-500 text-white">
                    <Icon size={18} />
                  </span>
                  <span className="font-display text-sm font-semibold text-white">{cat.title}</span>
                  <ArrowRight
                    size={16}
                    className="ml-auto text-brand-400 opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </div>
              </a>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
