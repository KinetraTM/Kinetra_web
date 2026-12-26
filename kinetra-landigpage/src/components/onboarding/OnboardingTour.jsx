import { useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useLocation, useNavigate } from 'react-router-dom'
import { useOnboarding } from '../../Hook/useOnboarding'
import { TOUR_STEPS } from '../../data/onboarding'

/* Recorrido interactivo: spotlight sobre el componente real + pop-up
   holográfico posicionado dinámicamente (sin posiciones fijas). */

const MOBILE_QUERY = '(max-width: 860px)'
const EDGE = 12
const GAP = 14
const RING_PAD = 6
const ARROW_PAD = 18

const clamp = (value, min, max) => Math.min(Math.max(value, min), Math.max(min, max))

const isVisible = (element) => {
  if (!element || !element.isConnected) return false
  const style = window.getComputedStyle(element)
  if (style.display === 'none' || style.visibility === 'hidden') return false
  const rect = element.getBoundingClientRect()
  return rect.width > 0 && rect.height > 0
}

const prefersReducedMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches

const resolveTarget = (step, variant) => {
  if (!step) return null
  if (typeof step.target === 'string') return step.target
  return step.target?.[variant] ?? null
}

const resolvePlacement = (step, variant) => {
  if (!step) return 'auto'
  if (typeof step.placement === 'string') return step.placement
  return step.placement?.[variant] ?? 'auto'
}

const scrollerOf = (element) => element.closest('.tv-screen__content')

/* Rectángulo visible real: recorta el objetivo al área del tubo (scroll interno). */
const visibleRectOf = (element) => {
  const rect = element.getBoundingClientRect()
  const scroller = scrollerOf(element)
  if (!scroller) return rect
  const clip = scroller.getBoundingClientRect()
  const top = Math.max(rect.top, clip.top)
  const left = Math.max(rect.left, clip.left)
  const right = Math.min(rect.right, clip.right)
  const bottom = Math.min(rect.bottom, clip.bottom)
  if (right - left < 4 || bottom - top < 4) return rect
  return { top, left, right, bottom, width: right - left, height: bottom - top }
}

const isClippedByScroller = (element, viewportWidth, viewportHeight) => {
  const rect = element.getBoundingClientRect()
  let area = {
    top: EDGE,
    left: EDGE,
    right: viewportWidth - EDGE,
    bottom: viewportHeight - EDGE,
  }
  const scroller = scrollerOf(element)
  if (scroller) {
    const clip = scroller.getBoundingClientRect()
    area = {
      top: Math.max(area.top, clip.top + EDGE / 2),
      left: Math.max(area.left, clip.left + EDGE / 2),
      right: Math.min(area.right, clip.right - EDGE / 2),
      bottom: Math.min(area.bottom, clip.bottom - EDGE / 2),
    }
  }
  return (
    rect.top < area.top ||
    rect.left < area.left ||
    rect.right > area.right ||
    rect.bottom > area.bottom
  )
}

