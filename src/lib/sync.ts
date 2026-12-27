import { useSyncExternalStore } from 'react'
import { mergeProgress, sameProgress } from '../engine/merge'
import { emptyProgress, parseProgress, type Progress } from '../engine/memory'
import { createGist, findGist, readGist, SyncError, writeGist, type SyncProblem } from './gist'
import { getProgress, subscribe, update } from './store'

/** Kept apart from the progress, so that the token never ends up in a backup or in the gist. */
const KEY = 'mandarin-path-sync'
const BASE = 'mandarin-path-sync-base'
/** Answers are sent together, at most once in this time. Leaving the app sends them at once. */
const DELAY = 30_000

interface Link { token: string; gist: string; last?: number }
export interface SyncStatus { gist?: string; last?: number; busy: boolean; problem?: SyncProblem }

function readLink(): Link | null {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? 'null')
  } catch {
    return null
  }
}

const describe = (rest: Pick<SyncStatus, 'busy' | 'problem'>): SyncStatus => {
  const link = readLink()
  return { gist: link?.gist, last: link?.last, ...rest }
}

let status = describe({ busy: false })
const listeners = new Set<() => void>()
function setStatus(rest: Pick<SyncStatus, 'busy' | 'problem'>) {
  status = describe(rest)
  for (const notify of listeners) notify()
}

/** The gist never holds the settings, which belong to each device. */
const serialize = (p: Progress) => JSON.stringify({ ...p, settings: {} })

const saveBase = (p: Progress) => localStorage.setItem(BASE, serialize(p))

let applying = false
let pending = false
let timer: ReturnType<typeof setTimeout> | undefined

async function exchange({ token, gist }: Link) {
  const theirs = parseProgress(await readGist(token, gist))
  if (!theirs) throw new SyncError('unreadable')
  // Switched off, or linked elsewhere, while waiting.
  if (readLink()?.gist !== gist) return
  const base = parseProgress(localStorage.getItem(BASE) ?? '') ?? undefined
  pending = false
  const merged = mergeProgress(getProgress(), theirs, base)
  if (!sameProgress(merged, getProgress())) {
    applying = true
    update(() => merged)
    applying = false
  }
  // From here on this device contains everything in the gist.
  saveBase(theirs)
  if (sameProgress(merged, theirs)) return
  try {
    await writeGist(token, gist, serialize(merged))
  } catch (e) {
    pending = true
    throw e
  }
  if (readLink()?.gist === gist) saveBase(merged)
}

/** One exchange at a time, also across tabs. */
const alone = <T>(work: () => Promise<T>): Promise<T> =>
  navigator.locks ? navigator.locks.request('mandarin-path-sync', work) as Promise<T> : work()

async function attempt(work: () => Promise<void>) {
  setStatus({ busy: true })
  try {
    await alone(work)
    setStatus({ busy: false })
    return true
  } catch (e) {
    setStatus({ busy: false, problem: e instanceof SyncError ? e.problem : 'offline' })
    return false
  }
}

let running: Promise<boolean> | undefined

export function syncNow(): Promise<boolean> {
  clearTimeout(timer)
  timer = undefined
  if (!readLink()) return Promise.resolve(false)
  running ??= attempt(async () => {
    const link = readLink()
    if (!link) return
    await exchange(link)
    const now = readLink()
    if (now) localStorage.setItem(KEY, JSON.stringify({ ...now, last: Date.now() }))
  }).finally(() => {
    running = undefined
    if (pending) schedule()
  })
  return running
}

function schedule() {
  if (readLink()) timer ??= setTimeout(() => void syncNow(), DELAY)
}

/** Links this device. The first one creates the gist, the others find it. */
export async function connect(token: string): Promise<boolean> {
  const ok = await attempt(async () => {
    const gist = await findGist(token) ?? await createGist(token, serialize(emptyProgress()))
    localStorage.removeItem(BASE)
    localStorage.setItem(KEY, JSON.stringify({ token, gist } satisfies Link))
  })
  return ok && syncNow()
}

/** Forgets the token on this device. The gist and the progress stay. */
export function disconnect() {
  clearTimeout(timer)
  timer = undefined
  pending = false
  localStorage.removeItem(KEY)
  localStorage.removeItem(BASE)
  setStatus({ busy: false })
}

export function startSync() {
  subscribe(() => {
    if (applying) return
    pending = true
    schedule()
  })
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible' || pending) void syncNow()
  })
  addEventListener('online', () => void syncNow())
  addEventListener('storage', (e) => {
    if (e.key === KEY) setStatus({ busy: false })
  })
  void syncNow()
}

export const useSync = () =>
  useSyncExternalStore((notify) => {
    listeners.add(notify)
    return () => listeners.delete(notify)
  }, () => status)
