import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { ConsentProvider } from './Context/ConsentContext'
import { OnboardingProvider } from './Context/OnboardingProvider'
import './index.css'
import './Style/layout/cli-theme.css'
import './Style/layout/portfolio.css'
import './Style/tv/tv.css'
import './Style/tv/channels.css'
import './Style/onboarding/onboarding.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <OnboardingProvider>
        <ConsentProvider>
          <App />
        </ConsentProvider>
      </OnboardingProvider>
    </BrowserRouter>
  </StrictMode>,
)
