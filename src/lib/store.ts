import { useSyncExternalStore } from 'react'
import { emptyProgress, parseProgress, type Progress } from '../engine/memory'

const KEY = 'mandarin-path'
const listeners = new Set<() => void>()

function load(): Progress {
  const text = localStorage.getItem(KEY)
  if (!text) return emptyProgress()
  const saved = parseProgress(text)
  // Keep a copy of anything unreadable, rather than overwriting it with an empty course.
  if (!saved) localStorage.setItem(`${KEY}-unreadable`, text)
  return saved ?? emptyProgress()
}

let state = load()

export const getProgress = () => state

export function update(change: (p: Progress) => Progress) {
  state = change(state)
  localStorage.setItem(KEY, JSON.stringify(state))
  for (const notify of listeners) notify()
}

// Another tab saved: follow it, so the two do not overwrite each other.
addEventListener('storage', (e) => {
  if (e.key !== KEY) return
  state = load()
  for (const notify of listeners) notify()
})

export function subscribe(notify: () => void) {
  listeners.add(notify)
  return () => void listeners.delete(notify)
}

export const useProgress = () => useSyncExternalStore(subscribe, getProgress)
