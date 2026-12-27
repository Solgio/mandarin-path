import { ch1 } from './ch1'
import { ch2 } from './ch2'
import { ch3 } from './ch3'
import { ch4 } from './ch4'
import { ch5 } from './ch5'
import { ch6 } from './ch6'
import { ch7 } from './ch7'
import { ch8 } from './ch8'
import { ch9 } from './ch9'
import { ch10 } from './ch10'
import { ch11 } from './ch11'
import { ch12 } from './ch12'
import { ch13 } from './ch13'
import { ch14 } from './ch14'
import { ch15 } from './ch15'
import { ch16 } from './ch16'
import { ch17 } from './ch17'
import { ch18 } from './ch18'
import { ch19 } from './ch19'
import { ch20 } from './ch20'
import { ch21 } from './ch21'
import { ch22 } from './ch22'
import { ch23 } from './ch23'
import { ch24 } from './ch24'
import { ch25 } from './ch25'
import { ch26 } from './ch26'
import { ch27 } from './ch27'
import { ch28 } from './ch28'
import { ch29 } from './ch29'
import { ch30 } from './ch30'
import { ch31 } from './ch31'
import { ch32 } from './ch32'
import { ch33 } from './ch33'
import { ch34 } from './ch34'
import { ch35 } from './ch35'
import { ch36 } from './ch36'
import { ch37 } from './ch37'
import { ch38 } from './ch38'
import { ch39 } from './ch39'
import { ch40 } from './ch40'
import { ch41 } from './ch41'
import { ch42 } from './ch42'
import { ch43 } from './ch43'
import { ch44 } from './ch44'
import { ch45 } from './ch45'
import { ch46 } from './ch46'
import { ch47 } from './ch47'
import { ch48 } from './ch48'
import { ch49 } from './ch49'
import hsk1 from './hsk1-list.json'
import hsk2 from './hsk2-list.json'
import hsk3 from './hsk3-list.json'
import type { Chapter, Sentence, Word } from './types'

export type * from './types'

/**
 * The course, in the order it is studied. To add a chapter, write its file and put it here.
 * File numbers are permanent ids, because saved progress refers to them; they are not the order.
 */
export const chapters: Chapter[] = [
  ch1, ch2, ch3, ch4, ch5, ch6, ch13, ch14, ch15, ch16, ch17, ch18, ch19, ch20,
  ch7, ch8, ch9, ch10, ch11, ch12, ch21, ch22, ch23, ch24, ch25,
  ch26, ch27, ch28, ch29, ch30, ch31, ch32, ch33, ch34, ch35, ch36, ch37,
  ch38, ch39, ch40, ch41, ch42, ch43, ch44, ch45, ch46, ch47, ch48, ch49,
]

export const allWords: Word[] = chapters.flatMap((c) => c.words)
export const wordByHanzi = new Map(allWords.map((w) => [w.h, w]))
export const chapterIndex = (id: string) => chapters.findIndex((c) => c.id === id)

export interface Level {
  number: number
  name: string
  /** The official word list: word → accepted pinyin. */
  list: Record<string, string[]>
}

export const levels: Level[] = [
  { number: 1, name: 'First conversations', list: hsk1 },
  { number: 2, name: 'Everyday life', list: hsk2 },
  { number: 3, name: 'Out and about', list: hsk3 },
]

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
