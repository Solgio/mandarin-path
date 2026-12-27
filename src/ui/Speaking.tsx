import { useEffect, useRef, useState } from 'react'
import type { Exercise } from '../engine/exercises'
import type { Outcome } from '../engine/memory'
import { assessSpeech, SPEAK_PASS, type Assessment } from '../engine/speaking'
import { canRecognize, recognize, stopSpeaking } from '../lib/speech'
import { Icon } from './icons'
import { Pinyin, PlayButton, Zh } from './parts'
import { SHAPE_NAMES, TIPS, TonePlot, useToneRecorder } from './TonePlot'

type Of<K extends Exercise['kind']> = Extract<Exercise, { kind: K }>
interface Props<K extends Exercise['kind']> {
  ex: Of<K>
  onDone: (outcomes: Outcome[]) => void
  onSkip: () => void
}

const Skip = ({ onSkip }: { onSkip: () => void }) =>
  <button type="button" className="link skip" onClick={onSkip}>Skip, I can’t speak now</button>

const VERDICTS = { good: 'right', tone: 'check the tone', bad: 'not heard' }

/** Words and sentences: compares what the speech service understood, syllable by syllable. */
export function Speak({ ex, onDone, onSkip }: Props<'speak'>) {
  const [result, setResult] = useState<Assessment | null>(null)
  const [error, setError] = useState('')
  const [listening, setListening] = useState(false)
  const cancel = useRef<() => void>(undefined)
  useEffect(() => () => cancel.current?.(), [])
  const p = ex.reveal.p ?? ''
  const passed = result !== null && result.score >= SPEAK_PASS
  const selfRate = !canRecognize || error !== ''

  async function listen() {
    stopSpeaking()
    setResult(null)
    setError('')
    setListening(true)
    try {
      const session = recognize()
      cancel.current = session.cancel
      setResult(assessSpeech(ex.say, p, await session.result))
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Recording failed. Try again.')
    } finally {
      setListening(false)
    }
  }
  const finish = (ok: boolean) =>
    onDone([{
      key: ex.key, ok, expected: ex.say, given: result?.heard ?? '',
      tag: !ok && result && !result.syllables.some((s) => s.verdict === 'bad') ? 'tone' : 'speaking',
    }])

  return (
    <>
      <p className="speak-pinyin"><Pinyin p={p} /> <PlayButton text={ex.say} /></p>

      {canRecognize && !passed && (
        <button type="button" className="mic" disabled={listening} onClick={() => void listen()}>
          <Icon name="speaking" size={32} />
          <span>{listening ? 'Listening, speak now' : result ? 'Try again' : 'Tap and speak'}</span>
        </button>
      )}

      <div role="status" className="speak-result">
        {error && <p className="notice">{error}</p>}
        {result && (
          <>
            <ul className="syllables">
              {result.syllables.map((s, i) => (
                <li key={i} className={s.verdict}>
                  <Zh>{s.h}</Zh><span>{s.p}</span><span className="small">{VERDICTS[s.verdict]}</span>
                </li>
              ))}
            </ul>
            <p className={`result ${passed ? 'good' : 'bad'}`}>
              {Math.round(result.score * 100)}% understood. {passed ? 'Well said.' : 'Listen again, then repeat the marked syllables.'}
            </p>
            <p className="muted small">The recogniser heard: <Zh>{result.heard}</Zh></p>
          </>
        )}
      </div>

      {passed && <button type="button" className="button" autoFocus onClick={() => finish(true)}>Next</button>}
      {result && !passed && <button type="button" className="button quiet" onClick={() => finish(false)}>Move on, practise it later</button>}
      {selfRate && !result && (
        <>
          <p>{canRecognize ? 'You can also judge yourself:' : 'This browser cannot check speech (Chrome can). Say it aloud and judge yourself:'} how close was it to the model?</p>
          <div className="row">
            <button type="button" className="button" onClick={() => finish(true)}>Close enough</button>
            <button type="button" className="button quiet" onClick={() => finish(false)}>Needs more practice</button>
          </div>
        </>
      )}
      {!passed && <Skip onSkip={onSkip} />}
      {canRecognize && <p className="muted small">Your browser’s speech service processes this recording, usually online.</p>}
    </>
  )
}

/** One syllable: checks the tone from the pitch of the voice, on the device. */
export function SayTone({ ex, onDone, onSkip }: Props<'tone'>) {
  const { state, curve, error, heard, record } = useToneRecorder()
  const passed = heard === ex.tone
  const finish = (ok: boolean) =>
    onDone([{ key: ex.key, ok, tag: 'tone', expected: `tone ${ex.tone}`, given: heard ? `tone ${heard}` : '' }])
  return (
    <>
      <p className="speak-pinyin"><Pinyin p={ex.reveal.p ?? ''} /> <PlayButton text={ex.say} /></p>
      <TonePlot tone={ex.tone} curve={curve} />
      {!passed && (
        <button type="button" className="mic" disabled={state !== 'idle'} onClick={() => void record()}>
          <Icon name="speaking" size={32} />
          <span>{state === 'recording' ? 'Listening, speak now' : state === 'starting' ? 'Starting microphone' : heard ? 'Try again' : 'Tap and speak'}</span>
        </button>
      )}
      <div role="status">
        {error && <p className="notice">{error}</p>}
        {passed && <p className="result good">That looks like tone {ex.tone}: {SHAPE_NAMES[ex.tone]}.</p>}
        {heard && !passed && <p className="result bad">That looks more like tone {heard} ({SHAPE_NAMES[heard]}). {TIPS[ex.tone]}</p>}
        {!heard && !error && <p>{TIPS[ex.tone]}</p>}
      </div>
      {passed && <button type="button" className="button" autoFocus onClick={() => finish(true)}>Next</button>}
      {heard && !passed && <button type="button" className="button quiet" onClick={() => finish(false)}>Move on, practise it later</button>}
      {!passed && <Skip onSkip={onSkip} />}
    </>
  )
}
