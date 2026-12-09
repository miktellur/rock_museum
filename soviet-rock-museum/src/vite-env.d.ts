/// <reference types="vite/client" />

declare module '*.geojson' {
  const data: any
  export default data
}
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  base: '/soviet-rock-museum/',
  plugins: [react()],
})