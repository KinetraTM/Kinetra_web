import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// En GitHub Pages por proyecto la base es /<repo>/; en desarrollo local es /.
// VITE_BASE_URL permite sobrescribir (útil para dominios personalizados).
// Vite expone este valor como import.meta.env.BASE_URL (basename del router).
export default defineConfig(({ mode }) => ({
  base: process.env.VITE_BASE_URL || (mode === 'production' ? '/Kinetra_web/' : '/'),
  plugins: [react()],
}))
