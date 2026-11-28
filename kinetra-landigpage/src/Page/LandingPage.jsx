import { useEffect } from 'react'
import { useScrollProgress, useActiveSection } from '../Hook'
import Navbar from '../Components/layout/Navbar'
import Footer from '../Components/layout/Footer'
import HeroSection from '../Components/sections/HeroSection'
import ServicesSection from '../Components/sections/ServicesSection'
import BenefitsSection from '../Components/sections/BenefitsSection'
import ProcessSection from '../Components/sections/ProcessSection'
import ProjectsSection from '../Components/sections/ProjectsSection'
import TestimonialsSection from '../Components/sections/TestimonialsSection'
import FAQSection from '../Components/sections/FAQSection'
import ContactSection from '../Components/sections/ContactSection'
import CommandBar from '../Components/ui/CommandBar'
import '../Style/index.css'

const SECTION_IDS = [
  'hero',
  'servicios',
  'beneficios',
  'proceso',
  'proyectos',
  'testimonios',
  'faq',
  'contacto',
]

/* LandingPage — compone Navbar + sections + Footer.
   Se encarga de scroll a sección, progreso de scroll y CTA. */

// Scroll-reveal global: añade .is-in a .ms-reveal / .ms-stagger al entrar en viewport.
const useScrollReveal = () => {
  useEffect(() => {
    if (typeof window === 'undefined') return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      document.querySelectorAll('.ms-reveal, .ms-stagger, .ms-enter').forEach((el) => {
        el.classList.add('is-in')
        el.style.opacity = '1'
        el.style.transform = 'none'
        el.style.filter = 'none'
      })
      return undefined
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in')
            io.unobserve(e.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )
    document.querySelectorAll('.ms-reveal, .ms-stagger').forEach((el) => io.observe(el))
    // Guard: si las animaciones no corren, forzar estado final tras 2.5s
    const guard = window.setTimeout(() => {
      document.querySelectorAll('.ms-enter').forEach((el) => {
        el.style.opacity = '1'
        el.style.transform = 'none'
        el.style.filter = 'none'
      })
    }, 2500)
    return () => { io.disconnect(); window.clearTimeout(guard) }
  }, [])
}

const scrollToId = (id) => {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function LandingPage() {
  useScrollProgress()
  useScrollReveal()
  const activeSection = useActiveSection(SECTION_IDS)

  return (
    <main className="kinetra-landing" data-active-section={activeSection ?? 'hero'}>
      <div className="scroll-progress-bar" aria-hidden="true" />
      <div className="ms-grain" aria-hidden="true" />

      <Navbar onCtaClick={() => scrollToId('servicios')} />

      <HeroSection
        onServicesClick={() => scrollToId('servicios')}
        onProjectsClick={() => scrollToId('proyectos')}
      />

      <ServicesSection />
      <BenefitsSection />
      <ProcessSection />
      <ProjectsSection />
      <TestimonialsSection />
      <FAQSection />

      <ContactSection onSuccess={() => scrollToId('footer')} />

      <CommandBar />

      <Footer onContactClick={() => scrollToId('contacto')} />
    </main>
  )
}
