import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import ParticleCanvas from '../components/ParticleCanvas'

// Animated API flow node — pure CSS/SVG decoration
function ApiFlowNode({ x, y, label, delay }: { x: string; y: string; label: string; delay: number }) {
  return (
    <div
      className="absolute hidden lg:flex items-center gap-2 font-mono text-[10px] tracking-widest px-3 py-1.5 rounded-full glass-card border border-[#00f5ff]/15 text-[#00f5ff]/50"
      style={{ left: x, top: y, animationDelay: `${delay}s` }}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-[#00f5ff] animate-pulse" style={{ animationDelay: `${delay}s` }} />
      {label}
    </div>
  )
}

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const titleRef = useRef<HTMLDivElement>(null)
  const subtitleRef = useRef<HTMLDivElement>(null)
  const badgeRef = useRef<HTMLDivElement>(null)
  const scrollIndicatorRef = useRef<HTMLDivElement>(null)
  const bgImgRef = useRef<HTMLDivElement>(null)
  const nodesRef = useRef<HTMLDivElement>(null)
  const tagsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.3 })

      // Background image reveal with scale
      tl.fromTo(bgImgRef.current,
        { scale: 1.15, opacity: 0 },
        { scale: 1, opacity: 1, duration: 2.5, ease: 'expo.out' },
        0
      )

      // Floating API nodes
      tl.fromTo('.api-node',
        { opacity: 0, scale: 0.7 },
        { opacity: 1, scale: 1, stagger: 0.2, duration: 0.8, ease: 'back.out(1.7)' },
        1.2
      )

      // Badge
      tl.fromTo(badgeRef.current,
        { y: 30, opacity: 0, scale: 0.8 },
        { y: 0, opacity: 1, scale: 1, duration: 0.8, ease: 'back.out(1.7)' },
        0.4
      )

      // Title characters stagger
      const chars = titleRef.current?.querySelectorAll('.hero-char')
      if (chars) {
        tl.fromTo(chars,
          { y: '110%', opacity: 0, rotateX: -60 },
          { y: '0%', opacity: 1, rotateX: 0, stagger: 0.04, duration: 1.0, ease: 'expo.out' },
          0.5
        )
      }

      // Roles
      tl.fromTo('.hero-role',
        { x: -30, opacity: 0 },
        { x: 0, opacity: 1, stagger: 0.15, duration: 0.8, ease: 'expo.out' },
        1.2
      )

      // Subtitle & CTAs
      tl.fromTo(subtitleRef.current,
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, ease: 'expo.out' },
        1.5
      )

      // Scroll indicator
      tl.fromTo(scrollIndicatorRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'expo.out' },
        1.8
      )

      // Floating pulse on API tags
      gsap.to('.tech-tag', {
        y: -6,
        stagger: { each: 0.4, from: 'random' },
        duration: 2.5,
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
      id="hero"
      className="section-full relative flex flex-col items-center justify-center overflow-hidden"
      style={{ minHeight: '100svh' }}
    >
      {/* Background Image */}
      <div
        ref={bgImgRef}
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url(/hero_bg.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-[#020408]/40 via-transparent to-[#020408]" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#020408]/70 via-transparent to-[#020408]/70" />
      </div>

      {/* Particle network */}
      <ParticleCanvas />

      {/* Grid overlay */}
      <div className="absolute inset-0 grid-bg opacity-25 z-[2]" />

      {/* Scan line */}
      <div className="absolute inset-0 scanline-effect z-[3] pointer-events-none" />

      {/* Floating API nodes */}
      <div ref={nodesRef} className="absolute inset-0 z-[4] pointer-events-none">
        <div className="api-node absolute top-[22%] left-[8%] hidden lg:flex items-center gap-2 font-mono text-[10px] tracking-widest px-3 py-1.5 rounded-full glass-card border border-[#00f5ff]/15 text-[#00f5ff]/60">
          <span className="w-1.5 h-1.5 rounded-full bg-[#00f5ff] animate-pulse" />
          POST /api/tasks
        </div>
        <div className="api-node absolute top-[35%] right-[7%] hidden lg:flex items-center gap-2 font-mono text-[10px] tracking-widest px-3 py-1.5 rounded-full glass-card border border-[#b44fff]/15 text-[#b44fff]/60">
          <span className="w-1.5 h-1.5 rounded-full bg-[#b44fff] animate-pulse" style={{ animationDelay: '0.5s' }} />
          Claude API ✓
        </div>
        <div className="api-node absolute bottom-[32%] left-[6%] hidden lg:flex items-center gap-2 font-mono text-[10px] tracking-widest px-3 py-1.5 rounded-full glass-card border border-[#39ff14]/15 text-[#39ff14]/60">
          <span className="w-1.5 h-1.5 rounded-full bg-[#39ff14] animate-pulse" style={{ animationDelay: '1s' }} />
          DB: 200 OK
        </div>
        <div className="api-node absolute top-[55%] right-[9%] hidden lg:flex items-center gap-2 font-mono text-[10px] tracking-widest px-3 py-1.5 rounded-full glass-card border border-[#ffd700]/15 text-[#ffd700]/60">
          <span className="w-1.5 h-1.5 rounded-full bg-[#ffd700] animate-pulse" style={{ animationDelay: '1.5s' }} />
          Webhook → Slack
        </div>
      </div>

      {/* Center content */}
      <div className="relative z-10 flex flex-col items-center text-center px-4 w-full max-w-[1400px]">

        {/* Badge */}
        <div
          ref={badgeRef}
          className="mb-8 inline-flex items-center gap-3 px-5 py-2 rounded-full glass-card glow-border-cyan"
        >
          <span className="w-2 h-2 rounded-full bg-[#00f5ff] animate-pulse" />
          <span className="font-mono text-xs text-[#00f5ff] tracking-widest uppercase">
            Kerala, India · VIT Bhopal · Available for Opportunities
          </span>
          <span className="w-2 h-2 rounded-full bg-[#b44fff] animate-pulse" style={{ animationDelay: '0.7s' }} />
        </div>

        {/* Hero Title */}
        <div
          ref={titleRef}
          className="overflow-hidden"
          style={{ perspective: '1000px' }}
        >
          {['SREERAM', 'A'].map((part, pi) => (
            <div key={pi} className="overflow-hidden leading-none">
              <div className="text-hero inline-block tracking-wide" style={{ fontFamily: 'Bebas Neue, sans-serif' }}>
                {part.split('').map((char, ci) => (
                  <span
                    key={ci}
                    className="hero-char inline-block"
                    style={{
                      color: '#fff',
                      textShadow: '0 0 40px rgba(0,245,255,0.3), 0 0 80px rgba(0,245,255,0.1)',
                    }}
                  >
                    {char}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Role titles */}
        <div className="mt-6 mb-4 flex flex-col sm:flex-row items-center gap-2 sm:gap-4">
          <span className="hero-role font-heading font-semibold text-xl md:text-2xl gradient-text-cyan tracking-wide">
            Backend Developer
          </span>
          <span className="hidden sm:block text-white/20 text-2xl">·</span>
          <span className="hero-role font-heading font-semibold text-xl md:text-2xl gradient-text-violet tracking-wide">
            AI Automation Engineer
          </span>
        </div>

        {/* Animated accent line */}
        <div className="my-5 w-32 h-px bg-gradient-to-r from-transparent via-[#00f5ff] to-transparent" />

        {/* Tagline + CTAs */}
        <div ref={subtitleRef}>
          <p className="font-heading text-base md:text-lg text-text-secondary max-w-2xl leading-relaxed mb-8">
            Building AI-Powered Systems, Automation Workflows,<br className="hidden md:block" />
            and Scalable Backend Applications.
          </p>

          {/* Tech tags */}
          <div ref={tagsRef} className="flex flex-wrap items-center justify-center gap-2 mb-10">
            {['LLM Integration', 'REST APIs', 'Python', 'Node.js', 'Supabase', 'Webhook Automation'].map((tag) => (
              <span
                key={tag}
                className="tech-tag font-mono text-[11px] px-3 py-1.5 rounded-full border border-[#00f5ff]/15 text-[#00f5ff]/70 bg-[#00f5ff]/5 tracking-wide"
              >
                {tag}
              </span>
            ))}
          </div>

          {/* CTAs */}
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="#projects"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="cta-btn group flex items-center gap-3 px-8 py-3.5 rounded-full font-heading font-semibold text-sm bg-gradient-to-r from-[#00f5ff] to-[#0080ff] text-[#020408] hover:shadow-[0_0_40px_rgba(0,245,255,0.5)] transition-all duration-300"
            >
              View Projects
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M1 7h12M8 2l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="cta-btn flex items-center gap-3 px-8 py-3.5 rounded-full font-heading font-semibold text-sm text-text-primary glow-border-cyan hover:bg-white/5 transition-all duration-300"
            >
              Contact Me
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div
        ref={scrollIndicatorRef}
        className="scroll-indicator absolute bottom-10 left-1/2 -translate-x-1/2 z-10"
      >
        <span className="font-mono text-[10px] tracking-[0.3em] text-text-secondary uppercase">Scroll</span>
        <div className="w-px h-12 mx-auto bg-gradient-to-b from-[#00f5ff] to-transparent mt-2" />
      </div>

      {/* Corner stats */}
      <div className="absolute top-24 left-6 z-10 hidden lg:block">
        <div className="font-mono text-[10px] text-text-secondary/40 tracking-widest space-y-1">
          <div>CGPA: 7.45</div>
          <div>VIT Bhopal · CSE</div>
          <div className="text-[#00f5ff]/40">// 2022–2026</div>
        </div>
      </div>
      <div className="absolute top-24 right-6 z-10 hidden lg:block text-right">
        <div className="font-mono text-[10px] text-text-secondary/40 tracking-widest space-y-1">
          <div>BUILD v2.0.0</div>
          <div>STATUS: ONLINE</div>
          <div className="text-[#b44fff]/40">// AI ENGINEER</div>
        </div>
      </div>
    </section>
  )
}
