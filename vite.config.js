import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
	base: '/oBank-AAS/', // ← repo 名稱
  plugins: [react()],
})
