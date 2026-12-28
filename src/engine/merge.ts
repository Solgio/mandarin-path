import { DAY, MAX_MISTAKES, RETRY_DELAY, type Item, type Mistake, type Progress } from './memory'

/** When an item was last answered. Progress saved before sync existed has no time, but its due date tells. */
const answeredAt = (item: Item) => item.at ?? item.due - (item.ivl > 0 ? item.ivl * DAY : RETRY_DELAY)

type Counts = Record<string, number>

/**
 * Adds what this device counted since `base` to the other side's count.
 * The result is never lower than either side, so an overwritten sync repairs itself.
 */
function mergeCounts(mine: Counts, theirs: Counts, base: Counts = {}, known: boolean): Counts {
  const merged = { ...theirs }
  for (const [key, count] of Object.entries(mine)) {
    const fresh = known ? Math.max(0, count - (base[key] ?? 0)) : 0
    merged[key] = Math.max(count, (theirs[key] ?? 0) + fresh)
  }
  return merged
}

const union = (a: object, b: object) => [...new Set([...Object.keys(a), ...Object.keys(b)])]

/**
 * Combines the progress of two devices.
 * `base` is what this device last saw on the other side; without it, equal days are not added up,
 * because both may come from the same backup. Settings stay with the device.
 */
export function mergeProgress(mine: Progress, theirs: Progress, base?: Progress): Progress {
  const items = { ...theirs.items }
  for (const [key, item] of Object.entries(mine.items)) {
    const other = items[key]
    const newer = !other || answeredAt(item) >= answeredAt(other) ? item : other
    const firsts = [item.first, other?.first].filter((t) => t !== undefined)
    items[key] = firsts.length ? { ...newer, first: Math.min(...firsts) } : newer
  }

  const mistakes = new Map<string, Mistake>()
  for (const m of [...theirs.mistakes, ...mine.mistakes]) mistakes.set(`${m.at} ${m.key}`, m)

  const steps: Progress['steps'] = {}
  for (const chapter of union(mine.steps, theirs.steps)) {
    const [a, b] = [mine.steps[chapter] ?? {}, theirs.steps[chapter] ?? {}]
    steps[chapter] = { ...b }
    for (const step of Object.keys(a) as (keyof typeof a)[]) steps[chapter][step] = Math.max(a[step] ?? 0, b[step] ?? 0)
  }

  const confusions: Progress['confusions'] = {}
  for (const word of union(mine.confusions, theirs.confusions)) {
    confusions[word] = mergeCounts(mine.confusions[word] ?? {}, theirs.confusions[word] ?? {}, base?.confusions[word], !!base)
  }

  const reports = { ...theirs.reports }
  for (const [key, report] of Object.entries(mine.reports)) {
    if (!reports[key] || report.at >= reports[key].at) reports[key] = report
  }

  return {
    ...theirs,
    ...mine,
    items,
    mistakes: [...mistakes.values()].sort((a, b) => a.at - b.at).slice(-MAX_MISTAKES),
    steps,
    confusions,
    reports,
    days: mergeCounts(mine.days, theirs.days, base?.days, !!base),
  }
}

/** Compares the synced part of two progress files, whatever the order of their keys. */
export function sameProgress(a: Progress, b: Progress) {
  const same = (x: unknown, y: unknown): boolean => {
    if (Object.is(x, y)) return true
    if (typeof x !== 'object' || typeof y !== 'object' || !x || !y) return false
    const [kx, ky] = [Object.keys(x), Object.keys(y)]
    return kx.length === ky.length
      && kx.every((k) => k in y && same((x as Record<string, unknown>)[k], (y as Record<string, unknown>)[k]))
  }
  return same({ ...a, settings: 0 }, { ...b, settings: 0 })
}
