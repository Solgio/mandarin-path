import { useEffect, useMemo, useRef, useState } from 'react'
import { wordByHanzi, wordIn, type Word } from '../content'
import { shuffle, type Exercise } from '../engine/exercises'
import { applyCandidate, candidates, pending } from '../engine/ime'
import type { Outcome } from '../engine/memory'
import { normalizePinyin } from '../engine/pinyin'
import { taughtWords } from '../engine/session'
import { getProgress } from '../lib/store'
import { Zh } from './parts'
import { SayTone, Speak } from './Speaking'

interface Props {
  ex: Exercise
  result: Outcome | null
  onSubmit: (answer: string) => void
  /** For exercises that judge themselves, and move on without feedback. */
  onDone: (outcomes: Outcome[]) => void
  onSkip: () => void
  /** The level of a test that skips chapters: its words can be typed although they were not taught. */
  level?: number
}

export function Answer({ ex, result, onSubmit, onDone, onSkip, level }: Props) {
  switch (ex.kind) {
    case 'intro': return <button type="button" className="button wide" autoFocus onClick={onSkip}>Got it</button>
    case 'choice': return <Choice ex={ex} result={result} onSubmit={onSubmit} />
    case 'type': return <Typing ex={ex} result={result} onSubmit={onSubmit} level={level} />
    case 'order': return <Order ex={ex} result={result} onSubmit={onSubmit} />
    case 'match': return <Match pairs={ex.pairs} onDone={onDone} />
    case 'speak': return <Speak ex={ex} onDone={onDone} onSkip={onSkip} />
    case 'tone': return <SayTone ex={ex} onDone={onDone} onSkip={onSkip} />
  }
}

type Of<K extends Exercise['kind']> = Extract<Exercise, { kind: K }>
interface Graded<K extends Exercise['kind']> { ex: Of<K>; result: Outcome | null; onSubmit: (answer: string) => void }

