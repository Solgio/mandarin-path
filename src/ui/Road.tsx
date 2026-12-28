import { useState } from 'react'
import { chapters, levels, type Chapter, type Level } from '../content'
import { passed } from '../engine/memory'
import { bestMock, EXAMS, fullMarks, MOCK_PASS, type MockLevel } from '../engine/mock'
import { currentLevel, unlocked } from '../engine/session'
import { useProgress } from '../lib/store'
import { STEPS } from './Chapter'
import { stepState } from './Home'
import { Icon } from './icons'
import { go, Zh } from './parts'

/** The whole course as a road: a large stop per level, with its chapters along the way. */
export function Road() {
  const current = currentLevel(useProgress())
  return (
    <ol className="road">
      {levels.map((level) => <LevelStop key={level.number} level={level} startOpen={level.number === current} />)}
      <li className="level locked">
        <div className="stop">
          <span className="stop-dot"><small>HSK</small>{levels.length + 1}</span>
          <span className="stop-text"><strong>The road goes on</strong><span className="muted small">HSK {levels.length + 1} is not written yet</span></span>
        </div>
      </li>
    </ol>
  )
}

function LevelStop({ level, startOpen }: { level: Level; startOpen: boolean }) {
  const progress = useProgress()
  const [open, setOpen] = useState(startOpen)
  const own = chapters.filter((c) => c.level === level.number)
  const done = own.filter((c) => passed(progress, c.id)).length
  const reached = unlocked(progress, chapters.indexOf(own[0]))
  const state = done === own.length ? 'done' : reached ? 'current' : 'locked'
  const taught = Object.keys(level.list).filter((h) => chapters.some((c) => c.words.some((w) => w.h === h))).length

  return (
    <li className={`level ${state}`}>
      <button type="button" className="stop" aria-expanded={open} onClick={() => setOpen(!open)}>
        <span className="stop-dot"><small>HSK</small>{level.number}</span>
        <span className="stop-text">
          <strong>{level.name}</strong>
          <span className="muted small">
            {state === 'done' ? 'Level completed'
              : state === 'locked' ? `${own.length} chapters, opens after HSK ${level.number - 1}`
              : `${done} of ${own.length} chapters passed`}
          </span>
        </span>
        <span className="chevron"><Icon name="chevron" /></span>
      </button>
      {open && (
        <>
          {state !== 'done' && (
            <p className="small skip-level">
              Know HSK {level.number} already? <a href={`#/skip/${level.number}`}>Take a test to skip it</a>
            </p>
          )}
          <ol className="sections">
            {own.map((c, i) => <Section key={c.id} chapter={c} number={i + 1} />)}
            {level.number in EXAMS && <MockStop level={level.number as MockLevel} />}
          </ol>
          <p className="muted small level-note">
            {taught === Object.keys(level.list).length
              ? `All ${taught} words on the HSK ${level.number} list are in these chapters.`
              : `${taught} of the ${Object.keys(level.list).length} words on the HSK ${level.number} list are in the course so far.`}
          </p>
        </>
      )}
    </li>
  )
}

/** The mock test at the end of a level. It is always open, and does not block the way to the next level. */
function MockStop({ level }: { level: MockLevel }) {
  const best = bestMock(useProgress(), level)
  const { minutes, sections } = EXAMS[level]
  const questions = Object.values(sections).reduce((a, b) => a + b, 0)
  const done = best !== undefined && best >= MOCK_PASS
  return (
    <li className={done ? 'done' : 'test'}>
      <span className="section-dot" aria-hidden="true"><Icon name={done ? 'check' : 'checkpoint'} size={16} /></span>
      <a className="card path-row" href={`#/test/${level}`}>
        <span>
          <h2>Mock HSK {level} test</h2>
          <span className="muted small">
            {best === undefined ? `${questions} questions in ${minutes} minutes, like the real one` : `Best result: ${Math.round(best * fullMarks(level))} of ${fullMarks(level)} points`}
          </span>
        </span>
      </a>
    </li>
  )
}

function Section({ chapter, number }: { chapter: Chapter; number: number }) {
  const progress = useProgress()
  const open = unlocked(progress, chapters.indexOf(chapter))
  const done = passed(progress, chapter.id)
  const active = open && !done
  const title = <h2>{chapter.title} <Zh className="title-zh">{chapter.zh}</Zh></h2>
  const next = STEPS.find(({ step }) => !stepState(chapter, step, progress).done)?.step

  return (
    <li className={done ? 'done' : active ? 'current' : 'locked'}>
      <span className="section-dot" aria-hidden="true">{done ? <Icon name="check" size={16} /> : number}</span>
      {active ? (
        <div className="card">
          <div className="path-head">{title}<a href={`#/chapter/${chapter.id}`}>Theory</a></div>
          <div className="tiles-grid">
            {STEPS.map(({ step, title: name }) => {
              const s = stepState(chapter, step, progress)
              return (
                <button key={step} type="button" className={`skill ${step} ${s.done ? 'done' : step === next ? 'next' : ''}`} onClick={() => go(`/practice/${chapter.id}/${step}`)}>
                  <span className="tile-icon"><Icon name={step} /></span>
                  <span><strong>{name}</strong><span className="small">{s.label}</span></span>
                </button>
              )
            })}
          </div>
        </div>
      ) : open ? (
        <a className="card path-row" href={`#/chapter/${chapter.id}`}>
          <span>{title}<span className="muted small">{progress.steps[chapter.id]?.story === undefined ? 'Passed, the story is still to read' : 'Passed, open to practise again'}</span></span>
        </a>
      ) : (
        <div className="card path-row">
          <span>{title}<span className="muted small">{chapter.goal}</span></span>
          <span role="img" aria-label="Locked: pass the previous checkpoint"><Icon name="lock" /></span>
        </div>
      )}
    </li>
  )
}
