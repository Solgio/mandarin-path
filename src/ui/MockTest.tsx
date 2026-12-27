import { useEffect, useRef, useState } from 'react'
import {
  bestMock, buildMock, isRight, MINUTES, MOCK_PASS, mockMistakes, mockScore, PART, recordMock, type Answers, type Question,
} from '../engine/mock'
import { record } from '../engine/memory'
import { stopSpeaking } from '../lib/speech'
import { getProgress, update, useProgress } from '../lib/store'
import { Icon } from './icons'
import { go, Pinyin, PlayButton, useAudio, Zh } from './parts'

/** How often a recording may be heard, as in the real test. */
const PLAYS = 2

export function MockTest() {
  const audio = useAudio().on
  const [test, setTest] = useState<Question[] | null>(null)
  const [answers, setAnswers] = useState<Answers | null>(null)

  function finish(given: Answers) {
    stopSpeaking()
    const now = Date.now()
    update((p) => recordMock(
      mockMistakes(test!, given, p).reduce((acc, o) => record(acc, o, now), p),
      mockScore(test!, given)))
    setAnswers(given)
    scrollTo(0, 0)
  }
  function start() {
    setAnswers(null)
    setTest(buildMock(Math.random, audio))
    scrollTo(0, 0)
  }

  if (test && answers) return <Result test={test} answers={answers} onAgain={start} />
  if (test) return <Paper test={test} onFinish={finish} />
  return <Intro audio={audio} onStart={start} />
}

function Intro({ audio, onStart }: { audio: boolean; onStart: () => void }) {
  const best = bestMock(useProgress())
  return (
    <div className="session">
      <div className="session-body">
        <a className="back" href="#/">Learn</a>
        <h1>Mock HSK 1 test</h1>
        <p>It works like the real one: 20 listening questions, then 20 reading questions, in {MINUTES} minutes.</p>
        <ul>
          <li>Each question gives 5 points. You pass with 120 of 200.</li>
          <li>You can hear each recording twice.</li>
          <li>You see the right answers only at the end.</li>
          <li>You cannot go back to an earlier question.</li>
        </ul>
        <p className="muted">It uses the words of all 14 chapters, so it makes most sense after the last one. The questions change every time.</p>
        {best !== undefined && <p><strong>Your best result: {Math.round(best * 200)} of 200</strong></p>}
        {!audio && (
          <p className="notice">
            Audio is off or there is no Mandarin voice, so you will only get the reading half, and the result is not saved. <a href="#/settings">Set up audio</a>
          </p>
        )}
        <button type="button" className="button" onClick={onStart}>Start the test</button>
      </div>
    </div>
  )
}

