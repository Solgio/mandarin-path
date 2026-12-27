import type { Sentence, Sound, Word } from './types'

const rows = (text: string) =>
  text.trim().split('\n').map((line) => line.split('|').map((cell) => cell.trim()))

/** One word per line: 汉字 | pinyin | English. A leading * marks a word outside the HSK 1 list. */
export const words = (text: string): Word[] =>
  rows(text).map(([h, p, en]) =>
    h.startsWith('*') ? { h: h.slice(1), p, en, extra: true } : { h, p, en })

/** One sentence per line: spaced Chinese | English | other correct versions. */
export const sentences = (text: string): Sentence[] =>
  rows(text).map(([t, en, ...alt]) => (alt.length ? { t, en, alt } : { t, en }))

/** One group per line: 妈 mā, 麻 má */
export const soundGroups = (text: string): Sound[][] =>
  text.trim().split('\n').map((line) =>
    line.split(',').map((pair) => {
      const [h, p] = pair.trim().split(' ')
      return { h, p }
    }))
