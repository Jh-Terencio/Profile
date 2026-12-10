import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// O site é publicado em https://jh-terencio.github.io/Profile/
// Se usar domínio próprio no futuro, troque base para '/'.
export default defineConfig({
  base: '/Profile/',
  plugins: [react()],
})