function Paper({ test, onFinish }: { test: Question[]; onFinish: (answers: Answers) => void }) {
  const audio = useAudio()
  const [at, setAt] = useState(0)
  const [answers, setAnswers] = useState<Answers>([])
  const [chosen, setChosen] = useState<string>()
  const [plays, setPlays] = useState(1)
  const [end] = useState(() => Date.now() + MINUTES * 60_000)
  const [left, setLeft] = useState(MINUTES * 60)
  const q = test[at]

  /** The answers so far, with the one on screen. */
  const current = () => {
    const all = [...answers]
    all[at] = chosen
    return all
  }
  const timeUp = useRef(() => {})
  useEffect(() => { timeUp.current = () => onFinish(current()) })

  useEffect(() => {
    // Measured against the clock, because timers stop while the phone is locked.
    const timer = setInterval(() => {
      const seconds = Math.max(0, Math.ceil((end - Date.now()) / 1000))
      setLeft(seconds)
      if (seconds === 0) {
        clearInterval(timer)
        timeUp.current()
      }
    }, 500)
    return () => clearInterval(timer)
  }, [end])

  useEffect(() => {
    if (q.audio) audio.play(q.audio)
    else stopSpeaking()
    // Once per question, not whenever the audio settings change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q])

  function next() {
    const all = current()
    if (at + 1 === test.length) return onFinish(all)
    setAnswers(all)
    setChosen(undefined)
    setPlays(1)
    setAt(at + 1)
    scrollTo(0, 0)
  }
  function leave() {
    if (confirm('Leave the test? Your answers will be lost.')) go('/')
  }

  const own = test.filter((x) => x.section === q.section)
  const number = own.indexOf(q)
  return (
    <div className="session">
      <header className="session-head">
        <button type="button" className="icon-button" aria-label="Leave the test" onClick={leave}>✕</button>
        <div className="bar" role="progressbar" aria-label="Mock HSK 1 test" aria-valuemin={0} aria-valuemax={test.length} aria-valuenow={at}>
          <span style={{ width: `${(at / test.length) * 100}%` }} />
        </div>
        <span className={left < 300 ? 'clock low' : 'clock'} role="timer" aria-label="Time left">{Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}</span>
      </header>
      <div className="session-body card" key={at}>
        <p className="overline">
          {q.section === 'listening' ? 'Listening' : 'Reading'}, part {Math.floor(number / PART) + 1} · question {number + 1} of {own.length}
        </p>
        <p className="instruction">{q.task}</p>
        {q.audio && (
          <div className="listen">
            <button type="button" className="listen-main" aria-label="Play again" disabled={plays >= PLAYS} onClick={() => { setPlays(plays + 1); audio.play(q.audio!) }}>
              <Icon name="speaker" size={36} />
            </button>
            <span className="muted small">{plays < PLAYS ? 'You can play it once more' : 'Played twice'}</span>
          </div>
        )}
        {q.hanzi && (
          <div className="paper-zh">
            <p className="prompt-zh long"><Zh>{q.hanzi}</Zh></p>
            <p><Pinyin p={q.p!} /></p>
          </div>
        )}
        {q.text && <p className="prompt-text">{q.text}</p>}
        <div className={q.options.length === 2 ? 'options short' : 'options'}>
          {q.options.map((o) => (
            <button key={o.label} type="button" className={`option ${chosen === o.label ? 'chosen' : ''}`} aria-pressed={chosen === o.label} onClick={() => setChosen(o.label)}>
              {o.p ? <span className="option-zh"><Pinyin p={o.p} className="small" /><Zh>{o.label}</Zh></span> : <span>{o.label}</span>}
            </button>
          ))}
        </div>
        <button type="button" className="button" disabled={!chosen} onClick={next}>{at + 1 === test.length ? 'Finish' : 'Next'}</button>
        {!chosen && <button type="button" className="link" onClick={next}>Skip this question</button>}
      </div>
    </div>
  )
}

function Result({ test, answers, onAgain }: { test: Question[]; answers: Answers; onAgain: () => void }) {
  const score = mockScore(test, answers)
  const full = score.max === 200
  const wrong = test.map((q, i) => ({ q, given: answers[i] })).filter(({ q, given }) => !isRight(q, given))
  const [saved] = useState(() => mockMistakes(test, answers, getProgress()).length)
  return (
    <div className="session">
      <div className="session-body summary">
        <h1>{score.passed ? 'Passed' : 'Not passed yet'}</h1>
        <p className={score.passed ? 'score' : 'score low'}>{score.total}<small> of {score.max}</small></p>
        <p className="muted">
          {full && `Listening ${score.listening} of 100, reading ${score.reading} of 100. `}
          You need {score.max * MOCK_PASS} to pass.
        </p>
        {saved > 0 && <p>{saved} {saved === 1 ? 'mistake is' : 'mistakes are'} now in Mistakes and will come back in your reviews.</p>}
        <button type="button" className="button" onClick={() => go('/')}>Done</button>
        <button type="button" className="button quiet" onClick={onAgain}>Take another test</button>
        {wrong.length > 0 && (
          <>
            <h2>What went wrong</h2>
            <ul className="plain mistake-list">
              {wrong.map(({ q, given }) => (
                <li key={test.indexOf(q)}>
                  <PlayButton text={q.reveal.hanzi} />
                  <div>
                    <Zh className="example-zh">{q.reveal.hanzi}</Zh>
                    <div><Pinyin p={q.reveal.p} /></div>
                    <div className="muted">{q.reveal.en}</div>
                    <div className="small">
                      {q.options.length === 2 && <>“{q.text}” </>}
                      {given === undefined ? 'No answer' : <>You chose: {given}</>} · Right: <strong>{q.options.find((o) => o.right)!.label}</strong>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </>
        )}
      </div>
    </div>
  )
}
