import { allWords, chapters, joined, sentencePinyin, tokens, wordByHanzi, type Word } from '../content'
import * as hsk1 from '../content/mock1'
import * as hsk2 from '../content/mock2'
import { sentenceKey, shuffle } from './exercises'
import { recordStep, type Outcome, type Progress, type Tag } from './memory'
import { syllables } from './pinyin'
import { unlocked } from './session'

/**
 * Practice exams that follow the official sample papers of the HSK in force since December 2026,
 * part by part. English descriptions stand in for the pictures.
 */
export type MockLevel = 1 | 2
export type Section = 'listening' | 'reading' | 'writing'

export interface Question {
  section: Section
  part: number
  /** What to do, the same for all questions of a part. */
  task: string
  audio?: string
  hanzi?: string
  p?: string
  text?: string
  /** A question about the text, asked in Chinese. */
  ask?: { label: string; p: string }
  /** A character shown without some of its strokes, inside its word. */
  incomplete?: { word: string; char: string; strokes: [number, number] }
  /** Whether the answer is a character to write rather than an option to pick. */
  write?: boolean
  options: { label: string; p?: string; zh?: boolean; right: boolean }[]
  reveal: { hanzi: string; p: string; en: string }
  /** The course item it tests, if there is one, so that a mistake can go to the notebook. */
  key?: string
  chapter?: number
  tag: Tag
}

/** 60%, as in the real tests. */
export const MOCK_PASS = 0.6

interface Exam {
  minutes: number
  /** Questions per section. Every section is worth 100 points. */
  sections: Partial<Record<Section, number>>
  /** The best result is stored like that of a chapter step, so backups and sync include it. */
  id: string
}
export const EXAMS: Record<MockLevel, Exam> = {
  1: { minutes: 35, sections: { listening: 20, reading: 20 }, id: 'mock1' },
  2: { minutes: 55, sections: { listening: 25, reading: 25, writing: 10 }, id: 'mock2' },
}
export const fullMarks = (level: MockLevel) => Object.keys(EXAMS[level].sections).length * 100

type Row = string[]
type Draft = Omit<Question, 'section' | 'part' | 'task'>
const zh = (t: string) => ({ label: joined(t), p: sentencePinyin(t), zh: true })
const bare = (t: string) => tokens(t).join('')

/** Hands out rows in random order, never the same one twice within a test. */
function deck<T>(list: readonly T[], random: () => number) {
  const rest = shuffle(list, random)
  return (n: number) => rest.splice(0, n)
}

