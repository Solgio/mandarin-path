import { existsSync } from 'node:fs'
import { describe, expect, it } from 'vitest'
import { allWords, chapters } from '../content'
import { buildWriting, buildWritingReview, handState, recordWriting, wordsWritten, writtenWell } from './handwriting'
import { DAY, emptyProgress } from './memory'
import { dueKeys, openMistakes } from './session'

const NOW = new Date(2026, 0, 10, 12).getTime()
const [chapter] = chapters

describe('handwriting', () => {
  it('has stroke data for every character of every word', () => {
    const all = new Set(allWords.flatMap((w) => [...w.h]))
    expect([...all].filter((c) => !existsSync(`node_modules/hanzi-writer-data/${c}.json`))).toEqual([])
  })

  it('starts with missed words, then goes on with new ones', () => {
    let p = recordWriting(emptyProgress(), chapter.words[0], true, NOW)
    p = recordWriting(p, chapter.words[5], false, NOW)
    const session = buildWriting(chapter, p)
    expect(session[0]).toBe(chapter.words[5])
    expect(session.slice(1)).toEqual(chapter.words.slice(1, 7).filter((w) => w !== chapter.words[5]))
    expect(wordsWritten(chapter, p)).toBe(1)
    expect([0, 5, 9].map((i) => handState(p, chapter.words[i]))).toEqual(['known', 'again', 'new'])
  })

  it('brings words back when they are due, without mixing with the other exercises', () => {
    let p = recordWriting(emptyProgress(), chapter.words[0], true, NOW)
    p = recordWriting(p, chapter.words[1], false, NOW)
    expect(buildWritingReview(p, NOW)).toEqual([])
    expect(buildWritingReview(p, NOW + 2 * DAY)).toEqual([chapter.words[1], chapter.words[0]])
    expect(openMistakes(p)).toEqual([])
    expect(dueKeys({ progress: p, audio: true, random: Math.random }, NOW + 2 * DAY)).toEqual([])
    expect(p.mistakes).toEqual([])
    expect(Object.values(p.days)).toEqual([2])
  })

  it('forgives a slip but not a hint', () => {
    expect(writtenWell(3, 1, false)).toBe(true)
    expect(writtenWell(3, 2, false)).toBe(false)
    expect(writtenWell(20, 4, false)).toBe(true)
    expect(writtenWell(20, 0, true)).toBe(false)
  })
})
