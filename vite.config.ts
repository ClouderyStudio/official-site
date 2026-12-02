import vue from '@vitejs/plugin-vue'
import Icons from 'unplugin-icons/vite'
import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    vue(),
    // Material Symbols + Simple Icons, compiled to tree-shaken inline SVG components.
    Icons({ compiler: 'vue3', scale: 1, defaultClass: 'md-icon-svg' }),
  ],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  server: {
    watch: {
      // Editors that save atomically write `<file>.<pid>.<uuid>.tmpdir/<file>.tmp` next to the
      // real file and then rename. On Windows the watcher can hit EBUSY on that locked temp
      // file, and an unhandled FSWatcher 'error' event kills the whole dev server. Ignoring
      // the temp artifacts keeps the rename event (which is what HMR needs) and drops the noise.
      ignored: ['**/*.tmpdir/**', '**/*.tmp'],
    },
  },
})
