import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { projects } from '../utils/data'

gsap.registerPlugin(ScrollTrigger)

export default function HorizontalScrollSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const track = trackRef.current
      if (!track) return

      const totalWidth = track.scrollWidth - window.innerWidth

      gsap.fromTo(labelRef.current,
        { opacity: 0, y: 20 },
        {
          opacity: 1, y: 0, duration: 0.8,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none reverse' },
        }
      )

      gsap.to(track, {
        x: -totalWidth,
        ease: 'none',
        scrollTrigger: {
          trigger: sectionRef.current,
          pin: true,
          scrub: 1,
          start: 'top top',
          end: () => `+=${totalWidth + window.innerWidth * 0.5}`,
          invalidateOnRefresh: true,
        },
      })

      gsap.fromTo('.h-card',
        { opacity: 0, y: 60 },
        {
          opacity: 1, y: 0, stagger: 0.12, duration: 1, ease: 'expo.out',
          scrollTrigger: { trigger: sectionRef.current, start: 'top 80%', toggleActions: 'play none none none' },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-[#020408]"
      style={{ height: '100vh' }}
    >
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none z-0" />

      {/* Heading */}
      <div ref={labelRef} className="absolute top-16 left-8 md:left-16 z-10">
        <div className="flex items-center gap-4 mb-4">
          <div className="h-line" />
          <span className="section-label">[ 04 ] — PROJECT SHOWCASE</span>
        </div>
        <h2 className="text-section text-text-primary">
          Explore the <span className="gradient-text-gold">build.</span>
        </h2>
        <p className="text-text-secondary font-body text-sm mt-2">Scroll to navigate →</p>
      </div>

      {/* Horizontal track */}
      <div
        ref={trackRef}
        className="h-scroll-track absolute top-0 left-0 h-full flex items-center"
        style={{ paddingLeft: '8rem', paddingRight: '8rem', gap: '2rem' }}
      >
        {/* Spacer */}
        <div className="shrink-0 w-80 opacity-0" />

        {projects.map((project, i) => (
          <div
            key={project.id}
            className="h-card shrink-0 relative rounded-2xl overflow-hidden glass-card"
            style={{ width: '420px', height: '570px', borderColor: project.color + '20' }}
          >
            {/* Image */}
            <div className="absolute inset-0">
              <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
              <div
                className="absolute inset-0"
                style={{ background: `linear-gradient(to top, #020408 0%, ${project.color}10 50%, transparent 100%)` }}
              />
            </div>

            {/* Content */}
            <div className="absolute inset-0 flex flex-col justify-end p-8">
              <div className="mb-3 flex gap-2 flex-wrap">
                <span
                  className="font-mono text-[10px] tracking-widest px-3 py-1 rounded-full border"
                  style={{ color: project.color, borderColor: project.color + '40', background: '#020408aa' }}
                >
                  {project.category}
                </span>
                {project.flagship && (
                  <span className="font-mono text-[10px] tracking-widest px-3 py-1 rounded-full border"
                    style={{ color: '#ffd700', borderColor: '#ffd70040', background: '#020408aa' }}>
                    ★ Flagship
                  </span>
                )}
              </div>

              <h3 className="font-display text-4xl text-white tracking-wide mb-2 leading-tight">
                {project.title}
              </h3>
              <p className="font-mono text-xs mb-4" style={{ color: project.color }}>
                {project.subtitle}
              </p>
              <p className="text-text-secondary text-sm leading-relaxed mb-5 line-clamp-3">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tech.slice(0, 3).map(t => (
                  <span key={t} className="font-mono text-[10px] px-2 py-1 rounded"
                    style={{ color: project.color, background: project.color + '15' }}>
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex items-center justify-between">
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-sm font-heading font-medium text-text-secondary hover:text-text-primary transition-colors"
                  onClick={e => e.stopPropagation()}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                  </svg>
                  View Code
                </a>
                <span className="font-display text-7xl text-white/5 select-none">0{i + 1}</span>
              </div>
            </div>

            <div
              className="absolute top-0 left-0 right-0 h-0.5"
              style={{ background: `linear-gradient(90deg, transparent, ${project.color}, transparent)` }}
            />
          </div>
        ))}

        {/* End card */}
        <div className="h-card shrink-0 w-72 h-80 rounded-2xl glass-card flex flex-col items-center justify-center glow-border-cyan">
          <div className="font-display text-5xl gradient-text-full mb-4">∞</div>
          <p className="font-heading text-sm text-text-secondary text-center px-6">
            More AI systems in development.
          </p>
          <a
            href="https://github.com/sreeram665"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex items-center gap-2 px-5 py-2 rounded-full border border-[#00f5ff]/30 text-sm font-heading text-[#00f5ff] hover:bg-[#00f5ff]/10 transition-all"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            GitHub
          </a>
        </div>
      </div>
    </section>
  )
}
