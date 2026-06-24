import { useEffect } from 'react'
import gsap from 'gsap'
import ScrollTrigger from 'gsap/ScrollTrigger'

import { useLenis } from './hooks/useLenis'
import { useCustomCursor } from './hooks/useCustomCursor'

import Navbar from './components/Navbar'
import ScrollProgress from './components/ScrollProgress'

import HeroSection from './sections/HeroSection'
import StorySection from './sections/StorySection'
import AboutSection from './sections/AboutSection'
import ProjectsSection from './sections/ProjectsSection'
import HorizontalScrollSection from './sections/HorizontalScrollSection'
import SkillsSection from './sections/SkillsSection'
import JourneySection from './sections/JourneySection'
import StatsSection from './sections/StatsSection'
import ContactSection from './sections/ContactSection'

gsap.registerPlugin(ScrollTrigger)

function App() {
  useLenis()
  useCustomCursor()

  useEffect(() => {
    // Page load entrance
    document.body.style.overflow = 'hidden'
    
    const tl = gsap.timeline({
      onComplete: () => {
        document.body.style.overflow = ''
      }
    })

    tl.to('.loader-screen', {
      opacity: 0,
      duration: 0.8,
      delay: 1.2,
      ease: 'power2.out',
      onComplete: () => {
        const loader = document.querySelector('.loader-screen') as HTMLElement
        if (loader) loader.style.display = 'none'
        document.body.style.overflow = ''
      }
    })

    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill())
    }
  }, [])

  return (
    <>
      {/* Loader */}
      <div className="loader-screen fixed inset-0 z-[99999] bg-[#020408] flex items-center justify-center pointer-events-none">
        <div className="text-center">
          <div className="font-display text-6xl gradient-text-full mb-4 tracking-wider">SREERAM A</div>
          <div className="font-mono text-xs text-text-secondary tracking-[0.4em] uppercase">Loading Experience...</div>
          <div className="mt-6 w-48 h-px bg-[#1a2840] mx-auto overflow-hidden rounded">
            <div className="h-full bg-gradient-to-r from-[#00f5ff] to-[#b44fff] animate-[loadBar_1.2s_ease-out_forwards]" />
          </div>
        </div>
      </div>

      {/* Noise overlay */}
      <div className="noise-overlay" />

      {/* Custom cursor */}
      <div className="cursor-dot" />
      <div className="cursor-ring" />

      {/* Progress bar */}
      <ScrollProgress />

      {/* Navigation */}
      <Navbar />

      {/* Main content */}
      <main>
        <HeroSection />
        <StorySection />
        <AboutSection />
        <ProjectsSection />
        <HorizontalScrollSection />
        <SkillsSection />
        <JourneySection />
        <StatsSection />
        <ContactSection />
      </main>

      <style>{`
        @keyframes loadBar {
          from { width: 0%; }
          to { width: 100%; }
        }
      `}</style>
    </>
  )
}

export default App
