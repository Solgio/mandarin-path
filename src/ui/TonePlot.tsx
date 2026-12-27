import { useState } from 'react'
import { classifyTone, recordTone, TONE_SHAPES } from '../lib/pitch'
import { stopSpeaking } from '../lib/speech'

export type Tone = 1 | 2 | 3 | 4
export const SHAPE_NAMES: Record<Tone, string> = { 1: 'high and flat', 2: 'rising', 3: 'low, with a dip', 4: 'falling' }
export const TIPS: Record<Tone, string> = {
  1: 'Start high and hold the note without letting it drop.',
  2: 'Start in the middle and rise, as if asking “what?”.',
  3: 'Go down to the bottom of your voice, then let it lift.',
  4: 'Start high and drop fast, like a firm “no!”.',
}

const line = (curve: number[]) =>
  curve.map((v, i) => `${i ? 'L' : 'M'}${20 + (i / (curve.length - 1)) * 260},${80 - Math.max(-8, Math.min(8, v)) * 8}`).join(' ')

/** Records one syllable and works out which tone it resembles. */
export function useToneRecorder() {
  const [state, setState] = useState<'idle' | 'starting' | 'recording'>('idle')
  const [curve, setCurve] = useState<number[] | null>(null)
  const [error, setError] = useState('')

  function clear() {
    setCurve(null)
    setError('')
  }
  async function record() {
    stopSpeaking()
    clear()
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
  return { state, curve, error, heard: curve && classifyTone(curve), record, clear }
}

export function TonePlot({ tone, curve }: { tone: Tone; curve: number[] | null }) {
  // The target is centred like the recording, so that only the shape is compared.
  const shape = TONE_SHAPES[tone]
  const middle = tone === 1 ? shape[0] : 0
  return (
    <figure className={`tone-plot tone-${tone}`}>
      <svg viewBox="0 0 300 160" role="img" aria-label={`Tone ${tone} is ${SHAPE_NAMES[tone]}`}>
        <path className="guides" d="M20,16H280M20,80H280M20,144H280" />
        <path className="ideal" d={line(shape.map((v) => v - middle))} />
        {curve && <path className="yours" d={line(curve)} />}
      </svg>
      <figcaption><span className="key-ideal">Target</span><span className="key-yours">You</span></figcaption>
    </figure>
  )
}
