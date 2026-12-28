import { describe, expect, it } from 'vitest'
import { mergeProgress, sameProgress } from './merge'
import { DAY, emptyProgress, openReports, record, recordStep, toggleReport, type Progress } from './memory'

const T = new Date(2026, 0, 10, 12).getTime()
const answer = (p: Progress, key: string, ok: boolean, at: number) =>
  record(p, { key, ok, tag: 'meaning', given: 'x', expected: 'y', confusedWith: ok ? undefined : '不' }, at)

describe('merging two devices', () => {
  const base = answer(emptyProgress(), 'w|好|read', true, T)
  const phone = recordStep(answer(answer(base, 'w|好|read', false, T + 1000), 'w|很|read', true, T + 2000), 'c1', 'words', 0.9)
  const laptop = recordStep(answer(answer(base, 'w|忙|read', false, T + 1500), 'w|好|read', true, T + 3000), 'c1', 'words', 0.6)

  it('keeps the newest answer, the best score and every mistake', () => {
    const m = mergeProgress(phone, laptop, base)
    expect(m.items['w|好|read']).toEqual(laptop.items['w|好|read'])
    expect(Object.keys(m.items)).toHaveLength(3)
    expect(m.steps.c1.words).toBe(0.9)
    expect(m.mistakes.map((x) => x.at)).toEqual([T + 1000, T + 1500])
  })

  it('adds up what each device did since the last sync, once', () => {
    const m = mergeProgress(phone, laptop, base)
    expect(Object.values(m.days)).toEqual([5])
    expect(Object.values(mergeProgress(m, m, m).days)).toEqual([5])
    expect(Object.values(mergeProgress(laptop, m, base).days)[0]).toBeGreaterThanOrEqual(5)
    expect(Object.values(mergeProgress(laptop, m, laptop).days)).toEqual([5])
  })

  it('gives both devices the same result', () => {
    const onPhone = mergeProgress(phone, laptop, base)
    expect(sameProgress(onPhone, mergeProgress(laptop, onPhone, laptop))).toBe(true)
  })

  it('does not count a shared backup twice on the first sync', () => {
    expect(mergeProgress(phone, phone).days).toEqual(phone.days)
  })

  it('takes over marked texts, and their removal', () => {
    const text = { zh: '我很忙。', p: 'wǒ hěn máng', en: 'I am busy.', about: '' }
    const marked = toggleReport(base, text, T)
    expect(openReports(mergeProgress(base, marked))).toHaveLength(1)
    const removed = toggleReport(marked, text, T + 1)
    expect(openReports(mergeProgress(marked, removed))).toEqual([])
    expect(openReports(mergeProgress(removed, marked))).toEqual([])
  })

  it('leaves settings alone and does not compare them', () => {
    const quiet = { ...laptop, settings: { audio: 'off' as const, rate: 1, review: 15 } }
    expect(mergeProgress(quiet, phone).settings).toEqual(quiet.settings)
    expect(sameProgress(quiet, laptop)).toBe(true)
    expect(sameProgress(phone, laptop)).toBe(false)
  })

  it('dates items from before sync by their schedule', () => {
    const old = { reps: 2, lapses: 0, ivl: 3, ease: 2.3, due: T + 3 * DAY, debt: 0 }
    const older = { reps: 1, lapses: 0, ivl: 1, ease: 2.3, due: T - DAY, debt: 0 }
    const a = { ...emptyProgress(), items: { k: older } }
    const b = { ...emptyProgress(), items: { k: old } }
    expect(mergeProgress(a, b).items.k).toBe(old)
    expect(mergeProgress(b, a).items.k).toBe(old)
  })
})
