import { allWords, chapters, joined, sentencePinyin, tokens, wordByHanzi, type Word } from '../content'
import * as hsk1 from '../content/mock1'
import * as hsk2 from '../content/mock2'
import * as hsk3 from '../content/mock3'
import * as hsk4 from '../content/mock4'
import { sentenceKey, shuffle } from './exercises'
import { recordStep, type Outcome, type Progress, type Tag } from './memory'
import { syllables } from './pinyin'
import { unlocked } from './session'

/**
 * Practice exams that follow the official sample papers of the HSK in force since December 2026,
 * part by part. English descriptions stand in for the pictures.
 */
export type MockLevel = 1 | 2 | 3 | 4
export type Section = 'listening' | 'reading' | 'writing'

export interface Question {
  section: Section
  part: number
  /** What to do, the same for all questions of a part. */
  task: string
  audio?: string
  hanzi?: string
  /** Left out where the real test shows no pinyin. */
  p?: string
  text?: string
  /** A question about the text, asked in Chinese. */
  ask?: { label: string; p?: string }
  /** A character shown without some of its strokes, inside its word. */
  incomplete?: { word: string; char: string; strokes: [number, number] }
  /** Whether the answer is a character to write rather than an option to pick. */
  write?: boolean
  /** Words to put in order. Each option is then a right answer. */
  tiles?: string[]
  /** Free writing, which the learner marks: the word to use, and the least number of characters. */
  free?: { word?: string; min: number }
  /** How much it counts within its section, 1 unless given. */
  worth?: number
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
  3: { minutes: 78, sections: { listening: 30, reading: 30, writing: 10 }, id: 'mock3' },
  4: { minutes: 80, sections: { listening: 32, reading: 32, writing: 6 }, id: 'mock4' },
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
  if (level === 3) return assemble(paper3(random), audio)
  if (level === 4) return assemble(paper4(random), audio)
  const bank = level === 1 ? hsk1 : hsk2
  // Some questions written for the test are also in a chapter; the same sentence must not come twice.
  const own = new Set([
    ...bank.exchanges.flatMap(([a, b]) => [a, b]), ...bank.replies.map(([q]) => q), ...bank.gaps.map(([t, a]) => t.replace('___', a)),
    ...(level === 2 ? hsk2.missing.map(([t]) => t) : []),
  ].map(bare))
  const sentences = deck(
    chapters.flatMap((c, chapter) => (c.level === level ? c.sentences.filter((s) => !own.has(bare(s.t))).map((s) => ({ s, chapter })) : [])), random)
  const replies = deck(bank.replies, random)
  const mixed = mixer(random)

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
    hanzi: joined(t).replace(char, '（　）'), p: sentencePinyin(t), text: `The missing character is said ${charSound(t, char)}`, write: true,
    options: [{ label: char, zh: true, right: true }],
    reveal: { hanzi: joined(t), p: sentencePinyin(t), en }, tag: 'character',
  }))

  const hear = 'What does the speaker say?'
  const twoPeople = 'Listen to the two people. Which sentence is right?'
  const atEnd = 'Listen, then answer the question you hear at the end.'
  const paper: Paper = level === 1 ? [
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
  return assemble(paper, audio)
}

type Paper = [Section, string, Draft[]][]

/** The first answer of a row is the right one. */
const mixer = (random: () => number) => (answers: Row, chinese: boolean) =>
  shuffle(answers.map((a, i) => ({ ...(chinese ? zh(a) : { label: a }), right: i === 0 })), random)

/** Numbers the parts of each section, and leaves out listening where there is no voice. */
function assemble(paper: Paper, audio: boolean): Question[] {
  return paper
    .map(([section, task, questions], i) =>
      questions.map((q): Question => ({ ...q, section, task, part: paper.slice(0, i + 1).filter((x) => x[0] === section).length })))
    .flat()
    .filter((q) => audio || q.section !== 'listening')
}

/**
 * Questions of HSK 3 and 4. From HSK 3 on, the test shows no pinyin; it comes with the corrections at the end.
 * A row is a text, its questions with their answers, and the English.
 */
