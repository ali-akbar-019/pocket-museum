import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// Relative base lets the build work from any folder, including GitHub Pages project sites (the app uses hash routing).
export default defineConfig({ base: './', plugins: [react()] })
