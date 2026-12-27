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

/** Whether typed pinyin starts `sound`. A letter typed without its tone mark stands for every tone, and u also for ü. */
const startsSound = (sound: string, typed: string) =>
  [...typed].every((c, i) => {
    const s = sound[i]
    return s !== undefined && (c === s || c === stripTones(s) || (c === 'u' && stripTones(s) === 'ü'))
  })

/** "to drink" → "drink", "(cooked) rice" → "cooked rice", "you're" → "youre". */
const plain = (english: string) =>
  english.toLowerCase().replace(/['’]/g, '').replace(/[^\p{L}\p{N}]+/gu, ' ').trim().replace(/^(to|an?|the) (?=.)/, '')

/** 0 for the word itself, higher for looser matches, undefined for none. */
function rank({ h, p, en }: Word, query: string): number | undefined {
  if (/\p{Script=Han}/u.test(query)) {
    const typed = query.replace(/[^\p{L}]/gu, '')
    // A pasted sentence finds the words in it.
    return h === typed ? 0 : h.startsWith(typed) ? 1 : h.includes(typed) ? 2 : typed.includes(h) ? 3 : undefined
  }
  const ranks: number[] = []
  const typed = normalizePinyin(query)
  if (typed) {
    const parts = syllables(p).map((s) => normalizePinyin(s.text))
    const at = parts.findIndex((_, i) => startsSound(parts.slice(i).join(''), typed))
    if (at >= 0) ranks.push(at > 0 ? 2 : parts.join('').length === typed.length ? 0 : 1)
  }
  const english = plain(query)
  if (english && ` ${plain(en)}`.includes(` ${english}`)) ranks.push(en.split(/[,;()/]/).some((m) => plain(m) === english) ? 0 : 1)
  return ranks.length ? Math.min(...ranks) : undefined
}

/** Finds words by characters, pinyin with or without tones, or English. The best matches come first. */
export function searchWords(entries: Entry[], query: string): Entry[] {
  const q = query.trim().replace(/\s+/g, ' ')
  if (!q) return entries
  return entries
    .map((entry) => ({ entry, r: rank(entry.word, q) }))
    .filter((x): x is { entry: Entry; r: number } => x.r !== undefined)
    .sort((a, b) => a.r - b.r)
    .map((x) => x.entry)
}

/** Best match in the whole course, for a search that finds nothing among the learned words. */
export const findInCourse = (query: string): Entry | undefined => (query.trim() ? searchWords(course, query)[0] : undefined)

/** Sentences with the word, from chapters that are open: those of its own chapter first. */
export function wordExamples(p: Progress, { word, chapter }: Entry, max = 3): Sentence[] {
  const open = chapters.filter((c, i) => c !== chapter && unlocked(p, i))
  const seen = new Set<string>()
  return [chapter, ...open]
    .flatMap((c): Sentence[] => [...c.sentences, ...c.grammar.flatMap((g) => g.examples), ...c.dialogue.lines])
    .filter((s) => tokens(s.t).includes(word.h) && !seen.has(s.t) && !!seen.add(s.t))
    // A sentence of one word shows nothing about its use.
    .sort((a, b) => Number(tokens(a.t).length < 2) - Number(tokens(b.t).length < 2))
    .concat(extraExamples.filter(([h]) => h === word.h).map(([, t, en]) => ({ t, en })))
    .slice(0, max)
}
