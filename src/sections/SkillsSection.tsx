import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { skills } from '../utils/data'

gsap.registerPlugin(ScrollTrigger)

const categoryColors: Record<string, string> = {
  Languages: '#00f5ff',
  Backend: '#39ff14',
  AI: '#b44fff',
  Databases: '#ffd700',
  Tools: '#ff6b35',
}

const categoryIcons: Record<string, string> = {
  Languages: '⌨️',
  Backend: '⚙️',
  AI: '🤖',
  Databases: '🗄️',
  Tools: '🛠️',
}

// API Flow visualization
function ApiFlowViz() {
  const steps = [
    { label: 'Client Request', color: '#00f5ff', pos: { top: '10%', left: '5%' } },
    { label: 'Express.js API', color: '#39ff14', pos: { top: '50%', left: '20%' } },
    { label: 'Claude / OpenAI', color: '#b44fff', pos: { top: '15%', left: '48%' } },
    { label: 'Supabase / PG', color: '#ffd700', pos: { top: '70%', left: '55%' } },
    { label: 'Response', color: '#00f5ff', pos: { top: '40%', left: '78%' } },
  ]

  return (
    <div className="relative w-full h-48 my-6">
      {/* Connection lines SVG */}
      <svg className="absolute inset-0 w-full h-full" viewBox="0 0 800 200" preserveAspectRatio="none">
        <defs>
          <marker id="arrow-cyan" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="rgba(0,245,255,0.4)" />
          </marker>
          <marker id="arrow-green" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="rgba(57,255,20,0.4)" />
          </marker>
          <marker id="arrow-violet" markerWidth="6" markerHeight="6" refX="3" refY="3" orient="auto">
            <path d="M0,0 L6,3 L0,6 Z" fill="rgba(180,79,255,0.4)" />
          </marker>
        </defs>
        <path d="M80,100 C160,100 160,100 160,100" stroke="rgba(0,245,255,0.3)" strokeWidth="1" strokeDasharray="4 4" fill="none" markerEnd="url(#arrow-cyan)"/>
        <path d="M220,100 C300,50 300,40 380,40" stroke="rgba(57,255,20,0.3)" strokeWidth="1" strokeDasharray="4 4" fill="none" markerEnd="url(#arrow-green)"/>
        <path d="M220,100 C300,140 300,145 440,145" stroke="rgba(255,215,0,0.3)" strokeWidth="1" strokeDasharray="4 4" fill="none" markerEnd="url(#arrow-violet)"/>
        <path d="M500,40 C600,40 600,80 620,80" stroke="rgba(180,79,255,0.3)" strokeWidth="1" strokeDasharray="4 4" fill="none" markerEnd="url(#arrow-violet)"/>
        <path d="M560,145 C620,145 620,100 620,100" stroke="rgba(255,215,0,0.3)" strokeWidth="1" strokeDasharray="4 4" fill="none" markerEnd="url(#arrow-violet)"/>
      </svg>

      {/* Nodes */}
      {steps.map((step, i) => (
        <div
          key={i}
          className="api-flow-node absolute px-3 py-2 rounded-xl glass-card text-center"
          style={{
            ...step.pos,
            transform: 'translate(-50%, -50%)',
            borderColor: step.color + '30',
            minWidth: '90px',
          }}
        >
          <div className="font-mono text-[9px] tracking-widest leading-tight" style={{ color: step.color }}>
            {step.label}
          </div>
          <div className="mt-1 w-full h-px bg-gradient-to-r from-transparent via-current to-transparent opacity-30" style={{ color: step.color }} />
        </div>
      ))}
    </div>
  )
}