function kit(random: () => number) {
  const mixed = mixer(random)
  const options = (answers: Row) => mixed(answers, true).map(({ label, right }) => ({ label, right, zh: true }))
  const split = (t: string) => t.split('/').map((l) => l.trim())
  const shown = (lines: string[], en: string) => ({ hanzi: lines.map(joined).join(' '), p: lines.map(sentencePinyin).join(' — '), en })
  const draw = (list: Row[], n: number) => deck(list, random)(n)
  /** The questions of a row, each with its answers. */
  const parts = (row: Row, answers: number) => {
    const cells = row.slice(1, -1)
    return Array.from({ length: cells.length / (answers + 1) }, (_, i) => cells.slice(i * (answers + 1), (i + 1) * (answers + 1)))
  }
  const heard = (list: Row[], n: number, answers: number): Draft[] => draw(list, n).flatMap((row) => parts(row, answers).map(([q, ...rest]) => ({
    audio: [...split(row[0]).map(joined), `问：${joined(q)}`].join('\n'), options: options(rest), reveal: shown([...split(row[0]), q], row.at(-1)!), tag: 'listening',
  })))
  const about = (list: Row[], n: number, answers: number): Draft[] => draw(list, n).flatMap((row) => parts(row, answers).map(([q, ...rest]) => ({
    hanzi: joined(row[0]), ask: { label: joined(q) }, options: options(rest), reveal: shown([row[0]], row.at(-1)!), tag: 'meaning',
  })))
  const gap = (list: Row[], n: number): Draft[] => draw(list, n).map(([t, ...rest]) => ({
    hanzi: split(t).map((l, i, all) => (all.length > 1 ? `${'AB'[i]}：` : '') + joined(l)).join('\n'), options: options(rest.slice(0, -1)),
    reveal: shown(split(t.replace('___', rest[0])), rest.at(-1)!), tag: 'grammar',
  }))
  /** A text with several numbered gaps, one question for each. */
  const cloze = (list: Row[]): Draft[] => draw(list, 1).flatMap(([t, ...rest]) => {
    const missing = rest.slice(0, -1)
    let n = 0
    const numbered = joined(t).replace(/___/g, () => `（${++n}）`)
    const full = missing.reduce((text, part) => text.replace('___', part), t)
    return missing.map((part, i) => ({
      hanzi: numbered, text: `Which part belongs in gap ${i + 1}?`,
      options: shuffle(missing, random).map((m) => ({ label: joined(m), zh: true, right: m === part })), reveal: shown([full], rest.at(-1)!), tag: 'meaning' as const,
    }))
  })
  return { mixed, options, shown, draw, heard, about, gap, cloze }
}

function paper3(random: () => number): Paper {
  const { mixed, options, shown, draw, heard, about, gap } = kit(random)
  /** Sentences of the course in pieces. Their other right orders count as well. */
  const order = (n: number): Draft[] =>
    deck(chapters.flatMap((c, chapter) => (c.level === 3 ? c.sentences.map((s) => ({ s, chapter })) : [])), random)(Infinity)
      .filter(({ s }) => { const n = tokens(s.t).length; return n >= 5 && n <= 9 })
      .slice(0, n)
      .map(({ s, chapter }) => ({
        text: s.en, tiles: shuffle(tokens(s.t), random), options: [s.t, ...(s.alt ?? [])].map((t) => ({ label: bare(t), right: true })),
        reveal: shown([s.t], s.en), key: sentenceKey(s, 'build'), chapter, tag: 'order',
      }))

  return [
    ['listening', 'Listen to the two people. Which sentence is right?', draw(hsk3.exchanges, 10).map(([a, b, ...answers]) => ({
      audio: `${joined(a)}\n${joined(b)}`, options: mixed(answers, false), reveal: shown([a, b], answers[0]), tag: 'listening',
    }))],
    ['listening', 'Listen, then answer the question you hear at the end.', [...heard(hsk3.short, 5, 3), ...heard(hsk3.long, 5, 3)]],
    ['listening', 'Listen to one person, then answer the question you hear at the end.', heard(hsk3.talks, 10, 3)],
    ['reading', 'Which reply fits?', draw(hsk3.replies, 10).map(([q, a, b, c, en]) => ({
      hanzi: joined(q), options: options([a, b, c]), reveal: shown([q, a], en), tag: 'meaning',
    }))],
    ['reading', 'Which word fits the gap?', [...gap(hsk3.gaps, 5), ...gap(hsk3.gapTalks, 5)]],
    ['reading', 'Read the text and answer the question.', [...about(hsk3.texts, 6, 3), ...about(hsk3.longTexts, 2, 3)]],
    ['writing', 'Write the missing character.', draw(hsk3.missing, 5).map(([t, char, en]) => ({
      hanzi: joined(t).replace(char, '（　）'), text: `The missing character is said ${charSound(t, char)}`, write: true,
      options: [{ label: char, zh: true, right: true }], reveal: shown([t], en), tag: 'character',
    }))],
    ['writing', 'Put all the words in order.', order(5)],
  ]
}

