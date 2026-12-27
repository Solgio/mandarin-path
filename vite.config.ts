import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, relative } from 'node:path'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

/** Writes a service worker that stores the whole app, so it opens without a connection. */
function offline(): Plugin {
  return {
    name: 'offline',
    apply: 'build',
    writeBundle({ dir }) {
      if (!dir) return
      const files = readdirSync(dir, { recursive: true, withFileTypes: true })
        .filter((f) => f.isFile() && f.name !== 'sw.js')
        .map((f) => join(f.parentPath, f.name))
        .sort()
      const hash = createHash('sha256')
      for (const f of files) hash.update(readFileSync(f))
      const urls = files.map((f) => './' + relative(dir, f)).map((u) => (u === './index.html' ? './' : u))
      const source = readFileSync('src/sw.js', 'utf8')
        .replace('__VERSION__', hash.digest('hex').slice(0, 12))
        .replace('__FILES__', JSON.stringify(urls))
      writeFileSync(join(dir, 'sw.js'), source)
    },
  }
}

export default defineConfig({
  base: './',
  plugins: [react(), offline()],
})
