import { useRef, useEffect, useState } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'
import { motion, AnimatePresence } from 'framer-motion'
import { projects } from '../utils/data'

gsap.registerPlugin(ScrollTrigger)

// Inline workflow diagram for AI Workflow project
function WorkflowDiagram() {
  const nodes = [
    { label: 'Slack Msg', color: '#4A154B', icon: '#' },
    { label: 'Webhook', color: '#00f5ff', icon: '⚡' },
    { label: 'Claude AI', color: '#b44fff', icon: '🤖' },
    { label: 'Supabase', color: '#39ff14', icon: '🗄️' },
    { label: 'Notify', color: '#4A154B', icon: '✓' },
  ]

  return (
    <div className="flex items-center gap-2 flex-wrap">
      {nodes.map((n, i) => (
        <div key={i} className="flex items-center gap-2">
          <div
            className="px-2.5 py-1.5 rounded-lg text-center"
            style={{ background: n.color + '20', border: `1px solid ${n.color}40` }}
          >
            <div className="text-xs">{n.icon}</div>
            <div className="font-mono text-[9px] text-white/70 mt-0.5 whitespace-nowrap">{n.label}</div>
          </div>
          {i < nodes.length - 1 && (
            <svg width="16" height="8" viewBox="0 0 16 8" fill="none">
              <path d="M0 4H12M9 1L12 4L9 7" stroke={n.color} strokeOpacity="0.5" strokeWidth="1.2" strokeLinecap="round"/>
            </svg>
          )}
        </div>
      ))}
    </div>
  )
}

