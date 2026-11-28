import { useState } from 'react'
import { withBase } from '../../utils/basePath'
import Button from '../ui/Button'
import '../../Style/layout/components.css'

/* Navbar cinematográfica — floating split pills, glass. */

export const NavLinks = () => [
  { label: 'Servicios', href: '#servicios' },
  { label: 'Webs', href: withBase('/webs') },
  { label: 'Proceso', href: '#proceso' },
  { label: 'Proyectos', href: '#proyectos' },
  { label: 'FAQ', href: '#faq' },
]

const Navbar = ({ onCtaClick, ctaLabel = 'Iniciar proyecto' }) => {
  const [isOpen, setIsOpen] = useState(false)
  const toggleMenu = () => setIsOpen((v) => !v)

  return (
    <nav
      className="navbar ms-enter"
      aria-label="Navegación principal"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        padding: 'var(--space-4) var(--space-6)',
        '--ms-delay': '0s',
      }}
    >
      <div
        style={{
          maxWidth: 'var(--container-max)',
          margin: '0 auto',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 'var(--space-4)',
        }}
      >
        {/* Logo pill */}
        <a
          href="#hero"
          aria-label="Kinetra"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            padding: '8px 14px',
            borderRadius: 'var(--radius-pill)',
            border: '1px solid var(--border)',
            background: 'hsl(0 0% 100% / 0.04)',
            backdropFilter: 'blur(12px)',
            fontFamily: 'var(--font-display)',
            fontWeight: 700,
            fontSize: '0.9375rem',
            letterSpacing: '-0.02em',
            color: 'var(--fg)',
            textDecoration: 'none',
          }}
        >
          Kinetra<span style={{ color: 'var(--accent)', marginLeft: 2 }}>.</span>
        </a>

        {/* Links pill (desktop) */}
        <ul
          className={`navbar-menu ${isOpen ? 'navbar-menu--open' : ''}`}
          data-testid="navbar-menu"
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 'var(--space-1)',
            padding: '6px',
            borderRadius: 'var(--radius-pill)',
            border: '1px solid var(--border)',
            background: 'hsl(0 0% 100% / 0.04)',
            backdropFilter: 'blur(12px)',
            listStyle: 'none',
            margin: 0,
          }}
        >
          {NavLinks().map((link) => (
            <li key={link.href} className="navbar-item" style={{ listStyle: 'none' }}>
              <a
                href={link.href}
                className="navbar-link ms-link"
                onClick={() => setIsOpen(false)}
                style={{
                  display: 'inline-block',
                  padding: '8px 14px',
                  fontSize: '0.8125rem',
                  fontWeight: 500,
                  color: 'var(--fg)',
                  opacity: 0.75,
                  textDecoration: 'none',
                  transition: 'opacity 200ms var(--easing-state)',
                }}
                onMouseEnter={(e) => (e.currentTarget.style.opacity = '1')}
                onMouseLeave={(e) => (e.currentTarget.style.opacity = '0.75')}
              >
                {link.label}
              </a>
            </li>
          ))}

          <li className="navbar-cta" style={{ listStyle: 'none', marginLeft: 'var(--space-1)' }}>
            <Button
              variant="primary"
              href="#contacto"
              onClick={() => {
                setIsOpen(false)
                onCtaClick?.()
              }}
              className="btn--sm ms-pill"
            >
              {ctaLabel}
            </Button>
          </li>
        </ul>

        <button
          className="navbar-toggle"
          aria-label="Abrir menú principal"
          aria-expanded={isOpen}
          aria-controls="navbar-menu"
          onClick={toggleMenu}
          style={{
            display: 'none',
            width: 40,
            height: 40,
            borderRadius: '50%',
            border: '1px solid var(--border)',
            background: 'hsl(0 0% 100% / 0.04)',
            backdropFilter: 'blur(12px)',
            color: 'var(--fg)',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <span style={{ fontSize: '1.25rem', lineHeight: 1 }}>{isOpen ? '×' : '☰'}</span>
        </button>
      </div>

      {/* Mobile menu */}
      {isOpen && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            top: 72,
            background: 'hsl(0 0% 2% / 0.96)',
            backdropFilter: 'blur(20px)',
            padding: 'var(--space-8) var(--space-6)',
            zIndex: 40,
          }}
        >
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            {NavLinks().map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  style={{
                    display: 'block',
                    padding: 'var(--space-3) 0',
                    fontSize: '1.5rem',
                    fontFamily: 'var(--font-display)',
                    fontWeight: 500,
                    letterSpacing: '-0.02em',
                    color: 'var(--fg)',
                    textDecoration: 'none',
                    borderBottom: '1px solid var(--border)',
                  }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .navbar-menu { display: none !important; }
          .navbar-toggle { display: inline-flex !important; }
        }
      `}</style>
    </nav>
  )
}

export default Navbar