function Choice({ ex, result, onSubmit }: Graded<'choice'>) {
  useEffect(() => {
    if (result) return
    const onKey = (e: KeyboardEvent) => {
      const letter = 'abcd'.indexOf(e.key.toLowerCase())
      const option = ex.options[letter >= 0 ? letter : Number(e.key) - 1]
      if (option && !e.ctrlKey && !e.metaKey && !e.altKey) onSubmit(option.label)
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [ex, result, onSubmit])
  return (
    <div className={`options ${ex.options.every((o) => o.label.length < 8) ? 'short' : ''}`}>
      {ex.options.map((o, i) => {
        const state = !result ? '' : o.right ? 'right' : o.label === result.given ? 'wrong' : 'other'
        return (
          <button key={o.label} type="button" disabled={result !== null} className={`option ${state}`} onClick={() => onSubmit(o.label)}>
            {o.hanzi ? <Zh>{o.label}</Zh> : <span>{o.label}</span>}
            <span className="letter" aria-hidden="true">{'ABCD'[i]}</span>
          </button>
        )
      })}
    </div>
  )
}

function Typing({ ex, result, onSubmit, level }: Graded<'type'> & { level?: number }) {
  const [text, setText] = useState('')
  const input = useRef<HTMLInputElement>(null)
  const lexicon = useMemo(() => taughtWords(getProgress(), level), [level])
  const wantsHanzi = ex.want !== 'pinyin'
  const usesTones = /[0-5āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ]/.test(text)
  const options = wantsHanzi && !usesTones ? candidates(pending(text), lexicon) : []
  const unfinished = ex.want === 'hanzi' && /[a-z]/i.test(text)
  const preview = !wantsHanzi || usesTones ? normalizePinyin(text) : ''

  function pick(value: string, h: string) {
    const choice = candidates(pending(value), lexicon).find((c) => c.h === h)
    if (choice) setText(applyCandidate(value, choice))
    input.current?.focus()
  }

  function change(value: string, composing: boolean) {
    // Space takes the first candidate, as on a Chinese keyboard. A real one handles this itself.
    if (ex.want === 'hanzi' && !composing && /[a-z']\s$/i.test(value)) {
      const typed = value.trimEnd()
      const [best] = candidates(pending(typed), lexicon)
      if (best) return setText(applyCandidate(typed, best))
    }
    setText(value)
  }

  return (
    <form
      className="typing"
      onSubmit={(e) => {
        e.preventDefault()
        if (text.trim() && !unfinished) onSubmit(text.trim())
      }}
    >
      <input
        ref={input} autoFocus value={text} readOnly={result !== null} className={wantsHanzi ? 'zh' : ''}
        lang={wantsHanzi ? 'zh-CN' : undefined} aria-label={ex.instruction}
        placeholder={ex.want === 'pinyin' ? 'ni3 hao3' : ex.want === 'hanzi' ? 'Type pinyin, pick characters' : 'Characters, or pinyin with tones'}
        autoComplete="off" autoCorrect="off" autoCapitalize="none" spellCheck={false}
        onChange={(e) => change(e.target.value, (e.nativeEvent as InputEvent).isComposing)}
      />
      {!result && (
        <>
          <div className="candidates">
            {options.map((c) => (
              // Keep the focus in the field, so the phone keyboard stays open.
              <button key={c.h} type="button" onPointerDown={(e) => e.preventDefault()} onClick={() => pick(text, c.h)}><Zh>{c.h}</Zh></button>
            ))}
            {preview && <span className="pinyin preview">{preview}</span>}
          </div>
          <div className="row">
            <button type="submit" className="button" disabled={!text.trim() || unfinished}>Check</button>
            <button type="button" className="link" onClick={() => onSubmit('')}>I don’t know</button>
          </div>
        </>
      )}
    </form>
  )
}

function Order({ ex, result, onSubmit }: Graded<'order'>) {
  const [picked, setPicked] = useState<number[]>([])
  const tile = (i: number, action: () => void) => {
    const word = wordByHanzi.get(ex.tiles[i])
    return (
      <button key={i} type="button" className="tile" disabled={result !== null} onClick={action}>
        <Zh>{ex.tiles[i]}</Zh>
        <span className="pinyin small">{word && wordIn(word, ex.reveal.p ?? '').p}</span>
      </button>
    )
  }
  return (
    <>
      <div className="tray" aria-label="Your sentence">
        {!picked.length && <span className="muted small">Tap the words below to build the sentence</span>}
        {picked.map((i) => tile(i, () => setPicked(picked.filter((x) => x !== i))))}
      </div>
      <div className="tiles">
        {ex.tiles.map((_, i) => picked.includes(i) ? null : tile(i, () => setPicked([...picked, i])))}
      </div>
      {!result && (
        <button type="button" className="button" disabled={!picked.length} onClick={() => onSubmit(picked.map((i) => ex.tiles[i]).join(''))}>Check</button>
      )}
    </>
  )
}

function Match({ pairs, onDone }: { pairs: Word[]; onDone: (o: Outcome[]) => void }) {
  const [left] = useState(() => shuffle(pairs, Math.random))
  const [right] = useState(() => shuffle(pairs, Math.random))
  const [zh, setZh] = useState<string | null>(null)
  const [en, setEn] = useState<string | null>(null)
  const [solved, setSolved] = useState<string[]>([])
  const [wrong, setWrong] = useState<Outcome[]>([])
  const [clash, setClash] = useState<[string, string] | null>(null)

  function choose(nextZh: string | null, nextEn: string | null) {
    setClash(null)
    if (!nextZh || !nextEn) {
      setZh(nextZh)
      setEn(nextEn)
      return
    }
    setZh(null)
    setEn(null)
    if (nextZh === nextEn) return setSolved([...solved, nextZh])
    setClash([nextZh, nextEn])
    if (wrong.some((o) => o.key === `w|${nextZh}|read`)) return
    setWrong([...wrong, {
      key: `w|${nextZh}|read`, ok: false, tag: 'meaning', confusedWith: nextEn,
      given: wordByHanzi.get(nextEn)!.en, expected: wordByHanzi.get(nextZh)!.en,
    }])
  }
  const state = (h: string, chosen: string | null, side: 0 | 1) =>
    solved.includes(h) ? 'right' : clash?.[side] === h ? 'wrong' : chosen === h ? 'chosen' : ''

  return (
    <>
      <div className="match">
        <div>
          {left.map((w) => (
            <button key={w.h} type="button" className={`option ${state(w.h, zh, 0)}`} disabled={solved.includes(w.h)} aria-pressed={zh === w.h} onClick={() => choose(w.h, en)}><Zh>{w.h}</Zh></button>
          ))}
        </div>
        <div>
          {right.map((w) => (
            <button key={w.h} type="button" className={`option ${state(w.h, en, 1)}`} disabled={solved.includes(w.h)} aria-pressed={en === w.h} onClick={() => choose(zh, w.h)}>{w.en}</button>
          ))}
        </div>
      </div>
      {solved.length === pairs.length && <button type="button" className="button" autoFocus onClick={() => onDone(wrong)}>Next</button>}
    </>
  )
}