function ProjectModal({ project, onClose }: { project: typeof projects[0] | null; onClose: () => void }) {
  if (!project) return null

  return (
    <AnimatePresence>
      <motion.div
        className="modal-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      >
        <motion.div
          className="glass-card rounded-2xl max-w-3xl w-full overflow-hidden"
          style={{ borderColor: project.color + '30', boxShadow: `0 0 60px ${project.color}20` }}
          initial={{ scale: 0.85, y: 40, opacity: 0 }}
          animate={{ scale: 1, y: 0, opacity: 1 }}
          exit={{ scale: 0.85, y: 40, opacity: 0 }}
          transition={{ type: 'spring', damping: 20, stiffness: 300 }}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Image */}
          <div className="relative h-56 overflow-hidden">
            <img src={project.image} alt={project.title} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0c1421] via-transparent to-transparent" />
            <button
              onClick={onClose}
              className="absolute top-4 right-4 w-9 h-9 rounded-full glass flex items-center justify-center text-text-secondary hover:text-text-primary border border-white/10 transition-all"
            >
              ✕
            </button>
            {project.flagship && (
              <div className="absolute top-4 left-4 font-mono text-[10px] px-3 py-1 rounded-full tracking-widest"
                style={{ color: '#ffd700', background: '#ffd70020', border: '1px solid #ffd70040' }}>
                ★ FLAGSHIP PROJECT
              </div>
            )}
          </div>

          {/* Content */}
          <div className="p-8">
            <div className="flex items-start justify-between mb-4">
              <div>
                <div className="font-mono text-xs tracking-widest mb-1" style={{ color: project.color }}>
                  {project.category} · {project.year}
                </div>
                <h3 className="font-display text-4xl text-text-primary tracking-wide">{project.title}</h3>
              </div>
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-full glass text-sm font-heading font-medium text-text-secondary hover:text-text-primary border border-dark-border hover:border-[#00f5ff]/40 transition-all"
              >
                <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                </svg>
                GitHub
              </a>
            </div>

            {/* Workflow diagram for project 2 */}
            {project.id === 2 && (
              <div className="mb-5 p-4 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                <p className="font-mono text-[10px] text-text-secondary/50 mb-3 tracking-widest">// AUTOMATION PIPELINE</p>
                <WorkflowDiagram />
              </div>
            )}

            <p className="text-text-secondary font-body leading-relaxed mb-6 text-sm">
              {project.longDescription}
            </p>

            <div className="flex flex-wrap gap-2">
              {project.tech.map(t => (
                <span
                  key={t}
                  className="font-mono text-xs px-3 py-1 rounded-full border"
                  style={{ color: project.color, borderColor: project.color + '40', background: project.color + '10' }}
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const labelRef = useRef<HTMLDivElement>(null)
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(labelRef.current,
        { opacity: 0, x: -30 },
        {
          opacity: 1, x: 0, duration: 0.8,
          scrollTrigger: { trigger: sectionRef.current, start: 'top 75%', toggleActions: 'play none none reverse' },
        }
      )

      gsap.fromTo('.proj-card',
        { y: 80, opacity: 0, scale: 0.9 },
        {
          y: 0, opacity: 1, scale: 1,
          stagger: 0.15,
          duration: 1.0,
          ease: 'expo.out',
          scrollTrigger: { trigger: '.proj-grid', start: 'top 75%', toggleActions: 'play none none reverse' },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="section-full relative px-6 md:px-16 py-32"
    >
      {/* Background accent */}
      <div className="absolute top-1/2 right-0 w-96 h-96 rounded-full blur-[140px] opacity-8 pointer-events-none"
        style={{ background: 'radial-gradient(circle, #00f5ff, transparent)' }}
      />

      <div className="max-w-7xl mx-auto">
        <div ref={labelRef} className="flex items-center gap-4 mb-4">
          <div className="h-line" />
          <span className="section-label">[ 03 ] — FEATURED PROJECTS</span>
        </div>
        <div className="mb-16">
          <h2 className="text-section text-text-primary mb-4">
            Systems that <span className="gradient-text-violet">think and act.</span>
          </h2>
          <p className="text-text-secondary font-body max-w-xl text-sm">
            Each project is a solved problem — an AI workflow, a scalable API, a team-led engineering effort turned into working software.
          </p>
        </div>

        {/* Project grid */}
        <div className="proj-grid grid grid-cols-1 md:grid-cols-2 gap-6">
          {projects.map((project, i) => (
            <div
              key={project.id}
              className={`proj-card project-card rounded-2xl glass-card overflow-hidden group ${
                i === 0 ? 'md:col-span-2' : ''
              }`}
              style={{ borderColor: project.color + '15' }}
              onClick={() => setSelectedProject(project)}
            >
              {/* Image */}
              <div className={`relative overflow-hidden ${i === 0 ? 'h-72 md:h-88' : 'h-52'}`}
                style={{ height: i === 0 ? undefined : '13rem' }}>
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c1421] via-[#0c1421]/20 to-transparent" />

                {/* Badges */}
                <div className="absolute top-4 left-4 flex gap-2">
                  <span
                    className="font-mono text-[10px] px-3 py-1 rounded-full border tracking-widest"
                    style={{ color: project.color, borderColor: project.color + '40', background: '#020408cc' }}
                  >
                    {project.category}
                  </span>
                  {project.flagship && (
                    <span className="font-mono text-[10px] px-3 py-1 rounded-full border tracking-widest"
                      style={{ color: '#ffd700', borderColor: '#ffd70040', background: '#020408cc' }}>
                      ★ Flagship
                    </span>
                  )}
                </div>

                {/* Workflow mini-diagram on flagship */}
                {project.id === 2 && (
                  <div className="absolute bottom-4 left-4 right-4">
                    <WorkflowDiagram />
                  </div>
                )}

                <div className="absolute top-4 right-4 w-10 h-10 rounded-full glass flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 scale-75 group-hover:scale-100">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2 8h10M8 3l4 4-4 4" stroke={project.color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
              </div>

              {/* Content */}
              <div className="p-6">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="font-display text-3xl text-text-primary tracking-wide mb-1">{project.title}</h3>
                    <p className="font-mono text-xs tracking-widest" style={{ color: project.color }}>{project.subtitle}</p>
                  </div>
                  <span className="font-mono text-xs text-text-secondary shrink-0">{project.year}</span>
                </div>

                <p className="text-text-secondary font-body text-sm leading-relaxed mb-5">{project.description}</p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.slice(0, 5).map(t => (
                    <span
                      key={t}
                      className="font-mono text-[10px] px-2.5 py-1 rounded-full"
                      style={{ color: project.color, background: project.color + '12', border: `1px solid ${project.color}30` }}
                    >
                      {t}
                    </span>
                  ))}
                  {project.tech.length > 5 && (
                    <span className="font-mono text-[10px] px-2.5 py-1 rounded-full text-text-secondary border border-dark-border">
                      +{project.tech.length - 5}
                    </span>
                  )}
                </div>
              </div>

              <div
                className="h-0.5 w-0 group-hover:w-full transition-all duration-500 ease-out"
                style={{ background: `linear-gradient(90deg, ${project.color}, transparent)` }}
              />
            </div>
          ))}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  )
}
