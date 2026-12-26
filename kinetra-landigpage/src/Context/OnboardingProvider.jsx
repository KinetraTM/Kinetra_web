import { useCallback, useEffect, useMemo, useState } from 'react'
import { OnboardingContext } from './OnboardingContext'
import { ONBOARDING_STORAGE_KEY } from '../data/onboarding'

/* Estado del recorrido interactivo + persistencia segura en localStorage.
   Se muestra solo en la primera visita; GUÍA permite reiniciarlo manualmente. */

const readTourStatus = () => {
  try {
    return window.localStorage.getItem(ONBOARDING_STORAGE_KEY)
  } catch {
    return null
  }
}

const writeTourStatus = (status) => {
  try {
    window.localStorage.setItem(ONBOARDING_STORAGE_KEY, status)
  } catch {
    /* Sin almacenamiento la página sigue funcionando; el tour se repetirá. */
  }
}

export function OnboardingProvider({ children }) {
  const [isActive, setIsActive] = useState(false)
  const [stepIndex, setStepIndex] = useState(0)

  useEffect(() => {
    if (readTourStatus()) return undefined
    const timer = window.setTimeout(() => setIsActive(true), 500)
    return () => window.clearTimeout(timer)
  }, [])

  const start = useCallback(() => {
    setStepIndex(0)
    setIsActive(true)
  }, [])

  const complete = useCallback(() => {
    writeTourStatus('done')
    setIsActive(false)
  }, [])

  const skip = useCallback(() => {
    writeTourStatus('skipped')
    setIsActive(false)
  }, [])

  const value = useMemo(
    () => ({ isActive, stepIndex, setStepIndex, start, complete, skip }),
    [isActive, stepIndex, start, complete, skip],
  )

  return <OnboardingContext.Provider value={value}>{children}</OnboardingContext.Provider>
}
