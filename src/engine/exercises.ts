import {
  allWords, chapters, joined, PUNCTUATION, sentencePinyin, tokens, wordByHanzi,
  type Check, type Dialogue, type Sentence, type Sound, type Word,
} from '../content'
import { confusion, type Outcome, type Progress, type Tag } from './memory'
import { comparePinyin, normalizePinyin, stripTones, syllables } from './pinyin'

/*
 * Every exercise is rebuilt from a short key, which is also what the memory stores:
 *   w|忙|read     a word    (read, listen, pinyin, recall, speak, tone)
 *   s|我很忙。|build  a sentence (build, listen, write, speak)
 *   g|hen-1       a grammar check
 *   p|妈          a sound, heard among similar ones
 *   d|c1|0        a dialogue question
 */

export interface Option {
  label: string
  hanzi?: boolean
  right: boolean
  /** The word this option stands for, to remember confusions. */
  word?: string
}

interface Base {
  key: string
  tag: Tag
  instruction: string
  hanzi?: string
  text?: string
  /** Chinese text to speak when the exercise opens. */
  audio?: string
  dialogue?: Dialogue
  /** Shown after answering. */
  reveal: { hanzi?: string; p?: string; en: string }
  why?: string
}

export type Exercise = Base & (
  | { kind: 'intro'; word: Word }
  | { kind: 'choice'; options: Option[] }
  | { kind: 'type'; want: 'pinyin' | 'hanzi' | 'either'; answers: string[]; p: string }
  | { kind: 'order'; tiles: string[]; answers: string[] }
  | { kind: 'match'; pairs: Word[] }
  | { kind: 'speak'; say: string }
  | { kind: 'tone'; say: string; tone: 1 | 2 | 3 | 4 }
)

export interface Context {
  progress: Progress
  audio: boolean
  random: () => number
}

const bare = (s: string) => s.replace(PUNCTUATION, '')

/** Exact synonyms made equal, for translations: 这里 and 这儿, 中文 and 汉语, 星期日 and 星期天. */
const sameMeaning = (s: string) =>
  bare(s).replace(/([这那哪])里/g, '$1儿').replaceAll('中文', '汉语').replaceAll('星期日', '星期天')

export const sentenceKey = (s: Sentence, skill: string) => `s|${joined(s)}|${skill}`

const sentenceIndex = new Map(
  chapters.flatMap((c, chapter) => c.sentences.map((s) => [joined(s), { s, chapter }] as const)))
const checkIndex = new Map<string, Check>(
  chapters.flatMap((c) => c.grammar.flatMap((g) => g.checks.map((k) => [k.id, k] as const))))
const soundIndex = new Map<string, Sound[]>(
  chapters.flatMap((c) => c.sounds.groups.flatMap((g) => g.map((s) => [s.h, g] as const))))
const soundOf = new Map(allWords.map((w) => [w.h, normalizePinyin(w.p)]))
/** Words by the characters they contain. */
const wordsWith = new Map<string, Word[]>()
for (const w of allWords) for (const c of new Set(w.h)) wordsWith.set(c, [...(wordsWith.get(c) ?? []), w])
const wordChapter = new Map(chapters.flatMap((c, i) => c.words.map((w) => [w.h, i] as const)))

