import { describe, expect, it } from 'vitest'
import { chapters, tokens } from '.'
import { stories } from './stories'

describe('stories', () => {
  it('has one for every chapter, and none for others', () => {
    expect([...stories.keys()]).toEqual(chapters.map((c) => c.id))
  })

  it('uses only words taught by the end of the chapter', () => {
    const known = new Set<string>()
    const unknown: string[] = []
    for (const c of chapters) {
      for (const w of c.words) known.add(w.h)
      const story = stories.get(c.id)!
      for (const t of [story.zh, ...story.lines.map((l) => l.t)]) {
        unknown.push(...tokens(t).filter((w) => !known.has(w)).map((w) => `${c.id}: ${w}`))
      }
    }
    expect(unknown).toEqual([])
  })

  it('has a translation for every line and clear questions', () => {
    for (const [id, { title, lines, questions }] of stories) {
      expect(title, id).toBeTruthy()
      expect(lines.length, id).toBeGreaterThanOrEqual(6)
      for (const l of lines) {
        expect(l.en, `${id}: ${l.t}`).toMatch(/[a-z]/i)
        expect(l.en, id).not.toMatch(/\p{Script=Han}/u)
      }
      expect(questions.length, id).toBeGreaterThanOrEqual(2)
      for (const q of questions) {
        expect(q.options, q.q).toHaveLength(3)
        expect(new Set(q.options).size, q.q).toBe(3)
      }
    }
  })
})
