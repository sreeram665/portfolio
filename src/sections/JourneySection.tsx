import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { timeline, certifications } from '../utils/data'

gsap.registerPlugin(ScrollTrigger)

const typeColors: Record<string, string> = {
  education: '#00f5ff',
  milestone: '#b44fff',
  project: '#39ff14',
  certification: '#ffd700',
}

const typeLabels: Record<string, string> = {
  education: 'EDUCATION',
  milestone: 'MILESTONE',
  project: 'PROJECT',
  certification: '★ CERTIFICATION',
}

const typeIcons: Record<string, string> = {
  education: '🎓',
  milestone: '⚡',
  project: '🚀',
  certification: '🏅',
}

export default function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)
  const certRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(labelRef.current,
        { opacity: 0, x: -30 },
        {
          opacity: 1, x: 0, duration: 0.8,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none reverse' },
        }
      )

      // Timeline line grow
      gsap.fromTo(lineRef.current,
        { scaleY: 0 },
        {
          scaleY: 1, duration: 1.5, ease: 'expo.out',
          scrollTrigger: { trigger: '.journey-grid', start: 'top 75%', toggleActions: 'play none none reverse' },
        }
      )

      // Timeline items
      gsap.fromTo('.timeline-item',
        { x: 60, opacity: 0 },
        {
          x: 0, opacity: 1, stagger: 0.15, duration: 0.8, ease: 'expo.out',
          scrollTrigger: { trigger: '.journey-grid', start: 'top 70%', toggleActions: 'play none none reverse' },
        }
      )

      // Year labels
      gsap.fromTo('.year-label',
        { x: -40, opacity: 0 },
        {
          x: 0, opacity: 1, stagger: 0.15, duration: 0.8, ease: 'expo.out',
          scrollTrigger: { trigger: '.journey-grid', start: 'top 70%', toggleActions: 'play none none reverse' },
        }
      )

      // Cert cards
      gsap.fromTo('.cert-card',
        { y: 50, opacity: 0, scale: 0.9 },
        {
          y: 0, opacity: 1, scale: 1, stagger: 0.2, duration: 0.8, ease: 'back.out(1.4)',
          scrollTrigger: { trigger: certRef.current, start: 'top 80%', toggleActions: 'play none none reverse' },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="journey"
      className="section-full relative px-6 md:px-16 py-32 overflow-hidden"
    >
      <div className="absolute inset-0 grid-bg opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Label */}
        <div ref={labelRef} className="flex items-center gap-4 mb-4">
          <div className="h-line" />
          <span className="section-label">[ 06 ] — THE JOURNEY</span>
        </div>
        <div className="mb-20">
          <h2 className="text-section text-text-primary mb-4">
            From curiosity to<br />
            <span className="gradient-text-violet">intelligent systems.</span>
          </h2>
        </div>

        {/* Timeline */}
        <div className="journey-grid relative">
          {/* Vertical line */}
          <div
            ref={lineRef}
            className="timeline-line absolute left-[140px] md:left-[180px] top-0 bottom-0 origin-top hidden md:block"
          />

          <div className="space-y-10">
            {timeline.map((item, i) => {
              const color = typeColors[item.type]
              return (
                <div key={i} className="flex gap-6 md:gap-0 items-start">
                  {/* Year - Desktop */}
                  <div className="year-label hidden md:block w-40 shrink-0 pt-1 text-right pr-10">
                    <span className="font-display text-3xl" style={{ color }}>{item.year}</span>
                  </div>

                  {/* Dot */}
                  <div className="relative hidden md:flex items-center justify-center shrink-0 pt-2" style={{ width: '40px' }}>
                    <div
                      className="w-3 h-3 rounded-full z-10 flex items-center justify-center"
                      style={{ background: color, boxShadow: `0 0 12px ${color}, 0 0 24px ${color}40` }}
                    />
                  </div>

                  {/* Card */}
                  <div
                    className="timeline-item flex-1 glass-card rounded-xl p-6 ml-0 md:ml-6 group transition-all duration-300"
                    style={{ borderColor: color + '20' }}
                  >
                    <div className="flex items-start gap-3 mb-3 flex-wrap">
                      <span className="text-lg">{typeIcons[item.type]}</span>
                      <span
                        className="font-mono text-[10px] tracking-widest px-2 py-0.5 rounded self-center"
                        style={{ color, background: color + '15' }}
                      >
                        {typeLabels[item.type]}
                      </span>
                      <span className="md:hidden font-display text-2xl self-center" style={{ color }}>{item.year}</span>
                    </div>
                    <h3 className="font-heading text-xl font-semibold text-text-primary mb-1">{item.title}</h3>
                    <p className="font-mono text-xs tracking-widest mb-3" style={{ color }}>{item.role}</p>
                    <p className="text-text-secondary font-body leading-relaxed text-sm">{item.description}</p>
                    <div
                      className="h-px w-0 group-hover:w-full mt-4 transition-all duration-500"
                      style={{ background: `linear-gradient(90deg, ${color}, transparent)` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>

          {/* Future placeholder */}
          <div className="flex gap-6 md:gap-0 items-start mt-10">
            <div className="year-label hidden md:block w-40 shrink-0 pt-1 text-right pr-10">
              <span className="font-display text-3xl text-text-secondary/20">2026+</span>
            </div>
            <div className="relative hidden md:flex items-center justify-center shrink-0 pt-2" style={{ width: '40px' }}>
              <div className="w-3 h-3 rounded-full border border-text-secondary/20 animate-pulse" />
            </div>
            <div className="timeline-item flex-1 ml-0 md:ml-6 glass-card rounded-xl p-6 border-dashed border-text-secondary/10">
              <span className="font-mono text-xs text-text-secondary/30 tracking-widest">IN PROGRESS</span>
              <p className="font-heading text-xl font-semibold text-text-secondary/30 mt-2">The next chapter is being built...</p>
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div ref={certRef} className="mt-24">
          <div className="flex items-center gap-4 mb-10">
            <div className="h-line" />
            <span className="section-label">CERTIFICATIONS</span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {certifications.map((cert, i) => (
              <div
                key={i}
                className="cert-card glass-card rounded-xl p-6 flex items-start gap-5 group hover:scale-[1.02] transition-all duration-300"
                style={{ borderColor: cert.color + '25' }}
              >
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center text-2xl shrink-0"
                  style={{ background: cert.color + '15', border: `1px solid ${cert.color}30` }}
                >
                  {cert.icon}
                </div>
                <div className="flex-1">
                  <div className="font-mono text-[10px] tracking-widest mb-1" style={{ color: cert.color }}>
                    {cert.issuer} · {cert.year}
                  </div>
                  <h4 className="font-heading font-semibold text-base text-text-primary leading-snug">
                    {cert.title}
                  </h4>
                  <div
                    className="h-px w-0 group-hover:w-full mt-3 transition-all duration-500"
                    style={{ background: `linear-gradient(90deg, ${cert.color}, transparent)` }}
                  />
                </div>
                <div
                  className="w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-1"
                  style={{ background: cert.color + '20', border: `1px solid ${cert.color}40` }}
                >
                  <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                    <path d="M2 5l2.5 2.5L8 2.5" stroke={cert.color} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
