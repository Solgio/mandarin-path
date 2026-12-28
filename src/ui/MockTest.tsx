import { useEffect, useRef, useState } from 'react'
import {
  bestMock, buildMock, characterLexicon, countCharacters, EXAMS, fullMarks, isRight, markLimit, MOCK_PASS, mockMistakes, mockScore, recordMock,
  type Answers, type Marks, type MockLevel, type Question, type Section,
} from '../engine/mock'
import { allWords } from '../content'
import { applyCandidate, candidates, pending } from '../engine/ime'
import { record } from '../engine/memory'
import { stopSpeaking } from '../lib/speech'
import { getProgress, update, useProgress } from '../lib/store'
import { Icon } from './icons'
import { go, Pinyin, PlayButton, useAudio, Zh } from './parts'

/** How often a recording may be heard, as in the real test. */
const PLAYS = 2
const SECTION: Record<Section, string> = { listening: 'Listening', reading: 'Reading', writing: 'Writing' }

export function MockTest({ level }: { level: MockLevel }) {
  const audio = useAudio().on
  const [test, setTest] = useState<Question[] | null>(null)
  const [answers, setAnswers] = useState<Answers | null>(null)
  const [marks, setMarks] = useState<Marks | null>(null)

  function finish(given: Answers) {
    stopSpeaking()
    setAnswers(given)
    scrollTo(0, 0)
    // Free writing has to be marked first.
    if (!test!.some((q, i) => markLimit(q, given[i]) > 0)) complete(given, {})
  }
  function complete(given: Answers, own: Marks) {
    const now = Date.now()
    update((p) => recordMock(
      mockMistakes(test!, given, p).reduce((acc, o) => record(acc, o, now), p),
      level, mockScore(level, test!, given, own)))
    setMarks(own)
    scrollTo(0, 0)
  }
  function start() {
    setAnswers(null)
    setMarks(null)
    setTest(buildMock(level, Math.random, audio))
    scrollTo(0, 0)
  }

  if (test && answers && marks) return <Result level={level} test={test} answers={answers} marks={marks} onAgain={start} />
  if (test && answers) return <Marking test={test} answers={answers} onDone={(own) => complete(answers, own)} />
  if (test) return <Paper level={level} test={test} onFinish={finish} />
  return <Intro level={level} audio={audio} onStart={start} />
}

function Intro({ level, audio, onStart }: { level: MockLevel; audio: boolean; onStart: () => void }) {
  const best = bestMock(useProgress(), level)
  const { minutes, sections } = EXAMS[level]
  const max = fullMarks(level)
  return (
    <div className="session">
      <div className="session-body">
        <a className="back" href="#/">Learn</a>
        <h1>Mock HSK {level} test</h1>
        <p>It has the same parts as the official sample paper: {Object.entries(sections).map(([name, n]) => `${n} ${name}`).join(', ')} questions, in {minutes} minutes.</p>
        <ul>
          <li>Each section gives up to 100 points. You pass with {max * MOCK_PASS} of {max}.</li>
          <li>You can hear each recording twice.</li>
          <li>You see the right answers only at the end.</li>
          <li>You cannot go back to an earlier question.</li>
          <li>Where the real test shows pictures, you get short descriptions in English.</li>
          {level >= 3 && <li>As in the real test, there is no pinyin.</li>}
          {level === 3 && <li>The last five questions differ from the real test: there you write your own sentence about a picture, here you put words in order, because the app cannot mark free sentences.</li>}
          {level === 4 && <li>The app cannot mark what you write yourself. At the end you compare your five sentences and your text with samples and mark them. The text counts for half of the writing section.</li>}
        </ul>
        <p className="muted">It uses the words of all HSK {level} chapters, so it makes most sense after the last one. The questions change every time.</p>
        {best !== undefined && <p><strong>Your best result: {Math.round(best * max)} of {max}</strong></p>}
        {!audio && (
          <p className="notice">
            Audio is off or there is no Mandarin voice, so the listening section is left out, and the result is not saved. <a href="#/settings">Set up audio</a>
          </p>
        )}
        <button type="button" className="button" onClick={onStart}>Start the test</button>
      </div>
    </div>
  )
}

