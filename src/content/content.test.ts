import { describe, expect, it } from 'vitest'
import { allWords, chapters, hsk1List, tokens } from './index'

const flat = (p: string) => p.toLowerCase().replace(/[\s'’]/g, '')

describe('course content', () => {
  it('teaches each word once', () => {
    const seen = allWords.map((w) => w.h)
    expect(seen.filter((h, i) => seen.indexOf(h) !== i)).toEqual([])
  })

  it('uses pinyin that matches the HSK 1 list, and marks extra words', () => {
    for (const w of allWords) {
      if (w.extra) expect(hsk1List[w.h], w.h).toBeUndefined()
      else expect(hsk1List[w.h]?.map(flat), w.h).toContain(flat(w.p))
    }
  })

  it('has unique grammar check ids', () => {
    const ids = chapters.flatMap((c) => c.grammar.flatMap((g) => g.checks.map((k) => k.id)))
    expect(new Set(ids).size).toBe(ids.length)
  })

  const known = new Set<string>()
  const knownChars = new Set<string>()
  for (const c of chapters) {
    it(`${c.id} only uses words taught so far`, () => {
      for (const w of c.words) {
        known.add(w.h)
        for (const ch of w.h) knownChars.add(ch)
      }
      const all = [
        ...c.sentences,
        ...c.grammar.flatMap((g) => g.examples),
        ...c.dialogue.lines,
      ].flatMap((s) => [s.t, ...(('alt' in s && s.alt) || [])])
      const unknown = all.flatMap(tokens).filter((w) => !known.has(w))
      expect(unknown).toEqual([])

      const checks = c.grammar.flatMap((g) => g.checks).flatMap((k) => [k.q, ...k.options]).join('') + c.zh
      const unknownChars = [...checks].filter((ch) => /\p{Script=Han}/u.test(ch) && !knownChars.has(ch))
      expect(unknownChars).toEqual([])
    })

    it(`${c.id} has distinct answer options`, () => {
      for (const { options } of [...c.grammar.flatMap((g) => g.checks), ...c.dialogue.questions]) {
        expect(options.length).toBeGreaterThan(1)
        expect(new Set(options).size).toBe(options.length)
      }
    })
  }
})
