import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'


// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  base:'/products/',
  server: {
    proxy: {
      '/product': {
        target: 'https://fakestoreapi.com/', // your backend address
        changeOrigin: true,
        secure: false,
      },
    },
  },
}



)
