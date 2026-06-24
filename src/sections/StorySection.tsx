import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const lines = [
  { text: 'Intelligence is only', accent: false },
  { text: 'as useful as the', accent: false },
  { text: 'systems it powers.', accent: true },
]

const pillars = [
  {
    icon: '⚙️',
    title: 'Backend Engineering',
    desc: 'REST APIs, authentication systems, and scalable database-driven services.',
  },
  {
    icon: '🤖',
    title: 'AI Automation',
    desc: 'LLM pipelines, prompt engineering, and intelligent workflow orchestration.',
  },
  {
    icon: '🔗',
    title: 'System Integration',
    desc: 'Webhooks, event-driven services, and third-party API integrations.',
  },
]

export default function StorySection() {
  const sectionRef = useRef<HTMLElement>(null)
  const linesRef = useRef<HTMLDivElement>(null)
  const pillarsRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)
  const bg1Ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Parallax bg orb
      gsap.to(bg1Ref.current, {
        y: -100,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      })

      // Label
      gsap.fromTo(labelRef.current,
        { opacity: 0, x: -30 },
        {
          opacity: 1, x: 0, duration: 0.8,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none reverse' },
        }
      )

      // Text line reveals
      const lineEls = linesRef.current?.querySelectorAll('.story-line-inner')
      if (lineEls) {
        gsap.fromTo(lineEls,
          { y: '100%', opacity: 0 },
          {
            y: '0%', opacity: 1, stagger: 0.18, duration: 1.0, ease: 'expo.out',
            scrollTrigger: { trigger: linesRef.current, start: 'top 70%', toggleActions: 'play none none reverse' },
          }
        )
      }

      // Pillar cards
      gsap.fromTo('.pillar-card',
        { y: 50, opacity: 0, scale: 0.9 },
        {
          y: 0, opacity: 1, scale: 1, stagger: 0.12, duration: 0.8, ease: 'back.out(1.4)',
          scrollTrigger: { trigger: pillarsRef.current, start: 'top 75%', toggleActions: 'play none none reverse' },
        }
      )

      // Pillar cards hover pulse
      gsap.to('.pillar-card', {
        y: -4,
        stagger: 0.3,
        duration: 2,
        ease: 'sine.inOut',
        yoyo: true,
        repeat: -1,
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="story"
      className="section-full relative flex flex-col items-start justify-center px-6 md:px-16 py-32"
      style={{ minHeight: '100vh' }}
    >
      {/* Background orbs */}
      <div ref={bg1Ref} className="absolute top-1/3 right-1/4 w-96 h-96 rounded-full blur-[120px] opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #b44fff, transparent)' }}
      />
      <div className="absolute bottom-1/4 left-1/4 w-80 h-80 rounded-full blur-[100px] opacity-8 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #00f5ff, transparent)' }}
      />

      <div className="relative z-10 max-w-7xl w-full mx-auto">
        {/* Section label */}
        <div ref={labelRef} className="flex items-center gap-4 mb-16">
          <div className="h-line" />
          <span className="section-label">[ 01 ] — THE STORY</span>
        </div>

        {/* Main quote */}
        <div ref={linesRef} className="mb-16">
          {lines.map((line, i) => (
            <div key={i} className="overflow-hidden leading-none mb-2">
              <div
                className={`story-line-inner text-display ${
                  line.accent ? 'gradient-text-cyan' : 'text-text-primary'
                }`}
              >
                {line.text}
              </div>
            </div>
          ))}
        </div>

        {/* Animated data flow bar */}
        <div className="relative mb-16 h-8 flex items-center overflow-hidden rounded-full bg-white/[0.02] border border-white/[0.04]">
          <div className="absolute left-0 flex gap-8 items-center px-4">
            {['Slack Event →', 'Claude AI →', 'Task Extracted →', 'DB Saved →', 'Notified ✓', 'Slack Event →', 'Claude AI →', 'Task Extracted →'].map((step, i) => (
              <span key={i} className="font-mono text-[10px] whitespace-nowrap text-[#00f5ff]/50 tracking-widest">
                {step}
              </span>
            ))}
          </div>
          <div className="absolute right-0 w-24 h-full bg-gradient-to-l from-[#020408] to-transparent pointer-events-none" />
          <div className="absolute left-0 w-24 h-full bg-gradient-to-r from-[#020408] to-transparent pointer-events-none" />
        </div>

        {/* Three pillars */}
        <div ref={pillarsRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 border-t border-dark-border pt-10">
          {pillars.map((p, i) => (
            <div key={i} className="pillar-card flex flex-col gap-3">
              <div className="flex items-center gap-3">
                <span className="text-xl">{p.icon}</span>
                <div className="w-8 h-px bg-[#00f5ff]" />
              </div>
              <h3 className="font-heading font-semibold text-lg text-text-primary">{p.title}</h3>
              <p className="font-body text-text-secondary text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>

        {/* Floating stats */}
        <div className="mt-20 flex flex-wrap gap-10">
          {[
            { num: '10+', label: 'Projects Shipped' },
            { num: '3+', label: 'Years Building' },
            { num: '2', label: 'IBM Certifications' },
          ].map((s, i) => (
            <div key={i} className="flex items-baseline gap-3">
              <span className="font-display text-5xl gradient-text-full">{s.num}</span>
              <span className="font-heading text-sm text-text-secondary uppercase tracking-widest">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
