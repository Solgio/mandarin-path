import { useState } from 'react'
import { Icon } from './icons'
import { useAudio, Zh } from './parts'
import { SHAPE_NAMES, TIPS, TonePlot, useToneRecorder, type Tone } from './TonePlot'

const SETS: [string, string][][] = [
  [['妈', 'mā'], ['麻', 'má'], ['马', 'mǎ'], ['骂', 'mà']],
  [['衣', 'yī'], ['姨', 'yí'], ['椅', 'yǐ'], ['意', 'yì']],
  [['汤', 'tāng'], ['糖', 'táng'], ['躺', 'tǎng'], ['烫', 'tàng']],
]

export function ToneLab() {
  const audio = useAudio()
  const { state, curve, error, heard, record, clear } = useToneRecorder()
  const [set, setSet] = useState(0)
  const [tone, setTone] = useState<Tone>(1)
  const [hanzi, pinyin] = SETS[set][tone - 1]

  function choose(nextSet: number, nextTone: Tone) {
    setSet(nextSet)
    setTone(nextTone)
    clear()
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

      <TonePlot tone={tone} curve={curve} />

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
