import { chapters, joined, sentencePinyin, tokens, type Sentence, type Word } from '../content'
import { exchanges, gaps, replies, statements } from '../content/mock1'
import { isParticle, sentenceKey, shuffle } from './exercises'
import { recordStep, type Outcome, type Progress, type Tag } from './memory'
import { unlocked } from './session'

/** A practice exam in the format of HSK 1: 20 listening and 20 reading questions, in four parts of five each. */
export interface Question {
  section: 'listening' | 'reading'
  /** What to do, the same for the five questions of a part. */
  task: string
  audio?: string
  hanzi?: string
  p?: string
  text?: string
  options: { label: string; p?: string; right: boolean }[]
  reveal: { hanzi: string; p: string; en: string }
  /** The course item it tests, if there is one, so that a mistake can go to the notebook. */
  key?: string
  tag: Tag
  chapter?: number
}

export const PART = 5
export const MINUTES = 35
export const POINTS = 5
/** 60%, as in the real test. */
export const MOCK_PASS = 0.6
/** The best result is stored like that of a chapter step, so backups and sync include it. */
const ID = 'mock1'

const course = chapters.map((c, chapter) => ({ ...c, chapter })).filter((c) => c.level === 1)
const words = course.flatMap((c) => c.words.map((w) => ({ w, chapter: c.chapter })))
  // Grammar words have a description instead of a meaning.
  .filter(({ w }) => !w.en.startsWith('('))

/** Words close enough in meaning to make a true or false question unfair. */
const CLOSE = ['漂亮 好看', '很 非常 真 太', '小 少', '一点儿 一些 有的 有些 少 有点儿'].map((g) => g.split(' '))
const FILLER = new Set(['the', 'and', 'for', 'someone', 'something'])
const senses = (en: string) => (en.toLowerCase().match(/[a-z]{3,}/g) ?? []).filter((x) => !FILLER.has(x))

export const clearlyDifferent = (a: Word, b: Word) =>
  ![...a.h].some((c) => b.h.includes(c)) &&
  !senses(a.en).some((x) => senses(b.en).includes(x)) &&
  !CLOSE.some((g) => g.includes(a.h) && g.includes(b.h))

type Random = () => number
const bare = (t: string) => tokens(t).join('')
const zh = (t: string) => ({ label: joined(t), p: sentencePinyin(t) })

function trueFalse(byEar: boolean, picked: typeof words, random: Random): Question[] {
  // Two or three of the five are true, in random order.
  const truths = shuffle([true, true, false, false, random() < 0.5], random)
  return picked.map(({ w, chapter }, i) => {
    const claim = truths[i] ? w : shuffle(words, random).find((o) => clearlyDifferent(w, o.w))!.w
    return {
      section: byEar ? 'listening' : 'reading',
      task: byEar ? 'Listen to the word. Does it have this meaning?' : 'Does the word have this meaning?',
      ...(byEar ? { audio: w.h } : { hanzi: w.h, p: w.p }),
      text: claim.en,
      options: [{ label: 'True', right: truths[i] }, { label: 'False', right: !truths[i] }],
      reveal: { hanzi: w.h, p: w.p, en: w.en },
      key: `w|${w.h}|${byEar ? 'listen' : 'read'}`, tag: byEar ? 'listening' : 'meaning', chapter,
    }
  })
}

function meaning(byEar: boolean, picked: { s: Sentence; chapter: number }[], random: Random): Question[] {
  return picked.map(({ s, chapter }) => {
    const others = shuffle(chapters[chapter].sentences.filter((o) => o.en !== s.en), random).slice(0, 2)
    const { label: hanzi, p } = zh(s.t)
    return {
      section: byEar ? 'listening' : 'reading',
      task: byEar ? 'Listen to the sentence. What does it say?' : 'What does the sentence say?',
      ...(byEar ? { audio: hanzi } : { hanzi, p }),
      options: shuffle([s, ...others].map((o) => ({ label: o.en, right: o === s })), random),
      reveal: { hanzi, p, en: s.en },
      key: sentenceKey(s, byEar ? 'listen' : 'build'), tag: byEar ? 'listening' : 'meaning', chapter,
    }
  })
}

