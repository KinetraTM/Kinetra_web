import { useCallback, useEffect, useRef, useState } from 'react'
import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import RotaryKnob from './RotaryKnob'
import { CHANNELS, NAV_CHANNELS } from '../../data/channels'
import LogoKinetra from '../../assets/emblema_K_solo.png'
import { useOnboarding } from '../../Hook/useOnboarding'

/* Panel físico: perilla única, navbar y grilla de botonera.
   Desktop (una columna):
   1. KINETRA (con emblema)
   2. Perilla única read‑only centrada
   3. POWER
   4. Navbar: botón INICIO a ancho completo, grilla 2×3 de secciones y botón CONTACTO a ancho completo
   5. Grilla 2×2 VOL/CH
   6. Altavoz + hint
   Mobile (≤860px): “chin” slim con POWER | CH− [CH] CH+ | CANALES (con emblema).
   El mismo deck se reutiliza como mando desplegable sobre la pantalla; allí
   la perilla y la grilla VOL/CH se ocultan y queda solo la botonera de canales.
   El cierre del mando espera al final real de la transición y recién ahí
   navega, para que el deslizamiento nunca se corte.
   Con power=false todos los controles pasan a estado sin energía: mantienen
   el hundido físico pero no ejecutan acciones ni emiten sonido.
*/

const channelRotation = (value) => -135 + (value / (CHANNELS.length - 1)) * 270

/* Emblema estático: se reutiliza en la perilla, la barra mobile y el mando. */
const KINETRA_EMBLEM = (
  <img
    className="tv-emblem__img"
    src={LogoKinetra}
    alt=""
    width="703"
    height="465"
    decoding="async"
    draggable="false"
  />
)

/* Fallback por si el navegador no emite transitionend (p. ej. pestaña oculta). */
const REMOTE_CLOSE_FALLBACK_MS = 900

