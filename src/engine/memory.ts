/** What went wrong, so practice can target it. */
export type Tag =
  | 'tone' | 'sound' | 'meaning' | 'character' | 'listening' | 'order' | 'grammar' | 'speaking'

export interface Item {
  reps: number
  lapses: number
  /** Days until the next review; 0 right after a mistake. */
  ivl: number
  ease: number
  due: number
  /** Correct answers still owed after mistakes. The item stays in the notebook until this is 0. */
  debt: number
  /** When it was last answered, to tell which device is ahead. */
  at?: number
  /** When it was first answered. */
  first?: number
}

export interface Mistake {
  at: number
  key: string
  tag: Tag
  given: string
  expected: string
}

export interface Outcome {
  key: string
  ok: boolean
  tag: Tag
  given: string
  expected: string
  /** The word that was picked or typed by mistake. */
  confusedWith?: string
  note?: string
}

export type Step = 'sounds' | 'words' | 'grammar' | 'listening' | 'speaking' | 'writing' | 'story' | 'checkpoint'

export interface Settings {
  audio: 'auto' | 'on' | 'off'
  rate: number
  /** The most exercises in one review. */
  review: number
}

/** Something the learner marked as wrong or odd. The newest change counts, so that removing it also reaches other devices. */
export interface Report {
  at: number
  open: boolean
  zh: string
  p: string
  en: string
  /** The exercise or the place it was seen in. */
  about: string
}

export interface Progress {
  version: 1
  items: Record<string, Item>
  mistakes: Mistake[]
  /** confusions[a][b]: how often b was given when a was right. */
  confusions: Record<string, Record<string, number>>
  /** Best score per step, from 0 to 1. */
  steps: Record<string, Partial<Record<Step, number>>>
  /** Answers per local day, e.g. "2026-01-31". */
  days: Record<string, number>
  /** By the text that was marked. */
  reports: Record<string, Report>
  settings: Settings
}

export const DAY = 86_400_000
export const RETRY_DELAY = 10 * 60_000
export const MAX_MISTAKES = 500
export const PASS = 0.8

export const emptyProgress = (): Progress => ({
  version: 1,
  items: {},
  mistakes: [],
  confusions: {},
  steps: {},
  days: {},
  reports: {},
  settings: { audio: 'auto', rate: 0.85, review: 15 },
})

export const dayKey = (time: number) => {
  const d = new Date(time)
  const two = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`
}

export function schedule(item: Item | undefined, ok: boolean, now: number): Item {
  const it: Item = item ?? { reps: 0, lapses: 0, ivl: 0, ease: 2.3, due: now, debt: 0, first: now }
  if (!ok) {
    return {
      ...it,
      reps: 0,
      lapses: it.lapses + 1,
      ivl: 0,
      ease: Math.max(1.4, it.ease - 0.2),
      due: now + RETRY_DELAY,
      debt: Math.min(it.debt + 2, 4),
    }
  }
  const debt = Math.max(0, it.debt - 1)
  // Extra practice before the due date pays off mistakes but does not stretch the interval.
  if (it.ivl > 0 && it.due > now) return { ...it, debt }
  const reps = it.reps + 1
  const ivl = reps === 1 ? 1 : reps === 2 ? 3 : Math.round(it.ivl * it.ease)
  return { ...it, reps, ivl, debt, ease: Math.min(2.8, it.ease + 0.03), due: now + ivl * DAY }
}

/** Adds to today's number of answers. */
export const countAnswers = (p: Progress, n: number, now: number): Progress =>
  ({ ...p, days: { ...p.days, [dayKey(now)]: (p.days[dayKey(now)] ?? 0) + n } })

export function record(p: Progress, o: Outcome, now: number): Progress {
  const next: Progress = {
    ...countAnswers(p, 1, now),
    items: { ...p.items, [o.key]: { ...schedule(p.items[o.key], o.ok, now), at: now } },
  }
  if (o.ok) return next
  const { key, tag, given, expected } = o
  next.mistakes = [...p.mistakes, { at: now, key, tag, given, expected }].slice(-MAX_MISTAKES)
  const word = key.startsWith('w|') ? key.split('|')[1] : undefined
  if (word && o.confusedWith && o.confusedWith !== word) {
    const row = p.confusions[word] ?? {}
    next.confusions = {
      ...p.confusions,
      [word]: { ...row, [o.confusedWith]: (row[o.confusedWith] ?? 0) + 1 },
    }
  }
  return next
}

export function recordStep(p: Progress, chapter: string, step: Step, score: number): Progress {
  const row = p.steps[chapter] ?? {}
  return { ...p, steps: { ...p.steps, [chapter]: { ...row, [step]: Math.max(row[step] ?? 0, score) } } }
}

export const reportKey = (r: Pick<Report, 'zh' | 'about'>) => r.zh || r.about

/** Marks something as wrong, or takes the mark away again. */
export function toggleReport(p: Progress, r: Omit<Report, 'at' | 'open'>, now: number): Progress {
  const key = reportKey(r)
  return { ...p, reports: { ...p.reports, [key]: { ...r, at: now, open: !p.reports[key]?.open } } }
}

export const openReports = (p: Progress) =>
  Object.values(p.reports).filter((r) => r.open).sort((a, b) => b.at - a.at)

export const passed = (p: Progress, chapter: string) => (p.steps[chapter]?.checkpoint ?? 0) >= PASS

export const confusion = (p: Progress, a: string, b: string) =>
  (p.confusions[a]?.[b] ?? 0) + (p.confusions[b]?.[a] ?? 0)

/** Mistakes per tag over the last two weeks, most frequent first. */
export function weakSpots(p: Progress, now: number): [Tag, number][] {
  const counts = new Map<Tag, number>()
  for (const m of p.mistakes) {
    if (m.at > now - 14 * DAY) counts.set(m.tag, (counts.get(m.tag) ?? 0) + 1)
  }
  return [...counts].sort((a, b) => b[1] - a[1])
}

/** Consecutive study days, up to today or yesterday. */
export function streak(p: Progress, now: number) {
  const day = new Date(now)
  day.setHours(12, 0, 0, 0)
  if (!p.days[dayKey(day.getTime())]) day.setDate(day.getDate() - 1)
  let n = 0
  while (p.days[dayKey(day.getTime())]) {
    n++
    day.setDate(day.getDate() - 1)
  }
  return n
}

/** Validates an imported or stored file. Returns null when it is not a progress file. */
export function parseProgress(text: string): Progress | null {
  try {
    const data = JSON.parse(text)
    const isObject = (v: unknown) => typeof v === 'object' && v !== null && !Array.isArray(v)
    if (!isObject(data) || data.version !== 1 || !Array.isArray(data.mistakes)) return null
    if (![data.items, data.confusions, data.steps, data.days].every(isObject)) return null
    if (data.reports !== undefined && !isObject(data.reports)) return null
    const base = emptyProgress()
    return { ...base, ...data, settings: { ...base.settings, ...data.settings } }
  } catch {
    return null
  }
}
