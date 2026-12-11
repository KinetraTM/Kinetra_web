import { useEffect, useRef, useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import RotaryKnob from './RotaryKnob'
import { CHANNELS, NAV_CHANNELS } from '../../data/channels'

/* Panel físico: perilla única, navbar y grilla de botonera.
   Desktop (una columna):
   1. KINETRA
   2. Perilla única read‑only centrada
   3. POWER
   4. Navbar 2×3 + botón CONTACTO a ancho completo
   5. Grilla 2×2 VOL/CH
   6. Altavoz + hint
   Mobile (≤860px): “chin” slim con POWER | CH− [CH] CH+ | CANALES.
   El mismo deck se reutiliza como mando desplegable sobre la pantalla.
   Con power=false todos los controles pasan a estado sin energía: mantienen
   el hundido físico pero no ejecutan acciones ni emiten sonido.
*/

const channelRotation = (value) => -135 + (value / (CHANNELS.length - 1)) * 270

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
  const [remoteRequested, setRemoteRequested] = useState(false)
  const [remoteAnchorKey, setRemoteAnchorKey] = useState(location.key)
  const remoteToggleRef = useRef(null)
  const closeButtonRef = useRef(null)

  /* Se repliega solo al navegar (location.key cambia) o al apagar la TV. */
  const remoteOpen =
    remoteRequested && power && remoteAnchorKey === location.key

  /* Escape cierra el mando y devuelve el foco al botón que lo abrió. */
  useEffect(() => {
    if (!remoteOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key !== 'Escape') return
      setRemoteRequested(false)
      remoteToggleRef.current?.focus()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [remoteOpen])

  /* Al abrir, el foco va al cierre del mando. */
  useEffect(() => {
    if (!remoteOpen) return
    closeButtonRef.current?.focus()
  }, [remoteOpen])

  const closeRemote = () => {
    setRemoteRequested(false)
    remoteToggleRef.current?.focus()
  }

  const toggleRemote = () => {
    if (!power) return
    onInteract?.()
    if (remoteOpen) {
      setRemoteRequested(false)
      return
    }
    setRemoteAnchorKey(location.key)
    setRemoteRequested(true)
  }

  /* Apagar la TV también repliega el mando. */
  const handlePowerToggle = () => {
    setRemoteRequested(false)
    onPower()
  }

  const handleChannel = (delta) => {
    if (!power) return
    onInteract?.()
    onChannelChange(channel + delta)
  }

  const handleVolume = (delta) => {
    if (!power) return
    onInteract?.()
    onVolumeChange(volume + delta)
  }

  /* La navbar usa NavLink (SPA). Si la TV está apagada se bloquea la navegación. */
  const handleNavClick = (event) => {
    if (!power) {
      event.preventDefault()
      return
    }
    onInteract?.()
    setRemoteRequested(false)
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
          onClick={handlePowerToggle}
          aria-pressed={power}
        >
          <span className={`tv-led ${power ? 'tv-led--on' : ''}`} aria-hidden="true" />
          POWER
        </button>

        <div className="tv-bar__cluster">
          <div className="tv-bar__row" role="group" aria-label="Canal">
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

          <div className="tv-bar__row" role="group" aria-label="Volumen">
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
          onClick={toggleRemote}
          aria-expanded={remoteOpen}
          aria-controls="tv-remote-drawer"
          aria-disabled={!power}
        >
          <span className="tv-bar__dial" aria-hidden="true" />
          CANALES
        </button>
      </div>

      {/* ── Backdrop del mando (solo mobile) ── */}
      <button
        type="button"
        className={`tv-controls__backdrop${remoteOpen ? ' is-open' : ''}`}
        onClick={() => setRemoteRequested(false)}
        aria-label="Cerrar control remoto"
        aria-hidden={!remoteOpen}
        tabIndex={remoteOpen ? undefined : -1}
      />

      {/* ── Deck: panel desktop / mando desplegable mobile ── */}
      <div
        id="tv-remote-drawer"
        className={`tv-controls__deck${remoteOpen ? ' is-open' : ''}`}
      >
        <div className="tv-controls__drawer-head">
          <button
            type="button"
            className="tv-controls__brand"
            onClick={() => {
              if (!power) return
              onInteract?.()
              setRemoteRequested(false)
              onChannelChange(0)
            }}
            aria-label="KINETRA — volver a CH 01 Inicio"
          >
            KINETRA
            <span>TRINITRON 2000</span>
          </button>

          <button
            ref={closeButtonRef}
            type="button"
            className="tv-drawer__close"
            onClick={closeRemote}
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
            />
          </div>

          {/* ── Botón POWER (desktop; en mobile vive en la barra) ── */}
          <div className="tv-controls__buttons">
            <button
              type="button"
              className={`tv-physical-btn tv-physical-btn--power ${power ? 'is-on' : ''}`}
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
          <div className="tv-controls__nav" aria-label="Navegación por secciones">
            {NAV_CHANNELS.map((section) => (
              <NavLink
                key={section.id}
                to={section.path}
                onClick={handleNavClick}
                aria-disabled={!power}
                tabIndex={power ? undefined : -1}
                className={({ isActive }) =>
                  `tv-nav-btn tv-physical-btn${isActive ? ' is-active' : ''}`
                }
              >
                {section.navLabel}
              </NavLink>
            ))}

            {/* Acceso directo a CH 08 · Contacto: fila completa bajo la grilla 2×3. */}
            <NavLink
              to="/contacto"
              onClick={handleNavClick}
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
            <div className="tv-controls__pad-col" role="group" aria-label="Volumen">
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
            <div className="tv-controls__pad-col" role="group" aria-label="Canal">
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