export function buildMock(level: MockLevel, random: () => number, audio: boolean): Question[] {
  const bank = level === 1 ? hsk1 : hsk2
  // Some questions written for the test are also in a chapter; the same sentence must not come twice.
  const own = new Set([
    ...bank.exchanges.flatMap(([a, b]) => [a, b]), ...bank.replies.map(([q]) => q), ...bank.gaps.map(([t, a]) => t.replace('___', a)),
    ...(level === 2 ? hsk2.missing.map(([t]) => t) : []),
  ].map(bare))
  const sentences = deck(
    chapters.flatMap((c, chapter) => (c.level === level ? c.sentences.filter((s) => !own.has(bare(s.t))).map((s) => ({ s, chapter })) : [])), random)
  const replies = deck(bank.replies, random)
  const mixed = (answers: Row, chinese: boolean) =>
    shuffle(answers.map((a, i) => ({ ...(chinese ? zh(a) : { label: a }), right: i === 0 })), random)

  /** A sentence of the course and three meanings, where the real test has pictures. */
  const meaning = (n: number, byEar: boolean): Draft[] => sentences(n).map(({ s, chapter }) => {
    const others = shuffle(chapters[chapter].sentences.filter((o) => o.en !== s.en), random).slice(0, 2)
    const { label: hanzi, p } = zh(s.t)
    return {
      ...(byEar ? { audio: hanzi } : { hanzi, p }), options: mixed([s.en, ...others.map((o) => o.en)], false),
      reveal: { hanzi, p, en: s.en }, key: sentenceKey(s, byEar ? 'listen' : 'build'), chapter, tag: byEar ? 'listening' : 'meaning',
    }
  })
  const reply = (n: number, byEar: boolean): Draft[] => replies(n).map(([q, a, b, c, en]) => ({
    ...(byEar ? { audio: joined(q) } : { hanzi: joined(q), p: sentencePinyin(q) }), options: mixed([a, b, c], true),
    reveal: { hanzi: `${joined(q)} ${joined(a)}`, p: `${sentencePinyin(q)} — ${sentencePinyin(a)}`, en }, tag: byEar ? 'listening' : 'meaning',
  }))
  const exchange = (n: number): Draft[] => deck(bank.exchanges, random)(n).map(([a, b, ...answers]) => ({
    audio: `${joined(a)}\n${joined(b)}`, options: mixed(answers, false),
    reveal: { hanzi: `${joined(a)} ${joined(b)}`, p: `${sentencePinyin(a)} — ${sentencePinyin(b)}`, en: answers[0] }, tag: 'listening',
  }))
  const statement = (n: number): Draft[] => deck(bank.statements, random)(n).map(([t, q, a, b, c, en]) => {
    const lines = t.split('/').map((l) => l.trim())
    return {
      audio: [...lines.map(joined), `问：${joined(q)}`].join('\n'), options: mixed([a, b, c], true),
      reveal: { hanzi: [...lines, q].map(joined).join(' '), p: [...lines, q].map(sentencePinyin).join(' — '), en }, tag: 'listening',
    }
  })
  const gap = (n: number): Draft[] => deck(bank.gaps, random)(n).map(([t, a, b, c, en]) => {
    const full = t.replace('___', a)
    return {
      hanzi: joined(t), p: sentencePinyin(t), options: mixed([a, b, c], true),
      reveal: { hanzi: joined(full), p: sentencePinyin(full), en }, tag: 'grammar',
    }
  })
  const text = (n: number): Draft[] => deck(bank.texts, random)(n).map(([t, q, a, b, c, en]) => ({
    hanzi: joined(t), p: sentencePinyin(t), ask: zh(q), options: mixed([a, b, c], true),
    reveal: { hanzi: joined(t), p: sentencePinyin(t), en }, tag: 'meaning',
  }))
  const component = (n: number): Draft[] => deck(hsk2.parts, random)(n).map(([word, char, part, range, en]) => {
    const others = shuffle([...new Set(hsk2.parts.map((r) => r[2]))].filter((x) => x !== part), random).slice(0, 3)
    const { p } = wordByHanzi.get(word)!
    return {
      incomplete: { word, char, strokes: range.split('-').map(Number) as [number, number] }, p,
      options: shuffle([part, ...others], random).map((label) => ({ label, zh: true, right: label === part })),
      reveal: { hanzi: word, p, en }, tag: 'character',
    }
  })
  const character = (n: number): Draft[] => deck(hsk2.missing, random)(n).map(([t, char, en]) => ({
    hanzi: joined(t).replace(char, '（　）'), p: sentencePinyin(t), text: `The missing character is said ${charSound(char)}`, write: true,
    options: [{ label: char, zh: true, right: true }],
    reveal: { hanzi: joined(t), p: sentencePinyin(t), en }, tag: 'character',
  }))

  const hear = 'What does the speaker say?'
  const twoPeople = 'Listen to the two people. Which sentence is right?'
  const atEnd = 'Listen, then answer the question you hear at the end.'
  const paper: [Section, string, Draft[]][] = level === 1 ? [
    ['listening', hear, meaning(5, true)],
    ['listening', 'Listen to the question. Which reply fits?', reply(5, true)],
    ['listening', twoPeople, exchange(5)],
    ['listening', atEnd, statement(5)],
    ['reading', 'What does the sentence say?', meaning(5, false)],
    ['reading', 'Which reply fits?', reply(5, false)],
    ['reading', 'Which word fits the gap?', gap(5)],
    ['reading', 'Read the text and answer the question.', text(5)],
  ] : [
    ['listening', hear, meaning(5, true)],
    ['listening', twoPeople, exchange(10)],
    ['listening', atEnd, statement(10)],
    ['reading', 'What does the sentence say?', meaning(5, false)],
    ['reading', 'Which word fits the gap?', gap(5)],
    ['reading', 'Which reply fits?', reply(10, false)],
    ['reading', 'Read the text and answer the question.', text(5)],
    ['writing', 'One character is not complete. Which part is missing?', component(5)],
    ['writing', 'Write the missing character.', character(5)],
  ]
  return paper
    .map(([section, task, questions], i) =>
      questions.map((q): Question => ({ ...q, section, task, part: paper.slice(0, i + 1).filter((x) => x[0] === section).length })))
    .flat()
    .filter((q) => audio || q.section !== 'listening')
}

/** Every character of the course with its sound, for typing a single character. */
export const characterLexicon: Word[] = (() => {
  const seen = new Map<string, Word>()
  for (const w of allWords) {
    const sounds = syllables(w.p)
    if (sounds.length !== w.h.length) continue
    ;[...w.h].forEach((h, i) => {
      const p = sounds[i].text.replace(/[^\p{L}]/gu, '').toLowerCase()
      if (!seen.has(h + p)) seen.set(h + p, { h, p, en: '' })
    })
  }
  return [...seen.values()]
})()
const charSound = (char: string) => characterLexicon.find((c) => c.h === char)!.p

/** The chosen label or written character per question; undefined where nothing was given. */
export type Answers = (string | undefined)[]

export const isRight = (q: Question, answer: string | undefined) =>
  answer !== undefined && !!q.options.find((o) => o.label === answer.trim())?.right

export function mockScore(level: MockLevel, questions: Question[], answers: Answers) {
  const sections = (Object.keys(EXAMS[level].sections) as Section[])
    .filter((section) => questions.some((q) => q.section === section))
    .map((section) => {
      const right = questions.filter((q, i) => q.section === section && isRight(q, answers[i])).length
      return { section, points: Math.round((right * 100) / EXAMS[level].sections[section]!) }
    })
  const total = sections.reduce((n, s) => n + s.points, 0)
  const max = sections.length * 100
  return { sections, total, max, passed: total >= max * MOCK_PASS, full: max === fullMarks(level) }
}

/** What goes to the mistakes notebook: wrong answers about sentences the learner has reached in the course. */
export const mockMistakes = (questions: Question[], answers: Answers, p: Progress): Outcome[] =>
  questions.flatMap((q, i) => {
    const given = answers[i]
    if (given === undefined || isRight(q, given) || !q.key || !unlocked(p, q.chapter!)) return []
    return [{ key: q.key, ok: false, tag: q.tag, given, expected: q.options.find((o) => o.right)!.label }]
  })

export const bestMock = (p: Progress, level: MockLevel) => p.steps[EXAMS[level].id]?.checkpoint
/** Only a full test counts; a test without the listening section says nothing about that part. */
export const recordMock = (p: Progress, level: MockLevel, score: { total: number; max: number; full: boolean }) =>
  score.full ? recordStep(p, EXAMS[level].id, 'checkpoint', score.total / score.max) : p
