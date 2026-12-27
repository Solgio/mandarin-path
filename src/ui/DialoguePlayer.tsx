import { useState } from 'react'
import { joined, sentencePinyin, type Dialogue } from '../content'
import { Icon } from './icons'
import { Pinyin, useAudio, Zh } from './parts'

/** The conversation, spoken. The text appears on request, and after answering. */
export function DialoguePlayer({ dialogue, reveal }: { dialogue: Dialogue; reveal: boolean }) {
  const audio = useAudio()
  const [open, setOpen] = useState(false)
  const everything = dialogue.lines.map((l) => joined(l.t)).join('\n')
  const show = open || reveal || !audio.on
  return (
    <div className="dialogue">
      {audio.on && (
        <div className="listen">
          <button type="button" className="listen-main" aria-label="Play" onClick={() => audio.play(everything)}><Icon name="speaker" size={36} /></button>
          <button type="button" className="button quiet" onClick={() => audio.playSlow(everything)}>Slowly</button>
          {!show && <button type="button" className="link" onClick={() => setOpen(true)}>Show the text</button>}
        </div>
      )}
      {show && (
        <ul className="plain">
          {dialogue.lines.map((l, i) => (
            <li key={i}>
              <span className="muted small">{l.who}</span> <Zh>{joined(l.t)}</Zh>
              {reveal && <div className="small"><Pinyin p={sentencePinyin(l.t)} /> <span className="muted">{l.en}</span></div>}
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
