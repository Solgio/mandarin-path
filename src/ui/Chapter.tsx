import { joined, sentencePinyin, type Chapter } from '../content'
import { PASS, type Step } from '../engine/memory'
import { nextChapter, wordsSeen } from '../engine/session'
import { useProgress } from '../lib/store'
import { Icon } from './icons'
import { Example, go, Pinyin, PlayButton, Rich, useAudio, Zh } from './parts'

export const STEPS: { step: Step; title: string; about: string }[] = [
  { step: 'sounds', title: 'Sounds', about: 'Tell similar sounds apart by ear' },
  { step: 'words', title: 'Words', about: 'Five words at a time' },
  { step: 'grammar', title: 'Grammar', about: 'Patterns and sentence building' },
  { step: 'listening', title: 'Listening', about: 'Sentences and a conversation' },
  { step: 'speaking', title: 'Speaking', about: 'Say it and get your pronunciation checked' },
  { step: 'writing', title: 'Writing', about: 'Type in characters' },
  { step: 'story', title: 'Story', about: 'Read a short story and answer questions' },
  { step: 'checkpoint', title: 'Checkpoint', about: '80% opens the next chapter' },
]

export function ChapterPage({ chapter }: { chapter: Chapter }) {
  const progress = useProgress()
  const audio = useAudio()
  const scores = progress.steps[chapter.id] ?? {}
  const seen = wordsSeen(chapter, progress)
  const next = nextChapter(chapter.id)

  const status = (step: Step) => {
    if (step === 'words') return `${seen}/${chapter.words.length}`
    const score = scores[step]
    return score === undefined ? '' : `${Math.round(score * 100)}%`
  }
  const done = (step: Step) =>
    step === 'words' ? seen === chapter.words.length
      : step === 'checkpoint' ? (scores.checkpoint ?? 0) >= PASS
      : scores[step] !== undefined
  const upNext = STEPS.find((s) => !done(s.step))?.step

  return (
    <>
      <header className="page-head">
        <a href="#/" className="back">Learn</a>
        <h1>{chapter.title} <Zh className="title-zh">{chapter.zh}</Zh></h1>
        <p className="muted">{chapter.goal}</p>
      </header>

      <section>
        <h2>Practice</h2>
        <ul className="steps">
          {STEPS.map(({ step, title, about }) => (
            <li key={step} className={done(step) ? 'done' : step === upNext ? 'current' : ''}>
              <button type="button" onClick={() => go(`/practice/${chapter.id}/${step}`)}>
                <span className="tile-icon"><Icon name={step} /></span>
                <span className="step-text"><strong>{title}</strong><span className="muted">{about}</span></span>
                <span className="step-status">{status(step)}</span>
              </button>
            </li>
          ))}
        </ul>
        <a href={`#/write/${chapter.id}`}>Write these words by hand</a>
        {done('checkpoint') && next && <a className="button" href={`#/chapter/${next.id}`}>Next: {next.title}</a>}
      </section>

      <section>
        <h2>Theory</h2>
        <details open={!done('sounds')}>
          <summary>Pronunciation: {chapter.sounds.title}</summary>
          {chapter.sounds.body.map((t) => <p key={t}><Rich text={t} /></p>)}
          <div className="sound-groups">
            {chapter.sounds.groups.map((group) => (
              <div key={group[0].h} className="sound-group">
                {group.map((s) => (
                  <button key={s.h} type="button" className="sound" disabled={!audio.on} onClick={() => audio.play(s.h)}>
                    <Pinyin p={s.p} /><Zh>{s.h}</Zh>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </details>

        {chapter.grammar.map((g) => (
          <details key={g.title}>
            <summary>{g.title}</summary>
            <p className="pattern">{g.pattern}</p>
            {g.body.map((t) => <p key={t}><Rich text={t} /></p>)}
            <ul className="plain">{g.examples.map((s) => <Example key={s.t} s={s} />)}</ul>
          </details>
        ))}

        <details>
          <summary>Words ({chapter.words.length})</summary>
          <ul className="plain word-list">
            {chapter.words.map((w) => (
              <li key={w.h}>
                <PlayButton text={w.h} />
                <Zh className="word-zh">{w.h}</Zh>
                <span><Pinyin p={w.p} /> <span className="muted">{w.en}</span></span>
              </li>
            ))}
          </ul>
        </details>

        <details>
          <summary>Conversation: {chapter.dialogue.title}</summary>
          <ul className="plain">
            {chapter.dialogue.lines.map((l, i) => (
              <li key={i} className="example">
                <PlayButton text={joined(l.t)} />
                <div>
                  <span className="muted small">{l.who}</span><br />
                  <Zh className="example-zh">{joined(l.t)}</Zh>
                  <div><Pinyin p={sentencePinyin(l.t)} /></div>
                  <div className="muted">{l.en}</div>
                </div>
              </li>
            ))}
          </ul>
        </details>
      </section>
    </>
  )
}
