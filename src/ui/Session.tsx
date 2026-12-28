import { useCallback, useEffect, useRef, useState } from 'react'
import { grade, makeExercise, type Exercise } from '../engine/exercises'
import { PASS, record, recordStep, type Outcome, type Step } from '../engine/memory'
import { dueKeys, passLevel, requeue } from '../engine/session'
import { getProgress, update } from '../lib/store'
import { Answer } from './Answer'
import { CharacterParts } from './CharacterParts'
import { Icon } from './icons'
import { go, Grid, Pinyin, PlayButton, ReportButton, useAudio, Zh } from './parts'
import { DialoguePlayer } from './DialoguePlayer'
import { TAGS } from './Mistakes'

/** What the question was, for a list of marked texts that is read later. */
const describe = (ex: Exercise) => [
  ex.instruction, ex.hanzi, ex.text,
  ex.kind === 'choice' && `Options: ${ex.options.map((o) => o.label + (o.right ? ' (right)' : '')).join(' / ')}`,
  ex.why, `[${ex.key}]`,
].filter(Boolean).join(' | ')

interface Props {
  title: string
  back: string
  queue: Exercise[]
  chapter?: string
  step?: Step
  /** The next review, when this is one. */
  more?: string
  /** A test that skips this level when it is passed. Nothing is saved when it is not. */
  skips?: number
}

