import { describe, expect, it } from 'vitest'
import { allWords, chapters } from '../content'
import origins from '../content/character-parts.json'
import { buildTracks, type Material } from './listening'

describe('listening without looking', () => {
  it('has something to say for every chapter and kind, without brackets', () => {
    for (const c of chapters) for (const m of ['words', 'sentences', 'dialogues', 'stories'] as Material[]) {
      const tracks = buildTracks([c], m)
      expect(tracks.length, `${c.id} ${m}`).toBeGreaterThan(3)
      for (const t of tracks) {
        expect(t.zh, t.en).toMatch(/\p{Script=Han}/u)
        expect(t.zh).not.toContain(' ')
        expect(t.en.trim(), t.zh).not.toBe('')
        expect(t.en, t.zh).not.toMatch(/[()]/)
      }
    }
    expect(buildTracks(chapters, 'words')).toHaveLength(allWords.length)
  })
})

describe('parts of characters', () => {
  it('explains most characters of the course, and no others', () => {
    const taught = new Set(allWords.flatMap((w) => [...w.h]))
    const explained = Object.entries(origins)
    expect(explained.filter(([c]) => !taught.has(c))).toEqual([])
    expect(explained.length / taught.size).toBeGreaterThan(0.8)
    for (const [c, parts] of explained) expect([1, 4], c).toContain(parts.length)
  })
})
