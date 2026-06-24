import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const focusAreas = [
  { icon: '⚙️', label: 'Backend Engineering', desc: 'Node.js · Python · Express.js · REST APIs' },
  { icon: '🤖', label: 'AI Automation', desc: 'Claude API · OpenAI · LLM Pipelines' },
  { icon: '🗄️', label: 'Databases', desc: 'PostgreSQL · Supabase · MongoDB · MySQL' },
  { icon: '🔗', label: 'System Integration', desc: 'Webhooks · Slack API · Event-Driven Systems' },
]

// Mini pipeline diagram component
function PipelineDiagram() {
  const steps = [
    { label: 'Input', color: '#00f5ff', icon: '📥' },
    { label: 'LLM', color: '#b44fff', icon: '🤖' },
    { label: 'Process', color: '#ffd700', icon: '⚙️' },
    { label: 'DB', color: '#39ff14', icon: '🗄️' },
    { label: 'Output', color: '#00f5ff', icon: '📤' },
  ]

  return (
    <div className="flex items-center gap-1 flex-wrap justify-center">
      {steps.map((step, i) => (
        <div key={i} className="flex items-center gap-1">
          <div
            className="flex flex-col items-center gap-1 px-3 py-2 rounded-lg glass-card border text-center"
            style={{ borderColor: step.color + '30' }}
          >
            <span className="text-sm">{step.icon}</span>
            <span className="font-mono text-[9px]" style={{ color: step.color }}>{step.label}</span>
          </div>
          {i < steps.length - 1 && (
            <div className="flex items-center gap-0.5">
              {[0, 1, 2].map(d => (
                <div
                  key={d}
                  className="w-1 h-px rounded"
                  style={{
                    background: step.color,
                    opacity: 0.4 + d * 0.2,
                    animationDelay: `${d * 0.2}s`,
                  }}
                />
              ))}
              <span className="text-[#00f5ff]/30 text-xs">›</span>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const leftRef = useRef<HTMLDivElement>(null)
  const rightRef = useRef<HTMLDivElement>(null)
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

      gsap.fromTo(leftRef.current,
        { x: -60, opacity: 0 },
        {
          x: 0, opacity: 1, duration: 1.2, ease: 'expo.out',
          scrollTrigger: { trigger: leftRef.current, start: 'top 75%', toggleActions: 'play none none reverse' },
        }
      )

      gsap.fromTo('.focus-card',
        { y: 50, opacity: 0, scale: 0.9 },
        {
          y: 0, opacity: 1, scale: 1, stagger: 0.1, duration: 0.8, ease: 'back.out(1.4)',
          scrollTrigger: { trigger: rightRef.current, start: 'top 70%', toggleActions: 'play none none reverse' },
        }
      )

      // Parallax on right panel
      gsap.to(rightRef.current, {
        y: -30,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: 1.5,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="about"
      className="section-full relative flex flex-col justify-center px-6 md:px-16 py-32 overflow-hidden"
    >
      {/* Background */}
      <div
        className="absolute inset-0 z-0 opacity-15"
        style={{
          backgroundImage: 'url(/about_bg.png)',
          backgroundSize: 'cover',
          backgroundPosition: 'center right',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#020408] via-[#020408]/85 to-transparent z-0" />

      <div className="relative z-10 max-w-7xl mx-auto w-full">
        {/* Label */}
        <div ref={labelRef} className="flex items-center gap-4 mb-16">
          <div className="h-line" />
          <span className="section-label">[ 02 ] — ABOUT ME</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Left — Text */}
          <div ref={leftRef}>
            <div className="overflow-hidden mb-6">
              <h2 className="text-section text-text-primary leading-tight">
                Building systems where<br />
                <span className="gradient-text-cyan">AI meets automation.</span>
              </h2>
            </div>

            <div className="space-y-5 text-text-secondary font-body text-base leading-relaxed mb-8">
              <p>
                I'm <span className="text-text-primary font-medium">Sreeram A</span>, a
                <span className="text-[#00f5ff]"> Backend Developer</span> and
                <span className="text-[#b44fff]"> AI Automation Engineer</span> based in Kerala, India.
              </p>
              <p>
                I build <span className="text-text-primary">REST APIs</span>, database-driven applications,
                authentication systems, and <span className="text-text-primary">AI-powered workflow automation</span> platforms
                using Python, JavaScript, Node.js, SQL, cloud technologies, and modern LLM APIs.
              </p>
              <p>
                Currently pursuing <span className="text-text-primary">B.Tech CSE (Gaming Technology)</span> at
                VIT Bhopal University with a CGPA of <span className="text-[#ffd700]">7.45</span>, graduating October 2026.
              </p>
            </div>

            {/* Education card */}
            <div className="glass-card rounded-xl p-5 mb-8 glow-border-cyan">
              <div className="flex items-start gap-4">
                <div className="text-2xl">🎓</div>
                <div>
                  <div className="font-mono text-[10px] text-[#00f5ff] tracking-widest mb-1">EDUCATION</div>
                  <div className="font-heading font-semibold text-text-primary">B.Tech Computer Science Engineering</div>
                  <div className="font-body text-sm text-text-secondary">Gaming Technology · VIT Bhopal University</div>
                  <div className="flex items-center gap-4 mt-2 flex-wrap">
                    <span className="font-mono text-xs text-[#ffd700]">CGPA: 7.45</span>
                    <span className="text-dark-border">·</span>
                    <span className="font-mono text-xs text-text-secondary">2022 – Oct 2026</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Tags */}
            <div className="flex flex-wrap gap-2">
              {['Backend Dev', 'AI Automation', 'LLM Integration', 'REST APIs', 'Python', 'Node.js', 'Kerala, India'].map(tag => (
                <span
                  key={tag}
                  className="font-mono text-xs px-3 py-1.5 rounded-full border border-[#1a2840] text-text-secondary bg-[#080d14] hover:border-[#00f5ff]/40 hover:text-[#00f5ff] transition-all duration-300 cursor-default"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right — Cards + Pipeline */}
          <div ref={rightRef} className="space-y-4">
            {/* Profile card */}
            <div className="relative rounded-2xl overflow-hidden glass-card glow-border-cyan p-8 mb-6">
              <div className="flex flex-col items-center text-center">
                <div className="w-24 h-24 rounded-full border-2 border-[#00f5ff]/40 flex items-center justify-center mb-4"
                  style={{ background: 'radial-gradient(circle, rgba(0,245,255,0.1), rgba(2,4,8,0.8))' }}>
                  <span className="font-display text-5xl gradient-text-cyan">S</span>
                </div>
                <p className="font-heading font-semibold text-xl text-text-primary">Sreeram A</p>
                <p className="font-mono text-xs text-[#00f5ff] tracking-widest mt-1">BACKEND DEV · AI AUTOMATION ENGINEER</p>
                <p className="font-mono text-xs text-text-secondary mt-1">📍 Kerala, India</p>
                <div className="mt-3 flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  <span className="font-mono text-xs text-text-secondary">Open to opportunities</span>
                </div>
              </div>

              {/* Pipeline diagram inside card */}
              <div className="mt-6 pt-5 border-t border-dark-border">
                <p className="font-mono text-[10px] text-text-secondary/50 text-center mb-3 tracking-widest">// AUTOMATION PIPELINE</p>
                <PipelineDiagram />
              </div>
            </div>

            {/* Focus area cards */}
            <div className="grid grid-cols-2 gap-3">
              {focusAreas.map((item, i) => (
                <div
                  key={i}
                  className="focus-card glass-card rounded-xl p-4 hover:border-[#00f5ff]/30 transition-all duration-300 cursor-default"
                >
                  <div className="text-xl mb-2">{item.icon}</div>
                  <div className="font-heading text-sm font-semibold text-text-primary mb-1">{item.label}</div>
                  <div className="font-mono text-[10px] text-text-secondary tracking-wide">{item.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
