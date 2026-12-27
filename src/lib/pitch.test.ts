import { describe, expect, it } from 'vitest'
import { classifyTone, contour, detectPitch } from './pitch'

const RATE = 48000

/** A voice-like sound (several harmonics) whose pitch follows a function of time 0..1. */
function voice(hz: (t: number) => number, seconds = 0.5) {
  const out = new Float32Array(RATE * seconds)
  let phase = 0
  for (let i = 0; i < out.length; i++) {
    phase += (2 * Math.PI * hz(i / out.length)) / RATE
    out[i] = 0.2 * Math.sin(phase) + 0.15 * Math.sin(2 * phase) + 0.1 * Math.sin(3 * phase)
  }
  return out
}

function analyse(sound: Float32Array) {
  const pitches: (number | null)[] = []
  for (let i = 0; i + 2048 <= sound.length; i += 960) pitches.push(detectPitch(sound.subarray(i, i + 2048), RATE))
  return contour(pitches)
}

describe('tone detection', () => {
  it.each([90, 130, 220, 350])('measures a steady %s Hz voice', (hz) => {
    const got = detectPitch(voice(() => hz).subarray(0, 2048), RATE)!
    expect(Math.abs(12 * Math.log2(got / hz))).toBeLessThan(0.3)
  })

  it('ignores silence and noise', () => {
    expect(detectPitch(new Float32Array(2048), RATE)).toBeNull()
    let seed = 7
    const noise = Float32Array.from({ length: 2048 }, () => ((seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5) * 0.4)
    expect(detectPitch(noise, RATE)).toBeNull()
  })

  // Low and high voices should give the same result.
  describe.each([110, 210])('for a voice around %s Hz', (base) => {
    it.each([
      [1, () => base * 1.2],
      [2, (t: number) => base * (1 + 0.4 * t)],
      [3, (t: number) => base * (0.75 + 1.2 * (t - 0.5) ** 2)],
      [4, (t: number) => base * (1.4 - 0.7 * t)],
    ] as const)('recognises tone %s', (tone, hz) => {
      expect(classifyTone(analyse(voice(hz))!)).toBe(tone)
    })
  })
})
