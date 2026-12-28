import { describe, expect, it } from 'vitest'
import { chapters, tokens } from '../content'
import { findInCourse, learnedWords, searchWords, wordExamples, wordKnowledge, wordSkills } from './dictionary'
import { DAY, emptyProgress, record, recordStep, type Progress } from './memory'

const everything = chapters.reduce((p, c) => recordStep(p, c.id, 'checkpoint', 1), emptyProgress())
const all = learnedWords(everything)
const find = (q: string) => searchWords(all, q).map((e) => e.word.h)
const answer = (p: Progress, key: string, ok: boolean, now: number) => record(p, { key, ok, tag: 'meaning', given: '', expected: '' }, now)
const entry = (h: string) => all.find((e) => e.word.h === h)!

describe('dictionary', () => {
  it('holds practised words and those of passed chapters, nothing else', () => {
    expect(learnedWords(emptyProgress())).toEqual([])
    const [a, b] = chapters
    const p = answer(recordStep(emptyProgress(), a.id, 'checkpoint', 0.9), `w|${b.words[2].h}|read`, false, 0)
    expect(learnedWords(p).map((e) => e.word)).toEqual([...a.words, b.words[2]])
    expect(learnedWords(recordStep(emptyProgress(), a.id, 'checkpoint', 0.5))).toEqual([])
    expect(all).toHaveLength(chapters.flatMap((c) => c.words).length)
  })

  it.each([1, 2, 3, 4])('finds every word of HSK %i by its characters, pinyin and meaning', (level) => {
    for (const { word } of all.filter((e) => e.chapter.level === level)) {
      expect(find(word.h)[0], word.h).toBe(word.h)
      expect(find(word.p), word.p).toContain(word.h)
      expect(find(word.p.normalize('NFD').replace(/[\u0300\u0301\u0304\u030c]/g, '').normalize('NFC')), word.p).toContain(word.h)
      expect(find(word.en), word.en).toContain(word.h)
    }
  })

  it('takes tones into account only where they are typed', () => {
    expect(find('mai')).toEqual(expect.arrayContaining(['买', '卖']))
    for (const q of ['mǎi', 'mai3']) {
      expect(find(q)).toContain('买')
      expect(find(q)).not.toContain('卖')
    }
    expect(find('ni3 hao')).toContain('你好')
    expect(find('nv')).toContain('女儿')
    expect(find('nu')).toContain('女儿')
  })

  it('puts the word itself first', () => {
    expect(find('he').slice(0, 3)).toEqual(expect.arrayContaining(['喝', '和']))
    expect(find('to drink')[0]).toBe('喝')
    expect(find('drink')[0]).toBe('喝')
    expect(find('我很忙。').sort()).toEqual(['我', '很', '忙'].sort())
    expect(find('zzz')).toEqual([])
    expect(find('。')).toEqual([])
    expect(find('  ')).toHaveLength(all.length)
  })

  it('points to the chapter of a word that is not learned yet', () => {
    expect(findInCourse('喝')?.chapter.words.map((w) => w.h)).toContain('喝')
    expect(findInCourse('zzz')).toBeUndefined()
    expect(findInCourse(' ')).toBeUndefined()
  })

  it('tells how well a word is known', () => {
    const { word } = entry('喝')
    let p = emptyProgress()
    expect(wordKnowledge(p, word)).toBe('new')
    p = answer(p, 'w|喝|read', true, 0)
    expect(wordKnowledge(p, word)).toBe('learning')
    p = answer(answer(p, 'w|喝|read', true, DAY), 'w|喝|read', true, 4 * DAY)
    expect(wordKnowledge(p, word)).toBe('known')
    p = answer(p, 'w|喝|tone', false, 5 * DAY)
    expect(wordKnowledge(p, word)).toBe('again')
    expect(Object.fromEntries(wordSkills(p, word))).toEqual({
      Reading: 'known', Listening: 'new', Pinyin: 'new', Typing: 'new', Speaking: 'again', Handwriting: 'new',
    })
  })

  it('has an example for every word, only from open chapters', () => {
    const without = all.filter((e) => {
      const at = chapters.indexOf(e.chapter)
      const p = chapters.slice(0, at).reduce((q, c) => recordStep(q, c.id, 'checkpoint', 1), emptyProgress())
      const examples = wordExamples(p, e)
      const known = new Set(chapters.slice(0, at + 1).flatMap((c) => c.words.map((w) => w.h)))
      expect(examples.length).toBeLessThanOrEqual(3)
      for (const s of examples) expect(tokens(s.t).filter((t) => !known.has(t)), s.t).toEqual([])
      return !examples.length
    })
    expect(without.map((e) => e.word.h)).toEqual([])
  })
})
