import { useMemo } from 'react'
import { allWords, chapters, hsk1Total, type Chapter } from '../content'
import { passed, PASS, type Progress, type Step } from '../engine/memory'
import { dueKeys, openMistakes, unlocked, wordsSeen } from '../engine/session'
import { useProgress } from '../lib/store'
import { STEPS } from './Chapter'
import { Icon } from './icons'
import { go, useAudio, Zh } from './parts'

function stepState(chapter: Chapter, step: Step, p: Progress): { done: boolean; label: string } {
  if (step === 'words') {
    const seen = wordsSeen(chapter, p)
    return { done: seen === chapter.words.length, label: `${seen} of ${chapter.words.length}` }
  }
  const score = p.steps[chapter.id]?.[step]
  if (score === undefined) return { done: false, label: step === 'checkpoint' ? '80% to pass' : 'Not started' }
  return { done: step !== 'checkpoint' || score >= PASS, label: `Best ${Math.round(score * 100)}%` }
}

export function Home() {
  const progress = useProgress()
  const audio = useAudio()
  const due = useMemo(
    () => dueKeys({ progress, audio: audio.on, random: Math.random }, Date.now()).length,
    [progress, audio.on])
  const mistakes = openMistakes(progress).length
  const current = chapters.findIndex((c, i) => unlocked(progress, i) && !passed(progress, c.id))
  const chapter = chapters[current]
  const next = chapter && (STEPS.find(({ step }) => !stepState(chapter, step, progress).done) ?? STEPS[0])
  const covered = allWords.filter((w) => !w.extra).length

  const banner = due > 0
    ? { over: 'Review', title: `${due} ${due === 1 ? 'item' : 'items'} due`, text: 'Review before starting something new.', action: 'Review', to: '/review' }
    : chapter && !progress.steps[chapter.id] && wordsSeen(chapter, progress) === 0
      // A new chapter opens on its theory, not in the middle of a drill.
      ? { over: `Up next: chapter ${current + 1}`, title: chapter.title, text: chapter.goal, action: 'Start', to: `/chapter/${chapter.id}` }
    : chapter && next
      ? { over: `Up next: chapter ${current + 1}`, title: next.title, text: next.about, action: 'Start', to: `/practice/${chapter.id}/${next.step}` }
      : mistakes > 0
        ? { over: 'All chapters passed', title: `${mistakes} open mistakes`, text: 'Fix them while they are fresh.', action: 'Fix', to: '/repair' }
        : null

  return (
    <>
      <h1 className="visually-hidden">Learn</h1>
      {banner && (
        <section className="card banner">
          <div>
            <p className="overline">{banner.over}</p>
            <h2>{banner.title}</h2>
            <p className="muted small">{banner.text}</p>
          </div>
          <button type="button" className="button" onClick={() => go(banner.to)}>{banner.action}</button>
        </section>
      )}

      {!audio.on && (
        <p className="notice">
          Listening exercises are off, because this browser has no Mandarin voice. <a href="#/settings">Set up audio</a>
        </p>
      )}

      <p className="legend">
        <span className="muted">Tones</span>
        <span className="t1">1st ā</span><span className="t2">2nd á</span><span className="t3">3rd ǎ</span><span className="t4">4th à</span><span className="t5">neutral a</span>
      </p>

      <ol className="path">
        {chapters.map((c, i) => {
          const open = unlocked(progress, i)
          const done = passed(progress, c.id)
          const active = i === current
          const title = <h2>{c.title} <Zh className="title-zh">{c.zh}</Zh></h2>
          return (
            <li key={c.id} className={done ? 'done' : active ? 'current' : 'locked'}>
              <span className="path-number" aria-hidden="true">{i + 1}</span>
              {active ? (
                <div className="card">
                  <div className="path-head">{title}<a href={`#/chapter/${c.id}`}>Theory</a></div>
                  <div className="tiles-grid">
                    {STEPS.map(({ step, title: name }) => {
                      const s = stepState(c, step, progress)
                      return (
                        <button key={step} type="button" className={`skill ${step} ${s.done ? 'done' : step === next?.step ? 'next' : ''}`} onClick={() => go(`/practice/${c.id}/${step}`)}>
                          <span className="tile-icon"><Icon name={step} /></span>
                          <span><strong>{name}</strong><span className="small">{s.label}</span></span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              ) : open ? (
                <a className="card path-row" href={`#/chapter/${c.id}`}>
                  <span>{title}<span className="muted small">Passed, open to practise again</span></span>
                </a>
              ) : (
                <div className="card path-row">
                  <span>{title}<span className="muted small">{c.goal}</span></span>
                  <span role="img" aria-label="Locked: pass the previous checkpoint"><Icon name="lock" /></span>
                </div>
              )}
            </li>
          )
        })}
      </ol>
      <p className="muted small">
        These chapters teach {covered} of the {hsk1Total} entries on the HSK 1 word list. More chapters will follow.
      </p>
    </>
  )
}