function Paper({ level, test, onFinish }: { level: MockLevel; test: Question[]; onFinish: (answers: Answers) => void }) {
  const audio = useAudio()
  const { minutes } = EXAMS[level]
  const [at, setAt] = useState(0)
  const [answers, setAnswers] = useState<Answers>([])
  const [chosen, setChosen] = useState<string>()
  const [plays, setPlays] = useState(1)
  const [end] = useState(() => Date.now() + minutes * 60_000)
  const [left, setLeft] = useState(minutes * 60)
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
        <div className="bar" role="progressbar" aria-label={`Mock HSK ${level} test`} aria-valuemin={0} aria-valuemax={test.length} aria-valuenow={at}>
          <span style={{ width: `${(at / test.length) * 100}%` }} />
        </div>
        <span className={left < 300 ? 'clock low' : 'clock'} role="timer" aria-label="Time left">{Math.floor(left / 60)}:{String(left % 60).padStart(2, '0')}</span>
      </header>
      <div className="session-body card" key={at}>
        <p className="overline">
          {SECTION[q.section]}, part {q.part} · question {number + 1} of {own.length}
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
            <p className={q.ask || q.hanzi.length > 50 || q.free?.min ? 'paper-text' : 'prompt-zh long'}><Zh>{q.hanzi}</Zh></p>
            {q.p && <p><Pinyin p={q.p} /></p>}
          </div>
        )}
        {q.incomplete && (
          <div className="paper-zh">
            <p><Pinyin p={q.p!} /></p>
            <IncompleteWord {...q.incomplete} />
          </div>
        )}
        {q.ask && <div className="paper-zh"><p className="prompt-text"><Zh>{q.ask.label}</Zh></p>{q.ask.p && <p className="small"><Pinyin p={q.ask.p} /></p>}</div>}
        {q.text && <p className="prompt-text">{q.text}</p>}
        {q.write ? <WriteCharacter value={chosen ?? ''} onChange={(v) => setChosen(v || undefined)} onEnter={next} /> : q.free ? <WriteFree value={chosen ?? ''} min={q.free.min} onChange={(v) => setChosen(v || undefined)} /> : q.tiles ? <Pieces tiles={q.tiles} onChange={setChosen} /> : (
        <div className={q.incomplete ? 'options short' : 'options'}>
          {q.options.map((o) => (
            <button key={o.label} type="button" className={`option ${chosen === o.label ? 'chosen' : ''}`} aria-pressed={chosen === o.label} onClick={() => setChosen(o.label)}>
              {o.zh ? <span className="option-zh">{o.p && <Pinyin p={o.p} className="small" />}<Zh>{o.label}</Zh></span> : <span>{o.label}</span>}
            </button>
          ))}
        </div>
        )}
        <button type="button" className="button" disabled={!chosen || (q.write && !WRITTEN.test(chosen)) || (!!q.free && (!countCharacters(chosen) || !!pending(chosen)))} onClick={next}>{at + 1 === test.length ? 'Finish' : 'Next'}</button>
        {!chosen && <button type="button" className="link" onClick={next}>Skip this question</button>}
      </div>
    </div>
  )
}

const FREE_LEXICON = [...allWords, ...characterLexicon.filter((c) => !allWords.some((w) => w.h === c.h))]

