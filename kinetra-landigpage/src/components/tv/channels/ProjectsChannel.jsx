import { useCallback, useEffect, useRef, useState } from "react";
import { projects } from "../../../data/channels";
import LogoKinetra from "../../../assets/emblema_K_transparente.png";
// TEMPORAL: selector de ideas desactivado (descomentar import + línea en el JSX para volver a usarlo).
// import ProjectsIdeaSwitcher from "./ProjectsIdeaSwitcher";

/* CH 05 — PROYECTOS (vitrina con selector temporal de 5 ideas). */

const TUNE_DURATION = 280;

function getInitialReducedMotion() {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

export default function ProjectsChannel() {
  // Idea 4 fija mientras el switcher temporal permanece desactivado.
  const viewMode = 4;
  const [selectedId, setSelectedId] = useState(projects[0].id);
  const [deviceMode, setDeviceMode] = useState("desktop"); // desktop | mobile
  const [isInteractive, setIsInteractive] = useState(false); // Idea 2
  const [isTuning, setIsTuning] = useState(false); // Idea 3
  const [frameStatus, setFrameStatus] = useState("loading"); // idle | loading | loaded | failed
  const tuneTimerRef = useRef(null);
  const reducedMotion = getInitialReducedMotion();

  const selected =
    projects.find((project) => project.id === selectedId) ?? projects[0];
  const selectedCode = selected.code ?? selected.signal;
  const hasUrl = Boolean(selected.url);
  const showCompactCards = viewMode === 5;
  const showDeviceSwitch = viewMode === 4;
  const useTuning = viewMode === 3;
  // Idea 1 y 4 muestran iframe en vivo; Idea 2 solo tras "Probar en vivo"; Idea 3/5 muestran preview.
  const showLiveFrame =
    hasUrl &&
    (viewMode === 1 || viewMode === 4 || (viewMode === 2 && isInteractive));

  const clearTuneTimer = useCallback(() => {
    if (tuneTimerRef.current) {
      window.clearTimeout(tuneTimerRef.current);
      tuneTimerRef.current = null;
    }
  }, []);

  useEffect(() => () => clearTuneTimer(), [clearTuneTimer]);

  const triggerTune = useCallback(() => {
    clearTuneTimer();
    if (!useTuning || reducedMotion) {
      setIsTuning(false);
      return;
    }
    setIsTuning(true);
    tuneTimerRef.current = window.setTimeout(() => {
      setIsTuning(false);
      tuneTimerRef.current = null;
    }, TUNE_DURATION);
  }, [clearTuneTimer, reducedMotion, useTuning]);

  const handleSelectProject = (projectId) => {
    if (projectId === selectedId) return;
    setSelectedId(projectId);
    setIsInteractive(false);
    setFrameStatus("loading");
    triggerTune();
  };

  // TEMPORAL: handler del switcher desactivado (descomentar junto a su línea en el JSX).
  // const handleModeChange = (nextMode) => {
  //   if (nextMode === viewMode) return;
  //   setViewMode(nextMode);
  //   setIsInteractive(false);
  //   setFrameStatus("idle");
  //   if (nextMode !== 4) setDeviceMode("desktop");
  //   if (nextMode === 3 && !reducedMotion) {
  //     clearTuneTimer();
  //     setIsTuning(true);
  //     tuneTimerRef.current = window.setTimeout(() => {
  //       setIsTuning(false);
  //       tuneTimerRef.current = null;
  //     }, TUNE_DURATION);
  //   } else {
  //     setIsTuning(false);
  //     clearTuneTimer();
  //   }
  // };

  // (Controles de Idea 2 removidos por prueba; el selector de ideas se mantiene temporalmente.)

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
      className="tv-live-panel__cta tv-live-panel__cta--disabled"
      aria-disabled="true"
    >
      Sin URL cargada
    </span>
  );

  return (
    <section className="tv-channel tv-channel--projects">
      <p className="tv-eyebrow">[ CH 05 · PROYECTOS ]</p>
      <h2 className="tv-headline tv-headline--sm">Trabajos realizados</h2>

      {/* TEMPORAL: selector de ideas para prueba. Remover al definir la versión final. */}
      {/* <ProjectsIdeaSwitcher value={viewMode} onChange={handleModeChange} /> */}

      <div className="tv-projects">
        <div
          className={`tv-project-list ${showCompactCards ? "is-compact" : ""}`}
          role="group"
          aria-label="Seleccionar proyecto"
        >
          {projects.map((project) => {
            const code = project.code ?? project.signal;
            const isActive = project.id === selectedId;
            const isLive = project.status === "EN VIVO";
            return (
              <button
                key={project.id}
                type="button"
                className={`tv-project-item ${isActive ? "is-active" : ""} ${showCompactCards ? "is-compact" : ""}`}
                onClick={() => handleSelectProject(project.id)}
                aria-pressed={isActive}
              >
                <span className="tv-project-item__meta">
                  <span className="tv-project-item__code">{code}</span>
                  {showCompactCards && (
                    <span
                      className={`tv-project-item__status ${isLive ? "is-live" : "is-offline"}`}
                      aria-label={isLive ? "En vivo" : "Fuera de línea"}
                      title={project.status}
                    >
                      <span
                        className="tv-project-item__status-dot"
                        aria-hidden="true"
                      />
                      {project.status}
                    </span>
                  )}
                </span>
                <span className="tv-project-item__title">{project.title}</span>
                <span className="tv-project-item__category">
                  {project.category}
                </span>
                {!showCompactCards && (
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
            <span className="tv-live">
              <span className="tv-live__dot" aria-hidden="true" />{" "}
              {selected.status || "EN VIVO"}
            </span>
            <span className="tv-live-panel__head-right">
              <span className="tv-live-panel__signal">{selectedCode}</span>
              {showDeviceSwitch && (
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
              )}
            </span>
          </div>

          <div className="tv-live-panel__screen">
            <div
              className={`tv-monitor ${deviceMode === "mobile" && showDeviceSwitch ? "is-mobile" : ""}`}
            >
              <div className="tv-monitor__viewport">
                {showLiveFrame ? (
                  <iframe
                    key={`${selected.id}-${viewMode}-${deviceMode}`}
                    className="tv-monitor__frame"
                    src={selected.url}
                    title={`Vista en vivo: ${selected.title}`}
                    loading="lazy"
                    onLoad={() => setFrameStatus("loaded")}
                    onError={() => setFrameStatus("failed")}
                  />
                ) : (
                  <ProjectPreview project={selected} />
                )}

                {showLiveFrame && frameStatus === "loading" && !isTuning && (
                  <div className="tv-monitor__overlay" aria-live="polite">
                    <span className="tv-monitor__overlay-label">
                      CARGANDO SEÑAL...
                    </span>
                  </div>
                )}

                {showLiveFrame && frameStatus === "failed" && !isTuning && (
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

                {isTuning && (
                  <div
                    className="tv-monitor__overlay tv-monitor__overlay--tuning"
                    aria-live="polite"
                  >
                    <div className="tv-monitor__static" aria-hidden="true" />
                    <span className="tv-monitor__overlay-label">
                      SINTONIZANDO...
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="tv-live-panel__meta">
              <div className="tv-live-panel__copy">
                <p className="tv-live-panel__kicker">{selected.category}</p>
                <h3>{selected.title}</h3>
                <p>{selected.description}</p>
              </div>
              <div className="tv-live-panel__meta-actions">{externalLink}</div>
            </div>
          </div>
        </div>
      </div>

      <div
        className="tv-signal"
        aria-hidden="true"
        style={{
          position: "absolute",
          bottom: "10px",
          right: "10px",
        }}
      >
        <img
          src={LogoKinetra}
          alt="kinetra-logo"
          style={{
            width: "130px",
            height: "auto",
          }}
        />
      </div>
    </section>
  );
}

function ProjectPreview({ project }) {
  const code = project.code ?? project.signal;
  const hasUrl = Boolean(project.url);
  return (
    <div className="tv-preview" aria-label={`Vista previa de ${project.title}`}>
      <div className="tv-preview__chrome">
        <span className="tv-preview__dots" aria-hidden="true">
          <span />
          <span />
          <span />
        </span>
        <span className="tv-preview__chrome-title">{code} // PREVIEW</span>
        <span className={`tv-preview__status ${hasUrl ? "is-live" : "is-off"}`}>
          {hasUrl ? "SEÑAL LISTA" : "SIN SEÑAL"}
        </span>
      </div>
      <div className="tv-preview__body">
        {project.previewImage ? (
          <img
            className="tv-preview__image"
            src={project.previewImage}
            alt={`Captura de ${project.title}`}
            loading="lazy"
          />
        ) : (
          <div className="tv-preview__placeholder">
            <p className="tv-preview__eyebrow">[ {project.category} ]</p>
            <h4 className="tv-preview__title">{project.title}</h4>
            <p className="tv-preview__text">{project.description}</p>
            <div className="tv-preview__grid" aria-hidden="true">
              <span />
              <span />
              <span />
              <span />
            </div>
            <p className="tv-preview__hint">
              {hasUrl
                ? "Usá [ PROBAR EN VIVO ] para cargar el sitio real."
                : "Cargá una URL en src/data/channels.js para habilitar la señal."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
