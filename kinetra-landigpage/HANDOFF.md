# HANDOFF — CH 05 · PROYECTOS (Kinetra Landing Page)

> Resumen técnico de la sección `CH 05 · PROYECTOS` en su estado actual.
> Rama: `feat/proyecto` · Stack: Vite `^8.3.6`, React `^19.3.1`, React Router `^7.18.6`, CSS puro, `pnpm`.

## 1. Alcance de la sección

- Ruta: `/proyectos` (`src/App.jsx:31`) → `ProjectsChannel`.
- Vive dentro del layout persistente de TV (`TVLayout` → `CRTScreen` → `Outlet`), por lo que el chasis no se desmonta al navegar.
- Estética retro-consola/TV: clases `tv-*`, paleta petróleo/cian/coral/ámbar/verde, tipografía `Chakra Petch` + monoespaciada.
- Diseño definitivo: **Idea 4 (PC / MOV)** con `iframe` en vivo del proyecto seleccionado.
- Se eliminó por completo el selector temporal de ideas (`ProjectsIdeaSwitcher.jsx`) y todo el código/estilos de las Ideas 1, 2, 3 y 5.

## 2. Archivos involucrados

| Archivo | Rol |
|---|---|
| `src/components/tv/channels/ProjectsChannel.jsx` | Componente principal de CH 05: selección de proyecto, switch PC/MOV, monitor con `iframe`, pantalla “Próximamente”, overlays de carga/error y CTA externo. |
| `src/data/channels.js` | `projects` (4 entradas): Barbería y Albañilería en vivo; Estudio Norte y Tienda Norte como placeholders “PRÓXIMAMENTE”. |
| `src/Style/tv/channels.css` | Estilos de lista de proyectos, estados live/soon, panel en vivo, monitor/iframe, offline screen, overlays y layout responsive/mobile de CH 05. |
| `src/Style/tv/tv.css` | Chasis, tubo y `.tv-screen__content`; reglas mobile base `@media (max-width: 860px)`. |
| `src/components/tv/TVLayout.jsx` | Layout persistente con `CRTScreen` y `Outlet`. |
| `src/main.jsx` | Importa `./Style/tv/tv.css` y `./Style/tv/channels.css`. |

## 3. Lógica de `ProjectsChannel.jsx`

Estado:

- `selectedId`: inicializa con `projects[0].id` (Barbería Kinetra).
- `deviceMode`: `"desktop"` (PC) | `"mobile"` (MOV).
- `frameStatus`: `"loading"` | `"loaded"` | `"failed"`.

Derivados:

- `selected`: proyecto activo o `projects[0]` como fallback.
- `hasUrl = Boolean(selected.url)`.
- `isLive = hasUrl && selected.status === "EN VIVO"`.

Comportamiento:

- `handleSelectProject(projectId)`: ignora reselección; actualiza `selectedId` y resetea `frameStatus` a `"loading"`.
- El switch `[ PC ] [ MOV ]` se renderiza siempre en desktop; en mobile se oculta por CSS (`@media (max-width: 860px)`).
- Lista de proyectos: cada card muestra `meta` (código + badge de estado), título, categoría y descripción (estos dos últimos solo si existen; ocultos por CSS en mobile salvo el badge, que queda como punto).
  - **En vivo:** badge verde `EN VIVO` con punto parpadeante.
  - **Próximamente:** card con borde punteado ámbar, fondo rayado sutil, título atenuado y badge ámbar `PRÓXIMAMENTE`.
- Cabecera del panel: indicador `.tv-live` (coral parpadeante para en vivo; ámbar estático `.tv-live--soon` para próximamente), código del proyecto y switch PC/MOV.
- Monitor (`tv-monitor`):
  - Si `hasUrl`: `iframe` en vivo (`tv-monitor__frame`, `loading="lazy"`) con key `${selected.id}-${deviceMode}`. Overlays: `CARGANDO SEÑAL...` mientras `frameStatus === "loading"` y `SEÑAL BLOQUEADA` si `"failed"`.
  - Si no hay URL: `<ProjectComingSoon />`, pantalla CRT “sin señal” con chrome de ventana, barras de señal animadas, eyebrow `[ EMISIÓN EN PREPARACIÓN ]`, título `PRÓXIMAMENTE` y cursor parpadeante. Respeta `prefers-reduced-motion`.
- Meta inferior: kicker (`category || status`), título, descripción solo si existe, y CTA:
  - En vivo: `↗ Ver sitio completo` apuntando a `selected.url` en nueva pestaña.
  - Próximamente: span deshabilitado `Próximamente` con borde punteado ámbar (`.tv-live-panel__cta--soon`).
- Logo `tv-signal` (emblema K) abajo a la derecha; oculto en mobile.

## 4. Datos actuales (`src/data/channels.js`)

Esquema simplificado: `id`, `code`, `title`, `category`, `description`, `url`, `status`.

