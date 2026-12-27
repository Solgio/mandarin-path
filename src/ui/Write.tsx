import { useEffect, useMemo, useState } from 'react'
import type { CharacterJson } from 'hanzi-writer'
import { chapterIndex, chapters, levels, type Chapter, type Word } from '../content'
import {
  buildWriting, buildWritingReview, dueWriting, handState, recordWriting, wordsWritten, writtenWell, type HandState,
} from '../engine/handwriting'
import { unlocked } from '../engine/session'
import { getProgress, update, useProgress } from '../lib/store'
import { Icon } from './icons'
import { go, Pinyin, PlayButton, useAudio, Zh } from './parts'
import { StrokePad, type PadResult } from './StrokePad'

const STATES: Record<HandState, string> = { new: 'Not written yet', again: 'Write again', known: 'Written from memory' }

export function WriteHome() {
  const progress = useProgress()
  const due = dueWriting(progress, Date.now()).length
  const next = chapters.find((c, i) => unlocked(progress, i) && wordsWritten(c, progress) < c.words.length)
  const banner = due > 0
    ? { over: 'Review', title: `${due} ${due === 1 ? 'word' : 'words'} to write again`, text: 'Can you still write them from memory?', to: '/write/review' }
    : next && { over: 'Up next', title: next.title, text: 'Six words: first trace them, then write them from memory.', to: `/write/${next.id}/practice` }

  return (
    <>
      <header className="page-head">
        <h1>Write</h1>
        <p className="muted">Write the words of each chapter by hand, with a finger, a pen or the mouse.</p>
      </header>
      {banner && (
        <section className="card banner">
          <div>
            <p className="overline">{banner.over}</p>
            <h2>{banner.title}</h2>
            <p className="muted small">{banner.text}</p>
          </div>
          <button type="button" className="button" onClick={() => go(banner.to)}>Start</button>
        </section>
      )}
      <details>
        <summary>How stroke order works</summary>
        <p>Every character is drawn in a fixed order. It makes writing faster, and the characters look right. A few rules cover most of them:</p>
        <ul>
          <li>From top to bottom, and from left to right.</li>
          <li>A horizontal line before the vertical line that crosses it: <Zh>十</Zh>.</li>
          <li>The outside before the inside, but the bottom line that closes a box comes last: <Zh>国</Zh>.</li>
          <li>The middle before two matching sides: <Zh>小</Zh>.</li>
        </ul>
        <p>Direction counts too. Horizontal lines go from left to right, vertical lines from top to bottom.</p>
      </details>
      {levels.map((level) => (
        <section key={level.number}>
          <h2>HSK {level.number}</h2>
          <ul className="plain write-chapters">
            {chapters.filter((c) => c.level === level.number).map((c) => {
              const open = unlocked(progress, chapters.indexOf(c))
              const written = wordsWritten(c, progress)
              const title = <h3>{c.title} <Zh className="title-zh">{c.zh}</Zh></h3>
              return (
                <li key={c.id}>
                  {open ? (
                    <a className="card" href={`#/write/${c.id}`}>
                      {title}
                      <span className="bar"><span style={{ width: `${(written / c.words.length) * 100}%` }} /></span>
                      <span className="muted small">{written} of {c.words.length} words from memory</span>
                    </a>
                  ) : (
                    <div className="card path-row locked-card">
                      {title}<span role="img" aria-label="Locked: pass the previous checkpoint in Learn"><Icon name="lock" /></span>
                    </div>
                  )}
                </li>
              )
            })}
          </ul>
        </section>
      ))}
    </>
  )
}

export function WriteChapter({ chapter }: { chapter: Chapter }) {
  const progress = useProgress()
  const written = wordsWritten(chapter, progress)
  return (
    <>
      <header className="page-head">
        <a href="#/write" className="back">Write</a>
        <h1>{chapter.title} <Zh className="title-zh">{chapter.zh}</Zh></h1>
        <p className="muted">{written} of {chapter.words.length} words written from memory. <a href={`#/chapter/${chapter.id}`}>Open in Learn</a></p>
      </header>
      <section>
        <button type="button" className="button" onClick={() => go(`/write/${chapter.id}/practice`)}>Practise six words</button>
        <h2>Or pick a word</h2>
        <ul className="plain write-words">
          {chapter.words.map((w, i) => {
            const state = handState(progress, w)
            return (
              <li key={w.h}>
                <button type="button" className={state} onClick={() => go(`/write/${chapter.id}/${i}`)}>
                  <Zh>{w.h}</Zh>
                  <Pinyin p={w.p} />
                  <span className="muted small">{w.en}</span>
                  {state !== 'new' && <span className="write-state" role="img" aria-label={STATES[state]} title={STATES[state]}>{state === 'known' ? <Icon name="check" size={14} /> : '↻'}</span>}
                </button>
              </li>
            )
          })}
        </ul>
      </section>
    </>
  )
}

