import { useState } from "react";
import { projects } from "../../../data/channels";
/* CH 05 — PROYECTOS: vitrina en vivo con vista PC / MOV. */

export default function ProjectsChannel() {
  const [selectedId, setSelectedId] = useState(projects[0].id);
  const [deviceMode, setDeviceMode] = useState("desktop"); // desktop | mobile
  const [frameStatus, setFrameStatus] = useState("loading"); // loading | loaded | failed

  const selected =
    projects.find((project) => project.id === selectedId) ?? projects[0];
  const hasUrl = Boolean(selected.url);
  const isLive = hasUrl && selected.status === "EN VIVO";

  const handleSelectProject = (projectId) => {
    if (projectId === selectedId) return;
    setSelectedId(projectId);
    setFrameStatus("loading");
  };

  const externalLink = hasUrl ? (
    <a
      className="tv-btn tv-btn--primary tv-live-panel__cta"
      href={selected.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      ↗ Ver sitio completo
    </a>
  ) : (
    <span
      className="tv-live-panel__cta tv-live-panel__cta--soon"
      aria-disabled="true"
    >
      Próximamente
    </span>
  );

  return (
    <section className="tv-channel tv-channel--projects">
      <p className="tv-eyebrow">[ CH 05 · PROYECTOS ]</p>
      <h2 className="tv-headline tv-headline--sm">Trabajos realizados</h2>

      <div className="tv-projects">
        <div
          className="tv-project-list"
          role="group"
          aria-label="Seleccionar proyecto"
        >
          {projects.map((project) => {
            const isActive = project.id === selectedId;
            const projectIsLive =
              Boolean(project.url) && project.status === "EN VIVO";
            return (
              <button
                key={project.id}
                type="button"
                className={`tv-project-item ${isActive ? "is-active" : ""} ${projectIsLive ? "" : "is-soon"}`}
                onClick={() => handleSelectProject(project.id)}
                aria-pressed={isActive}
              >
                <span className="tv-project-item__meta">
                  <span className="tv-project-item__code">{project.code}</span>
                  <span
                    className={`tv-project-item__status ${projectIsLive ? "is-live" : "is-soon"}`}
                    title={project.status}
                  >
                    <span
                      className="tv-project-item__status-dot"
                      aria-hidden="true"
                    />
                    <span className="tv-project-item__status-text">
                      {projectIsLive ? "EN VIVO" : "PRÓXIMAMENTE"}
                    </span>
                  </span>
                </span>
                <span className="tv-project-item__title">{project.title}</span>
                {project.category && (
                  <span className="tv-project-item__category">
                    {project.category}
                  </span>
                )}
                {project.description && (
                  <span className="tv-project-item__desc">
                    {project.description}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className="tv-live-panel">
          <div className="tv-live-panel__head">
            <span className={`tv-live ${isLive ? "" : "tv-live--soon"}`}>
              <span className="tv-live__dot" aria-hidden="true" />{" "}
              {selected.status || "EN VIVO"}
            </span>
            <span className="tv-live-panel__head-right">
              <span className="tv-live-panel__signal">{selected.code}</span>
              <span
                className="tv-device-switch"
                role="group"
                aria-label="Formato de vista"
              >
                <button
                  type="button"
                  className={`tv-device-switch__btn ${deviceMode === "desktop" ? "is-active" : ""}`}
                  aria-pressed={deviceMode === "desktop"}
                  onClick={() => setDeviceMode("desktop")}
                >
                  [ PC ]
                </button>
                <button
                  type="button"
                  className={`tv-device-switch__btn ${deviceMode === "mobile" ? "is-active" : ""}`}
                  aria-pressed={deviceMode === "mobile"}
                  onClick={() => setDeviceMode("mobile")}
                >
                  [ MOV ]
                </button>
              </span>
            </span>
          </div>

          <div className="tv-live-panel__screen">
            <div
              className={`tv-monitor ${deviceMode === "mobile" ? "is-mobile" : ""}`}
            >
              <div className="tv-monitor__viewport">
                {hasUrl ? (
                  <iframe
                    key={`${selected.id}-${deviceMode}`}
                    className="tv-monitor__frame"
                    src={selected.url}
                    title={`Vista en vivo: ${selected.title}`}
                    loading="lazy"
                    onLoad={() => setFrameStatus("loaded")}
                    onError={() => setFrameStatus("failed")}
                  />
                ) : (
                  <ProjectComingSoon project={selected} />
                )}

                {hasUrl && frameStatus === "loading" && (
                  <div className="tv-monitor__overlay" aria-live="polite">
                    <span className="tv-monitor__overlay-label">
                      CARGANDO SEÑAL...
                    </span>
                  </div>
                )}

                {hasUrl && frameStatus === "failed" && (
                  <div className="tv-monitor__overlay tv-monitor__overlay--error">
                    <span className="tv-monitor__overlay-label">
                      SEÑAL BLOQUEADA
                    </span>
                    <p>
                      Este sitio no permite embeberse. Abrilo en una pestaña
                      nueva.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="tv-live-panel__meta">
              <div className="tv-live-panel__copy">
                <p className="tv-live-panel__kicker">
                  {selected.category || selected.status}
                </p>
                <h3>{selected.title}</h3>
                {selected.description && <p>{selected.description}</p>}
              </div>
              <div className="tv-live-panel__meta-actions">{externalLink}</div>
            </div>
          </div>
        </div>
      </div>

    </section>
  );
}

function ProjectComingSoon({ project }) {
  return (
    <div
      className="tv-preview"
      aria-label={`${project.title}: próximamente`}
    >
      <div className="tv-preview__chrome">
        <span className="tv-preview__dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span className="tv-preview__chrome-title">
          {project.code} // SIN SEÑAL
        </span>
        <span className="tv-preview__status is-soon">PRÓXIMAMENTE</span>
      </div>
      <div className="tv-preview__body tv-offline">
        <div className="tv-offline__bars" aria-hidden="true">
          <span />
          <span />
          <span />
          <span />
          <span />
        </div>
        <p className="tv-offline__eyebrow">[ EMISIÓN EN PREPARACIÓN ]</p>
        <p className="tv-offline__title">Próximamente</p>
        <p className="tv-offline__hint">
          Estamos ajustando esta señal
          <span className="tv-offline__cursor" aria-hidden="true">
            _
          </span>
        </p>
      </div>
    </div>
  );
}
