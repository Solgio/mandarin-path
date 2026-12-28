import { describe, expect, it } from 'vitest'
import { allWords, chapters, levels, sentencePinyin, tokens } from './index'

const flat = (p: string) => p.toLowerCase().replace(/[\s'’]/g, '')

describe('course content', () => {
  it('teaches each word once', () => {
    const seen = allWords.map((w) => w.h)
    expect(seen.filter((h, i) => seen.indexOf(h) !== i)).toEqual([])
  })

  it('uses pinyin that matches the HSK lists, and marks extra words', () => {
    // A level may also teach words that an earlier list has and earlier chapters left out.
    for (const c of chapters) for (const w of c.words) {
      const listed = levels.filter((l) => l.number <= c.level).flatMap((l) => l.list[w.h] ?? [])
      if (w.extra) expect(listed, w.h).toEqual([])
      else expect(listed.map(flat), w.h).toContain(flat(w.p))
    }
  })

  it('reads 过 and 得 as guò and děi only where they stand for those verbs', () => {
    for (const t of ['过 马路 要 小心。', '爷爷 和 奶奶 过 得 很 幸福。', '我 的 童年 是 在 北方 过 的。', '登机 之前 要 过 安检。', '过 了 安检 之后， 他 坐 在 大厅 里。']) {
      expect(sentencePinyin(t).split(' '), t).toContain('guò')
    }
    expect(sentencePinyin('你 感冒 了， 得 休息。')).toContain('děi')
    expect(sentencePinyin('他 跑 得 很 快。')).not.toContain('děi')
    for (const t of ['我 没 坐 过 飞机。', '医生 来 过 了。', '他 就是 我 说 过 的 那个 人。', '这 是 我 住 过 的 城市。']) {
      expect(sentencePinyin(t).split(' '), t).toContain('guo')
    }
  })

  it('covers the whole HSK 1 list within level 1', () => {
    // The official list has 300 words. A shorter copy once hid six missing ones.
    expect(Object.keys(levels[0].list)).toHaveLength(300)
    const taught = new Set(chapters.filter((c) => c.level === 1).flatMap((c) => c.words.map((w) => w.h)))
    expect(Object.keys(levels[0].list).filter((h) => !taught.has(h))).toEqual([])
  })

  it('covers the whole HSK 2 list', () => {
    // The official list has 200 entries for 197 words: 过 and 花 are listed twice, and 点 is also in HSK 1.
    expect(Object.keys(levels[1].list)).toHaveLength(197)
    const taught = new Set(allWords.map((w) => w.h))
    expect(Object.keys(levels[1].list).filter((h) => !taught.has(h))).toEqual([])
  })

  it('covers the whole HSK 3 list', () => {
    // The official list has 500 entries for 499 words: 得 is listed twice.
    // Eight of them, such as 长 and 还, are taught earlier with another reading, and explained again in the grammar.
    expect(Object.keys(levels[2].list)).toHaveLength(499)
    const taught = new Set(allWords.map((w) => w.h))
    expect(Object.keys(levels[2].list).filter((h) => !taught.has(h))).toEqual([])
  })

  it('covers the whole HSK 4 list', () => {
    // The official list has 1,000 entries for 997 words: 重, 空 and 生 are listed twice.
    // Seven of them, such as 干 and 种, are taught earlier, most with another reading.
    expect(Object.keys(levels[3].list)).toHaveLength(997)
    const taught = new Set(allWords.map((w) => w.h))
    expect(Object.keys(levels[3].list).filter((h) => !taught.has(h))).toEqual([])
  })

  it('has unique grammar check ids', () => {
    const ids = chapters.flatMap((c) => c.grammar.flatMap((g) => g.checks.map((k) => k.id)))
    expect(new Set(ids).size).toBe(ids.length)
  })

  it('uses each sound, sentence and level once and in order', () => {
    const sounds = chapters.flatMap((c) => c.sounds.groups.flat().map((s) => s.h))
    const texts = chapters.flatMap((c) => c.sentences.map((s) => s.t))
    for (const list of [sounds, texts]) expect(list.filter((x, i) => list.indexOf(x) !== i)).toEqual([])
    const order = chapters.map((c) => c.level)
    expect(order).toEqual([...order].sort())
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
