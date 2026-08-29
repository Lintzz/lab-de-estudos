import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  base: './', /* O SEGREDO TÁ AQUI: Isso força o caminho relativo */
})