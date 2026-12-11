import { Link } from 'react-router-dom'

/* Documento legal (Términos / Privacidad) con la estética del tubo.
   Comparte el mismo esqueleto para que ambas páginas sean consistentes:
   eyebrow → título → lead → meta → índice → secciones → cierre. */

export default function LegalDocument({ eyebrow, title, lead, updated, sections, sibling }) {
  return (
    <main className="tv-channel tv-channel--legal">
      <p className="tv-eyebrow">{eyebrow}</p>
      <h2 className="tv-headline tv-headline--sm">{title}</h2>
      <p className="tv-lead">{lead}</p>

      <p className="tv-legal__meta">
        Última actualización <strong>{updated}</strong>
      </p>

      <nav className="tv-legal__index" aria-label="Índice del documento">
        {sections.map((section, index) => (
          <a key={section.id} href={`#${section.id}`}>
            <span>{String(index + 1).padStart(2, '0')}</span>
            {section.title}
          </a>
        ))}
      </nav>

      <div className="tv-legal__sections">
        {sections.map((section, index) => (
          <section key={section.id} id={section.id} className="tv-legal__section">
            <h3>
              <span>{String(index + 1).padStart(2, '0')}</span>
              {section.title}
            </h3>

            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}

            {section.bullets?.length ? (
              <ul>
                {section.bullets.map((bullet) => (
                  <li key={bullet}>{bullet}</li>
                ))}
              </ul>
            ) : null}
          </section>
        ))}
      </div>

      <div className="tv-legal__actions">
        <Link to="/" className="tv-btn tv-btn--ghost">
          Volver a CH 01
        </Link>
      </div>

      <nav className="tv-footer-links" aria-label="Documentos legales">
        <Link to={sibling.to}>{sibling.label}</Link>
        <Link to="/contacto">/contacto</Link>
      </nav>
    </main>
  )
}
