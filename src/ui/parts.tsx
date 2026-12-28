import type { ReactNode } from 'react'
import { joined, sentencePinyin, type Sentence } from '../content'
import { reportKey, toggleReport, type Report } from '../engine/memory'
import { audioOn, speak, useHasVoice } from '../lib/speech'
import { update, useProgress } from '../lib/store'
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

/** Marks a text as wrong or odd, to check it later. All marks are listed on the Mistakes page. */
export function ReportButton({ report, label = false }: { report: Omit<Report, 'at' | 'open'>; label?: boolean }) {
  const marked = !!useProgress().reports[reportKey(report)]?.open
  const toggle = () => update((p) => toggleReport(p, report, Date.now()))
  if (label) {
    return (
      <button type="button" className="report" aria-pressed={marked} onClick={toggle}>
        <Icon name="flag" size={16} />{marked ? 'Marked as wrong. Undo' : 'This looks wrong'}
      </button>
    )
  }
  return (
    <button type="button" className="icon-button report-icon" aria-pressed={marked} title={marked ? 'Marked as wrong' : 'This looks wrong'} aria-label={`This looks wrong: ${report.zh}`} onClick={toggle}>
      <Icon name="flag" size={16} />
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
    <ReportButton report={{ zh: joined(s), p: sentencePinyin(s.t), en: s.en, about: 'Example sentence' }} />
  </li>
)

export const go = (path: string) => { location.hash = path }