/** Chooses the words once, when the session opens. */
export function WriteRoute({ route: [, id, what] }: { route: string[] }) {
  const words = useMemo(() => {
    if (id === 'review') return buildWritingReview(getProgress(), Date.now())
    const chapter = chapters[chapterIndex(id)]
    const single = chapter.words[Number(what)]
    return what === 'practice' || !single ? buildWriting(chapter, getProgress()) : [single]
  }, [id, what])
  const [strokes, setStrokes] = useState<Record<string, CharacterJson>>()
  const [failed, setFailed] = useState(false)
  useEffect(() => {
    // The stroke data is large, so it is loaded only here.
    import('virtual:strokes').then((m) => setStrokes(m.default.characters), () => setFailed(true))
  }, [])

  const back = id === 'review' ? '/write' : `/write/${id}`
  if (!strokes || !words.length) {
    return (
      <div className="session">
        <div className="session-body">
          <p role="status">{!words.length ? 'Nothing to write again right now.' : failed ? 'The strokes could not be loaded. Close the app and open it again while online.' : 'Loading the strokes…'}</p>
          <button type="button" className="button" onClick={() => go(back)}>Back</button>
        </div>
      </div>
    )
  }
  return <WriteSession words={words} strokes={strokes} back={back} />
}

function WriteSession({ words, strokes, back }: { words: Word[]; strokes: Record<string, CharacterJson>; back: string }) {
  const audio = useAudio()
  const [queue, setQueue] = useState(words)
  const [at, setAt] = useState(0)
  const word: Word | undefined = queue[at]
  /** New and missed words are traced first; the others are written from memory straight away. */
  const [trace, setTrace] = useState(() => handState(getProgress(), words[0]) !== 'known')
  const [index, setIndex] = useState(0)
  const [total, setTotal] = useState<PadResult>({ slips: 0, helped: false })
  const [result, setResult] = useState<boolean | null>(null)
  const [first, setFirst] = useState<Record<string, boolean>>({})

  useEffect(() => {
    if (word) audio.play(word.h)
    // Once per word, not whenever the audio settings change.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [at])

  if (!word) {
    const good = words.filter((w) => first[w.h])
    const again = words.filter((w) => first[w.h] === false)
    return (
      <div className="session">
        <div className="session-body summary">
          <h1>{good.length === words.length ? 'All written from memory' : 'Session complete'}</h1>
          <p className="score">{good.length}/{words.length}</p>
          <p className="muted">{again.length ? 'These will come back for another try:' : 'They come back in a few days, to see if they stuck.'}</p>
          {again.length > 0 && <p className="prompt-zh long"><Zh>{again.map((w) => w.h).join('　')}</Zh></p>}
          <button type="button" className="button" autoFocus onClick={() => go(back)}>Continue</button>
        </div>
      </div>
    )
  }

  const chars = [...word.h]

  function finishCharacter(word: Word, { slips, helped }: PadResult) {
    const sum = trace ? total : { slips: total.slips + slips, helped: total.helped || helped }
    setTotal(sum)
    if (index + 1 < chars.length) return setIndex(index + 1)
    if (trace) {
      setTrace(false)
      setIndex(0)
      return
    }
    const ok = writtenWell(chars.reduce((n, c) => n + strokes[c].strokes.length, 0), sum.slips, sum.helped)
    update((p) => recordWriting(p, word, ok, Date.now()))
    if (!(word.h in first)) setFirst({ ...first, [word.h]: ok })
    // A missed word gets one more try at the end of the session.
    if (!ok && queue.filter((w) => w === word).length < 2) setQueue([...queue, word])
    setIndex(chars.length)
    setResult(ok)
    audio.play(word.h)
  }

  function advance() {
    const next = queue[at + 1]
    setResult(null)
    setIndex(0)
    setTotal({ slips: 0, helped: false })
    setTrace(!!next && handState(getProgress(), next) !== 'known')
    setAt(at + 1)
  }

  return (
    <div className="session">
      <header className="session-head">
        <button type="button" className="icon-button" aria-label="Leave session" onClick={() => go(back)}>✕</button>
        <div className="bar" role="progressbar" aria-label="Writing" aria-valuemin={0} aria-valuemax={queue.length} aria-valuenow={at}>
          <span style={{ width: `${(at / queue.length) * 100}%` }} />
        </div>
      </header>
      <div className="session-body card write-body" key={at}>
        <div className="write-prompt">
          <p className="instruction">{trace ? 'Trace the word' : 'Write the word from memory'}</p>
          <p className="intro-pinyin"><Pinyin p={word.p} /> <PlayButton text={word.h} /></p>
          <p className="prompt-text">{word.en}</p>
          <div className="write-row" aria-label={`Character ${Math.min(index + 1, chars.length)} of ${chars.length}`}>
            {chars.map((c, i) => <span key={i} className={i === index ? 'cell zh now' : 'cell zh'} lang="zh-CN">{trace || i < index ? c : ''}</span>)}
          </div>
        </div>
        {result === null && <StrokePad key={`${index} ${trace}`} hanzi={chars[index]} data={strokes[chars[index]]} trace={trace} onDone={(r) => finishCharacter(word, r)} />}
      </div>
      {result !== null && (
        <footer className={`feedback ${result ? 'good' : 'bad'}`} role="status">
          <div>
            <h2>{result ? 'Written from memory' : 'Not from memory yet'}</h2>
            <p>{result ? (total.slips ? 'Good, with a small slip.' : 'Every stroke was right.') : 'You will trace it once more and try again.'}</p>
          </div>
          <button type="button" className="button" autoFocus onClick={advance}>Next</button>
        </footer>
      )}
    </div>
  )
}
