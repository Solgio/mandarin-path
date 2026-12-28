import { useState } from 'react'
import { emptyProgress, parseProgress, type Settings } from '../engine/memory'
import { mergeProgress } from '../engine/merge'
import { getProgress, update, useProgress } from '../lib/store'
import { speak, useHasVoice } from '../lib/speech'
import { disconnect, useSync } from '../lib/sync'
import { SyncCard } from './Sync'

export function SettingsPage() {
  const { settings } = useProgress()
  const hasVoice = useHasVoice()
  const synced = !!useSync().gist
  const [message, setMessage] = useState('')
  const set = (change: Partial<Settings>) =>
    update((p) => ({ ...p, settings: { ...p.settings, ...change } }))

  function save() {
    const url = URL.createObjectURL(new Blob([JSON.stringify(getProgress())], { type: 'application/json' }))
    const a = document.createElement('a')
    a.href = url
    a.download = `mandarin-path-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    setTimeout(() => URL.revokeObjectURL(url), 1000)
  }

  async function restore(file: File | undefined) {
    if (!file) return
    const data = parseProgress(await file.text())
    if (!data) return setMessage('That file is not a Mandarin Path backup. Nothing was changed.')
    // Replacing would not last: the next sync brings the newer answers back.
    if (synced) {
      update((p) => mergeProgress(p, data))
      return setMessage('Backup added to your synced progress.')
    }
    if (!confirm('Replace the progress on this device with the backup?')) return
    update(() => data)
    setMessage('Backup restored.')
  }

  function reset() {
    const question = synced
      ? 'Delete all progress on this device and turn off sync here? Your other devices and the file on GitHub keep theirs.'
      : 'Delete all progress on this device? This cannot be undone.'
    if (!confirm(question)) return
    if (synced) disconnect()
    update((p) => ({ ...emptyProgress(), settings: p.settings }))
    setMessage('Progress deleted.')
  }

  return (
    <>
      <header className="page-head"><h1>Settings</h1></header>

      <div className="side">
        <section className="card">
          <h2>Audio</h2>
          <p>{hasVoice ? 'A Mandarin voice is available on this device.' : 'No Mandarin voice was found on this device.'}</p>
          {!hasVoice && (
            <p className="muted">
              On Android, open the system settings, search for “Text-to-speech”, and install the Chinese voice data for
              Google’s speech engine. Then reopen this app in Chrome. On a computer, use Google Chrome while online.
            </p>
          )}
          <label className="field">
            Listening exercises
            <select value={settings.audio} onChange={(e) => set({ audio: e.target.value as Settings['audio'] })}>
              <option value="auto">When a voice is available</option>
              <option value="on">Always</option>
              <option value="off">Never</option>
            </select>
          </label>
          <label className="field">
            Speaking speed
            <input type="range" min="0.5" max="1.1" step="0.05" value={settings.rate} onChange={(e) => set({ rate: Number(e.target.value) })} />
          </label>
          <button type="button" className="button quiet" onClick={() => speak('你好，我们学习汉语。', settings.rate)}>Test the voice</button>
        </section>

        <section className="card">
          <h2>Install the app</h2>
          <p>Installed, it opens in its own window and works offline.</p>
          <ul className="install">
            <li><strong>Android:</strong> in Chrome, tap the ⋮ menu, then “Add to Home screen” and “Install”.</li>
            <li><strong>Computer:</strong> in Chrome or Edge, click the install icon at the right of the address bar.</li>
            <li><strong>iPad or iPhone:</strong> in Safari, tap Share, then “Add to Home Screen”.</li>
          </ul>
        </section>
      </div>

      <div className="side">
        <section className="card">
          <h2>Reviews</h2>
          <label className="field">
            Exercises in one review
            <select value={settings.review} onChange={(e) => set({ review: Number(e.target.value) })}>
              {[15, 30, 50].map((n) => <option key={n} value={n}>{n}</option>)}
            </select>
          </label>
          <p className="muted small">After a review you can go straight on while exercises are still due.</p>
        </section>

        <SyncCard />

        <section className="card">
          <h2>Your progress</h2>
          <p>{synced ? 'Progress is stored in this browser and synced through GitHub.' : 'Progress is stored only in this browser.'} A backup is a copy you keep as a file.</p>
          <div className="row">
            <button type="button" className="button quiet" onClick={save}>Save backup</button>
            <label className="button quiet">
              Restore backup
              <input type="file" accept="application/json,.json" className="visually-hidden" onChange={(e) => { void restore(e.target.files?.[0]); e.target.value = '' }} />
            </label>
            <button type="button" className="button danger" onClick={reset}>Delete progress</button>
          </div>
          <p role="status">{message}</p>
        </section>
      </div>
    </>
  )
}
