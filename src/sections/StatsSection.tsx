import { useRef, useEffect, useState } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { stats } from '../utils/data'

gsap.registerPlugin(ScrollTrigger)

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const [count, setCount] = useState(0)
  const ref = useRef<HTMLSpanElement>(null)
  const triggered = useRef(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    ScrollTrigger.create({
      trigger: el,
      start: 'top 80%',
      onEnter: () => {
        if (triggered.current) return
        triggered.current = true
        let start = 0
        const duration = 2000
        const step = target / (duration / 16)
        const timer = setInterval(() => {
          start = Math.min(start + step, target)
          setCount(Math.floor(start))
          if (start >= target) clearInterval(timer)
        }, 16)
      },
    })
  }, [target])

  return (
    <span ref={ref} className="stat-number">
      {count}{suffix}
    </span>
  )
}

export default function StatsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(labelRef.current,
        { opacity: 0, x: -30 },
        {
          opacity: 1, x: 0, duration: 0.8,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none reverse' },
        }
      )

      gsap.fromTo('.stat-card',
        { y: 60, opacity: 0, scale: 0.85 },
        {
          y: 0, opacity: 1, scale: 1,
          stagger: 0.12, duration: 0.8, ease: 'back.out(1.4)',
          scrollTrigger: { trigger: '.stats-grid', start: 'top 75%', toggleActions: 'play none none reverse' },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative px-6 md:px-16 py-24 overflow-hidden"
    >
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-full h-px bg-gradient-to-r from-transparent via-[#00f5ff]/10 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div ref={labelRef} className="flex items-center gap-4 mb-16">
          <div className="h-line" />
          <span className="section-label">BY THE NUMBERS</span>
        </div>

        <div className="stats-grid grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="stat-card glass-card rounded-2xl p-8 text-center glow-border-cyan group hover:scale-105 transition-all duration-300"
            >
              <AnimatedCounter target={stat.value} suffix={stat.suffix} />
              <p className="font-heading text-sm font-medium text-text-secondary mt-2 uppercase tracking-widest">
                {stat.label}
              </p>
              <div className="mt-4 h-px w-0 group-hover:w-full mx-auto transition-all duration-500 bg-gradient-to-r from-[#00f5ff] to-[#b44fff]" />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