const computePlacement = (targetRect, popup, preferred, vw, vh) => {
  const opposite = { top: 'bottom', bottom: 'top', left: 'right', right: 'left' }
  const spaces = {
    top: targetRect.top - EDGE,
    bottom: vh - targetRect.bottom - EDGE,
    left: targetRect.left - EDGE,
    right: vw - targetRect.right - EDGE,
  }
  const fits = {
    top: spaces.top >= popup.height + GAP,
    bottom: spaces.bottom >= popup.height + GAP,
    left: spaces.left >= popup.width + GAP,
    right: spaces.right >= popup.width + GAP,
  }
  const order =
    preferred && preferred !== 'auto' && opposite[preferred]
      ? [preferred, opposite[preferred], 'bottom', 'top', 'right', 'left']
      : Object.keys(spaces).sort((a, b) => spaces[b] - spaces[a])
  const side = order.find((candidate) => fits[candidate])

  const maxLeft = vw - popup.width - EDGE
  const maxTop = vh - popup.height - EDGE

  if (!side) {
    /* Sin espacio alrededor: panel compacto anclado abajo, sin flecha. */
    return {
      side: 'float',
      top: Math.round(clamp(vh - popup.height - EDGE, EDGE, maxTop)),
      left: Math.round(
        clamp(targetRect.left + targetRect.width / 2 - popup.width / 2, EDGE, maxLeft),
      ),
      arrow: null,
    }
  }

  const centerX = targetRect.left + targetRect.width / 2
  const centerY = targetRect.top + targetRect.height / 2

  if (side === 'top' || side === 'bottom') {
    const left = clamp(centerX - popup.width / 2, EDGE, maxLeft)
    const top = side === 'top' ? targetRect.top - GAP - popup.height : targetRect.bottom + GAP
    return {
      side,
      top: Math.round(clamp(top, EDGE, maxTop)),
      left: Math.round(left),
      arrow: {
        edge: side === 'top' ? 'bottom' : 'top',
        offset: Math.round(clamp(centerX - left, ARROW_PAD, popup.width - ARROW_PAD)),
      },
    }
  }

  const top = clamp(centerY - popup.height / 2, EDGE, maxTop)
  const left = side === 'left' ? targetRect.left - GAP - popup.width : targetRect.right + GAP
  return {
    side,
    top: Math.round(top),
    left: Math.round(clamp(left, EDGE, maxLeft)),
    arrow: {
      edge: side === 'left' ? 'right' : 'left',
      offset: Math.round(clamp(centerY - top, ARROW_PAD, popup.height - ARROW_PAD)),
    },
  }
}

const useIsMobile = () => {
  const [isMobile, setIsMobile] = useState(() => window.matchMedia(MOBILE_QUERY).matches)

  useEffect(() => {
    const query = window.matchMedia(MOBILE_QUERY)
    const onChange = () => setIsMobile(query.matches)
    query.addEventListener('change', onChange)
    return () => query.removeEventListener('change', onChange)
  }, [])

  return isMobile
}

