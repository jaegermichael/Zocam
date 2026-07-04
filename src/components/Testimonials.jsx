import { useEffect, useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, Star, StarHalf, Quote } from 'lucide-react'
import SectionHeader from './SectionHeader'
import { TESTIMONIALS } from '../data/content'

function Stars({ rating }) {
  const full = Math.floor(rating)
  const half = rating % 1 >= 0.5
  return (
    <div className="flex gap-1 text-brand-500">
      {Array.from({ length: full }).map((_, i) => (
        <Star key={i} size={18} fill="currentColor" />
      ))}
      {half && <StarHalf size={18} fill="currentColor" />}
    </div>
  )
}

export default function Testimonials() {
  const [current, setCurrent] = useState(0)
  const timerRef = useRef(null)
  const touchStartX = useRef(0)
  const count = TESTIMONIALS.length

  const goTo = (i) => setCurrent(((i % count) + count) % count)
  const next = () => goTo(current + 1)
  const prev = () => goTo(current - 1)

  // Autoplay
  useEffect(() => {
    timerRef.current = setInterval(() => setCurrent((c) => (c + 1) % count), 5500)
    return () => clearInterval(timerRef.current)
  }, [count])

  const resetTimer = () => {
    clearInterval(timerRef.current)
    timerRef.current = setInterval(() => setCurrent((c) => (c + 1) % count), 5500)
  }

  const handleNav = (fn) => {
    fn()
    resetTimer()
  }

  const onTouchStart = (e) => (touchStartX.current = e.touches[0].clientX)
  const onTouchEnd = (e) => {
    const diff = touchStartX.current - e.changedTouches[0].clientX
    if (Math.abs(diff) > 50) handleNav(diff > 0 ? next : prev)
  }

  return (
    <section id="testimonials" className="bg-ink-900 py-24">
      <div className="container-x">
        <SectionHeader tag="Testimonials" title="What Our Clients Say" />

        <div className="mx-auto max-w-3xl">
          <div
            className="overflow-hidden rounded-3xl"
            onTouchStart={onTouchStart}
            onTouchEnd={onTouchEnd}
          >
            <div
              className="flex transition-transform duration-500 ease-out"
              style={{ transform: `translateX(-${current * 100}%)` }}
            >
              {TESTIMONIALS.map((t) => (
                <div key={t.name} className="w-full shrink-0 px-1">
                  <div className="relative rounded-3xl border border-white/10 bg-ink-800 p-8 sm:p-10">
                    <Quote size={44} className="text-brand-500/20" />
                    <Stars rating={t.rating} />
                    <p className="mt-4 text-lg leading-relaxed text-slate-200">"{t.quote}"</p>
                    <div className="mt-6 flex items-center gap-4">
                      <div className="grid h-12 w-12 place-items-center rounded-full bg-brand-500 font-display font-bold text-white">
                        {t.initials}
                      </div>
                      <div>
                        <strong className="block font-display text-white">{t.name}</strong>
                        <span className="text-sm text-slate-400">{t.role}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Controls */}
          <div className="mt-7 flex items-center justify-center gap-5">
            <button
              onClick={() => handleNav(prev)}
              aria-label="Previous testimonial"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white transition-colors hover:border-brand-500 hover:bg-brand-500"
            >
              <ChevronLeft size={20} />
            </button>

            <div className="flex gap-2">
              {TESTIMONIALS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => handleNav(() => goTo(i))}
                  aria-label={`Go to testimonial ${i + 1}`}
                  className={`h-2.5 rounded-full transition-all ${
                    i === current ? 'w-7 bg-brand-500' : 'w-2.5 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => handleNav(next)}
              aria-label="Next testimonial"
              className="grid h-11 w-11 place-items-center rounded-full border border-white/15 text-white transition-colors hover:border-brand-500 hover:bg-brand-500"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
