const MIN_HZ = 70
const MAX_HZ = 420

/** Pitch of a short piece of sound in Hz, or null for silence and noise (autocorrelation). */
export function detectPitch(samples: Float32Array, sampleRate: number): number | null {
  // Voice pitch is low, so every second or third sample is enough and saves battery.
  const step = Math.max(1, Math.floor(sampleRate / 16000))
  const n = Math.floor(samples.length / step)
  const rate = sampleRate / step
  const x = new Float32Array(n)
  let mean = 0
  for (let i = 0; i < n; i++) mean += x[i] = samples[i * step]
  mean /= n
  let energy = 0
  for (let i = 0; i < n; i++) energy += (x[i] -= mean) ** 2
  if (Math.sqrt(energy / n) < 0.01) return null

  const from = Math.floor(rate / MAX_HZ)
  const to = Math.min(Math.ceil(rate / MIN_HZ), n - 2)
  const corr = new Float32Array(to + 2)
  let best = 0
  for (let lag = from - 1; lag <= to + 1; lag++) {
    let sum = 0, a = 0, b = 0
    for (let i = 0; i + lag < n; i++) {
      sum += x[i] * x[i + lag]
      a += x[i] ** 2
      b += x[i + lag] ** 2
    }
    corr[lag] = sum / Math.sqrt(a * b || 1)
    if (lag >= from && lag <= to) best = Math.max(best, corr[lag])
  }
  if (best < 0.6) return null
  // Multiples of the period match equally well: take the first strong peak.
  for (let lag = from; lag <= to; lag++) {
    if (corr[lag] >= best * 0.9 && corr[lag] >= corr[lag - 1] && corr[lag] >= corr[lag + 1]) {
      const [l, c, r] = [corr[lag - 1], corr[lag], corr[lag + 1]]
      const shift = (l - r) / (2 * (l - 2 * c + r) || 1)
      return rate / (lag + shift)
    }
  }
  return null
}

const median = (list: number[]) => [...list].sort((a, b) => a - b)[Math.floor(list.length / 2)]

/** Pitches over time → smooth curve in semitones around the speaker's own middle, 20 points. */
export function contour(pitches: (number | null)[]): number[] | null {
  const voiced = pitches.filter((p): p is number => p !== null)
  if (voiced.length < 8) return null
  const middle = median(voiced)
  const semis = voiced.map((p) => 12 * Math.log2(p / middle)).filter((s) => Math.abs(s) < 11)
  const smooth = semis.map((_, i) => median(semis.slice(Math.max(0, i - 2), i + 3)))
  // The very start and end of a syllable are unstable.
  const cut = Math.floor(smooth.length * 0.08)
  const core = smooth.slice(cut, smooth.length - cut)
  if (core.length < 6) return null
  return Array.from({ length: 20 }, (_, i) => core[Math.round((i / 19) * (core.length - 1))])
}

/** Which tone a single syllable's curve looks like. An estimate, not a judgement. */
export function classifyTone(curve: number[]): 1 | 2 | 3 | 4 {
  const avg = (from: number, to: number) => curve.slice(from, to).reduce((a, b) => a + b, 0) / (to - from)
  const start = avg(0, 3)
  const end = avg(17, 20)
  const low = Math.min(...curve)
  const at = curve.indexOf(low)
  const dip = Math.min(start, end) - low
  if (dip > 1.2 && at > 3 && at < 16) return 3
  if (end - start > 2) return 2
  if (start - end > 2.5) return 4
  return 1
}

/** Ideal curves in semitones, for drawing. */
export const TONE_SHAPES: Record<1 | 2 | 3 | 4, number[]> = {
  1: [4, 4, 4, 4],
  2: [-1, 0, 2, 5],
  3: [-2, -5, -5, -1],
  4: [5, 3, -1, -5],
}

/** Records one syllable and returns its curve, or null when no voice was heard. */
export async function recordTone(onStart: () => void): Promise<number[] | null> {
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true })
  const audio = new AudioContext()
  try {
    await audio.resume()
    const analyser = audio.createAnalyser()
    analyser.fftSize = 2048
    audio.createMediaStreamSource(stream).connect(analyser)
    const buffer = new Float32Array(analyser.fftSize)
    const pitches: (number | null)[] = []
    onStart()
    const begin = performance.now()
    let silentSince = 0
    await new Promise<void>((resolve) => {
      const timer = setInterval(() => {
        analyser.getFloatTimeDomainData(buffer)
        const pitch = detectPitch(buffer, audio.sampleRate)
        pitches.push(pitch)
        const now = performance.now()
        const voiced = pitches.filter((p) => p !== null).length
        if (pitch !== null) silentSince = now
        const finished = voiced >= 8 && now - silentSince > 350
        if (finished || now - begin > 3500) {
          clearInterval(timer)
          resolve()
        }
      }, 20)
    })
    return contour(pitches)
  } finally {
    for (const track of stream.getTracks()) track.stop()
    void audio.close()
  }
}
