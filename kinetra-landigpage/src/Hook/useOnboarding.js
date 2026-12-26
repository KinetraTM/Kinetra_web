import { useContext } from 'react'
import { OnboardingContext } from '../Context/OnboardingContext'

export function useOnboarding() {
  const context = useContext(OnboardingContext)
  if (!context) {
    throw new Error('useOnboarding debe usarse dentro de OnboardingProvider')
  }
  return context
}
