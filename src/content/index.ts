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
import { ch50 } from './ch50'
import { ch51 } from './ch51'
import { ch52 } from './ch52'
import { ch53 } from './ch53'
import { ch54 } from './ch54'
import { ch55 } from './ch55'
import { ch56 } from './ch56'
import { ch57 } from './ch57'
import { ch58 } from './ch58'
import { ch59 } from './ch59'
import { ch60 } from './ch60'
import { ch61 } from './ch61'
import { ch62 } from './ch62'
import { ch63 } from './ch63'
import { ch64 } from './ch64'
import { ch65 } from './ch65'
import { ch66 } from './ch66'
import { ch67 } from './ch67'
import { ch68 } from './ch68'
import { ch69 } from './ch69'
import { ch70 } from './ch70'
import { ch71 } from './ch71'
import { ch72 } from './ch72'
import { ch73 } from './ch73'
import { ch74 } from './ch74'
import { ch75 } from './ch75'
import { ch76 } from './ch76'
import { ch77 } from './ch77'
import { ch78 } from './ch78'
import { ch79 } from './ch79'
import { ch80 } from './ch80'
import { ch81 } from './ch81'
import { ch82 } from './ch82'
import { ch83 } from './ch83'
import { ch84 } from './ch84'
import { ch85 } from './ch85'
import { ch86 } from './ch86'
import { ch87 } from './ch87'
import { ch88 } from './ch88'
import hsk1 from './hsk1-list.json'
import hsk2 from './hsk2-list.json'
import hsk3 from './hsk3-list.json'
import hsk4 from './hsk4-list.json'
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
  ch50, ch51, ch52, ch53, ch54, ch55, ch56, ch57, ch58, ch59, ch60, ch61,
  ch62, ch63, ch64, ch65, ch66, ch67, ch68, ch69, ch70, ch71, ch72, ch73,
  ch74, ch75, ch76, ch77, ch78, ch79, ch80, ch81, ch82, ch83, ch84, ch85,
  ch86, ch87, ch88,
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
  { number: 4, name: 'Speaking your mind', list: hsk4 },
]

export const PUNCTUATION = /[\s，。！？、,.!?;:；：“”"'’…]/g

/** "我 很 忙。" → ["我", "很", "忙"] */
export const tokens = (t: string) =>
  t.split(' ').map((w) => w.replace(PUNCTUATION, '')).filter(Boolean)

/** "我 很 忙。" → "我很忙。" */
export const joined = (s: Sentence | string) =>
  (typeof s === 'string' ? s : s.t).replaceAll(' ', '')

/**
 * Words that sound different in some sentences, where they are another word: the pattern is matched from the word on.
 * 过 as a verb of its own is guò, after another verb it is the light guo of the word list. 得 before a verb is děi, “must”.
 */
const OTHER_READINGS = [
  { h: '过', p: 'guò', en: 'to pass, to go through', at: /^过 (马路|安检|了 安检|得)|^过 的$/ },
  { h: '得', p: 'děi', en: 'must, to have to', at: /^得 休息/ },
]

/** Pinyin of each word in a sentence. It is always derived from the word list, so it cannot drift from it. */
export const wordReadings = (t: string) => {
  const words = tokens(t)
  return words.map((w, i) => {
    const other = OTHER_READINGS.find((o) => o.h === w && o.at.test(words.slice(i).join(' ')))
    return other?.p ?? wordByHanzi.get(w)?.p ?? w
  })
}

/** A word as it is used in a sentence with this pinyin. */
export const wordIn = (word: Word, pinyin: string): Word => {
  const other = OTHER_READINGS.find((o) => o.h === word.h && pinyin.split(' ').includes(o.p))
  return other ? { ...word, p: other.p, en: other.en } : word
}

export const sentencePinyin = (t: string) => wordReadings(t).join(' ')
