import { createHash } from 'node:crypto'
import { readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join, relative, resolve } from 'node:path'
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

/** Bundles the stroke data of the characters that the course teaches, out of some 9,000 available. */
function strokes(): Plugin {
  const id = 'virtual:strokes'
  const source = 'node_modules/hanzi-writer-data'
  return {
    name: 'strokes',
    resolveId: (name) => (name === id ? '\0' + id : undefined),
    load(name) {
      if (name !== '\0' + id) return
      const chapters = readdirSync('src/content').filter((f) => /^ch\d+\.ts$/.test(f)).map((f) => join('src/content', f))
      for (const f of chapters) this.addWatchFile(resolve(f))
      const words = chapters.map((f) => /words: words\(`(.*?)`\)/s.exec(readFileSync(f, 'utf8'))?.[1] ?? '').join('\n')
      const all = new Set(words.split('\n').flatMap((line) => line.split('|')[0].match(/\p{Script=Han}/gu) ?? []))
      const characters = Object.fromEntries([...all].map((c) => {
        const { strokes, medians } = JSON.parse(readFileSync(join(source, `${c}.json`), 'utf8'))
        return [c, { strokes, medians }]
      }))
      const notice = 'Stroke data from Make Me a Hanzi and hanzi-writer-data, (C) 1999 Arphic Technology Co., Ltd., '
        + 'under the Arphic Public License: see ARPHICPL.TXT. Changed for Mandarin Path: only the characters of the course are included.'
      return `export default JSON.parse(${JSON.stringify(JSON.stringify({ notice, characters }))})`
    },
    generateBundle() {
      this.emitFile({ type: 'asset', fileName: 'ARPHICPL.TXT', source: readFileSync(join(source, 'ARPHICPL.TXT')) })
    },
  }
}

export default defineConfig({
  base: './',
  // The stroke data is one large file on purpose: it loads only in the handwriting section.
  build: { chunkSizeWarningLimit: 2700 },
  plugins: [react(), strokes(), offline()],
})
