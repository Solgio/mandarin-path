import { describe, expect, it } from 'vitest'
import { chapters } from '../content'
import { DAY, emptyProgress, parseProgress, record, recordStep, type Progress } from './memory'
import { mergeProgress } from './merge'
import { answersThisWeek, levelProgress, midnight, reviewsAhead, wordsPerWeek } from './overview'

/** A Wednesday, at noon. */
const now = new Date(2026, 11, 30, 12).getTime()
const answer = (p: Progress, key: string, at: number, ok = true) => record(p, { key, ok, tag: 'meaning', given: '', expected: '' }, at)
const [a, b] = chapters[0].words.map((w) => w.h)

describe('progress page', () => {
  it('counts a word in the week it was first practised', () => {
    let p = answer(emptyProgress(), `w|${a}|read`, now - 9 * DAY)
    p = answer(p, `w|${a}|read`, now)
    p = answer(p, `w|${a}|listen`, now)
    p = answer(p, `w|${b}|read`, new Date(2026, 11, 28, 0, 1).getTime())
    const weeks = wordsPerWeek(p, now)
    expect(weeks.map((w) => w.count)).toEqual([0, 0, 0, 0, 0, 0, 1, 1])
    expect(new Date(weeks[7].from).getDay()).toBe(1)
  })

  it('keeps the first date across devices, and reads progress saved without it', () => {
    const old = answer(emptyProgress(), `w|${a}|read`, now - 9 * DAY)
    const fresh = answer(emptyProgress(), `w|${a}|read`, now)
    for (const p of [mergeProgress(old, fresh), mergeProgress(fresh, old)]) {
      expect(p.items[`w|${a}|read`]).toMatchObject({ first: now - 9 * DAY, at: now })
    }
    const { first: _, ...item } = old.items[`w|${a}|read`]
    const saved = parseProgress(JSON.stringify({ ...old, items: { [`w|${a}|read`]: item } }))!
    expect(wordsPerWeek(saved, now)[6].count).toBe(1)
    expect(mergeProgress(saved, saved).items[`w|${a}|read`]).toEqual(item)
  })

  it('puts overdue reviews on today and ignores exercises that do not exist', () => {
    let p = answer(emptyProgress(), `w|${a}|read`, now - 5 * DAY)
    p = answer(p, `w|${b}|read`, now)
    p = answer(p, 'w|nothing|read', now)
    const days = reviewsAhead({ progress: p, audio: true, random: Math.random }, now)
    expect(days.map((d) => d.count)).toEqual([1, 1, 0, 0, 0, 0, 0])
    expect(days[1].from).toBe(midnight(now, 1))
  })

  it('counts answers since Monday', () => {
    const p = [0, 1, 2, 3].reduce((q, n) => answer(q, `w|${a}|read`, now - n * DAY), emptyProgress())
    expect(answersThisWeek(p, now)).toBe(3)
  })

  it('sums up each level', () => {
    const p = recordStep(emptyProgress(), chapters[0].id, 'checkpoint', 1)
    const [one, two] = levelProgress(p)
    expect(one).toMatchObject({ number: 1, passed: 1, chapters: 14, learned: chapters[0].words.length, known: 0 })
    expect(two).toMatchObject({ number: 2, passed: 0, learned: 0 })
  })
})
