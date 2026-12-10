import { NavLink } from 'react-router-dom'
import RotaryKnob from './RotaryKnob'
import { CHANNELS, NAV_CHANNELS } from '../../data/channels'

/* Panel físico: perilla única, navbar y grilla de botonera.
   Layout vertical (desktop):
   1. KINETRA
   2. Perilla única read‑only centrada
   3. POWER
   4. Navbar (tv‑controls__nav, sin cambios)
   5. Grilla 2×2: VOL↑/VOL↓ a la izquierda, CH↑/CH↓ a la derecha
   6. Altavoz + hint
   Layout móvil (≤860px): grid de 2 columnas (perilla izquierda | navbar+power arriba + grilla abajo a la derecha).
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
  const handleChannel = (delta) => {
    if (!power) return
    onInteract?.()
    onChannelChange(channel + delta)
  }

  /* La navbar usa NavLink (SPA). Si la TV está apagada se bloquea la navegación. */
  const handleNavClick = (event) => {
    onInteract?.()
    if (!power) event.preventDefault()
  }

  return (
    <aside className="tv-controls" aria-label="Panel de controles del televisor">
      <button
        type="button"
        className="tv-controls__brand"
        onClick={() => {
          onInteract?.()
          onChannelChange(0)
        }}
        aria-label="KINETRA — volver a CH 01 Inicio"
      >
        KINETRA
        <span>TRINITRON 2000</span>
      </button>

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
          // usamos el valor actual del prop; RotaryKnob mapea --knob-rotation con
          // rotationFor(value) que dependerá del channel que recibe TVLayout.
          disabled={!power}
        />
      </div>

      {/* ── Botón POWER ── */}
      <div className="tv-controls__buttons">
        <button
          type="button"
          className={`tv-physical-btn tv-physical-btn--power ${power ? 'is-on' : ''}`}
          onClick={onPower}
          aria-pressed={power}
        >
          <span className={`tv-led ${power ? 'tv-led--on' : ''}`} aria-hidden="true" />
          POWER
        </button>
      </div>

      {/* ── Navbar de secciones ── */}
      <div className="tv-controls__nav" aria-label="Navegación por secciones">
        {NAV_CHANNELS.map((section) => (
          <NavLink
            key={section.id}
            to={section.path}
            onClick={handleNavClick}
            className={({ isActive }) =>
              `tv-nav-btn tv-physical-btn${isActive ? ' is-active' : ''}`
            }
          >
            {section.navLabel}
          </NavLink>
        ))}
      </div>

      {/* ── Grilla 2×2: VOL y CH ── */}
      <div className="tv-controls__pad">
        <div
          className="tv-controls__pad-col"
          role="group"
          aria-label="Volumen"
        >
          <button
            type="button"
            className="tv-step-btn"
            onClick={() => onVolumeChange(volume + 5)}
          >
            VOL↑
          </button>
          <button
            type="button"
            className="tv-step-btn"
            onClick={() => onVolumeChange(volume - 5)}
          >
            VOL↓
          </button>
        </div>
        <div
          className="tv-controls__pad-col"
          role="group"
          aria-label="Canal"
        >
          <button
            type="button"
            className="tv-step-btn"
            onClick={() => handleChannel(1)}
          >
            CH↑
          </button>
          <button
            type="button"
            className="tv-step-btn"
            onClick={() => handleChannel(-1)}
          >
            CH↓
          </button>
        </div>
      </div>

      {/* ── Altavoz y hint ── */}
      <div className="tv-speaker" aria-hidden="true">
        {Array.from({ length: 14 }, (_, index) => (
          <span key={index} />
        ))}
      </div>
      <p className="tv-controls__hint">↑ ↓ o teclas 1-8</p>
    </aside>
  )
}