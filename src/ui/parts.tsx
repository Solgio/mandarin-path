import type { ReactNode } from 'react'
import { joined, sentencePinyin, type Sentence } from '../content'
import { audioOn, speak, useHasVoice } from '../lib/speech'
import { useProgress } from '../lib/store'
import { syllables } from '../engine/pinyin'
import { Icon } from './icons'

export function useAudio() {
  const { settings } = useProgress()
  const on = audioOn(settings, useHasVoice())
  return {
    on,
    play: (text: string) => { if (on) speak(text, settings.rate) },
    playSlow: (text: string) => { if (on) speak(text, settings.rate * 0.6) },
  }
}

/** **bold** is the only markup used in the course text. */
export const Rich = ({ text }: { text: string }) =>
  <>{text.split('**').map((part, i) => (i % 2 ? <strong key={i}>{part}</strong> : part))}</>

export const Zh = ({ children, className = '' }: { children: ReactNode; className?: string }) =>
  <span lang="zh-CN" className={`zh ${className}`}>{children}</span>

/** Pinyin with each syllable in the colour of its tone. */
export const Pinyin = ({ p, className = '' }: { p: string; className?: string }) => (
  <span className={`pinyin ${className}`}>
    {syllables(p).map((s, i) => <span key={i} className={`t${s.tone}`}>{s.text}</span>)}
  </span>
)

export function PlayButton({ text, label }: { text: string; label?: string }) {
  const audio = useAudio()
  if (!audio.on) return null
  return (
    <button type="button" className="icon-button" aria-label={label ?? `Listen: ${text}`} onClick={() => audio.play(text)}>
      <Icon name="speaker" />
    </button>
  )
}

/** Characters on practice-paper squares. */
export const Grid = ({ hanzi }: { hanzi: string }) => (
  <div className="grid-row" lang="zh-CN">
    {[...hanzi].map((c, i) => <span key={i} className="cell zh">{c}</span>)}
  </div>
)

export const Example = ({ s }: { s: Sentence }) => (
  <li className="example">
    <PlayButton text={joined(s)} />
    <div>
      <Zh className="example-zh">{joined(s)}</Zh>
      <div><Pinyin p={sentencePinyin(s.t)} /></div>
      <div className="muted">{s.en}</div>
    </div>
  </li>
)

export const go = (path: string) => { location.hash = path }
