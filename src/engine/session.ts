import { chapterIndex, chapters, levels, type Chapter } from '../content'
import {
  introExercise, makeExercise, matchExercise, sentenceKey, shuffle, singleTone, type Context, type Exercise,
} from './exercises'
import { DAY, passed, weakSpots, type Progress, type Step, type Tag } from './memory'

const REVIEW_SIZE = 15
const NEW_WORDS = 5
const REPAIRS = 3
/** A hard session may grow up to this length; what is left over returns in the review. */
const MAX_SESSION = 30

/** The kind of mistake each exercise is good at repairing. */
function trains(key: string): Tag[] {
  const [type, , skill] = key.split('|')
  if (type === 'g') return ['grammar', 'order']
  if (type === 'p') return ['tone', 'sound']
  if (type === 'd' || skill === 'listen') return ['listening']
  if (skill === 'pinyin') return ['tone', 'sound']
  if (skill === 'build') return ['order', 'grammar']
  if (skill === 'recall' || skill === 'write') return ['character']
  if (skill === 'speak') return ['speaking']
  if (skill === 'tone') return ['tone', 'speaking']
  return ['meaning']
}

const make = (keys: string[], ctx: Context) =>
  keys.map((k) => makeExercise(k, ctx)).filter((e): e is Exercise => e !== null)

export const unlocked = (p: Progress, chapter: number) =>
  chapter === 0 || passed(p, chapters[chapter - 1].id) || p.steps[chapters[chapter].id] !== undefined

/** The level being studied: that of the first chapter not passed yet, or the last one. */
export const currentLevel = (p: Progress) =>
  chapters.find((c) => !passed(p, c.id))?.level ?? levels[levels.length - 1].number

/** Items with mistakes that have not been answered correctly often enough since. */
export const openMistakes = (p: Progress) =>
  Object.keys(p.items).filter((k) => p.items[k].debt > 0)
    // An update of the course can remove an exercise; it must not stay open for ever.
    .filter((k) => makeExercise(k, { progress: p, audio: true, random: Math.random }) !== null)
    .sort((a, b) => p.items[b].debt - p.items[a].debt || p.items[b].lapses - p.items[a].lapses)

/** Due items that can be practised on this device, most urgent first. */
export function dueKeys(ctx: Context, now: number) {
  const { items } = ctx.progress
  const spots = weakSpots(ctx.progress, now)
  const total = spots.reduce((n, [, c]) => n + c, 0) || 1
  const weight = new Map(spots.map(([tag, c]) => [tag, c / total]))
  const urgency = (key: string) => {
    const it = items[key]
    const overdue = Math.min((now - it.due) / DAY / Math.max(it.ivl, 1), 3)
    const weak = Math.max(...trains(key).map((t) => weight.get(t) ?? 0))
    return it.debt * 2 + overdue + weak * 2
  }
  return Object.keys(items)
    .filter((k) => items[k].due <= now && makeExercise(k, ctx) !== null)
    .sort((a, b) => urgency(b) - urgency(a))
}

export const buildReview = (ctx: Context, now: number) =>
  make(shuffle(dueKeys(ctx, now).slice(0, REVIEW_SIZE), ctx.random), ctx)

/** Practice on open mistakes, optionally on one kind only. */
export function buildRepair(ctx: Context, tag?: Tag) {
  const recent = new Set(ctx.progress.mistakes.filter((m) => m.tag === tag).map((m) => m.key))
  const keys = openMistakes(ctx.progress).filter((k) => !tag || recent.has(k))
  return make(keys, ctx).slice(0, REVIEW_SIZE)
}

/** The words to practise next: unseen ones first, then the least familiar. */
function nextWords(chapter: Chapter, p: Progress) {
  const seen = (h: string) => p.items[`w|${h}|read`]
  return [...chapter.words]
    .sort((a, b) => Number(!!seen(a.h)) - Number(!!seen(b.h)) || (seen(a.h)?.reps ?? 0) - (seen(b.h)?.reps ?? 0))
    // Two words with the same meaning cannot be told apart in a matching exercise.
    .filter((w, i, all) => all.findIndex((o) => o.en === w.en) === i)
    .slice(0, NEW_WORDS)
}

export const wordsSeen = (chapter: Chapter, p: Progress) =>
  chapter.words.filter((w) => p.items[`w|${w.h}|read`]).length

