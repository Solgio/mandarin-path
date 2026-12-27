import { PUNCTUATION } from '../content'
import readings from '../content/readings.json'
import { normalizePinyin, stripTones, syllables } from './pinyin'

/** Every pinyin reading of a character, e.g. 好 → hǎo, hào. */
const readingsOf = new Map<string, string[]>()
for (const [p, chars] of Object.entries(readings)) {
  for (const c of chars) readingsOf.set(c, [...(readingsOf.get(c) ?? []), p])
}

const DIGITS = '零一二三四五六七八九'
function numberToHanzi(n: number) {
  if (n > 99) return [...String(n)].map((d) => DIGITS[Number(d)]).join('')
  const tens = Math.floor(n / 10)
  return (tens > 1 ? DIGITS[tens] : '') + (tens ? '十' : '') + (n % 10 || !tens ? DIGITS[n % 10] : '')
}

/** Speech recognition likes to write 3:30 or 20岁. Turn that back into the words that were said. */
export const spellOut = (text: string) =>
  text
    .replace(/(\d{1,2}):(\d{2})/g, (_, h: string, m: string) =>
      `${numberToHanzi(Number(h))}点${m === '00' ? '' : m === '30' ? '半' : `${numberToHanzi(Number(m))}分`}`)
    .replace(/\d+/g, (d) => numberToHanzi(Number(d)))
    .replace(PUNCTUATION, '')

/** good: right. tone: right sound with another tone. bad: another sound, or missing. */
export type Verdict = 'good' | 'tone' | 'bad'
export interface SpokenSyllable { h: string; p: string; verdict: Verdict }
export interface Assessment { syllables: SpokenSyllable[]; score: number; heard: string }

export const SPEAK_PASS = 0.8
const POINTS: Record<Verdict, number> = { good: 1, tone: 0.5, bad: 0 }

/**
 * 儿 usually only colours the syllable before it, and recognition often leaves it out.
 * In 女儿 and 儿子 it is a syllable of its own.
 */
const chars = (text: string) => [...text.replace(PUNCTUATION, '').replace(/(?<=.)(?<!女)儿(?!子)/g, '')]

function compare(h: string, p: string, got: string): Verdict {
  if (h === got || (h === '两' && got === '二')) return 'good'
  // Homophones are fine: the recogniser guesses characters, but we only judge the sound.
  const heard = readingsOf.get(got) ?? []
  const want = normalizePinyin(p)
  if (heard.includes(want)) return 'good'
  return heard.some((r) => stripTones(r) === stripTones(want)) ? 'tone' : 'bad'
}

function assessOne(text: string, pinyin: string, heard: string): Assessment {
  const want = chars(text).map((h, i) => ({ h, p: syllables(pinyin)[i]?.text.trim() ?? '' }))
  const got = chars(spellOut(heard))
  // Best alignment of the two, so one missing syllable does not spoil the rest.
  const best = Array.from({ length: want.length + 1 }, () => new Array<number>(got.length + 1).fill(0))
  const at = (i: number, j: number) => compare(want[i].h, want[i].p, got[j])
  for (let i = want.length - 1; i >= 0; i--) {
    for (let j = got.length - 1; j >= 0; j--) {
      best[i][j] = Math.max(best[i + 1][j], best[i][j + 1], best[i + 1][j + 1] + POINTS[at(i, j)])
    }
  }
  const result: SpokenSyllable[] = want.map((w) => ({ ...w, verdict: 'bad' }))
  let i = 0
  let j = 0
  while (i < want.length && j < got.length) {
    const verdict = at(i, j)
    if (verdict !== 'bad' && best[i][j] === best[i + 1][j + 1] + POINTS[verdict]) {
      result[i].verdict = verdict
      i++
      j++
    } else if (best[i][j] === best[i + 1][j]) i++
    else j++
  }
  const extra = Math.max(0, got.length - want.length)
  return { syllables: result, heard, score: want.length ? best[0][0] / (want.length + extra * 0.5) : 0 }
}

/** Judges speech from what was recognised, using the closest of the recogniser's guesses. */
export const assessSpeech = (text: string, pinyin: string, guesses: string[]): Assessment =>
  guesses.map((g) => assessOne(text, pinyin, g)).reduce((a, b) => (b.score > a.score ? b : a))
