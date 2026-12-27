import { useState } from 'react'
import { classifyTone, recordTone, TONE_SHAPES } from '../lib/pitch'
import { Icon } from './icons'
import { useAudio, Zh } from './parts'

type Tone = 1 | 2 | 3 | 4
const SETS: [string, string][][] = [
  [['妈', 'mā'], ['麻', 'má'], ['马', 'mǎ'], ['骂', 'mà']],
  [['衣', 'yī'], ['姨', 'yí'], ['椅', 'yǐ'], ['意', 'yì']],
  [['汤', 'tāng'], ['糖', 'táng'], ['躺', 'tǎng'], ['烫', 'tàng']],
]
const SHAPE_NAMES: Record<Tone, string> = { 1: 'high and flat', 2: 'rising', 3: 'low, with a dip', 4: 'falling' }
const TIPS: Record<Tone, string> = {
  1: 'Start high and hold the note without letting it drop.',
  2: 'Start in the middle and rise, as if asking “what?”.',
  3: 'Go down to the bottom of your voice, then let it lift.',
  4: 'Start high and drop fast, like a firm “no!”.',
}

const line = (curve: number[]) =>
  curve.map((v, i) => `${i ? 'L' : 'M'}${20 + (i / (curve.length - 1)) * 260},${80 - Math.max(-8, Math.min(8, v)) * 8}`).join(' ')

export function ToneLab() {
  const audio = useAudio()
  const [set, setSet] = useState(0)
  const [tone, setTone] = useState<Tone>(1)
  const [state, setState] = useState<'idle' | 'starting' | 'recording'>('idle')
  const [curve, setCurve] = useState<number[] | null>(null)
  const [error, setError] = useState('')
  const [hanzi, pinyin] = SETS[set][tone - 1]
  const heard = curve && classifyTone(curve)

  // The ideal curve is centred like the recorded one, so that only the shape is compared.
  const shape = TONE_SHAPES[tone]
  const middle = tone === 1 ? shape[0] : 0

  function choose(nextSet: number, nextTone: Tone) {
    setSet(nextSet)
    setTone(nextTone)
    setCurve(null)
    setError('')
  }

  async function record() {
    setError('')
    setCurve(null)
    setState('starting')
    try {
      const result = await recordTone(() => setState('recording'))
      if (result) setCurve(result)
      else setError('No clear voice was heard. Move closer and hold the syllable a little longer.')
    } catch {
      setError('The microphone is not available. Allow it for this site, then try again.')
    } finally {
      setState('idle')
    }
  }

  return (
    <>
      <header className="page-head">
        <h1>Tones</h1>
        <p className="muted">Listen, record one syllable, and compare the shape of your voice. The recording stays on this device.</p>
      </header>

      <div className="tone-picker" role="group" aria-label="Tone">
        {([1, 2, 3, 4] as Tone[]).map((t) => (
          <button key={t} type="button" aria-pressed={t === tone} className={`tone-${t}`} onClick={() => choose(set, t)}>
            <span className="pinyin">{SETS[set][t - 1][1]}</span>
            <Zh>{SETS[set][t - 1][0]}</Zh>
            <span className="tone-name">{SHAPE_NAMES[t]}</span>
          </button>
        ))}
      </div>

      <figure className={`tone-plot tone-${tone}`}>
        <svg viewBox="0 0 300 160" role="img" aria-label={`Tone ${tone} is ${SHAPE_NAMES[tone]}${heard ? `. Yours looks ${SHAPE_NAMES[heard]}` : ''}`}>
          <path className="guides" d="M20,16H280M20,80H280M20,144H280" />
          <path className="ideal" d={line(shape.map((v) => v - middle))} />
          {curve && <path className="yours" d={line(curve)} />}
        </svg>
        <figcaption><span className="key-ideal">Target</span><span className="key-yours">You</span></figcaption>
      </figure>

      <div className="row">
        {audio.on && <button type="button" className="button quiet" onClick={() => audio.play(hanzi)}><Icon name="speaker" /> {pinyin}</button>}
        <button type="button" className="button" disabled={state !== 'idle'} onClick={() => void record()}>
          {state === 'recording' ? `Say ${pinyin} now` : state === 'starting' ? 'Starting microphone' : 'Record'}
        </button>
        <button type="button" className="button quiet" onClick={() => choose((set + 1) % SETS.length, tone)}>Another syllable</button>
      </div>

      <div role="status">
        {error && <p className="notice">{error}</p>}
        {heard && (heard === tone
          ? <p className="result good">That looks like tone {tone}: {SHAPE_NAMES[tone]}.</p>
          : <p className="result bad">That looks more like tone {heard} ({SHAPE_NAMES[heard]}). {TIPS[tone]}</p>)}
        {!heard && !error && <p>{TIPS[tone]}</p>}
      </div>
      <p className="muted small">The result is an estimate from pitch alone. Trust your ear and the model voice first.</p>
    </>
  )
}
