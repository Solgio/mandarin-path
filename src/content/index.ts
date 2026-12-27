import { ch1 } from './ch1'
import { ch2 } from './ch2'
import { ch3 } from './ch3'
import { ch4 } from './ch4'
import { ch5 } from './ch5'
import { ch6 } from './ch6'
import hsk1 from './hsk1-list.json'
import type { Chapter, Sentence, Word } from './types'

export type * from './types'

/** To add a chapter, write its file and append it here. Nothing else needs to change. */
export const chapters: Chapter[] = [ch1, ch2, ch3, ch4, ch5, ch6]

export const allWords: Word[] = chapters.flatMap((c) => c.words)
export const wordByHanzi = new Map(allWords.map((w) => [w.h, w]))
export const chapterIndex = (id: string) => chapters.findIndex((c) => c.id === id)

export const hsk1List: Record<string, string[]> = hsk1
export const hsk1Total = Object.keys(hsk1List).length

export const PUNCTUATION = /[\s，。！？、,.!?;:；：“”"'’…]/g

/** "我 很 忙。" → ["我", "很", "忙"] */
export const tokens = (t: string) =>
  t.split(' ').map((w) => w.replace(PUNCTUATION, '')).filter(Boolean)

/** "我 很 忙。" → "我很忙。" */
export const joined = (s: Sentence | string) =>
  (typeof s === 'string' ? s : s.t).replaceAll(' ', '')

/** Pinyin is always derived from the word list, so it cannot drift from it. */
export const sentencePinyin = (t: string) =>
  tokens(t).map((w) => wordByHanzi.get(w)?.p ?? w).join(' ')
