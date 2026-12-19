import { useRef, useState } from 'react'

/* Perilla genérica: clic, arrastre vertical, rueda y teclado.
   readOnly: cuando es true la perilla solo rota visualmente, sin interacción. */

const clamp = (value, min, max) => Math.min(max, Math.max(min, value))

export default function RotaryKnob({
  label,
  display,
  value,
  min,
  max,
  step = 1,
  rotationFor,
  onChange,
  onTap,
  onInteract,
  disabled = false,
  pixelsPerStep = 8,
  readOnly = false,
  emblem = null,
}) {
  const dragRef = useRef(null)
  const [isDragging, setIsDragging] = useState(false)
  const [dragValue, setDragValue] = useState(value)

  const commit = (next) => {
    const rounded = clamp(Math.round(next / step) * step, min, max)
    if (rounded !== value) {
      onChange(rounded)
      onInteract?.()
    }
  }

  // Cuando readOnly es true, always use the prop `value` for rotation
  // y evitamos cualquier evento de entrada.
  const effectiveValue = readOnly ? value : dragValue

  const handlePointerDown = (event) => {
    if (disabled || readOnly) return
    if (event.button !== 0 && !event.touches) return
    dragRef.current = {
      startY: event.clientY,
      startX: event.clientX,
      startValue: value,
      moved: false,
      pointerId: event.pointerId,
    }
    try {
      event.currentTarget.setPointerCapture(event.pointerId)
    } catch {
      /* Captura opcional según navegador */
    }
    setIsDragging(true)
    setDragValue(value)
  }

  const handlePointerMove = (event) => {
    if (!dragRef.current) return
    const { pointerId, startValue, startY, startX } = dragRef.current

    // Verificar que sigue siendo el puntero correcto
    if (event.pointerId !== pointerId) return

    // Comprobar si se movió lo suficiente como para ser drag
    const deltaY = startY - event.clientY
    const deltaX = event.clientX - startX
    const delta = deltaY || deltaX || 0

    if (Math.abs(delta) > 3) dragRef.current.moved = true

    // Calcular nuevo valor continuo basado en el movimiento vertical
    const primaryDelta = deltaY !== undefined ? deltaY : deltaX
    const nextValue = startValue + (primaryDelta / pixelsPerStep) * step

    setDragValue(nextValue)
    commit(nextValue)
  }

  const handlePointerUp = (event) => {
    if (!dragRef.current) return
    const { pointerId } = dragRef.current

    // Verificar que sigue siendo el puntero correcto (mouse soltado fuera)
    if (event.pointerId !== pointerId && event.button !== 2) return

    setIsDragging(false)
    dragRef.current = null
  }

  const handlePointerCancel = () => {
    if (!dragRef.current) return
    setIsDragging(false)
    dragRef.current = null
  }

  const handleWheel = (event) => {
    if (disabled || readOnly) return
    event.preventDefault()
    commit(value + (event.deltaY < 0 ? step : -step))
  }

  const handleKeyDown = (event) => {
    if (disabled || readOnly) return
    if (['ArrowUp', 'ArrowRight'].includes(event.key)) {
      event.preventDefault()
      commit(value + step)
    } else if (['ArrowDown', 'ArrowLeft'].includes(event.key)) {
      event.preventDefault()
      commit(value - step)
    } else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      onTap?.()
      onInteract?.()
    }
  }

  return (
    <div className="tv-knob-unit">
      <div
        className={`tv-knob ${disabled ? 'tv-knob--disabled' : readOnly ? 'tv-knob--reactive' : isDragging ? 'tv-knob--dragging' : ''}`}
        role="slider"
        tabIndex={disabled ? -1 : readOnly ? -1 : 0}
        aria-label={label}
        aria-valuemin={min}
        aria-valuemax={max}
        aria-valuenow={effectiveValue}
        aria-valuetext={display}
        aria-disabled={disabled || readOnly}
        style={{ '--knob-rotation': `${rotationFor(effectiveValue)}deg` }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerCancel}
        onWheel={handleWheel}
        onKeyDown={handleKeyDown}
      >
        <span className="tv-knob__face">
          <span className="tv-knob__mark" aria-hidden="true" />
        </span>
        {emblem && (
          <span className="tv-knob__emblem" aria-hidden="true">
            {emblem}
          </span>
        )}
        <span className="tv-knob__ticks" aria-hidden="true" />
      </div>
      <span className="tv-knob__label">{label}</span>
      <span className="tv-knob__display">{display}</span>
    </div>
  )
}