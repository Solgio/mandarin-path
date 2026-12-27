import { useMemo } from 'react'
import { streak, weakSpots } from '../engine/memory'
import { bestMock, EXAMS, fullMarks, MOCK_PASS, type MockLevel } from '../engine/mock'
import { answersThisWeek, levelProgress, reviewsAhead, wordsPerWeek, type Bar } from '../engine/overview'
import { useProgress } from '../lib/store'
import { TAGS } from './Mistakes'
import { useAudio } from './parts'

const date = (time: number, options: Intl.DateTimeFormatOptions) => new Date(time).toLocaleDateString('en-GB', options)

export function ProgressPage() {
  const progress = useProgress()
  const audio = useAudio().on
  const now = Date.now()
  const levels = useMemo(() => levelProgress(progress), [progress])
  const weeks = wordsPerWeek(progress, now)
  const days = useMemo(() => reviewsAhead({ progress, audio, random: Math.random }, Date.now()), [progress, audio])
  const spots = weakSpots(progress, now).slice(0, 3)
  const learned = levels.reduce((n, l) => n + l.learned, 0)
  const known = levels.reduce((n, l) => n + l.known, 0)
  const run = streak(progress, now)

  return (
    <>
      <header className="page-head"><h1>Progress</h1></header>
      <dl className="stats">
        <Stat value={learned} label={learned === 1 ? 'word learned' : 'words learned'} />
        <Stat value={known} label="of them known well" />
        <Stat value={answersThisWeek(progress, now)} label="answers this week" />
        <Stat value={run} label={run === 1 ? 'day in a row' : 'days in a row'} />
      </dl>

      <section className="card">
        <h2>New words per week</h2>
        <Bars bars={weeks} label={(b, i) => (i === weeks.length - 1 ? 'Now' : date(b.from, { day: 'numeric', month: 'short' }))}
          name={(b) => `Week of ${date(b.from, { day: 'numeric', month: 'long' })}`} />
        <p className="muted small">Each week starts on the Monday shown.</p>
      </section>

      <section className="card">
        <h2>Reviews ahead</h2>
        <Bars bars={days} label={(b, i) => (i === 0 ? 'Today' : date(b.from, { weekday: 'short' }))}
          name={(b) => date(b.from, { weekday: 'long', day: 'numeric', month: 'long' })} />
        <p className="muted small">Today includes everything overdue. Reviews you do now move to later days.</p>
      </section>

      <section className="card">
        <h2>Levels</h2>
        <ul className="plain level-list">
          {levels.map((l) => {
            const best = l.number in EXAMS ? bestMock(progress, l.number as MockLevel) : undefined
            const max = l.number in EXAMS ? fullMarks(l.number as MockLevel) : 0
            return (
              <li key={l.number}>
                <h3>HSK {l.number}</h3>
                <span className="bar"><span style={{ width: `${(l.learned / l.words) * 100}%` }} /></span>
                <span className="small">{l.learned} of {l.words} words, {l.passed} of {l.chapters} chapters passed</span>
                {max > 0 && (
                  <span className="muted small">
                    {best === undefined ? <>Mock test not taken yet. <a href={`#/test/${l.number}`}>Open it</a></>
                      : `Best mock test: ${Math.round(best * max)} of ${max}, ${best >= MOCK_PASS ? 'passed' : `${max * MOCK_PASS} needed to pass`}`}
                  </span>
                )}
              </li>
            )
          })}
        </ul>
      </section>

      <section className="card">
        <h2>Weakest areas</h2>
        {spots.length ? (
          <>
            <ol className="weak">
              {spots.map(([tag, n]) => <li key={tag}><strong>{TAGS[tag].name}</strong> <span className="muted">{n} {n === 1 ? 'mistake' : 'mistakes'} in two weeks</span></li>)}
            </ol>
            <p className="small">{TAGS[spots[0][0]].tip}</p>
            <a href="#/mistakes">Practise them</a>
          </>
        ) : <p className="muted">No mistakes in the last two weeks.</p>}
      </section>
    </>
  )
}

const Stat = ({ value, label }: { value: number; label: string }) => (
  <div className="card"><dt>{label}</dt><dd>{value}</dd></div>
)

/** One series of counts. Every bar carries its number, so there is no axis to read. */
function Bars({ bars, label, name }: { bars: Bar[]; label: (b: Bar, i: number) => string; name: (b: Bar) => string }) {
  const most = Math.max(1, ...bars.map((b) => b.count))
  return (
    <ul className="plain bars">
      {bars.map((b, i) => (
        <li key={b.from} title={`${name(b)}: ${b.count}`} aria-label={`${name(b)}: ${b.count}`}>
          <span className="bar-space" aria-hidden="true">
            <span className="bar-count">{b.count}</span>
            <span className="bar-fill" style={{ height: `${(b.count / most) * 100}%` }} />
          </span>
          <span className="bar-label" aria-hidden="true">{label(b, i)}</span>
        </li>
      ))}
    </ul>
  )
}