export default function OnboardingTour() {
  const { isActive, stepIndex, setStepIndex, complete, skip } = useOnboarding()
  const location = useLocation()
  const navigate = useNavigate()
  const isMobile = useIsMobile()
  const variant = isMobile ? 'mobile' : 'desktop'
  const steps = useMemo(() => TOUR_STEPS, [])
  const index = Math.min(stepIndex, Math.max(steps.length - 1, 0))
  const step = steps[index]
  const stepKey = step ? `${step.id}:${variant}` : ''
  const waitingRoute = Boolean(isActive && step?.path && location.pathname !== step.path)

  const [targetState, setTargetState] = useState({ key: '', element: null })
  const [layout, setLayout] = useState(null)
  const targetEl = targetState.key === stepKey ? targetState.element : null
  const popupRef = useRef(null)
  const previousFocusRef = useRef(null)
  const wasActiveRef = useRef(false)
  const scrollRequestRef = useRef(null)

  /* Foco: recuerda el elemento activo al abrir y lo restaura al cerrar. */
  useEffect(() => {
    if (isActive) {
      previousFocusRef.current = document.activeElement
      wasActiveRef.current = true
      return
    }
    if (!wasActiveRef.current) return
    wasActiveRef.current = false
    const candidates = [
      previousFocusRef.current,
      document.querySelector('[data-tour="help"]'),
      document.querySelector('[data-tour="remote-toggle"]'),
    ]
    previousFocusRef.current = null
    const restore = candidates.find(
      (el) => el && el !== document.body && el !== document.documentElement && isVisible(el),
    )
    restore?.focus({ preventScroll: true })
  }, [isActive])

  /* Al cambiar de paso, enfoca el pop-up para lectores de pantalla y teclado. */
  useEffect(() => {
    if (!isActive || waitingRoute) return undefined
    const frame = window.requestAnimationFrame(() => {
      popupRef.current?.focus({ preventScroll: true })
    })
    return () => window.cancelAnimationFrame(frame)
  }, [isActive, step?.id, variant, waitingRoute])

  /* Si el paso vive en otro canal, navega con el router existente. */
  useEffect(() => {
    if (!isActive || !step?.path) return
    if (location.pathname !== step.path) navigate(step.path)
  }, [isActive, step, location.pathname, navigate])

  /* Resuelve el objetivo del paso cuando el componente ya está en pantalla
     (espera su aparición con MutationObserver si hace falta). */
  useLayoutEffect(() => {
    if (!isActive || !step || waitingRoute) return undefined

    const selector = resolveTarget(step, variant)
    if (!selector) return undefined

    const findTarget = () => {
      for (const node of document.querySelectorAll(selector)) {
        if (isVisible(node)) return node
      }
      return null
    }

    const applyTarget = (element) => setTargetState({ key: stepKey, element })

    const immediate = findTarget()
    if (immediate) {
      applyTarget(immediate)
      return undefined
    }

    let timer = null
    const observer = new MutationObserver(() => {
      const found = findTarget()
      if (!found) return
      observer.disconnect()
      if (timer !== null) window.clearTimeout(timer)
      applyTarget(found)
    })
    observer.observe(document.body, { childList: true, subtree: true })
    timer = window.setTimeout(() => observer.disconnect(), 1200)

    return () => {
      observer.disconnect()
      if (timer !== null) window.clearTimeout(timer)
    }
  }, [isActive, step, stepKey, variant, waitingRoute, location.pathname])

  /* Posición dinámica del pop-up, flecha y spotlight; se recalcula al
     redimensionar o hacer scroll (incluido el scroll interno del tubo). */
  useLayoutEffect(() => {
    if (!isActive || !step || waitingRoute || !popupRef.current) return undefined

    const update = () => {
      const popup = popupRef.current
      if (!popup) return
      const vw = window.innerWidth
      const vh = window.innerHeight
      const popupRect = popup.getBoundingClientRect()

      if (!targetEl) {
        setLayout({
          key: stepKey,
          side: 'float',
          top: Math.round(clamp(vh - popupRect.height - EDGE, EDGE, vh - popupRect.height - EDGE)),
          left: Math.round(clamp((vw - popupRect.width) / 2, EDGE, vw - popupRect.width - EDGE)),
          arrow: null,
          ring: null,
        })
        return
      }

      const scrollKey = `${stepKey}:${location.pathname}`
      if (
        isClippedByScroller(targetEl, vw, vh) &&
        scrollRequestRef.current !== scrollKey
      ) {
        scrollRequestRef.current = scrollKey
        targetEl.scrollIntoView({
          behavior: prefersReducedMotion() ? 'auto' : 'smooth',
          block: 'center',
          inline: 'nearest',
        })
      }

      const rect = visibleRectOf(targetEl)
      const placement = computePlacement(rect, popupRect, resolvePlacement(step, variant), vw, vh)
      setLayout({
        key: stepKey,
        ...placement,
        ring: {
          top: Math.round(rect.top - RING_PAD),
          left: Math.round(rect.left - RING_PAD),
          width: Math.round(rect.width + RING_PAD * 2),
          height: Math.round(rect.height + RING_PAD * 2),
        },
      })
    }

    let frame = null
    const schedule = () => {
      if (frame !== null) return
      frame = window.requestAnimationFrame(() => {
        frame = null
        update()
      })
    }

    update()
    window.addEventListener('resize', schedule)
    document.addEventListener('scroll', schedule, true)
    return () => {
      window.removeEventListener('resize', schedule)
      document.removeEventListener('scroll', schedule, true)
      if (frame !== null) window.cancelAnimationFrame(frame)
    }
  }, [isActive, step, stepKey, variant, targetEl, waitingRoute, location.pathname])

  /* Escape cierra el recorrido (sin interferir con el resto de la página). */
  useEffect(() => {
    if (!isActive) return undefined
    const onKeyDown = (event) => {
      if (event.key !== 'Escape') return
      event.preventDefault()
      skip()
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [isActive, skip])

  const handlePrev = useCallback(() => {
    if (index > 0) setStepIndex(index - 1)
  }, [index, setStepIndex])

  const handleNext = useCallback(() => {
    if (index >= steps.length - 1) {
      complete()
    } else {
      setStepIndex(index + 1)
    }
  }, [complete, index, setStepIndex, steps.length])

  /* Trampa de foco: Tab y Shift+Tab quedan dentro del pop-up. */
  const handleCardKeyDown = (event) => {
    if (event.key !== 'Tab') return
    const popup = popupRef.current
    if (!popup) return
    const focusable = Array.from(
      popup.querySelectorAll('button:not([disabled]), [href], [tabindex]:not([tabindex="-1"])'),
    ).filter(isVisible)
    if (focusable.length === 0) {
      event.preventDefault()
      return
    }
    const first = focusable[0]
    const last = focusable[focusable.length - 1]
    if (event.shiftKey && (document.activeElement === first || document.activeElement === popup)) {
      event.preventDefault()
      last.focus()
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault()
      first.focus()
    }
  }

  if (!isActive || !step) return null

  const activeLayout = layout?.key === stepKey ? layout : null
  const description =
    (variant === 'mobile' && step.mobileDescription) || step.description

  return createPortal(
    <div className="tour-layer">
      <div className={`tour-blocker${activeLayout?.ring ? '' : ' is-dimmed'}`} aria-hidden="true" />

      {activeLayout?.ring && (
        <div
          className="tour-spotlight"
          aria-hidden="true"
          style={{
            top: `${activeLayout.ring.top}px`,
            left: `${activeLayout.ring.left}px`,
            width: `${activeLayout.ring.width}px`,
            height: `${activeLayout.ring.height}px`,
          }}
        />
      )}

      {!waitingRoute && (
        <div
          ref={popupRef}
          className="tour-card"
          role="dialog"
          aria-modal="true"
          aria-labelledby="tour-title"
          aria-describedby="tour-text"
          tabIndex={-1}
          onKeyDown={handleCardKeyDown}
          style={{
            top: `${activeLayout?.top ?? 0}px`,
            left: `${activeLayout?.left ?? 0}px`,
            visibility: activeLayout ? 'visible' : 'hidden',
          }}
        >
          {activeLayout?.arrow && (
            <span
              className={`tour-arrow tour-arrow--${activeLayout.arrow.edge}`}
              aria-hidden="true"
              style={
                activeLayout.arrow.edge === 'top' || activeLayout.arrow.edge === 'bottom'
                  ? { left: `${activeLayout.arrow.offset}px` }
                  : { top: `${activeLayout.arrow.offset}px` }
              }
            />
          )}

          <div className="tour-card__head">
            <span className="tour-card__signal">SEÑAL · GUÍA KINETRA</span>
            <button
              type="button"
              className="tour-close"
              onClick={skip}
              aria-label="Cerrar recorrido"
            >
              ✕
            </button>
          </div>

          <h2 id="tour-title" className="tour-card__title">
            {step.title}
          </h2>
          <p id="tour-text" className="tour-card__text">
            {description}
          </p>

          <div className="tour-card__progress">
            <span className="tour-progress__bars" aria-hidden="true">
              {steps.map((item, itemIndex) => (
                <i
                  key={item.id}
                  className={
                    itemIndex < index ? 'is-done' : itemIndex === index ? 'is-current' : undefined
                  }
                />
              ))}
            </span>
            <span className="tour-progress__label" aria-live="polite">
              Paso {index + 1} de {steps.length}
            </span>
          </div>

          <div className="tour-card__actions">
            <button type="button" className="tour-skip" onClick={skip}>
              Omitir recorrido
            </button>
            <div className="tour-card__nav">
              {index > 0 && (
                <button type="button" className="tour-btn" onClick={handlePrev}>
                  Anterior
                </button>
              )}
              <button type="button" className="tour-btn tour-btn--primary" onClick={handleNext}>
                {index >= steps.length - 1 ? 'Finalizar' : 'Siguiente'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>,
    document.body,
  )
}
