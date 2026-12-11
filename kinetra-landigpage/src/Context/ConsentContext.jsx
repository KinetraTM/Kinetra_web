import { createContext, useState } from 'react'

/* Estado de consentimiento para Términos y Privacidad (placeholder UI). */

const ConsentContext = createContext({
  hasConsent: false,
  setHasConsent: () => {},
})

export function ConsentProvider({ children }) {
  const [hasConsent, setHasConsent] = useState(false)
  return <ConsentContext.Provider value={{ hasConsent, setHasConsent }}>{children}</ConsentContext.Provider>
}
