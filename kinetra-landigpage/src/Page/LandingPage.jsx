import { useScrollProgress, useActiveSection } from '../Hook'
import Navbar from '../components/layout/Navbar'
import Footer from '../components/layout/Footer'
import HeroSection from '../components/sections/HeroSection'
import ServicesSection from '../components/sections/ServicesSection'
import BenefitsSection from '../components/sections/BenefitsSection'
import ProcessSection from '../components/sections/ProcessSection'
import ProjectsSection from '../components/sections/ProjectsSection'
import TestimonialsSection from '../components/sections/TestimonialsSection'
import FAQSection from '../components/sections/FAQSection'
import ContactSection from '../components/sections/ContactSection'
import CommandBar from '../components/ui/CommandBar'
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

const scrollToId = (id) => {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' })
}

export default function LandingPage() {
  useScrollProgress()
  const activeSection = useActiveSection(SECTION_IDS)

  return (
    <main className="kinetra-landing" data-active-section={activeSection ?? 'hero'}>
      <div className="scroll-progress-bar" aria-hidden="true" />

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
