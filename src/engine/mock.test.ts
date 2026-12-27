import { describe, expect, it } from 'vitest'
import { chapters, tokens } from '../content'
import { exchanges, gaps, replies, statements } from '../content/mock1'
import { makeExercise } from './exercises'
import { emptyProgress, recordStep } from './memory'
import { mergeProgress } from './merge'
import { bestMock, buildMock, isRight, mockMistakes, mockScore, recordMock } from './mock'

const right = (q: ReturnType<typeof buildMock>[number]) => q.options.find((o) => o.right)!.label
const wrong = (q: ReturnType<typeof buildMock>[number]) => q.options.find((o) => !o.right)!.label

describe('mock test', () => {
  it('uses only HSK 1 words in its own questions', () => {
    const known = new Set(chapters.filter((c) => c.level === 1).flatMap((c) => c.words.map((w) => w.h)))
    const chinese = [
      ...exchanges.flatMap((r) => r.slice(0, 2)), ...statements.flatMap((r) => r.slice(0, 5)),
      ...replies.flatMap((r) => r.slice(0, 4)), ...gaps.flatMap((r) => r.slice(0, 4)),
    ]
    expect(chinese.flatMap(tokens).filter((w) => w !== '___' && !known.has(w))).toEqual([])
    for (const [list, cells] of [[exchanges, 5], [statements, 6], [replies, 5], [gaps, 5]] as const) {
      for (const row of list) expect(row, row[0]).toHaveLength(cells)
    }
  })

  it('has 20 and 20 questions with one right answer each, whatever the draw', () => {
    for (let n = 0; n < 100; n++) {
      const test = buildMock(Math.random, true)
      expect(test.map((q) => q.section)).toEqual([...Array(20).fill('listening'), ...Array(20).fill('reading')])
      for (const q of test) {
        expect(q.options.filter((o) => o.right), q.reveal.hanzi).toHaveLength(1)
        expect(new Set(q.options.map((o) => o.label)).size, q.reveal.hanzi).toBe(q.options.length)
        expect(!!q.audio).toBe(q.section === 'listening')
        if (q.key) expect(makeExercise(q.key, { progress: emptyProgress(), audio: true, random: Math.random }), q.key).not.toBeNull()
      }
      expect(new Set(test.map((q) => q.reveal.hanzi)).size).toBe(40)
    }
  })

  it('scores like the real test: 200 points, 120 to pass', () => {
    const test = buildMock(Math.random, true)
    const answered = (n: number) => mockScore(test, test.map((q, i) => (i < n ? right(q) : wrong(q))))
    expect(answered(40)).toMatchObject({ listening: 100, reading: 100, total: 200, passed: true })
    expect(answered(24)).toMatchObject({ listening: 100, reading: 20, total: 120, passed: true })
    expect(answered(23).passed).toBe(false)
    expect(isRight(test[0], undefined)).toBe(false)
  })

  it('without audio has the reading half only, which is not saved as a result', () => {
    const test = buildMock(Math.random, false)
    expect(test).toHaveLength(20)
    const score = mockScore(test, test.map(right))
    expect(score).toMatchObject({ total: 100, max: 100, passed: true })
    expect(bestMock(recordMock(emptyProgress(), score))).toBeUndefined()
  })

  it('keeps the best result, also across devices', () => {
    const a = recordMock(recordMock(emptyProgress(), { total: 150, max: 200 }), { total: 100, max: 200 })
    const b = recordMock(emptyProgress(), { total: 130, max: 200 })
    expect(bestMock(a)).toBe(0.75)
    expect(bestMock(mergeProgress(b, a))).toBe(0.75)
  })

  it('sends mistakes to the notebook only for chapters already open', () => {
    const test = buildMock(Math.random, true)
    const answers = test.map(wrong)
    const all = chapters.reduce((p, c) => recordStep(p, c.id, 'checkpoint', 1), emptyProgress())
    expect(mockMistakes(test, answers, all)).toHaveLength(20)
    const first = mockMistakes(test, answers, emptyProgress())
    expect(first).toHaveLength(test.filter((q) => q.chapter === 0).length)
    expect(mockMistakes(test, test.map(() => undefined), all)).toEqual([])
  })
})
