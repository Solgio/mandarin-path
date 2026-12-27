import { chapters, levels } from '../content'
import { learnedWords, wordKnowledge } from './dictionary'
import { makeExercise, type Context } from './exercises'
import { dayKey, passed, type Progress } from './memory'

/** Local midnight, `offset` days away. Counted on the calendar, because a day can have 23 or 25 hours. */
export function midnight(now: number, offset = 0) {
  const d = new Date(now)
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + offset).getTime()
}

/** Midnight of the Monday that starts the week of `now`. */
const monday = (now: number, weeks = 0) => midnight(now, -((new Date(now).getDay() + 6) % 7) + weeks * 7)

export interface Bar { from: number; count: number }

/** New words per week, the current week last. */
export function wordsPerWeek(p: Progress, now: number, weeks = 8): Bar[] {
  const starts = new Map<string, number>()
  for (const [key, item] of Object.entries(p.items)) {
    const [type, word] = key.split('|')
    // Answers saved before the app kept the first date only tell when they were last repeated.
    const at = item.first ?? item.at
    if (type === 'w' && at !== undefined) starts.set(word, Math.min(at, starts.get(word) ?? Infinity))
  }
  const times = [...starts.values()]
  return Array.from({ length: weeks }, (_, i) => {
    const from = monday(now, i - weeks + 1)
    const to = monday(now, i - weeks + 2)
    return { from, count: times.filter((t) => t >= from && t < to).length }
  })
}

/** Reviews that fall due per day. The first day includes everything overdue. */
export function reviewsAhead(ctx: Context, now: number, days = 7): Bar[] {
  const due = Object.keys(ctx.progress.items).filter((k) => makeExercise(k, ctx) !== null).map((k) => ctx.progress.items[k].due)
  return Array.from({ length: days }, (_, i) => {
    const from = midnight(now, i)
    const to = midnight(now, i + 1)
    return { from, count: due.filter((t) => t < to && (i === 0 || t >= from)).length }
  })
}

export const answersThisWeek = (p: Progress, now: number) => {
  let n = 0
  for (let t = monday(now); t <= now; t = midnight(t, 1)) n += p.days[dayKey(t)] ?? 0
  return n
}

export function levelProgress(p: Progress) {
  const learned = learnedWords(p)
  return levels.map(({ number }) => {
    const own = chapters.filter((c) => c.level === number)
    const words = learned.filter((e) => e.chapter.level === number)
    return {
      number,
      chapters: own.length,
      passed: own.filter((c) => passed(p, c.id)).length,
      words: own.reduce((n, c) => n + c.words.length, 0),
      learned: words.length,
      known: words.filter((e) => wordKnowledge(p, e.word) === 'known').length,
    }
  })
}
