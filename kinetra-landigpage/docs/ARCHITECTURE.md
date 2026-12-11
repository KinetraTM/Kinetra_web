# Kinetra — Arquitectura de la Aplicación

Documentación de la estructura de carpetas, responsabilidades y flujo de la aplicación
(Vite 8 + React 19 + react-router-dom 7, JavaScript/JSX sin TypeScript).

---

## 1. Estructura de carpetas

```
kinetra-landigpage/
├── index.html                 # Entrada: meta SEO, fuentes, shim del fallback 404, #root
├── vite.config.js             # base de GitHub Pages / VITE_BASE_URL + plugin-react
├── package.json               # scripts: dev / build / lint / preview / deploy:pages
├── .oxlintrc.json             # Reglas de Oxlint (react, oxc)
├── pnpm-lock.yaml             # Lockfile (pnpm exclusivamente)
├── README.md                  # Guía rápida y enrutamiento
├── docs/
│   └── ARCHITECTURE.md        # Este documento
├── scripts/
│   ├── check-import-case.mjs  # Valida mayúsculas exactas de imports/url (gate de build)
│   └── deploy-pages.mjs       # Compila, copia dist/ a la raíz del repo y publica
├── public/
│   ├── .nojekyll              # Evita el procesado de Jekyll en GitHub Pages
│   ├── 404.html               # Fallback SPA de GitHub Pages (restaura la subruta)
│   ├── icon-kinetra.png       # Logo/favicon raster
│   └── sitemap.xml            # URLs públicas (/, /terminos, /privacidad)
└── src/
    ├── main.jsx               # Bootstrap: createRoot + BrowserRouter + ConsentProvider
    ├── App.jsx                # Rutas SPA: TVLayout como shell + canales
    ├── index.css              # Entry global: @import de Style/index.css + paleta CRT
    ├── Context/
    │   └── ConsentContext.jsx # Estado de consentimiento (placeholder de UI)
    ├── Hook/
    │   └── useSynthAudio.js   # Audio sintético (hum VHS) del televisor
    ├── Page/
    │   ├── TermsPage.jsx      # Términos y condiciones (LegalDocument)
    │   ├── PrivacyPage.jsx    # Política de privacidad (LegalDocument)
    │   └── WebPreviewPage.jsx # Vista previa de una web del portafolio (/webs/:slug)
    ├── components/
    │   ├── layout/
    │   │   └── PortfolioNav.jsx    # Navegación de las vistas de portafolio
    │   ├── ui/
    │   │   ├── Container.jsx       # Wrapper de ancho máximo
    │   │   ├── Heading.jsx         # Títulos tipográficos
    │   │   └── SiteMockup.jsx      # Mockup decorativo de webs del portafolio
    │   └── tv/
    │       ├── TVLayout.jsx        # Chasis + panel + estado POWER/VOL/canal + <Outlet />
    │       ├── CRTScreen.jsx       # Tubo CRT (OSD + estática)
    │       ├── ControlPanel.jsx    # Panel lateral de controles y navegación
    │       ├── RotaryKnob.jsx      # Perilla física (dial/volumen)
    │       ├── StaticBurst.jsx     # Ruido/estática animada del tubo
    │       ├── OSDOverlay.jsx      # Overlay de información en pantalla
    │       └── channels/
    │           ├── HomeChannel.jsx
    │           ├── ServicesChannel.jsx
    │           ├── WebsChannel.jsx
    │           ├── ProcessChannel.jsx
    │           ├── ProjectsChannel.jsx
    │           ├── TestimonialsChannel.jsx
    │           ├── FAQChannel.jsx
    │           ├── ContactChannel.jsx
    │           ├── NotFoundChannel.jsx   # CH 404 · SIN SEÑAL
    │           └── LegalDocument.jsx     # Contenido de Términos / Privacidad
    ├── data/
    │   ├── channels.js        # Canales, navegación y contenido de los canales
    │   └── portfolio.js       # Webs del portafolio + getWebsite(slug)
    └── Style/
        ├── index.css          # Entry: tokens → reset → animaciones → tipografía → grid
        ├── layout/
        │   ├── components.css # Estilos base de componentes de UI (importado por Container)
        │   ├── typography.css # Escalas de texto
        │   ├── grid.css       # Grids responsive
        │   ├── cli-theme.css  # Apariencia de terminal/CLI
        │   └── portfolio.css  # Estilos de portafolio y mockups
        ├── tv/
        │   ├── tv.css         # Chasis, CRT, panel de control
        │   └── channels.css   # Layout interno de los canales
        └── utils/
            ├── tokens.css     # Tokens de color/espaciado/breakpoints
            ├── reset.css      # Reset universal
            └── animations.css # Keyframes y transiciones
```