/** How many characters the text at the end of HSK 4 needs. */
export const ESSAY = 80

function paper4(random: () => number): Paper {
  const { shown, draw, heard, about, gap, cloze } = kit(random)
  return [
    ['listening', 'Listen to the two people, then answer the question you hear at the end.', [...heard(hsk4.short, 7, 4), ...heard(hsk4.long, 7, 4)]],
    ['listening', 'Listen to one person, then answer the question you hear at the end.', [
      ...heard(hsk4.talks, 5, 4), ...heard(hsk4.pairs, 5, 4), ...heard(hsk4.triples, 1, 4),
    ]],
    ['reading', 'Which word fits the gap?', [...gap(hsk4.gaps, 5), ...gap(hsk4.gapTalks, 5)]],
    ['reading', 'Read the text and answer the question.', [...about(hsk4.texts, 8, 4), ...about(hsk4.textPairs, 2, 4), ...about(hsk4.textTriples, 1, 4)]],
    ['reading', 'Some parts of the text are missing.', [...cloze(hsk4.clozes3), ...cloze(hsk4.clozes4)]],
    ['writing', 'Write one sentence about the picture. Use the word.', draw(hsk4.prompts, 5).map(([word, picture, sample, en]) => ({
      hanzi: joined(word), text: `Picture: ${picture}`, free: { word: joined(word), min: 0 }, options: [], reveal: shown([sample], en), tag: 'grammar',
    }))],
    ['writing', `Write a text of at least ${ESSAY} characters.`, draw(hsk4.essays, 1).map(([topic, english, sample, en]) => ({
      hanzi: joined(topic), text: english, free: { min: ESSAY }, worth: 5, options: [], reveal: shown([sample], en), tag: 'grammar',
    }))],
  ]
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
/** How a character is said in the word it belongs to: 相 is xiāng in 相信 but xiàng in 照相. */
export function charSound(sentence: string, char: string) {
  const word = wordByHanzi.get(tokens(sentence).find((w) => w.includes(char))!)!
  return syllables(word.p)[word.h.indexOf(char)].text.replace(/[^\p{L}]/gu, '').toLowerCase()
}

/** The chosen label or written character per question; undefined where nothing was given. */
export type Answers = (string | undefined)[]

export const isRight = (q: Question, answer: string | undefined) =>
  answer !== undefined && !!q.options.find((o) => o.label === answer.trim())?.right

/** What the learner thinks of their own writing, per question: 1 good, 0.5 with some mistakes, 0 wrong. */
export type Marks = Record<number, number>

export const countCharacters = (text: string) => text.match(/\p{Script=Han}/gu)?.length ?? 0

/** The best mark a free answer can get: none without the given word, half when the text is too short. */
export function markLimit({ free }: Question, answer: string | undefined) {
  if (!free || !countCharacters(answer ?? '') || (free.word && !answer!.includes(free.word))) return 0
  return countCharacters(answer!) < free.min ? 0.5 : 1
}

export function mockScore(level: MockLevel, questions: Question[], answers: Answers, marks: Marks = {}) {
  const earned = (q: Question, i: number) => (q.free ? Math.min(marks[i] ?? 0, markLimit(q, answers[i])) : Number(isRight(q, answers[i])))
  const sections = (Object.keys(EXAMS[level].sections) as Section[])
    .filter((section) => questions.some((q) => q.section === section))
    .map((section) => {
      const own = questions.flatMap((q, i) => (q.section === section ? [{ worth: q.worth ?? 1, earned: earned(q, i) }] : []))
      const all = own.reduce((n, q) => n + q.worth, 0)
      return { section, points: Math.round((own.reduce((n, q) => n + q.worth * q.earned, 0) * 100) / all) }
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
