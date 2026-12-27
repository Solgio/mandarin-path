import { useMemo } from 'react'
import { makeExercise } from '../engine/exercises'
import { weakSpots, type Tag } from '../engine/memory'
import { openMistakes } from '../engine/session'
import { useProgress } from '../lib/store'
import { go, PlayButton, Zh } from './parts'

export const TAGS: Record<Tag, { name: string; tip: string }> = {
  tone: { name: 'Tones', tip: 'Say the word aloud before you type it. The Tones page shows the shape of your own voice.' },
  sound: { name: 'Sounds', tip: 'Compare the similar sounds side by side in the pronunciation theory.' },
  meaning: { name: 'Meaning', tip: 'Link each word to one sentence you know, not only to its translation.' },
  character: { name: 'Characters', tip: 'Look for the part that differs between two similar characters.' },
  listening: { name: 'Listening', tip: 'Play it slowly first, then once more at normal speed.' },
  order: { name: 'Word order', tip: 'Remember: who, when, where, what.' },
  grammar: { name: 'Grammar', tip: 'Open the grammar theory of the chapter again, then retry.' },
  speaking: { name: 'Speaking', tip: 'Listen, repeat straight away, and exaggerate the tones.' },
}

export function Mistakes() {
  const progress = useProgress()
  const spots = weakSpots(progress, Date.now())
  const open = openMistakes(progress)
  const most = spots[0]?.[1] ?? 1
  const openTags = useMemo(() => {
    const keys = new Set(open)
    return new Set(progress.mistakes.filter((m) => keys.has(m.key)).map((m) => m.tag))
  }, [progress])
  const last = useMemo(() => new Map(progress.mistakes.map((m) => [m.key, m])), [progress])

  if (!spots.length && !open.length) {
    return (
      <>
        <header className="page-head"><h1>Mistakes</h1></header>
        <p>Nothing here yet. Every wrong answer is saved on this page and returns in later exercises until you get it right twice.</p>
        <a className="button" href="#/">Go to the course</a>
      </>
    )
  }
  return (
    <>
      <header className="page-head">
        <h1>Mistakes</h1>
        <p className="muted">A mistake stays open until you answer it correctly twice.</p>
      </header>

      {spots.length > 0 && (
        <section>
          <h2>Last two weeks</h2>
          <ul className="plain spots">
            {spots.map(([tag, count]) => (
              <li key={tag}>
                <span className="spot-name">{TAGS[tag].name}</span>
                <span className="spot-bar"><span style={{ width: `${(count / most) * 100}%` }} /></span>
                <span className="spot-count">{count}</span>
                {openTags.has(tag)
                  ? <button type="button" className="link" onClick={() => go(`/repair/${tag}`)}>Practise</button>
                  : <span className="muted small">Fixed</span>}
              </li>
            ))}
          </ul>
          <p className="muted">{TAGS[spots[0][0]].tip}</p>
        </section>
      )}

      <section>
        <h2>{open.length ? `${open.length} open` : 'All fixed'}</h2>
        {open.length > 0 && <button type="button" className="button" onClick={() => go('/repair')}>Fix mistakes</button>}
        <ul className="plain mistake-list">
          {open.map((key) => {
            const ex = makeExercise(key, { progress, audio: true, random: Math.random })
            const m = last.get(key)
            if (!ex) return null
            return (
              <li key={key}>
                {ex.reveal.hanzi && <PlayButton text={ex.reveal.hanzi} />}
                <div>
                  {ex.reveal.hanzi && <Zh className="example-zh">{ex.reveal.hanzi}</Zh>}
                  {ex.reveal.p && <span className="pinyin"> {ex.reveal.p}</span>}
                  <div className="muted">{ex.dialogue ? `${ex.text} ${ex.reveal.en}` : ex.reveal.en}</div>
                  {m?.given && <div className="small">You answered: <s>{m.given}</s></div>}
                </div>
              </li>
            )
          })}
        </ul>
      </section>
    </>
  )
}