export function shuffle<T>(list: readonly T[], random: () => number): T[] {
  const out = [...list]
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

/** Wrong options: past confusions first, then words that look alike or were taught together. */
export function distractors(word: Word, ctx: Context, byEar: boolean, count = 3): Word[] {
  const home = wordChapter.get(word.h) ?? 0
  const sound = soundOf.get(word.h)
  const related = new Set([...word.h].flatMap((c) => wordsWith.get(c) ?? []))
  const pool: { w: Word; score: number }[] = []
  // Words are in the order of the chapters, so the rest of the list is too advanced.
  for (const w of allWords) {
    const chapter = wordChapter.get(w.h) ?? 0
    if (chapter > home) break
    if (w.h === word.h || w.en === word.en || (byEar && soundOf.get(w.h) === sound)) continue
    pool.push({
      w,
      score: confusion(ctx.progress, word.h, w.h) * 10 +
        (related.has(w) ? 2 : 0) +
        (w.h.length === word.h.length ? 1.5 : 0) +
        (chapter === home ? 1 : 0) +
        ctx.random() * 2,
    })
  }
  const out: Word[] = []
  const seen = new Set<string>()
  // Only the first few are needed, so the best is taken each time instead of sorting everything.
  while (out.length < count && pool.length) {
    let best = 0
    for (let i = 1; i < pool.length; i++) if (pool[i].score > pool[best].score) best = i
    const { w } = pool[best]
    pool[best] = pool[pool.length - 1]
    pool.pop()
    // Two wrong options must not look alike either, as 这里 and 这儿 or 他们 and 她们 would.
    if (!seen.has(`en ${w.en}`) && !seen.has(`p ${w.p}`)) out.push(w)
    seen.add(`en ${w.en}`).add(`p ${w.p}`)
  }
  return out
}

/** Whether `makeExercise` would give an exercise. Much cheaper, for going through everything that was ever practised. */
export function canPractise(key: string, audio: boolean): boolean {
  const [type, id, skill] = key.split('|')
  if (type === 'w') {
    const word = wordByHanzi.get(id)
    if (!word) return false
    if (skill === 'listen') return audio && !isParticle(word)
    if (skill === 'speak') return !isParticle(word)
    if (skill === 'tone') return singleTone(word) !== null
    return ['read', 'pinyin', 'recall'].includes(skill)
  }
  if (type === 's') return sentenceIndex.has(id) && (skill === 'listen' ? audio : ['build', 'write', 'speak'].includes(skill))
  if (type === 'g') return checkIndex.has(id)
  if (type === 'p') return audio && soundIndex.has(id)
  if (type === 'd') return !!chapters.find((c) => c.id === id)?.dialogue.questions[Number(skill)]
  return false
}

/** Builds the exercise for a key, harder once the item is known. Null if it cannot be shown. */
export function makeExercise(key: string, ctx: Context): Exercise | null {
  const [type, id, skill] = key.split('|')
  const strong = (ctx.progress.items[key]?.reps ?? 0) >= 2
  const { random } = ctx

  if (type === 'w') {
    const word = wordByHanzi.get(id)
    return word ? wordExercise(word, skill, key, strong, ctx) : null
  }
  if (type === 's') {
    const found = sentenceIndex.get(id)
    return found ? sentenceExercise(found.s, found.chapter, skill, key, strong, ctx) : null
  }
  if (type === 'g') {
    const check = checkIndex.get(id)
    if (!check) return null
    const full = check.kind === 'gap' ? check.q.replace(/\s*___\s*/, check.options[0]) : check.options[0]
    const latin = !/\p{Script=Han}/u.test(full)
    return {
      kind: 'choice', key, tag: 'grammar', instruction: check.kind === 'gap' ? 'Fill the gap' : check.q,
      hanzi: check.kind === 'gap' ? check.q : undefined, text: check.en, why: check.why,
      reveal: latin ? { en: `${full} — ${check.en}` } : { hanzi: full, en: check.en },
      options: shuffle(check.options.map((label, i) => ({ label, hanzi: !latin, right: i === 0 })), random),
    }
  }
  if (type === 'p') {
    const group = soundIndex.get(id)
    const sound = group?.find((s) => s.h === id)
    if (!group || !sound || !ctx.audio) return null
    const sameSound = group.every((s) => stripTones(s.p) === stripTones(sound.p))
    return {
      kind: 'choice', key, tag: sameSound ? 'tone' : 'sound', audio: sound.h,
      instruction: sameSound ? 'Which tone do you hear?' : 'Which sound do you hear?',
      reveal: { hanzi: sound.h, p: sound.p, en: '' },
      options: group.map((s) => ({ label: s.p, right: s === sound })),
    }
  }
  if (type === 'd') {
    const dialogue = chapters.find((c) => c.id === id)?.dialogue
    const question = dialogue?.questions[Number(skill)]
    if (!dialogue || !question) return null
    return {
      kind: 'choice', key, tag: 'listening', dialogue, text: question.q,
      instruction: ctx.audio ? 'Listen to the conversation' : 'Read the conversation',
      reveal: { en: question.options[0] },
      options: shuffle(question.options.map((label, i) => ({ label, right: i === 0 })), random),
    }
  }
  return null
}

/** The tone of a one-syllable word. Null for longer words and the neutral tone. */
export function singleTone(word: Word) {
  const [first, ...rest] = syllables(word.p)
  return rest.length || first.tone === 5 ? null : (first.tone as 1 | 2 | 3 | 4)
}

/** Particles such as 吗 have no tone of their own, and synthetic voices misread them when alone. */
export const isParticle = (word: Word) => singleTone(word) === null && syllables(word.p).length === 1

function wordExercise(word: Word, skill: string, key: string, strong: boolean, ctx: Context): Exercise | null {
  const reveal = { hanzi: word.h, p: word.p, en: word.en }
  const pick = (byEar: boolean, label: (w: Word) => string, hanzi = false): Option[] =>
    shuffle([word, ...distractors(word, ctx, byEar)], ctx.random)
      .map((w) => ({ label: label(w), hanzi, right: w === word, word: w.h }))

  switch (skill) {
    case 'read':
      return {
        kind: 'choice', key, tag: 'meaning', instruction: 'What does this mean?',
        hanzi: word.h, reveal, options: pick(false, (w) => w.en),
      }
    case 'listen':
      if (!ctx.audio || isParticle(word)) return null
      return strong
        ? {
            kind: 'type', key, tag: 'listening', want: 'either', audio: word.h, reveal,
            instruction: 'Type what you hear', answers: [word.h], p: word.p,
          }
        : {
            kind: 'choice', key, tag: 'listening', instruction: 'What do you hear?',
            audio: word.h, reveal, options: pick(true, (w) => w.en),
          }
    case 'pinyin':
      return {
        kind: 'type', key, tag: 'tone', want: 'pinyin', instruction: 'Type the pinyin, with tones',
        hanzi: word.h, text: word.en, reveal, answers: [word.h], p: word.p,
      }
    case 'recall':
      return strong
        ? {
            kind: 'type', key, tag: 'character', want: 'hanzi', instruction: 'Write it in Chinese',
            text: word.en, reveal, answers: allWords.filter((w) => w.en === word.en).map((w) => w.h), p: word.p,
          }
        : {
            kind: 'choice', key, tag: 'character', instruction: 'Pick the Chinese word',
            text: word.en, reveal, options: pick(false, (w) => w.h, true),
          }
    case 'speak':
      if (isParticle(word)) return null
      return { kind: 'speak', key, tag: 'speaking', instruction: 'Say it aloud', hanzi: word.h, text: word.en, say: word.h, reveal }
    case 'tone': {
      const tone = singleTone(word)
      return tone && {
        kind: 'tone', key, tag: 'tone', instruction: 'Say it with the right tone', hanzi: word.h, text: word.en, say: word.h, tone, reveal,
      }
    }
  }
  return null
}

function sentenceExercise(
  s: Sentence, chapter: number, skill: string, key: string, strong: boolean, ctx: Context,
): Exercise | null {
  const text = joined(s)
  const p = sentencePinyin(s.t)
  const reveal = { hanzi: text, p, en: s.en }
  const answers = [text, ...(s.alt ?? []).map(joined)].map(bare)

  switch (skill) {
    case 'build': {
      const own = tokens(s.t)
      const spare = shuffle(chapters[chapter].words, ctx.random)
        .map((w) => w.h)
        .filter((h) => !own.includes(h) && ![...h].some((c) => answers.join('').includes(c)))
        .slice(0, strong ? 3 : 1)
      return {
        kind: 'order', key, tag: 'order', instruction: 'Build the sentence', text: s.en,
        reveal, answers, tiles: shuffle([...own, ...spare], ctx.random),
      }
    }
    case 'listen': {
      if (!ctx.audio) return null
      const base = { key, tag: 'listening' as const, audio: text, reveal }
      if (strong) return { ...base, kind: 'type', want: 'either', instruction: 'Type what you hear', answers: [bare(text)], p }
      const others = shuffle(chapters[chapter].sentences.filter((o) => o.en !== s.en), ctx.random).slice(0, 3)
      return {
        ...base, kind: 'choice', instruction: 'What does the speaker say?',
        options: shuffle([s, ...others].map((o) => ({ label: o.en, right: o === s })), ctx.random),
      }
    }
    case 'write':
      return {
        kind: 'type', key, tag: 'character', want: 'hanzi', instruction: 'Write it in Chinese',
        text: s.en, reveal, answers, p,
      }
    case 'speak':
      return { kind: 'speak', key, tag: 'speaking', instruction: 'Say it aloud', hanzi: text, text: s.en, say: text, reveal }
  }
  return null
}

export function introExercise(word: Word): Exercise {
  return {
    kind: 'intro', key: `w|${word.h}|intro`, tag: 'meaning', instruction: 'New word', word,
    audio: word.h, reveal: { hanzi: word.h, p: word.p, en: word.en },
  }
}

export function matchExercise(pairs: Word[]): Exercise {
  return { kind: 'match', key: 'match', tag: 'meaning', instruction: 'Match the pairs', pairs, reveal: { en: '' } }
}

const sortChars = (s: string) => [...s].sort().join('')

/** Checks a typed, picked or assembled answer and says what kind of mistake it was. */
export function grade(ex: Exercise, answer: string): Outcome {
  const expected = ex.reveal.hanzi ?? ex.reveal.en
  const base = { key: ex.key, tag: ex.tag, given: answer, expected }

  if (ex.kind === 'choice') {
    const right = ex.options.find((o) => o.right)
    const chosen = ex.options.find((o) => o.label === answer)
    return { ...base, expected: right?.label ?? expected, ok: !!chosen?.right, confusedWith: chosen?.right ? undefined : chosen?.word }
  }
  if (ex.kind === 'order') {
    const got = bare(answer)
    if (ex.answers.includes(got)) return { ...base, ok: true }
    const sameWords = ex.answers.some((a) => sortChars(a) === sortChars(got))
    return {
      ...base, ok: false, tag: sameWords ? 'order' : 'grammar',
      note: sameWords ? 'Right words, wrong order.' : undefined,
    }
  }
  if (ex.kind !== 'type') return { ...base, ok: false }

  const hasHanzi = /\p{Script=Han}/u.test(answer)
  if (hasHanzi && ex.want !== 'pinyin') {
    // 他, 她 and 它 sound the same, so any of them is right in a dictation.
    const fold = (s: string) => (ex.want === 'either' ? bare(s).replace(/[她它]/g, '他') : sameMeaning(s))
    const got = bare(answer)
    if (ex.answers.some((a) => fold(a) === fold(got))) return { ...base, ok: true }
    // The same goes for whole words that sound alike, such as 玩 and 完.
    const typed = wordByHanzi.get(got)
    if (ex.want === 'either' && typed && normalizePinyin(typed.p) === normalizePinyin(ex.p)) return { ...base, ok: true }
    if (ex.answers.some((a) => sortChars(a) === sortChars(got))) {
      return { ...base, ok: false, tag: 'order', note: 'Right characters, wrong order.' }
    }
    return { ...base, ok: false, confusedWith: wordByHanzi.has(got) ? got : undefined }
  }
  if (ex.want === 'hanzi') return { ...base, ok: false }

  const match = comparePinyin(answer, ex.p, ex.reveal.hanzi ?? '')
  if (match === 'exact') return { ...base, expected: ex.p, ok: true }
  if (match === 'tones') {
    const shown = normalizePinyin(answer)
    return {
      ...base, expected: ex.p, given: shown, ok: false, tag: 'tone',
      note: shown === stripTones(answer)
        ? 'Right sounds, but the tones are missing. Add 1 to 4 after a syllable, as in ni3.'
        : 'Right sounds, wrong tone.',
    }
  }
  return { ...base, expected: ex.p, given: normalizePinyin(answer), ok: false, tag: ex.want === 'pinyin' ? 'sound' : ex.tag }
}
