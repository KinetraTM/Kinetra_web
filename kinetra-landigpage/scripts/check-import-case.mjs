/* Verifica que cada import relativo coincida EXACTAMENTE con el nombre real
   del archivo en disco (mayúsculas/minúsculas incluidas).

   Windows y macOS resuelven rutas sin distinguir mayúsculas, pero el runner de
   GitHub Actions usa Linux, donde `../Components/ui/Heading` y
   `../components/ui/Heading` son rutas distintas. Sin esta comprobación un
   import mal capitalizado compila en local y rompe el deploy.

   Se ejecuta automáticamente antes de `dev` y `build`. */

import { readdirSync, readFileSync, statSync } from 'node:fs'
import { dirname, join, relative, resolve, sep } from 'node:path'
import { fileURLToPath } from 'node:url'

const projectDir = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const srcDir = join(projectDir, 'src')

const SCRIPT_EXT = /\.(jsx?|mjs|cjs|tsx?)$/
const STYLE_EXT = /\.css$/

const walk = (dir, files) => {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name)
    if (entry.isDirectory()) walk(full, files)
    else files.push(full)
  }
}

/* Compara segmento por segmento para detectar diferencias de mayúsculas que
   el sistema de archivos actual (Windows/macOS) está ocultando. */
const hasExactCase = (target) => {
  let current = projectDir
  for (const segment of relative(projectDir, target).split(sep)) {
    if (!segment) continue
    let entries
    try {
      entries = readdirSync(current)
    } catch {
      return false
    }
    if (!entries.includes(segment)) return false
    current = join(current, segment)
  }
  return true
}

const isFile = (target) => {
  try {
    return statSync(target).isFile()
  } catch {
    return false
  }
}

const RESOLVE_SUFFIXES = [
  '',
  '.js',
  '.jsx',
  '.mjs',
  '.cjs',
  '.ts',
  '.tsx',
  '.css',
  '/index.js',
  '/index.jsx',
  '/index.ts',
  '/index.tsx',
]

const resolveExact = (fromFile, spec) => {
  const base = resolve(dirname(fromFile), spec)
  for (const suffix of RESOLVE_SUFFIXES) {
    const candidate = base + suffix
    if (isFile(candidate) && hasExactCase(candidate)) return candidate
  }
  return null
}

/* Detecta el "parecido" más cercano para mostrar una pista útil: el archivo sí
   existe, pero con otra capitalización. */
const findCaseInsensitiveMatch = (fromFile, spec) => {
  const base = resolve(dirname(fromFile), spec)
  const wanted = relative(projectDir, base).toLowerCase()
  let found = null
  const search = (dir) => {
    if (found) return
    let entries
    try {
      entries = readdirSync(dir, { withFileTypes: true })
    } catch {
      return
    }
    for (const entry of entries) {
      const full = join(dir, entry.name)
      if (entry.isDirectory()) {
        const rel = relative(projectDir, full).toLowerCase()
        if (wanted.startsWith(rel + sep) || wanted.startsWith(rel + '/')) search(full)
      } else if (relative(projectDir, full).toLowerCase().startsWith(wanted)) {
        found = full
        return
      }
    }
  }
  search(srcDir)
  return found
}

const IMPORT_RE =
  /(?:import|export)\s+(?:[^'"]*?\s+from\s+)?['"]([^'"]+)['"]|import\(\s*['"]([^'"]+)['"]\s*\)/g
const CSS_URL_RE = /url\(\s*(['"]?)([^'")]+)\1\s*\)/g

const problems = []
const files = []
walk(srcDir, files)

for (const file of files) {
  const isScript = SCRIPT_EXT.test(file)
  const isStyle = STYLE_EXT.test(file)
  if (!isScript && !isStyle) continue

  const code = readFileSync(file, 'utf8')
  const re = isScript ? IMPORT_RE : CSS_URL_RE
  let match
  while ((match = re.exec(code))) {
    const spec = isScript ? match[1] || match[2] : match[2]
    if (!spec) continue
    if (!spec.startsWith('./') && !spec.startsWith('../')) continue
    if (spec.includes('?') || spec.includes('#')) continue

    if (resolveExact(file, spec)) continue

    const hint = findCaseInsensitiveMatch(file, spec)
    problems.push({
      file: relative(projectDir, file),
      spec,
      hint: hint ? relative(projectDir, hint) : null,
    })
  }
}

if (problems.length) {
  console.error('\n✖ Importaciones con rutas que no coinciden exactamente en mayúsculas/minúsculas:\n')
  for (const { file, spec, hint } of problems) {
    console.error(`  ${file}`)
    console.error(`    import → ${spec}`)
    console.error(
      hint
        ? `    el archivo real es → ${hint}\n`
        : `    no existe (ni con otra capitalización)\n`,
    )
  }
  console.error(
    'Estas rutas fallan en Linux (GitHub Actions) aunque funcionen en Windows.\n' +
      'Corregí la capitalización para que el deploy no se rompa.\n',
  )
  process.exit(1)
}

console.log(`✔ Rutas de import/url verificadas: ${files.length} archivos sin diferencias de mayúsculas.`)
