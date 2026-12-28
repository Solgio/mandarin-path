import { readFileSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { chapters, joined, tokens, wordByHanzi } from '../content'
import * as hsk1 from '../content/mock1'
import * as hsk2 from '../content/mock2'
import * as hsk3 from '../content/mock3'
import { makeExercise } from './exercises'
import { candidates } from './ime'
import { emptyProgress, recordStep } from './memory'
import { mergeProgress } from './merge'
import { bestMock, buildMock, characterLexicon, charSound, isRight, mockMistakes, mockScore, recordMock, type Question } from './mock'
import { stripTones } from './pinyin'

const right = (q: Question) => q.options.find((o) => o.right)!.label
const wrong = (q: Question) => q.options.find((o) => !o.right)?.label ?? '错'
const shape = (test: Question[]) => {
  const parts = new Map<string, number>()
  for (const q of test) parts.set(`${q.section} ${q.part}`, (parts.get(`${q.section} ${q.part}`) ?? 0) + 1)
  return Object.fromEntries(parts)
}

describe('mock tests', () => {
  it('use only words taught by then in their own questions', () => {
    for (const [level, bank] of [[1, hsk1], [2, hsk2]] as const) {
      const known = new Set(chapters.filter((c) => c.level <= level).flatMap((c) => c.words.map((w) => w.h)))
      const banks: [string[][], number, number][] = [
        [bank.exchanges, 2, 5], [bank.statements, 5, 6], [bank.replies, 4, 5], [bank.gaps, 4, 5], [bank.texts, 5, 6],
        ...(level === 2 ? [[hsk2.missing, 1, 3] as [string[][], number, number]] : []),
      ]
      for (const [list, chinese, cells] of banks) for (const row of list) {
        expect(row, row[0]).toHaveLength(cells)
        const used = row.slice(0, chinese).flatMap((c) => c.split('/')).flatMap(tokens)
        expect(used.filter((w) => w !== '___' && !known.has(w)), row[0]).toEqual([])
      }
    }
  })

  it('level 3 uses only words taught by then, and full rows', () => {
    const known = new Set(chapters.filter((c) => c.level <= 3).flatMap((c) => c.words.map((w) => w.h)))
    const banks: [string[][], number, number][] = [
      [hsk3.exchanges, 2, 5], [hsk3.short, 5, 6], [hsk3.long, 5, 6], [hsk3.talks, 5, 6], [hsk3.replies, 4, 5], [hsk3.gaps, 4, 5],
      [hsk3.gapTalks, 4, 5], [hsk3.texts, 5, 6], [hsk3.longTexts, 9, 10], [hsk3.missing, 1, 3],
    ]
    for (const [list, chinese, cells] of banks) for (const row of list) {
      expect(row, row[0]).toHaveLength(cells)
      const used = row.slice(0, chinese).flatMap((c) => c.split('/')).flatMap(tokens)
      expect.soft(used.filter((w) => w !== '___' && !known.has(w)), row[0]).toEqual([])
    }
  })

  it('writing: the sound given for a missing character is the one it has in its sentence', () => {
    expect([charSound('今天 天气 很 好。', '气'), charSound('我 相信 你。', '相'), charSound('我 会 照相。', '相')]).toEqual(['qì', 'xiāng', 'xiàng'])
    for (const [t, char] of [...hsk2.missing, ...hsk3.missing]) {
      expect(wordByHanzi.get(tokens(t).find((w) => w.includes(char))!)!.p.toLowerCase(), t).toContain(charSound(t, char))
      expect(candidates(stripTones(charSound(t, char)), characterLexicon).map((c) => c.h), t).toContain(char)
    }
  })

  it('level 3 shows no pinyin and accepts every order that the course accepts', () => {
    const test = buildMock(3, Math.random, true)
    expect(test.filter((q) => q.p || q.ask?.p || (!q.write && q.options.some((o) => o.p)))).toEqual([])
    expect(mockScore(3, test, test.map(right))).toMatchObject({ total: 300, max: 300, passed: true, full: true })
    for (const q of test.filter((q) => q.tiles)) {
      expect(isRight(q, [...q.tiles!].reverse().join(''))).toBe(false)
      for (const o of q.options) expect([...o.label].sort(), q.text).toEqual([...q.tiles!.join('')].sort())
    }
  })

  it('have the parts of the official sample papers', () => {
    expect(shape(buildMock(1, Math.random, true))).toEqual({
      'listening 1': 5, 'listening 2': 5, 'listening 3': 5, 'listening 4': 5, 'reading 1': 5, 'reading 2': 5, 'reading 3': 5, 'reading 4': 5,
    })
    expect(shape(buildMock(2, Math.random, true))).toEqual({
      'listening 1': 5, 'listening 2': 10, 'listening 3': 10, 'reading 1': 5, 'reading 2': 5, 'reading 3': 10, 'reading 4': 5, 'writing 1': 5, 'writing 2': 5,
    })
    expect(shape(buildMock(3, Math.random, true))).toEqual({
      'listening 1': 10, 'listening 2': 10, 'listening 3': 10, 'reading 1': 10, 'reading 2': 10, 'reading 3': 10, 'writing 1': 5, 'writing 2': 5,
    })
  })

  it.each([1, 2, 3] as const)('level %i has one right answer each and no repeats, whatever the draw', (level) => {
    for (let n = 0; n < 60; n++) {
      const test = buildMock(level, Math.random, true)
      for (const q of test) {
        const name = q.reveal.hanzi
        if (!q.tiles && q.options.filter((o) => o.right).length !== 1) expect.fail(`right answers: ${name}`)
        if (new Set(q.options.map((o) => o.label)).size !== q.options.length) expect.fail(`same options: ${name}`)
        if (!!q.audio !== (q.section === 'listening')) expect.fail(`audio: ${name}`)
        if (q.key && !makeExercise(q.key, { progress: emptyProgress(), audio: true, random: Math.random })) expect.fail(`key: ${q.key}`)
      }
      const seen = test.filter((q) => !q.ask || level < 3).map((q) => `${q.part > 0 && q.section === 'writing'} ${q.reveal.hanzi}`)
      expect(seen.filter((x, i) => seen.indexOf(x) !== i)).toEqual([])
    }
  })

  it('level 1 gives 200 points and passes at 120', () => {
    const test = buildMock(1, Math.random, true)
    const answered = (n: number) => mockScore(1, test, test.map((q, i) => (i < n ? right(q) : wrong(q))))
    expect(answered(40)).toMatchObject({ total: 200, max: 200, passed: true, full: true })
    expect(answered(24)).toMatchObject({ total: 120, passed: true })
    expect(answered(23).passed).toBe(false)
    expect(isRight(test[0], undefined)).toBe(false)
  })

  it('level 2 gives 100 points per section and passes at 180', () => {
    const test = buildMock(2, Math.random, true)
    expect(mockScore(2, test, test.map(right))).toMatchObject({ total: 300, max: 300, full: true })
    const noWriting = mockScore(2, test, test.map((q) => (q.section === 'writing' ? undefined : right(q))))
    expect(noWriting.sections).toEqual([{ section: 'listening', points: 100 }, { section: 'reading', points: 100 }, { section: 'writing', points: 0 }])
    expect(noWriting.passed).toBe(true)
  })

  it('without audio leaves out listening, and does not save the result', () => {
    for (const [level, count, max] of [[1, 20, 100], [2, 35, 200], [3, 40, 200]] as const) {
      const test = buildMock(level, Math.random, false)
      expect(test).toHaveLength(count)
      const score = mockScore(level, test, test.map(right))
      expect(score).toMatchObject({ total: max, max, passed: true, full: false })
      expect(bestMock(recordMock(emptyProgress(), level, score), level)).toBeUndefined()
    }
  })

  it('keep the best result of each level, also across devices', () => {
    const a = recordMock(recordMock(emptyProgress(), 1, { total: 150, max: 200, full: true }), 1, { total: 100, max: 200, full: true })
    const b = recordMock(emptyProgress(), 2, { total: 240, max: 300, full: true })
    const both = mergeProgress(a, b)
    expect([bestMock(both, 1), bestMock(both, 2)]).toEqual([0.75, 0.8])
  })

  it('send mistakes to the notebook only for chapters already open', () => {
    const test = buildMock(1, Math.random, true)
    const answers = test.map(wrong)
    const all = chapters.reduce((p, c) => recordStep(p, c.id, 'checkpoint', 1), emptyProgress())
    expect(mockMistakes(test, answers, all)).toHaveLength(10)
    expect(mockMistakes(test, answers, emptyProgress())).toHaveLength(test.filter((q) => q.chapter === 0).length)
    expect(mockMistakes(test, test.map(() => undefined), all)).toEqual([])
  })

  it('writing: every missing character is unique in its sentence and can be typed', () => {
    for (const [t, char] of [...hsk2.missing, ...hsk3.missing]) {
      expect(joined(t).split(char), t).toHaveLength(2)
      const sound = characterLexicon.find((c) => c.h === char)!
      expect(candidates(stripTones(sound.p), characterLexicon).map((c) => c.h), t).toContain(char)
    }
  })

  it('writing: every incomplete character has the strokes it hides', () => {
    for (const [word, char, , range] of hsk2.parts) {
      expect(wordByHanzi.has(word) && word.includes(char), word).toBe(true)
      const { strokes } = JSON.parse(readFileSync(`node_modules/hanzi-writer-data/${char}.json`, 'utf8'))
      const [from, to] = range.split('-').map(Number)
      expect(from <= to && to < strokes.length && to - from + 1 < strokes.length, word).toBe(true)
    }
  })
})
