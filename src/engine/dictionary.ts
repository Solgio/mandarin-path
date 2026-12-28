import { chapters, tokens, type Chapter, type Sentence, type Word } from '../content'
import { extraExamples } from '../content/examples'
import { handKey } from './handwriting'
import { passed, type Item, type Progress } from './memory'
import { normalizePinyin, stripTones, syllables } from './pinyin'
import { unlocked } from './session'

export type Knowledge = 'new' | 'again' | 'learning' | 'known'

/** Three right answers on different days bring an exercise to this interval. */
const KNOWN_DAYS = 7

const SKILLS: [string, string[]][] = [
  ['Reading', ['read']], ['Listening', ['listen']], ['Pinyin', ['pinyin']], ['Typing', ['recall']], ['Speaking', ['speak', 'tone']],
]

const judge = (items: Item[]): Knowledge =>
  !items.length ? 'new' : items.some((i) => i.debt > 0) ? 'again' : items.every((i) => i.ivl >= KNOWN_DAYS) ? 'known' : 'learning'

const itemsOf = (p: Progress, word: Word, skills: string[]) =>
  skills.map((s) => p.items[`w|${word.h}|${s}`]).filter((i): i is Item => i !== undefined)

/** How well each skill of a word is known. Handwriting is practised apart, and does not count for the word as a whole. */
export const wordSkills = (p: Progress, word: Word): [string, Knowledge][] => [
  ...SKILLS.map(([name, skills]): [string, Knowledge] => [name, judge(itemsOf(p, word, skills))]),
  ['Handwriting', judge([p.items[handKey(word)]].filter((i) => i !== undefined))],
]

export const wordKnowledge = (p: Progress, word: Word) => judge(itemsOf(p, word, SKILLS.flatMap(([, s]) => s)))

export interface Entry { word: Word; chapter: Chapter }

const course: Entry[] = chapters.flatMap((chapter) => chapter.words.map((word) => ({ word, chapter })))

/** Words that were practised at least once, or whose chapter was passed. In the order of the course. */
export const learnedWords = (p: Progress) =>
  course.filter(({ word, chapter }) => passed(p, chapter.id) || wordKnowledge(p, word) !== 'new')

/** "to drink" → "drink", "(cooked) rice" → "cooked rice", "you're" → "youre". */
const plain = (english: string) =>
  english.toLowerCase().replace(/['’]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim().replace(/^(to|an?|the) (?=.)/, '')

/** What a search compares, prepared once per word. */
const keys = new Map(course.map(({ word: { h, p, en } }) => {
  const parts = syllables(p).map((s) => normalizePinyin(s.text))
  return [h, {
    // The sound from each syllable on, with and without tones.
    sounds: parts.map((_, i) => parts.slice(i).join('')).map((tones) => ({ tones, bare: stripTones(tones) })),
    english: ` ${plain(en)}`,
    meanings: en.split(/[,;()/]/).map(plain),
  }]
}))

/** Whether typed pinyin starts a sound. A letter typed without its tone mark stands for every tone, and u also for ü. */
function startsSound({ tones, bare }: { tones: string; bare: string }, typed: string) {
  if (typed.length > tones.length) return false
  for (let i = 0; i < typed.length; i++) {
    const c = typed[i]
    if (c !== tones[i] && c !== bare[i] && !(c === 'u' && bare[i] === 'ü')) return false
  }
  return true
}

/** Returns a function that gives 0 for the word itself, more for looser matches, undefined for none. */
function ranker(query: string): (h: string) => number | undefined {
  if (/\p{Script=Han}/u.test(query)) {
    const typed = query.replace(/[^\p{L}]/gu, '')
    // A pasted sentence finds the words in it.
    return (h) => (h === typed ? 0 : h.startsWith(typed) ? 1 : h.includes(typed) ? 2 : typed.includes(h) ? 3 : undefined)
  }
  const typed = normalizePinyin(query)
  const wanted = plain(query)
  return (h) => {
    const { sounds, english, meanings } = keys.get(h)!
    const at = typed ? sounds.findIndex((s) => startsSound(s, typed)) : -1
    const bySound = at < 0 ? Infinity : at > 0 ? 2 : sounds[0].tones.length === typed.length ? 0 : 1
    const byMeaning = !wanted || !english.includes(` ${wanted}`) ? Infinity : meanings.includes(wanted) ? 0 : 1
    const best = Math.min(bySound, byMeaning)
    return best === Infinity ? undefined : best
  }
}

/** Finds words by characters, pinyin with or without tones, or English. The best matches come first. */
export function searchWords(entries: Entry[], query: string): Entry[] {
  const q = query.trim().replace(/\s+/g, ' ')
  if (!q) return entries
  const rank = ranker(q)
  // One list per rank, each in the order of the entries. This is quicker than sorting.
  const found: Entry[][] = [[], [], [], []]
  for (const entry of entries) {
    const r = rank(entry.word.h)
    if (r !== undefined) found[r].push(entry)
  }
  return found.flat()
}

/** Best match in the whole course, for a search that finds nothing among the learned words. */
export const findInCourse = (query: string): Entry | undefined => (query.trim() ? searchWords(course, query)[0] : undefined)

/** Where each word is used in the course. */
const uses = new Map<string, { chapter: Chapter; s: Sentence; length: number }[]>()
for (const chapter of chapters) {
  for (const s of [...chapter.sentences, ...chapter.grammar.flatMap((g) => g.examples), ...chapter.dialogue.lines]) {
    const words = tokens(s.t)
    for (const h of new Set(words)) uses.set(h, [...(uses.get(h) ?? []), { chapter, s, length: words.length }])
  }
}

/** Sentences with the word, from chapters that are open: those of its own chapter first. */
export function wordExamples(p: Progress, { word, chapter }: Entry, max = 3): Sentence[] {
  const all = uses.get(word.h) ?? []
  const own = all.filter((u) => u.chapter === chapter)
  const open = all.filter((u) => u.chapter !== chapter && unlocked(p, chapters.indexOf(u.chapter)))
  const seen = new Set<string>()
  return [...own, ...open]
    .filter(({ s }) => !seen.has(s.t) && !!seen.add(s.t))
    // A sentence of one word shows nothing about its use.
    .sort((a, b) => Number(a.length < 2) - Number(b.length < 2))
    .map(({ s }) => s)
    .concat(extraExamples.filter(([h]) => h === word.h).map(([, t, en]) => ({ t, en })))
    .slice(0, max)
}