---

## 2. Flujo de renderizado y rutas

```
main.jsx
  └─ BrowserRouter basename={import.meta.env.BASE_URL}
      └─ ConsentProvider
          └─ App.jsx (Routes)
              └─ <Route element={<TVLayout />}>   ← el chasis nunca se desmonta
                  ├─ /                → HomeChannel
                  ├─ /servicios       → ServicesChannel
                  ├─ /webs            → WebsChannel
                  ├─ /webs/:slug      → WebPreviewPage (dentro de ScreenSection)
                  ├─ /proceso         → ProcessChannel
                  ├─ /proyectos       → ProjectsChannel
                  ├─ /testimonios     → TestimonialsChannel
                  ├─ /faq             → FAQChannel
                  ├─ /contacto        → ContactChannel
                  ├─ /terminos        → TermsPage (dentro de ScreenSection)
                  ├─ /privacidad      → PrivacyPage (dentro de ScreenSection)
                  └─ *                → NotFoundChannel
```

- `TVLayout` mantiene el estado de `POWER`, `VOL` y el canal activo, y renderiza el
  contenido de cada ruta en su `<Outlet />`.
- `getChannelIndex(pathname)` (en `data/channels.js`) resuelve el canal a partir de la
  ruta; `/webs/:slug` se asigna al canal de webs.
- `ScreenSection` (definido en `App.jsx`) es el contenedor de las páginas legales y de
  la vista previa dentro del tubo.

---

## 3. Estado y datos

- **Consentimiento:** `ConsentContext` expone `ConsentProvider` (estado `hasConsent`);
  es un placeholder de UI sin consumidores todavía.
- **Audio:** `useSynthAudio` genera el hum del televisor y se usa en `TVLayout`.
- **Datos:** `data/channels.js` centraliza canales, navegación y el contenido de cada
  canal; `data/portfolio.js` contiene las webs y `getWebsite(slug)`.

---

## 4. Flujo de estilos

```
src/index.css
├─ @import "./Style/index.css"
│    ├─ utils/tokens.css
│    ├─ utils/reset.css
│    ├─ utils/animations.css
│    ├─ layout/typography.css
│    └─ layout/grid.css
└─ variables CRT (:root) y base de html/body

src/main.jsx
├─ Style/layout/cli-theme.css
├─ Style/layout/portfolio.css
├─ Style/tv/tv.css
└─ Style/tv/channels.css

Style/layout/components.css → importado por components/ui/Container.jsx
```

---

## 5. Enrutamiento en GitHub Pages

- `vite.config.js` define `base: process.env.VITE_BASE_URL || '/Kinetra_web/'` en
  producción (`/` en desarrollo).
- El router usa `basename={import.meta.env.BASE_URL}`.
- `public/404.html` redirige las recargas profundas a `/<base>/?/<ruta>` y el shim de
  `index.html` restaura la ruta antes de montar React.
- `pnpm deploy:pages` compila con `VITE_BASE_URL=/Kinetra_web/`, copia `dist/` a la
  raíz del repositorio y publica la rama activa (no hay workflows de GitHub Actions).

---

## 6. Convenciones

- Gestor de paquetes: **pnpm** exclusivamente.
- Calidad: **Oxlint** (`.oxlintrc.json`) sin errores ni advertencias.
- Componentes: un export por archivo; JSX estándar, sin TypeScript.
- Imports relativos con mayúsculas exactas: `scripts/check-import-case.mjs` se ejecuta
  antes de `dev` y `build` para evitar roturas en el runner Linux.
- Estilos: tokens globales en `Style/utils/tokens.css`; el resto modularizado por capa.

---

## 7. Historial de limpieza (2026-12-11)

Se eliminó la implementación legacy de landing (no enrutada desde `App.jsx`) junto con
sus dependencias: `Page/LandingPage.jsx`, `Page/PortfolioPage.jsx`, `Page/index.jsx`,
`components/layout/{Navbar,Footer}.jsx`, `components/sections/*`,
`components/ui/{Badge,Button,Card,CommandBar,Form,Icon,Input,Label,Section,Select,Skeleton,Textarea}.jsx`,
`Hook/{index,useActiveSection,useForm,useInView,useScrollProgress}.js`,
`Style/layout/command-bar.css`, `components/common/Navbar.jsx`,
`components/tv/TVChassis.jsx`, `utils/{basePath,links}.js` y `public/icons.svg`.
La UI activa es únicamente el shell de televisión (`components/tv`) con sus canales.