export default function ControlPanel({
  channel,
  channelLabel,
  volume,
  power,
  onChannelChange,
  onVolumeChange,
  onPower,
  onInteract,
}) {
  const location = useLocation()
  const navigate = useNavigate()
  const { start: startTour } = useOnboarding()
  const [remotePhase, setRemotePhase] = useState('closed')
  const remotePhaseRef = useRef('closed')
  const closeTimerRef = useRef(null)
  const pendingActionRef = useRef(null)
  const remoteToggleRef = useRef(null)
  const closeButtonRef = useRef(null)
  const lastLocationKey = useRef(location.key)

  const remoteOpen = remotePhase === 'open'
  const remoteClosing = remotePhase === 'closing'

  const clearCloseTimer = useCallback(() => {
    if (closeTimerRef.current === null) return
    window.clearTimeout(closeTimerRef.current)
    closeTimerRef.current = null
  }, [])

  const openRemote = useCallback(() => {
    clearCloseTimer()
    pendingActionRef.current = null
    remotePhaseRef.current = 'open'
    setRemotePhase('open')
  }, [clearCloseTimer])

  const finishClose = useCallback(() => {
    clearCloseTimer()
    if (remotePhaseRef.current !== 'closing') return
    remotePhaseRef.current = 'closed'
    setRemotePhase('closed')
    const action = pendingActionRef.current
    pendingActionRef.current = null
    action?.()
  }, [clearCloseTimer])

  /* Inicia el repliegue y mantiene el deck visible hasta que la transición
     de transform termina de verdad (transitionend), no con un timer fijo. */
  const closeRemote = useCallback(
    (restoreFocus = true) => {
      if (remotePhaseRef.current === 'closed') return
      if (remotePhaseRef.current === 'closing') {
        if (restoreFocus) remoteToggleRef.current?.focus()
        return
      }

      clearCloseTimer()
      remotePhaseRef.current = 'closing'
      setRemotePhase('closing')
      closeTimerRef.current = window.setTimeout(
        finishClose,
        REMOTE_CLOSE_FALLBACK_MS,
      )

      if (restoreFocus) remoteToggleRef.current?.focus()
    },
    [clearCloseTimer, finishClose],
  )

  /* Finaliza el cierre cuando el deslizamiento terminó realmente. */
  const handleDeckTransitionEnd = (event) => {
    if (event.target !== event.currentTarget) return
    if (event.propertyName !== 'transform') return
    if (remotePhaseRef.current !== 'closing') return
    /* Si aún no salió del viewport, era el transitionend de la apertura. */
    const { top } = event.currentTarget.getBoundingClientRect()
    if (top < window.innerHeight) return
    finishClose()
  }

  useEffect(() => () => clearCloseTimer(), [clearCloseTimer])

  /* Se repliega al navegar (NavLink, logo o atrás/adelante del historial). */
  useEffect(() => {
    if (lastLocationKey.current === location.key) return
    lastLocationKey.current = location.key
    pendingActionRef.current = null
    closeRemote(false)
  }, [location.key, closeRemote])

  /* Escape cierra el mando y devuelve el foco al botón que lo abrió. */
  useEffect(() => {
    if (!remoteOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return
      closeRemote(true)
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [remoteOpen, closeRemote])

  /* Al abrir, el foco va al cierre del mando. */
  useEffect(() => {
    if (!remoteOpen) return
    closeButtonRef.current?.focus()
  }, [remoteOpen])

  const toggleRemote = () => {
    if (!power) return
    onInteract?.()
    if (remotePhase === 'open') {
      closeRemote(true)
      return
    }
    openRemote()
  }

  /* Apagar la TV también repliega el mando. */
  const handlePowerToggle = () => {
    pendingActionRef.current = null
    closeRemote(false)
    onPower()
  }

  const handleChannel = (delta) => {
    if (!power) return
    onInteract?.()
    pendingActionRef.current = null
    onChannelChange(channel + delta)
  }

  const handleVolume = (delta) => {
    if (!power) return
    onInteract?.()
    pendingActionRef.current = null
    onVolumeChange(volume + delta)
  }

  /* En mobile el mando se repliega primero y la vista se abre al terminar;
     así el render de la nueva ruta no interrumpe el deslizamiento. */
  const handleNavClick = (event, to) => {
    if (!power) {
      event.preventDefault()
      return
    }
    onInteract?.()
    if (remotePhaseRef.current === 'open') {
      event.preventDefault()
      pendingActionRef.current = () => navigate(to)
    }
    closeRemote(false)
  }

  const handleStartTour = () => {
    if (!power) return
    onInteract?.()
    pendingActionRef.current = null
    if (remotePhaseRef.current !== 'closed') closeRemote(false)
    startTour()
  }

  return (
    <aside
      className={`tv-controls${power ? '' : ' is-unpowered'}`}
      aria-label="Panel de controles del televisor"
    >
      {/* ── Barra física inferior (solo mobile) ── */}
      <div className="tv-controls__bar">
        <button
          type="button"
          className="tv-physical-btn tv-bar__power"
          data-tour="bar-power"
          onClick={handlePowerToggle}
          aria-pressed={power}
        >
          <span className={`tv-led ${power ? 'tv-led--on' : ''}`} aria-hidden="true" />
          POWER
        </button>

        <div className="tv-bar__cluster">
          <div className="tv-bar__row" role="group" aria-label="Canal" data-tour="bar-channel">
            <button
              type="button"
              className="tv-step-btn tv-bar__step"
              onClick={() => handleChannel(-1)}
              aria-label="Canal anterior"
              aria-disabled={!power}
            >
              CH−
            </button>
            <span className="tv-bar__readout" aria-live="polite">
              [ {channelLabel} ]
            </span>
            <button
              type="button"
              className="tv-step-btn tv-bar__step"
              onClick={() => handleChannel(1)}
              aria-label="Canal siguiente"
              aria-disabled={!power}
            >
              CH+
            </button>
          </div>

          <div className="tv-bar__row" role="group" aria-label="Volumen" data-tour="bar-volume">
            <button
              type="button"
              className="tv-step-btn tv-bar__step"
              onClick={() => handleVolume(-5)}
              aria-label="Bajar volumen"
              aria-disabled={!power}
            >
              VOL−
            </button>
            <span
              className="tv-bar__level"
              role="img"
              aria-label={`Volumen ${volume}%`}
            >
              {Array.from({ length: 10 }, (_, index) => (
                <i
                  key={index}
                  className={index < Math.round(volume / 10) ? 'is-on' : undefined}
                />
              ))}
            </span>
            <button
              type="button"
              className="tv-step-btn tv-bar__step"
              onClick={() => handleVolume(5)}
              aria-label="Subir volumen"
              aria-disabled={!power}
            >
              VOL+
            </button>
          </div>
        </div>

        <button
          ref={remoteToggleRef}
          type="button"
          className="tv-physical-btn tv-bar__remote"
          data-tour="remote-toggle"
          onClick={toggleRemote}
          aria-expanded={remoteOpen}
          aria-controls="tv-remote-drawer"
          aria-disabled={!power}
        >
          <span className="tv-bar__emblem" aria-hidden="true">
            {KINETRA_EMBLEM}
          </span>
          CANALES
        </button>
      </div>

      {/* ── Backdrop del mando (solo mobile) ── */}
      <button
        type="button"
        className={`tv-controls__backdrop${remoteOpen ? ' is-open' : ''}`}
        onClick={() => closeRemote(true)}
        aria-label="Cerrar control remoto"
        aria-hidden={!remoteOpen}
        tabIndex={remoteOpen ? undefined : -1}
      />

      {/* ── Deck: panel desktop / mando desplegable mobile ── */}
      <div
        id="tv-remote-drawer"
        className={`tv-controls__deck${remoteOpen ? ' is-open' : ''}${
          remoteClosing ? ' is-closing' : ''
        }`}
        onTransitionEnd={handleDeckTransitionEnd}
      >
        <div className="tv-controls__drawer-head">
          <button
            type="button"
            className="tv-controls__brand"
            onClick={() => {
              if (!power) return
              onInteract?.()
              if (remotePhaseRef.current === 'open') {
                pendingActionRef.current = () => onChannelChange(0)
                closeRemote(false)
                return
              }
              closeRemote(false)
              onChannelChange(0)
            }}
            aria-label="KINETRA — volver a CH 01 Inicio"
          >
            <span className="tv-controls__brand-mark" aria-hidden="true">
              {KINETRA_EMBLEM}
            </span>
            <span className="tv-controls__brand-copy">
              KINETRA
              <span>TRINITRON 2000</span>
            </span>
          </button>

          <button
            type="button"
            className="tv-drawer__guide"
            data-tour="help"
            onClick={handleStartTour}
            aria-disabled={!power}
            tabIndex={power ? undefined : -1}
          >
            GUÍA
          </button>

          <button
            ref={closeButtonRef}
            type="button"
            className="tv-drawer__close"
            onClick={() => closeRemote(true)}
            aria-label="Cerrar control remoto"
          >
            Cerrar ✕
          </button>
        </div>

        <div className="tv-controls__col tv-controls__col--left">
          {/* ── Perilla única read‑only (centrada horizontalmente) ── */}
          <div className="tv-controls__tuner">
            <RotaryKnob
              label="CH SELECTOR"
              display={channelLabel}
              value={channel}
              min={0}
              max={CHANNELS.length - 1}
              step={1}
              rotationFor={channelRotation}
              // readOnly: sin clic, drag, ni teclado. Solo rota visualmente.
              readOnly={true}
              disabled={!power}
              emblem={KINETRA_EMBLEM}
            />
          </div>

          {/* ── Botón POWER (desktop; en mobile vive en la barra) ── */}
          <div className="tv-controls__buttons">
            <button
              type="button"
              className={`tv-physical-btn tv-physical-btn--power ${power ? 'is-on' : ''}`}
              data-tour="power"
              onClick={handlePowerToggle}
              aria-pressed={power}
            >
              <span className={`tv-led ${power ? 'tv-led--on' : ''}`} aria-hidden="true" />
              POWER
            </button>
          </div>
        </div>

        <div className="tv-controls__col tv-controls__col--right">
          {/* ── Navbar de secciones ── */}
          <div className="tv-controls__nav" aria-label="Navegación por secciones" data-tour="nav">
            {NAV_CHANNELS.map((section) => (
              <NavLink
                key={section.id}
                to={section.path}
                onClick={(event) => handleNavClick(event, section.path)}
                aria-disabled={!power}
                tabIndex={power ? undefined : -1}
                className={({ isActive }) =>
                  `tv-nav-btn tv-physical-btn${section.path === '/' ? ' tv-nav-btn--home' : ''}${isActive ? ' is-active' : ''}`
                }
              >
                {section.navLabel}
              </NavLink>
            ))}

            {/* Acceso directo a CH 08 · Contacto: fila completa bajo la grilla de secciones. */}
            <NavLink
              to="/contacto"
              onClick={(event) => handleNavClick(event, '/contacto')}
              aria-disabled={!power}
              tabIndex={power ? undefined : -1}
              className={({ isActive }) =>
                `tv-nav-btn tv-nav-btn--contact tv-physical-btn${isActive ? ' is-active' : ''}`
              }
            >
              Contacto
            </NavLink>
          </div>

          {/* ── Grilla 2×2: VOL y CH ── */}
          <div className="tv-controls__pad">
            <div
              className="tv-controls__pad-col"
              role="group"
              aria-label="Volumen"
              data-tour="volume-controls"
            >
              <button
                type="button"
                className="tv-step-btn"
                onClick={() => handleVolume(5)}
                aria-disabled={!power}
              >
                VOL↑
              </button>
              <button
                type="button"
                className="tv-step-btn"
                onClick={() => handleVolume(-5)}
                aria-disabled={!power}
              >
                VOL↓
              </button>
            </div>
            <div
              className="tv-controls__pad-col"
              role="group"
              aria-label="Canal"
              data-tour="channel-controls"
            >
              <button
                type="button"
                className="tv-step-btn"
                onClick={() => handleChannel(1)}
                aria-disabled={!power}
              >
                CH↑
              </button>
              <button
                type="button"
                className="tv-step-btn"
                onClick={() => handleChannel(-1)}
                aria-disabled={!power}
              >
                CH↓
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ── Altavoz y hint (solo desktop) ── */}
      <div className="tv-speaker" aria-hidden="true">
        {Array.from({ length: 14 }, (_, index) => (
          <span key={index} />
        ))}
      </div>
      <p className="tv-controls__hint">↑ ↓ o teclas 1-8</p>
    </aside>
  )
}
