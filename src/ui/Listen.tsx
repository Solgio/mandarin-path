import { useEffect, useMemo, useState } from 'react'
import { chapters } from '../content'
import { buildTracks, type Material } from '../engine/listening'
import { unlocked } from '../engine/session'
import { speakSequence } from '../lib/speech'
import { useProgress } from '../lib/store'
import { useAudio, Zh } from './parts'

const MATERIALS: [Material, string][] = [['words', 'Words'], ['sentences', 'Sentences'], ['dialogues', 'Conversations'], ['stories', 'Stories']]
const PAUSE = 1200

/** Plays the course aloud, one text after another, so that it can be followed without looking. */
export function Listen() {
  const progress = useProgress()
  const audio = useAudio()
  const open = useMemo(() => chapters.filter((_, i) => unlocked(progress, i)), [progress])
  const [chosen, setChosen] = useState(open[open.length - 1].id)
  const [material, setMaterial] = useState<Material>('sentences')
  const [english, setEnglish] = useState(true)
  const [at, setAt] = useState(0)
  const [playing, setPlaying] = useState(false)
  const { rate } = progress.settings

  const tracks = useMemo(
    () => buildTracks(chosen === 'all' ? open : chapters.filter((c) => c.id === chosen), material),
    [chosen, material, open])
  const track = tracks[at]

  useEffect(() => {
    if (!playing || !track) return
    const zh = { text: track.zh, lang: 'zh-CN' as const, rate, pause: PAUSE }
    return speakSequence(
      english ? [zh, { text: track.en, lang: 'en-US', rate: 1, pause: PAUSE }, zh] : [zh, zh],
      () => { if (at + 1 < tracks.length) setAt(at + 1); else { setAt(0); setPlaying(false) } })
  }, [playing, track, english, rate, at, tracks.length])

  // A phone that locks itself would stop the voice.
  useEffect(() => {
    if (!playing || !('wakeLock' in navigator)) return
    let lock: WakeLockSentinel | undefined
    let over = false
    const ask = () => {
      if (document.visibilityState !== 'visible') return
      navigator.wakeLock.request('screen').then((l) => { if (over) void l.release(); else lock = l }, () => {})
    }
    ask()
    document.addEventListener('visibilitychange', ask)
    return () => {
      over = true
      document.removeEventListener('visibilitychange', ask)
      void lock?.release()
    }
  }, [playing])

  const restart = () => { setAt(0); setPlaying(false) }

  return (
    <>
      <header className="page-head">
        <h1>Listen</h1>
        <p className="muted">Each text is said in Chinese, then in English, then once more in Chinese. The screen stays on while it plays, because a locked phone may stop the voice.</p>
      </header>

      {!audio.on ? (
        <p className="notice">There is no Mandarin voice, or listening is off. <a href="#/settings">Set up audio</a></p>
      ) : (
        <section className="card player">
          <p className="muted small">{track.from}, {at + 1} of {tracks.length}</p>
          <p className="player-zh"><Zh>{track.zh}</Zh></p>
          <p className="muted">{track.en}</p>
          <div className="row">
            <button type="button" className="button quiet" disabled={at === 0} onClick={() => setAt(at - 1)}>Back</button>
            <button type="button" className="button" onClick={() => setPlaying(!playing)}>{playing ? 'Pause' : 'Play'}</button>
            <button type="button" className="button quiet" disabled={at + 1 >= tracks.length} onClick={() => setAt(at + 1)}>Next</button>
          </div>
        </section>
      )}

      <section className="card">
        <label className="field">
          Chapters
          <select value={chosen} onChange={(e) => { setChosen(e.target.value); restart() }}>
            <option value="all">All open chapters</option>
            {[...open].reverse().map((c) => <option key={c.id} value={c.id}>HSK {c.level}: {c.title}</option>)}
          </select>
        </label>
        <label className="field">
          What to hear
          <select value={material} onChange={(e) => { setMaterial(e.target.value as Material); restart() }}>
            {MATERIALS.map(([value, name]) => <option key={value} value={value}>{name}</option>)}
          </select>
        </label>
        <label className="check-field">
          <input type="checkbox" checked={english} onChange={(e) => setEnglish(e.target.checked)} />
          Say the English too
        </label>
      </section>
    </>
  )
}
