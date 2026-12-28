const MARKS: Record<string, string> = { a: 'āáǎà', e: 'ēéěè', i: 'īíǐì', o: 'ōóǒò', u: 'ūúǔù', ü: 'ǖǘǚǜ' }
const TONE_MARKS = /[\u0304\u0301\u030c\u0300]/g

/** Puts a tone mark on the last syllable of a run of letters: ("nihao", 3) → "nihǎo". */
function mark(run: string, tone: number) {
  if (tone < 1 || tone > 4) return run
  const group = run.match(/[aeiouü]+(?=[^aeiouü]*$)/)
  if (!group || group.index === undefined) return run
  const vowels = group[0]
  let at = vowels.search(/[ae]/)
  if (at < 0) at = vowels.indexOf('ou')
  if (at < 0) at = vowels.length - 1
  const i = group.index + at
  return run.slice(0, i) + MARKS[run[i]][tone - 1] + run.slice(i + 1)
}

/** Any accepted spelling → lower case, tone marks, no separators: "Ni3 hao3" → "nǐhǎo". */
export function normalizePinyin(input: string) {
  return input
    .normalize('NFC')
    .toLowerCase()
    .replace(/u:|v/g, 'ü')
    .replace(/([a-zü]+)([0-5])/g, (_, run: string, tone: string) => mark(run, Number(tone)))
    .replace(/[^\p{L}]/gu, '')
}

/** "nǐhǎo" → "nihao". The dots of ü are kept. */
export const stripTones = (input: string) =>
  normalizePinyin(input).normalize('NFD').replace(TONE_MARKS, '').normalize('NFC')

export type PinyinMatch = 'exact' | 'tones' | 'wrong'

/** The spoken tone changes of 不 and 一 are accepted along with the written tones. */
export function comparePinyin(given: string, expected: string, hanzi: string): PinyinMatch {
  const got = normalizePinyin(given)
  const want = normalizePinyin(expected)
  let pattern = want
  if (hanzi.includes('不')) pattern = pattern.replace(/b[ùú]/g, 'b[ùú]')
  if (hanzi.includes('一')) pattern = pattern.replace(/y[īíì]/g, 'y[īíì]')
  if (new RegExp(`^${pattern}$`, 'u').test(got)) return 'exact'
  return stripTones(got) === stripTones(want) ? 'tones' : 'wrong'
}

export interface Syllable {
  text: string
  /** 1 to 4, or 5 for the neutral tone. */
  tone: number
}

/** "xièxie" → xiè (4), xie (5). Spaces stay attached, so the texts join back to the input. */
export function syllables(p: string): Syllable[] {
  const vowel = 'aeiouüāáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ'
  const one = new RegExp(`[^${vowel}]*[${vowel}]+(?:(?:nr|ng|n|r)(?![${vowel}]))?[^\\p{L}]*`, 'giu')
  return (p.match(one) ?? [p]).map((text) => {
    const mark = text.normalize('NFD').match(TONE_MARKS)?.[0]
    return { text, tone: mark ? '\u0304\u0301\u030c\u0300'.indexOf(mark) + 1 : 5 }
  })
}