| id | code | title | category | url | status |
|---|---|---|---|---|---|
| `barberia-kinetra` | EMISIÓN 01 | Barbería Kinetra | LANDING PAGE | `https://kinetratm.github.io/Barberia/` | EN VIVO |
| `albanileria-kinetra` | EMISIÓN 02 | Albañilería Kinetra | LANDING PAGE | `https://kinetratm.github.io/Albanileria/` | EN VIVO |
| `estudio-norte` | EMISIÓN 03 | Estudio Norte | — | `""` | PRÓXIMAMENTE |
| `tienda-norte` | EMISIÓN 04 | Tienda Norte | — | `""` | PRÓXIMAMENTE |

- Los placeholders no tienen `category`, `description` ni `url`; ambos tienen `TODO` para cargar datos reales cuando estén listos.

## 5. Estilos clave (`src/Style/tv/channels.css`)

### Base
- `.tv-channel--projects`: `width: min(100%, 1360px)`.
- `.tv-projects`: grid de 1 columna; a partir de `640px` pasa a `minmax(0, 0.62fr) minmax(0, 1.38fr)`.
- `.tv-project-list`: columna flex; `.tv-project-item`: `flex: 1 1 0` con hover/active en cian y glow.
- `.tv-project-item.is-soon`: borde punteado ámbar, fondo rayado, título atenuado y hover/active en ámbar.
- `.tv-project-item__status` + dot: verde para `is-live`, ámbar para `is-soon`.
- `.tv-live-panel`: borde coral, superficie CRT; `.tv-live--soon` en ámbar sin parpadeo.
- `.tv-monitor__viewport`: `aspect-ratio: 16 / 6.2`, borde coral suave, `overflow: hidden`, fondo `#050912`.
- `.tv-monitor.is-mobile .tv-monitor__viewport`: `width: min(100%, 320px)`, `aspect-ratio: 9 / 16`, centrado.
- `.tv-monitor__frame`: `width: 100%; height: 100%; border: 0; background: #fff;`.
- A partir de `900px`: padding del panel `1rem`.

### Pantalla “Próximamente”
- `.tv-preview*`: contenedor y chrome tipo ventana (puntos, título `código // SIN SEÑAL`, estado `PRÓXIMAMENTE`).
- `.tv-offline*`: fondo con scanlines + glow ámbar, barras de señal animadas (`tv-offline-pulse`), eyebrow cian, título ámbar con glow, hint con cursor parpadeante (`tv-offline-blink`).
- `.tv-live-panel__cta--soon`: CTA deshabilitado en ámbar punteado.

### Mobile (`@media (max-width: 860px)`)
- Full-bleed del tubo con `:has(.tv-channel--projects)`.
- Layout flex column a alto completo; lista en grilla de 4 columnas; se ocultan categoría, descripción y texto del badge (queda el punto de estado).
- `.tv-channel--projects .tv-device-switch { display: none; }` → sin `[ PC ] [ MOV ]` en mobile.
- Se neutraliza `.tv-monitor.is-mobile` en mobile para que el monitor siempre ocupe el 100% del ancho/alto aunque el estado previo fuera `mobile`.
- Meta inferior compacta; CTA a ancho completo; `.tv-signal` oculto.

## 6. Bug conocido del iframe en emulación mobile

Síntoma: en Chrome 159 con emulación de dispositivos de DevTools y **DPR > 1**, el `<iframe>` cross-origin (OOPIF) pinta como un “cuadradito chico” dentro del monitor.

Diagnóstico:

- El CSS del iframe es correcto: en `390×844` el viewport del monitor mide `336×452` y el iframe `334×450`.
- Con **DPR 1** (o dispositivo real / ventana angosta sin emulación) el iframe llena el monitor y el sitio embebido recibe el ancho correcto (`innerWidth ≈ 333`).
- Con emulación **DPR 2**: Chrome 159 reduce el viewport interno del iframe a `ancho / DPR` (`167`). Reproducido también con un `<iframe>` pelado fuera de Kinetra: es un bug del navegador/emulación, no del código.
- Agrandar el iframe ×DPR recupera el `innerWidth`, pero la emulación recorta el pintado del OOPIF (~256 px, banda blanca a la derecha); no es un workaround confiable.
- Evidencia de validación con DPR 1: `C:\Users\AsatoAdmin\AppData\Local\Temp\opencode\mobile_dpr1.png`.

Pendiente de decisión: Opción A (no tocar código; validar con DPR 1 / teléfono real) u Opción B (fallback temporal en mobile con emulación DPR > 1).

## 7. Comandos útiles

```bash
pnpm dev --port 5199 --strictPort   # desarrollo
pnpm exec oxlint src/components/tv/channels/ProjectsChannel.jsx src/data/channels.js
pnpm build                           # verifica check:case + build
```

## 8. Pendientes / próximos pasos

1. Definir si se implementa Opción A o B para el bug de emulación.
2. Reemplazar los `TODO` de los placeholders (Estudio Norte / Tienda Norte) cuando haya URL y contenido reales.
3. Validar `oxlint` y probar mobile/desktop tras cada cambio.

> Nota: el pedido de ordenar el footer (“Secciones”, “Servicios”, “Ubicación”) en grilla 2×2 pertenece a la web de barbería, no a este proyecto.