export function buildStep(chapter: Chapter, step: Step, ctx: Context): Exercise[] {
  const { random, progress } = ctx
  const some = <T,>(list: readonly T[], n: number) => shuffle(list, random).slice(0, n)
  const soundKeys = (n: number) =>
    some(chapter.sounds.groups.flat(), n).map((s) => `p|${s.h}`)
  const checkKeys = chapter.grammar.flatMap((g) => g.checks.map((k) => `g|${k.id}`))
  const sentenceKeys = (skill: string, n: number, min = 1) =>
    some(chapter.sentences.filter((s) => s.t.split(' ').length >= min), n).map((s) => sentenceKey(s, skill))
  const dialogueKeys = chapter.dialogue.questions.map((_, i) => `d|${chapter.id}|${i}`)

  let out: Exercise[] = []
  switch (step) {
    case 'sounds':
      // Without a voice there is nothing to hear, so practise saying the words instead.
      out = make(ctx.audio ? soundKeys(10) : some(chapter.words, 5).map((w) => `w|${w.h}|speak`), ctx)
      break
    case 'words': {
      const batch = nextWords(chapter, progress)
      const drill = (skill: string) => make(shuffle(batch, random).map((w) => `w|${w.h}|${skill}`), ctx)
      out = [
        ...batch.filter((w) => !progress.items[`w|${w.h}|read`]).map(introExercise),
        ...drill('read'), matchExercise(batch), ...drill('listen'), ...drill('pinyin'),
      ]
      break
    }
    case 'grammar':
      out = make([...shuffle(checkKeys, random), ...sentenceKeys('build', 5, 3)], ctx)
      break
    case 'listening':
      out = make([...sentenceKeys('listen', 8), ...dialogueKeys], ctx)
      break
    case 'speaking':
      out = make([
        ...some(chapter.words.filter(singleTone), 4).map((w) => `w|${w.h}|tone`),
        ...some(chapter.words.filter((w) => !singleTone(w)), 3).map((w) => `w|${w.h}|speak`),
        ...sentenceKeys('speak', 4),
      ], ctx)
      break
    case 'writing':
      out = make([...some(chapter.words, 6).map((w) => `w|${w.h}|recall`), ...sentenceKeys('write', 6)], ctx)
      break
    case 'checkpoint': {
      const skills = ctx.audio ? ['read', 'listen', 'pinyin', 'recall'] : ['read', 'pinyin', 'recall']
      const words = some(chapter.words, 6).map((w, i) => `w|${w.h}|${skills[i % skills.length]}`)
      out = make(shuffle([
        ...words, ...some(checkKeys, 4), ...soundKeys(2),
        ...sentenceKeys('build', 2, 3), ...sentenceKeys('write', 2), ...sentenceKeys('listen', 2),
      ], random), ctx)
      return out
    }
  }
  return weaveRepairs(out, ctx)
}

/** Slips a few open mistakes, from any chapter, in between the exercises of a session. */
function weaveRepairs(session: Exercise[], ctx: Context): Exercise[] {
  const planned = new Set(session.map((e) => e.key))
  const repairs = make(openMistakes(ctx.progress).filter((k) => !planned.has(k)), ctx).slice(0, REPAIRS)
  const out = [...session]
  const start = out.findLastIndex((e) => e.kind === 'intro') + 1
  repairs.forEach((r, i) => {
    const room = out.length - start
    out.splice(start + Math.round(((i + 1) * room) / (repairs.length + 1)), 0, r)
  })
  return out
}

/** Brings a missed exercise back a few questions later, at most twice. */
export function requeue(queue: Exercise[], at: number, key: string, ctx: Context): Exercise[] {
  if (queue.length >= MAX_SESSION || queue.filter((e) => e.key === key).length > 2) return queue
  const again = makeExercise(key, ctx)
  if (!again) return queue
  const out = [...queue]
  out.splice(Math.min(at + 4, out.length), 0, again)
  return out
}

/** Chapters whose words the learner may use, for the built-in character input. */
export const taughtWords = (p: Progress) => {
  const last = chapters.findLastIndex((c, i) => unlocked(p, i) || !!p.steps[c.id])
  return chapters.slice(0, last + 1).flatMap((c) => c.words)
}

export const nextChapter = (id: string) => chapters[chapterIndex(id) + 1]
