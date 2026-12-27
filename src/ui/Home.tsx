import { useMemo } from 'react'
import { allWords, chapters, hsk1Total } from '../content'
import { passed, streak } from '../engine/memory'
import { dueKeys, openMistakes, unlocked, wordsSeen } from '../engine/session'
import { useProgress } from '../lib/store'
import { go, useAudio, Zh } from './parts'

export function Home() {
  const progress = useProgress()
  const audio = useAudio()
  const now = Date.now()
  const due = useMemo(
    () => dueKeys({ progress, audio: audio.on, random: Math.random }, Date.now()).length,
    [progress, audio.on])
  const days = streak(progress, now)
  const mistakes = openMistakes(progress).length
  const seen = chapters.reduce((n, c) => n + wordsSeen(c, progress), 0)
  const current = chapters.findIndex((c, i) => unlocked(progress, i) && !passed(progress, c.id))
  const covered = allWords.filter((w) => !w.extra).length

  return (
    <>
      <header className="page-head">
        <h1>Mandarin Path</h1>
        <p className="muted">
          {seen === 0 ? 'Start with the four tones. No Chinese needed.'
            : `${seen} words met${days > 1 ? `, ${days} days in a row` : ''}`}
        </p>
      </header>

      {!audio.on && (
        <p className="notice">
          Listening exercises are off, because this browser has no Mandarin voice.{' '}
          <a href="#/settings">Set up audio</a>
        </p>
      )}

      {(due > 0 || mistakes > 0) && (
        <section className="today">
          <div>
            <h2>{due > 0 ? `${due} to review` : `${mistakes} open ${mistakes === 1 ? 'mistake' : 'mistakes'}`}</h2>
            <p>{due > 0 ? 'Review these before starting something new.' : 'Fix them while they are fresh.'}</p>
          </div>
          <button type="button" className="button light" onClick={() => go(due > 0 ? '/review' : '/repair')}>
            {due > 0 ? 'Review' : 'Fix mistakes'}
          </button>
        </section>
      )}

      <section>
        <h2 className="level">HSK 1</h2>
        <ol className="path">
          {chapters.map((c, i) => {
            const open = unlocked(progress, i)
            const done = passed(progress, c.id)
            const content = (
              <>
                <Zh className="cell path-cell">{c.words[0].h[0]}</Zh>
                <span className="path-text">
                  <span className="path-title">{c.title}</span>
                  <span className="muted">
                    {!open ? 'Pass the previous checkpoint to open'
                      : done ? 'Checkpoint passed'
                      : `${wordsSeen(c, progress)} of ${c.words.length} words`}
                  </span>
                </span>
              </>
            )
            return (
              <li key={c.id} className={done ? 'done' : i === current ? 'current' : open ? '' : 'locked'}>
                {open ? <a href={`#/chapter/${c.id}`}>{content}</a> : <div>{content}</div>}
              </li>
            )
          })}
        </ol>
        <p className="muted small">
          These chapters teach {covered} of the {hsk1Total} entries on the HSK 1 word list. More chapters will follow.
        </p>
      </section>
    </>
  )
}
