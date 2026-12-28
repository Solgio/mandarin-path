import type { Word } from '../content'
import { stripTones } from './pinyin'

/** The letters of each word. Kept, because the whole lexicon is searched on every key press. */
const letters = new WeakMap<Word, string>()
function lettersOf(w: Word) {
  let p = letters.get(w)
  if (p === undefined) letters.set(w, (p = stripTones(w.p)))
  return p
}

export interface Candidate {
  h: string
  /** How many typed letters this candidate uses up. */
  used: number
}

/** The run of Latin letters at the end of the text, still waiting to become characters. */
export const pending = (text: string) => text.match(/[a-zü']+$/i)?.[0] ?? ''

/** Candidates for typed pinyin without tones, like a phone keyboard: "wohen" → 我 first. */
export function candidates(run: string, lexicon: Word[], limit = 8): Candidate[] {
  const typed = stripTones(run)
  if (!typed) return []
  const whole: Candidate[] = []
  const start: Candidate[] = []
  const longer: Candidate[] = []
  for (const w of lexicon) {
    const p = lettersOf(w)
    if (p === typed) whole.push({ h: w.h, used: run.length })
    else if (typed.startsWith(p)) start.push({ h: w.h, used: p.length })
    else if (p.startsWith(typed)) longer.push({ h: w.h, used: run.length })
  }
  start.sort((a, b) => b.used - a.used)
  const partial = run.includes("'") ? [] : start
  return [...whole, ...partial, ...longer].slice(0, limit)
}

export function applyCandidate(text: string, c: Candidate) {
  const run = pending(text)
  return text.slice(0, text.length - run.length) + c.h + run.slice(c.used)
}