export function Session({ title, back, queue: initial, chapter, step, more, skips }: Props) {
  const audio = useAudio()
  const [queue, setQueue] = useState(initial)
  const [at, setAt] = useState(0)
  const [result, setResult] = useState<Outcome | null>(null)
  /** Whether each item was right the first time, which is what the score counts. */
  const [first, setFirst] = useState<Record<string, boolean>>({})
  const [missed, setMissed] = useState<Outcome[]>([])
  /** Answers of a skip test, saved only when it is passed. */
  const held = useRef<Outcome[]>([])
  const nextButton = useRef<HTMLButtonElement>(null)
  const ex: Exercise | undefined = queue[at]

  const answers = Object.values(first)
  const score = answers.length ? answers.filter(Boolean).length / answers.length : 1

  useEffect(() => {
    if (ex?.audio) audio.play(ex.audio)
    // Play once per exercise, not whenever the audio settings change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [ex])

  useEffect(() => {
    if (result) nextButton.current?.focus()
  }, [result])

  const finish = useCallback((scores: Record<string, boolean>) => {
    const list = Object.values(scores)
    if (!list.length) return // everything was skipped
    const value = list.filter(Boolean).length / list.length
    if (skips && value >= PASS) {
      update((p) => passLevel(held.current.reduce((acc, o) => record(acc, o, Date.now()), p), skips, value))
    }
    if (!chapter || !step) return
    update((p) => recordStep(p, chapter, step, value))
  }, [chapter, step, skips])

  function advance(scores = first) {
    setResult(null)
    if (at + 1 >= queue.length) finish(scores)
    setAt(at + 1)
  }

  /** Saves the outcomes, and brings missed items back later in this session. */
  function save(outcomes: Outcome[]) {
    const scores = { ...first }
    let nextQueue = queue
    if (skips) held.current.push(...outcomes)
    else update((p) => outcomes.reduce((acc, o) => record(acc, o, Date.now()), p))
    for (const o of outcomes) {
      if (!(o.key in scores)) scores[o.key] = o.ok
      if (!o.ok && step !== 'checkpoint' && !skips) {
        nextQueue = requeue(nextQueue, at, o.key, { progress: getProgress(), audio: audio.on, random: Math.random })
      }
    }
    setFirst(scores)
    setMissed([...missed, ...outcomes.filter((o) => !o.ok && !missed.some((m) => m.key === o.key))])
    setQueue(nextQueue)
    return scores
  }

  function submit(answer: string) {
    if (!ex || result) return
    const outcome = grade(ex, answer)
    save([outcome])
    setResult(outcome)
    if (ex.reveal.hanzi && !ex.dialogue) audio.play(ex.reveal.hanzi)
  }

  if (!queue.length) {
    return (
      <div className="session">
        <div className="session-body">
          <h1>Nothing to practise right now</h1>
          <p>{step ? 'These exercises need audio. You can turn it on in the settings.' : 'Continue with the course, and come back when items are due.'}</p>
          <button type="button" className="button" onClick={() => go(back)}>Back</button>
        </div>
      </div>
    )
  }

  if (!ex) {
    const checkpoint = step === 'checkpoint'
    const good = score >= PASS
    const due = more ? dueKeys({ progress: getProgress(), audio: audio.on, random: Math.random }, Date.now()).length : 0
    return (
      <div className="session">
        <div className="session-body summary">
          <h1>{skips && good && answers.length ? `HSK ${skips} passed` : skips || (checkpoint && !good) ? 'Not quite yet' : checkpoint ? 'Checkpoint passed' : 'Session complete'}</h1>
          <p className="score">{answers.length ? `${Math.round(score * 100)}%` : 'Skipped'}</p>
          <p className="muted">
            {answers.filter(Boolean).length} of {answers.length} right the first time.
            {checkpoint && !good && ` You need ${PASS * 100}% to open the next chapter.`}
            {skips && (good && answers.length ? ' Its chapters now count as passed, and the next level is open.' : ` You need ${PASS * 100}%. Nothing was saved, so your course is as it was.`)}
          </p>
          {missed.length > 0 && (
            <>
              <h2>{skips && !good ? 'What you missed' : 'These will come back'}</h2>
              <ul className="plain mistake-list">
                {missed.map((m) => {
                  const e = makeExercise(m.key, { progress: getProgress(), audio: true, random: Math.random })
                  return e && (
                    <li key={m.key}>
                      <div>
                        {e.reveal.hanzi && <Zh className="example-zh">{e.reveal.hanzi}</Zh>}{' '}
                        <Pinyin p={e.reveal.p ?? ''} />
                        <div className="muted">{e.reveal.en}</div>
                      </div>
                      <span className="tag">{TAGS[m.tag].name}</span>
                    </li>
                  )
                })}
              </ul>
            </>
          )}
          {due > 0 && <button type="button" className="button" autoFocus onClick={() => go(more!)}>Review more ({due} due)</button>}
          <button type="button" className={due > 0 ? 'button quiet' : 'button'} autoFocus={due === 0} onClick={() => go(back)}>Continue</button>
        </div>
      </div>
    )
  }

  return (
    <div className="session">
      <header className="session-head">
        <button type="button" className="icon-button" aria-label="Leave session" onClick={() => go(back)}>✕</button>
        <div className="bar" role="progressbar" aria-label={title} aria-valuemin={0} aria-valuemax={queue.length} aria-valuenow={at}>
          <span style={{ width: `${(at / queue.length) * 100}%` }} />
        </div>
      </header>

      <div className="session-body card" key={at}>
        <p className="instruction">{ex.instruction}</p>
        {ex.kind === 'intro' ? (
          <div className="intro">
            <Grid hanzi={ex.word.h} />
            <p className="intro-pinyin"><Pinyin p={ex.word.p} /> <PlayButton text={ex.word.h} /></p>
            <p className="intro-en">{ex.word.en}</p>
            <CharacterParts word={ex.word.h} />
          </div>
        ) : (
          <>
            {ex.dialogue && <DialoguePlayer dialogue={ex.dialogue} reveal={result !== null} />}
            {ex.audio && (
              <div className="listen">
                <button type="button" className="listen-main" aria-label="Play" onClick={() => audio.play(ex.audio!)}><Icon name="speaker" size={36} /></button>
                <button type="button" className="button quiet" onClick={() => audio.playSlow(ex.audio!)}>Slowly</button>
              </div>
            )}
            {ex.hanzi && <p className={ex.hanzi.length > 5 ? 'prompt-zh long' : 'prompt-zh'}><Zh>{ex.hanzi}</Zh></p>}
            {ex.text && <p className="prompt-text">{ex.text}</p>}
          </>
        )}
        <Answer ex={ex} result={result} onSubmit={submit} onDone={(outcomes) => advance(save(outcomes))} onSkip={() => advance()} level={skips} />
      </div>

      {result && (
        <footer className={`feedback ${result.ok ? 'good' : 'bad'}`} role="status">
          <div>
            <h2>{result.ok ? 'Correct' : 'Not correct'}</h2>
            {result.note && <p>{result.note}</p>}
            {(!result.ok || ex.kind === 'type' || ex.tag === 'listening' || ex.tag === 'tone') && (
              <p className="reveal">
                {ex.reveal.hanzi && <Zh>{ex.reveal.hanzi}</Zh>} {ex.reveal.p && <Pinyin p={ex.reveal.p} />}
                {ex.reveal.en && <span className="reveal-en">{ex.reveal.en}</span>}
              </p>
            )}
            {ex.why && <p>{ex.why}</p>}
            <ReportButton label report={{ zh: ex.reveal.hanzi ?? '', p: ex.reveal.p ?? '', en: ex.reveal.en, about: describe(ex) }} />
          </div>
          <button ref={nextButton} type="button" className="button" onClick={() => advance()}>Next</button>
        </footer>
      )}
    </div>
  )
}