export default function SkillsSection() {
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

      // Skill pills entrance
      gsap.fromTo('.skill-item',
        { scale: 0, opacity: 0, rotateZ: -5 },
        {
          scale: 1, opacity: 1, rotateZ: 0,
          stagger: { amount: 0.8, from: 'random' },
          duration: 0.6,
          ease: 'back.out(1.7)',
          scrollTrigger: { trigger: '.skills-pills', start: 'top 75%', toggleActions: 'play none none reverse' },
        }
      )

      // Progress bars
      gsap.fromTo('.skill-bar-fill',
        { scaleX: 0 },
        {
          scaleX: 1, stagger: 0.04, duration: 1.2, ease: 'expo.out',
          scrollTrigger: { trigger: '.skills-list', start: 'top 75%', toggleActions: 'play none none reverse' },
        }
      )

      // API flow nodes
      gsap.fromTo('.api-flow-node',
        { opacity: 0, scale: 0.7 },
        {
          opacity: 1, scale: 1, stagger: 0.15, duration: 0.6, ease: 'back.out(1.7)',
          scrollTrigger: { trigger: '.api-flow-container', start: 'top 80%', toggleActions: 'play none none reverse' },
        }
      )

      // Parallax orbs
      gsap.to('.skills-orb', {
        y: -80,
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

  const categories = [...new Set(skills.map(s => s.category))]

  return (
    <section
      ref={sectionRef}
      id="skills"
      className="section-full relative px-6 md:px-16 py-32 overflow-hidden"
    >
      {/* Background orbs */}
      <div className="skills-orb absolute top-1/4 left-0 w-80 h-80 rounded-full blur-[120px] opacity-10 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #00f5ff, transparent)' }}
      />
      <div className="skills-orb absolute bottom-1/4 right-0 w-96 h-96 rounded-full blur-[140px] opacity-8 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #b44fff, transparent)' }}
      />

      <div className="max-w-7xl mx-auto relative z-10">
        {/* Label */}
        <div ref={labelRef} className="flex items-center gap-4 mb-4">
          <div className="h-line" />
          <span className="section-label">[ 05 ] — SKILL ECOSYSTEM</span>
        </div>
        <div className="mb-14">
          <h2 className="text-section text-text-primary mb-4">
            The stack that<br />
            <span className="gradient-text-cyan">powers intelligent systems.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Left: Categories with pills */}
          <div>
            <div className="skills-pills space-y-8">
              {categories.map((cat) => {
                const color = categoryColors[cat] || '#00f5ff'
                const icon = categoryIcons[cat] || '⚡'
                return (
                  <div key={cat}>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-base">{icon}</span>
                      <span className="w-2 h-2 rounded-full" style={{ background: color }} />
                      <span className="font-mono text-xs tracking-widest text-text-secondary uppercase">{cat}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skills.filter(s => s.category === cat).map(skill => (
                        <span
                          key={skill.name}
                          className="skill-item skill-pill font-heading text-sm font-medium px-4 py-2 rounded-full border cursor-default"
                          style={{
                            color,
                            borderColor: color + '30',
                            background: color + '08',
                          }}
                        >
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Right: Progress bars */}
          <div className="skills-list space-y-4">
            <h3 className="font-heading text-xl font-semibold text-text-primary mb-6">
              Proficiency breakdown
            </h3>
            {skills.map((skill) => {
              const color = categoryColors[skill.category] || '#00f5ff'
              return (
                <div key={skill.name}>
                  <div className="flex justify-between items-center mb-1.5">
                    <div className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full" style={{ background: color }} />
                      <span className="font-heading text-sm font-medium text-text-primary">{skill.name}</span>
                      <span className="font-mono text-[9px] px-1.5 py-0.5 rounded text-text-secondary/50"
                        style={{ background: color + '10' }}>
                        {skill.category}
                      </span>
                    </div>
                    <span className="font-mono text-xs text-text-secondary">{skill.level}%</span>
                  </div>
                  <div className="h-1 rounded-full bg-white/5 overflow-hidden">
                    <div
                      className="skill-bar-fill h-full rounded-full origin-left"
                      style={{
                        width: `${skill.level}%`,
                        background: `linear-gradient(90deg, ${color}, ${color}80)`,
                        boxShadow: `0 0 8px ${color}60`,
                      }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* API Flow visualization */}
        <div className="api-flow-container mt-20">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-line" />
            <span className="font-mono text-xs text-text-secondary/50 tracking-widest">// BACKEND → AI → DATABASE FLOW</span>
          </div>
          <div className="glass-card rounded-2xl p-6 glow-border-cyan">
            <ApiFlowViz />
          </div>
        </div>
      </div>
    </section>
  )
}