export function buildMock(random: Random, audio: boolean): Question[] {
  const some = <T,>(list: readonly T[], n = PART) => shuffle(list, random).slice(0, n)
  // Some questions written for the test are also in a chapter; the same sentence must not come twice.
  const own = new Set([...exchanges.flatMap(([a, b]) => [a, b]), ...replies.map(([q]) => q), ...gaps.map(([t, a]) => t.replace('___', a))].map(bare))
  // The two sections never ask the same word or sentence.
  const heard = some(words.filter(({ w }) => !isParticle(w)))
  const read = some(words.filter((x) => !heard.includes(x)))
  const sentences = some(course.flatMap((c) => c.sentences.filter((s) => !own.has(bare(s.t))).map((s) => ({ s, chapter: c.chapter }))), PART * 2)
  const chinese = (answers: string[]) => shuffle(answers.map((a, i) => ({ ...zh(a), right: i === 0 })), random)

  const listening: Question[] = [
    ...trueFalse(true, heard, random),
    ...meaning(true, sentences.slice(0, PART), random),
    ...some(exchanges).map(([a, b, ...answers]): Question => ({
      section: 'listening', task: 'Listen to the two people. Which sentence is right?', audio: `${joined(a)}\n${joined(b)}`,
      options: shuffle(answers.map((label, i) => ({ label, right: i === 0 })), random),
      reveal: { hanzi: `${joined(a)} ${joined(b)}`, p: `${sentencePinyin(a)} — ${sentencePinyin(b)}`, en: answers[0] }, tag: 'listening',
    })),
    ...some(statements).map(([t, q, a, b, c, en]): Question => ({
      section: 'listening', task: 'Listen, then answer the question you hear at the end.', audio: `${joined(t)}\n问：${joined(q)}`,
      options: chinese([a, b, c]),
      reveal: { hanzi: `${joined(t)} ${joined(q)}`, p: `${sentencePinyin(t)} — ${sentencePinyin(q)}`, en }, tag: 'listening',
    })),
  ]
  const reading: Question[] = [
    ...trueFalse(false, read, random),
    ...meaning(false, sentences.slice(PART), random),
    ...some(replies).map(([q, a, b, c, en]): Question => ({
      section: 'reading', task: 'Which reply fits?', hanzi: joined(q), p: sentencePinyin(q),
      options: chinese([a, b, c]),
      reveal: { hanzi: `${joined(q)} ${joined(a)}`, p: `${sentencePinyin(q)} — ${sentencePinyin(a)}`, en }, tag: 'meaning',
    })),
    ...some(gaps).map(([t, a, b, c, en]): Question => {
      const full = t.replace('___', a)
      return {
        section: 'reading', task: 'Which word fits the gap?', hanzi: joined(t), p: sentencePinyin(t),
        options: chinese([a, b, c]), reveal: { hanzi: joined(full), p: sentencePinyin(full), en }, tag: 'grammar',
      }
    }),
  ]
  return audio ? [...listening, ...reading] : reading
}

/** The chosen label per question; undefined where nothing was chosen. */
export type Answers = (string | undefined)[]

export const isRight = (q: Question, answer: string | undefined) =>
  answer !== undefined && !!q.options.find((o) => o.label === answer)?.right

export function mockScore(questions: Question[], answers: Answers) {
  const points = (section: Question['section']) =>
    questions.reduce((n, q, i) => n + (q.section === section && isRight(q, answers[i]) ? POINTS : 0), 0)
  const listening = points('listening')
  const reading = points('reading')
  const total = listening + reading
  const max = questions.length * POINTS
  return { listening, reading, total, max, passed: total >= max * MOCK_PASS }
}

/** What goes to the mistakes notebook: wrong answers about things the learner has reached in the course. */
export const mockMistakes = (questions: Question[], answers: Answers, p: Progress): Outcome[] =>
  questions.flatMap((q, i) => {
    const given = answers[i]
    if (given === undefined || isRight(q, given) || !q.key || !unlocked(p, q.chapter!)) return []
    return [{ key: q.key, ok: false, tag: q.tag, given, expected: q.options.find((o) => o.right)!.label }]
  })

export const bestMock = (p: Progress) => p.steps[ID]?.checkpoint
/** Only a full test counts; half of one says nothing about the other half. */
export const recordMock = (p: Progress, score: { total: number; max: number }) =>
  score.max === PART * 8 * POINTS ? recordStep(p, ID, 'checkpoint', score.total / score.max) : p
