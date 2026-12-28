import { useSyncExternalStore } from 'react'
import type { Settings } from '../engine/memory'

const synth: SpeechSynthesis | undefined = globalThis.speechSynthesis
let voice: SpeechSynthesisVoice | undefined
const listeners = new Set<() => void>()

function findVoice() {
  // Android reports "zh_CN", other systems "zh-CN". Cantonese voices are left out.
  const mandarin = (synth?.getVoices() ?? []).filter((v) => /^(zh|cmn)([-_]|$)/i.test(v.lang) && !/HK|yue/i.test(v.lang))
  voice = mandarin.find((v) => /CN|Hans/i.test(v.lang)) ?? mandarin[0]
  for (const notify of listeners) notify()
}
findVoice()
synth?.addEventListener?.('voiceschanged', findVoice)

export const useHasVoice = () =>
  useSyncExternalStore((notify) => {
    listeners.add(notify)
    return () => listeners.delete(notify)
  }, () => voice !== undefined)

export const audioOn = (settings: Settings, hasVoice: boolean) =>
  settings.audio === 'on' || (settings.audio === 'auto' && hasVoice)

export function speak(text: string, rate: number) {
  if (!synth) return
  synth.cancel()
  // Line by line, because some browsers stop in the middle of a long text.
  for (const line of text.split('\n')) {
    const u = new SpeechSynthesisUtterance(line)
    u.lang = 'zh-CN'
    if (voice) u.voice = voice
    u.rate = rate
    synth.speak(u)
  }
}

export const stopSpeaking = () => synth?.cancel()

interface Recognizer {
  lang: string
  maxAlternatives: number
  onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void
  onerror: (e: { error: string }) => void
  onend: () => void
  start(): void
  abort(): void
}
const scope = globalThis as unknown as Record<string, (new () => Recognizer) | undefined>
const Recognition = scope.SpeechRecognition ?? scope.webkitSpeechRecognition

export const canRecognize = Recognition !== undefined

/** Listens once. Resolves with the recogniser's best guesses; rejects with a message to show. */
export function recognize(): { result: Promise<string[]>; cancel: () => void } {
  const r = new Recognition!()
  r.lang = 'zh-CN'
  r.maxAlternatives = 5
  const result = new Promise<string[]>((resolve, reject) => {
    r.onresult = (e) => resolve(Array.from(e.results[0], (guess) => guess.transcript))
    r.onerror = (e) => reject(new Error(
      e.error === 'not-allowed' ? 'Allow the microphone for this site to record.'
        : e.error === 'network' ? 'Speech recognition needs an internet connection.'
          : 'Nothing was recognised. Try again, a little louder.'))
    r.onend = () => reject(new Error('Nothing was recognised. Try again, a little louder.'))
    r.start()
  })
  return { result, cancel: () => r.abort() }
}
