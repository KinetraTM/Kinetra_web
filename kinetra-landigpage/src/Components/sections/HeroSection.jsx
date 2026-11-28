import { useRef } from 'react'
import Container from '../ui/Container'
import useInView from '../../Hook/useInView'
import '../../Style/layout/components.css'

/* Hero cinematográfico — bottom-anchored, una idea por viewport.
   Referencia: Agent Wave (dark, precise, enterprise) + craft.md. */

const stats = [
  { value: '20+', label: 'Negocios digitalizados' },
  { value: '4–12', label: 'Semanas por proyecto' },
  { value: '100%', label: 'Entregas con soporte' },
]

export default function HeroSection({ onServicesClick, onProjectsClick }) {
  const ref = useRef(null)
  const { inView } = useInView('fade-up', 0.15, ref)

  return (
    <section
      id="hero"
      aria-label="Inicio"
      className="hero-section ms-reveal"
      data-inview={inView}
      style={{ minHeight: '100dvh', position: 'relative', overflow: 'hidden', paddingTop: 88 }}
    >
      {/* Ambient light (nunca "el visual") */}
      <div
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(ellipse 80% 60% at 50% 0%, hsl(0 0% 100% / 0.04), transparent 70%)',
          pointerEvents: 'none',
        }}
      />

      <Container style={{ position: 'relative', zIndex: 2, height: '100%', display: 'flex', flexDirection: 'column' }}>
        {/* Spacer */}
        <div style={{ flex: 1 }} />

        {/* Announcement badge */}
        <div className="ms-enter" style={{ '--ms-delay': '0s', marginBottom: 'var(--space-8)' }}>
          <span
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 'var(--space-3)',
              padding: '6px 6px 6px 14px',
              borderRadius: 'var(--radius-pill)',
              border: '1px solid var(--border)',
              background: 'hsl(0 0% 100% / 0.04)',
              backdropFilter: 'blur(12px)',
              fontSize: '0.8125rem',
              color: 'var(--fg)',
            }}
          >
            <span
              style={{
                padding: '2px 8px',
                borderRadius: 'var(--radius-pill)',
                background: 'var(--fg)',
                color: 'var(--bg)',
                fontSize: '0.6875rem',
                fontWeight: 600,
                letterSpacing: '0.08em',
                textTransform: 'uppercase',
              }}
            >
              Nuevo
            </span>
            Software a medida para equipos que quieren resultados
          </span>
        </div>

        {/* Headline bottom-anchored */}
        <h1
          className="text-display-xxl ms-enter"
          style={{
            '--ms-delay': '0.15s',
            margin: 0,
            maxWidth: '16ch',
            lineHeight: 0.95,
            letterSpacing: '-0.04em',
          }}
        >
          Digitaliza tu negocio
          <br />
          <span style={{ color: 'hsl(var(--fg-hsl) / 0.55)', fontStyle: 'italic' }}>
            sin miedo a la tecnología.
          </span>
        </h1>

        {/* Sub + CTAs row */}
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 'var(--space-8)',
            marginTop: 'var(--space-8)',
          }}
        >
          <p
            className="text-body ms-enter"
            style={{ '--ms-delay': '0.3s', margin: 0, maxWidth: 'var(--lede-max)' }}
          >
            Webs, apps y automatización a medida para startups y empresas que necesitan
            resultados reales, con calidad y tiempos récord. Un solo equipo, de punta a punta.
          </p>

          <div
            className="ms-enter"
            style={{ '--ms-delay': '0.45s', display: 'flex', gap: 'var(--space-3)', flexWrap: 'wrap' }}
          >
            <a
              href="#servicios"
              onClick={onServicesClick}
              className="btn btn--primary btn--lg ms-pill"
            >
              Conoce nuestros servicios
            </a>
            <a
              href="#proyectos"
              onClick={onProjectsClick}
              className="btn btn--secondary btn--lg ms-pill"
            >
              Ver proyectos
            </a>
          </div>
        </div>

        {/* Stats strip pinned to bottom */}
        <div
          className="ms-enter ms-stagger"
          style={{
            '--ms-delay': '0.6s',
            display: 'flex',
            flexWrap: 'wrap',
            gap: 'var(--space-10)',
            marginTop: 'var(--space-12)',
            paddingTop: 'var(--space-8)',
            borderTop: '1px solid var(--border)',
          }}
        >
          {stats.map((s) => (
            <div key={s.label} style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-1)' }}>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
                  fontWeight: 300,
                  letterSpacing: '-0.02em',
                  color: 'var(--fg)',
                  lineHeight: 1,
                }}
              >
                {s.value}
              </span>
              <span className="text-label" style={{ marginTop: 'var(--space-1)' }}>
                {s.label}
              </span>
            </div>
          ))}

          <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
            <span
              style={{
                width: 8,
                height: 8,
                borderRadius: '50%',
                background: 'var(--accent)',
                boxShadow: '0 0 12px var(--accent)',
                animation: 'pulse 2s ease-in-out infinite',
              }}
            />
            <span className="text-label" style={{ color: 'var(--fg)' }}>
              Disponible para proyectos
            </span>
          </div>
        </div>
      </Container>
    </section>
  )
}