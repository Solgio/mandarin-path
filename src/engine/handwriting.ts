import { chapters, type Chapter, type Word } from '../content'
import { dayKey, schedule, type Progress } from './memory'
import { unlocked } from './session'

/** Words per session. Drawing takes longer than answering a question. */
const SIZE = 6

/** Handwriting has its own memory: knowing a word is not the same as being able to write it. */
export const handKey = (word: Word) => `h|${word.h}`

const item = (p: Progress, word: Word) => p.items[handKey(word)]

export type HandState = 'new' | 'again' | 'known'

export const handState = (p: Progress, word: Word): HandState => {
  const it = item(p, word)
  return !it ? 'new' : it.debt > 0 || it.reps === 0 ? 'again' : 'known'
}

/** Words of a chapter that were last written from memory without help. */
export const wordsWritten = (chapter: Chapter, p: Progress) =>
  chapter.words.filter((w) => handState(p, w) === 'known').length

/** Words to write again, in chapters that are open: the longest overdue first. */
export const dueWriting = (p: Progress, now: number) =>
  chapters.filter((_, i) => unlocked(p, i)).flatMap((c) => c.words)
    .filter((w) => (item(p, w)?.due ?? Infinity) <= now)
    .sort((a, b) => item(p, a).due - item(p, b).due)

export const buildWritingReview = (p: Progress, now: number) => dueWriting(p, now).slice(0, SIZE)

/** Missed words first, then new ones in the order of the chapter, then those written longest ago. */
export function buildWriting(chapter: Chapter, p: Progress): Word[] {
  const rank = { again: 0, new: 1, known: 2 }
  return [...chapter.words]
    .sort((a, b) => rank[handState(p, a)] - rank[handState(p, b)] || (item(p, a)?.due ?? 0) - (item(p, b)?.due ?? 0))
    .slice(0, SIZE)
}

/** A word counts as written when no stroke needed help and only a few had to be drawn twice. */
export const writtenWell = (strokes: number, slips: number, helped: boolean) =>
  !helped && slips <= Math.max(1, Math.floor(strokes / 5))

/** Handwriting stays out of the list of mistakes, which practises with questions. */
export function recordWriting(p: Progress, word: Word, ok: boolean, now: number): Progress {
  const key = handKey(word)
  const day = dayKey(now)
  return {
    ...p,
    items: { ...p.items, [key]: { ...schedule(p.items[key], ok, now), at: now } },
    days: { ...p.days, [day]: (p.days[day] ?? 0) + 1 },
  }
}
