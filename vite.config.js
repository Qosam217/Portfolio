import vue from '@vitejs/plugin-vue'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Relative base ('./') ensures assets work seamlessly on GitHub Pages
// for both username.github.io and username.github.io/<repo-name>/.
export default defineConfig({
  base: './',
  plugins: [vue()],
})