/** A field for sentences, with the app's own pinyin input at the end of the text. */
function WriteFree({ value, min, onChange }: { value: string; min: number; onChange: (value: string) => void }) {
  const input = useRef<HTMLTextAreaElement>(null)
  const options = candidates(pending(value), FREE_LEXICON, 12)
  function change(text: string, composing: boolean) {
    // Space takes the first candidate, as on a Chinese keyboard. A real one handles this itself.
    const typed = text.trimEnd()
    const [best] = !composing && /[a-z']\s$/i.test(text) ? candidates(pending(typed), FREE_LEXICON, 1) : []
    onChange(best ? applyCandidate(typed, best) : text)
  }
  const count = countCharacters(value)
  return (
    <div className="typing">
      <textarea
        ref={input} autoFocus rows={min ? 8 : 3} value={value} className="zh" lang="zh-CN" aria-label={min ? 'Your text' : 'Your sentence'} placeholder="Type pinyin, pick characters"
        autoComplete="off" autoCorrect="off" autoCapitalize="none" spellCheck={false} onChange={(e) => change(e.target.value, (e.nativeEvent as InputEvent).isComposing)}
      />
      <div className="candidates">
        {options.map((c) => (
          // Keep the focus in the field, so the phone keyboard stays open.
          <button key={c.h} type="button" onPointerDown={(e) => e.preventDefault()} onClick={() => { onChange(applyCandidate(value, c)); input.current?.focus() }}><Zh>{c.h}</Zh></button>
        ))}
        {['，', '。', '？'].map((mark) => (
          <button key={mark} type="button" aria-label={`Add ${mark}`} onPointerDown={(e) => e.preventDefault()} onClick={() => { onChange(value + mark); input.current?.focus() }}>{mark}</button>
        ))}
      </div>
      {min > 0 && <p className="muted small">{count} of {min} characters</p>}
    </div>
  )
}

const MARKS: [number, string][] = [[1, 'Good'], [0.5, 'Some mistakes'], [0, 'Wrong']]

/** The learner compares their own writing with samples, because the app cannot judge it. */
function Marking({ test, answers, onDone }: { test: Question[]; answers: Answers; onDone: (marks: Marks) => void }) {
  const [marks, setMarks] = useState<Marks>({})
  const written = test.flatMap((q, i) => (q.free ? [{ q, i, limit: markLimit(q, answers[i]) }] : []))
  return (
    <div className="session">
      <div className="session-body">
        <h1>Mark your writing</h1>
        <p>There are many right answers, so yours need not match the sample. “Good” means that the grammar is right and the meaning is clear.</p>
        {written.map(({ q, i, limit }) => (
          <section key={i} className="card marking">
            <p className="overline"><Zh>{q.hanzi!}</Zh></p>
            <p className="muted small">{q.text}</p>
            <p className="marking-own">{answers[i] ? <Zh>{answers[i]!}</Zh> : <span className="muted">No answer</span>}</p>
            <details>
              <summary>Sample answer</summary>
              <p><Zh>{q.reveal.hanzi}</Zh></p>
              <p className="small"><Pinyin p={q.reveal.p} /></p>
              <p className="muted small">{q.reveal.en}</p>
            </details>
            {limit === 0 ? <p className="small">{answers[i] ? 'The given word is missing, so this counts as wrong.' : 'This counts as wrong.'}</p> : (
              <>
                {limit < 1 && <p className="small">It has {countCharacters(answers[i]!)} of {q.free!.min} characters, so it can get half of the points at most.</p>}
                <div className="filters" role="group" aria-label="Your mark">
                  {MARKS.filter(([mark]) => mark <= limit).map(([mark, name]) => (
                    <button key={mark} type="button" aria-pressed={marks[i] === mark} onClick={() => setMarks((all) => ({ ...all, [i]: mark }))}>{name}</button>
                  ))}
                </div>
              </>
            )}
          </section>
        ))}
        <button type="button" className="button" disabled={written.some(({ i, limit }) => limit > 0 && marks[i] === undefined)} onClick={() => onDone(marks)}>See the result</button>
      </div>
    </div>
  )
}

/** Words to tap into the right order. An answer counts only once every word is used. */
function Pieces({ tiles, onChange }: { tiles: string[]; onChange: (value: string | undefined) => void }) {
  const [picked, setPicked] = useState<number[]>([])
  const pick = (next: number[]) => {
    setPicked(next)
    onChange(next.length === tiles.length ? next.map((i) => tiles[i]).join('') : undefined)
  }
  const tile = (i: number, next: number[]) => <button key={i} type="button" className="tile" onClick={() => pick(next)}><Zh>{tiles[i]}</Zh></button>
  return (
    <>
      <div className="tray" aria-label="Your sentence">
        {!picked.length && <span className="muted small">Tap the words below to build the sentence</span>}
        {picked.map((i) => tile(i, picked.filter((x) => x !== i)))}
      </div>
      <div className="tiles">{tiles.map((_, i) => (picked.includes(i) ? null : tile(i, [...picked, i])))}</div>
    </>
  )
}

/** One character, and no letters still waiting to become one. */
const WRITTEN = /^\p{Script=Han}$/u

/** A field for one character, with the app's own pinyin input for devices without a Chinese keyboard. */
function WriteCharacter({ value, onChange, onEnter }: { value: string; onChange: (value: string) => void; onEnter: () => void }) {
  const input = useRef<HTMLInputElement>(null)
  const options = candidates(pending(value), characterLexicon, 12)
  return (
    <form className="typing" onSubmit={(e) => { e.preventDefault(); if (WRITTEN.test(value)) onEnter() }}>
      <input
        ref={input} autoFocus value={value} className="zh" lang="zh-CN" aria-label="The missing character" placeholder="Type its pinyin, pick the character"
        autoComplete="off" autoCorrect="off" autoCapitalize="none" spellCheck={false} onChange={(e) => onChange(e.target.value.trim())}
      />
      <div className="candidates">
        {options.map((c) => (
          // Keep the focus in the field, so the phone keyboard stays open.
          <button key={c.h} type="button" onPointerDown={(e) => e.preventDefault()} onClick={() => { onChange(applyCandidate(value, c)); input.current?.focus() }}><Zh>{c.h}</Zh></button>
        ))}
      </div>
    </form>
  )
}

/** A word in squares, one character of it without the strokes of its missing part. */
function IncompleteWord({ word, char, strokes: [from, to] }: NonNullable<Question['incomplete']>) {
  const [data, setData] = useState<Record<string, { strokes: string[] }>>()
  useEffect(() => {
    let gone = false
    void import('virtual:strokes').then((m) => { if (!gone) setData(m.default.characters) })
    return () => { gone = true }
  }, [])
  return (
    <div className="grid-row">
      {[...word].map((c, i) => (
        <span key={i} className="cell">
          <svg viewBox="0 0 1024 1024" role="img" aria-label={c === char ? 'The incomplete character' : c}>
            <g transform="translate(0 900) scale(1 -1)">
              {data?.[c].strokes.map((d, n) => (c === char && n >= from && n <= to ? null : <path key={n} d={d} />))}
            </g>
          </svg>
        </span>
      ))}
    </div>
  )
}

function Result({ level, test, answers, marks, onAgain }: { level: MockLevel; test: Question[]; answers: Answers; marks: Marks; onAgain: () => void }) {
  const score = mockScore(level, test, answers, marks)
  const wrong = test.map((q, i) => ({ q, given: answers[i] })).filter(({ q, given }) => !q.free && !isRight(q, given))
  const [saved] = useState(() => mockMistakes(test, answers, getProgress()).length)
  return (
    <div className="session">
      <div className="session-body summary">
        <h1>{score.passed ? 'Passed' : 'Not passed yet'}</h1>
        <p className={score.passed ? 'score' : 'score low'}>{score.total}<small> of {score.max}</small></p>
        <p className="muted">
          {score.sections.map((s) => `${SECTION[s.section]} ${s.points} of 100`).join(', ')}.{' '}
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
                      {q.ask && <><Zh>{q.ask.label}</Zh> </>}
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
