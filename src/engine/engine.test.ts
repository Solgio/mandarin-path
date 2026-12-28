import { describe, expect, it } from 'vitest'
import { allWords, chapters, wordByHanzi } from '../content'
import { canPractise, distractors, grade, makeExercise, type Context } from './exercises'
import { applyCandidate, candidates, pending } from './ime'
import { DAY, emptyProgress, openReports, parseProgress, passed, record, recordStep, streak, toggleReport, type Outcome, type Step } from './memory'
import { comparePinyin, normalizePinyin, syllables } from './pinyin'
import { buildRepair, buildReview, buildSkipTest, buildStep, currentLevel, dueKeys, openMistakes, passLevel, requeue, taughtWords, unlocked } from './session'

const NOW = new Date(2026, 0, 15, 12).getTime()
function rng(seed = 1) {
  return () => (seed = (seed * 16807) % 2147483647) / 2147483647
}
const context = (progress = emptyProgress(), audio = true, seed = 1): Context => ({ progress, audio, random: rng(seed) })
const outcome = (key: string, ok: boolean, extra: Partial<Outcome> = {}): Outcome =>
  ({ key, ok, tag: 'meaning', given: '', expected: '', ...extra })

describe('pinyin', () => {
  it.each([
    ['ni3hao3', 'nǐhǎo'], ['Nǐ hǎo', 'nǐhǎo'], ['nv3', 'nǚ'], ['xie4xie', 'xièxie'], ['xie4xie5', 'xièxie'],
    ['shui3', 'shuǐ'], ['duo1shao', 'duōshao'], ['liu4', 'liù'], ['gou3', 'gǒu'], ['peng2you', 'péngyou'],
    ['jian4', 'jiàn'], ['xue2sheng', 'xuésheng'],
  ])('%s → %s', (typed, want) => expect(normalizePinyin(typed)).toBe(want))

  it('accepts every word of the course typed with tone numbers', () => {
    const digits: Record<string, string> = { '\u0304': '1', '\u0301': '2', '\u030c': '3', '\u0300': '4' }
    for (const w of allWords) {
      // Move each mark to the end of its vowel group plus a clear final, as a learner types it.
      const typed = w.p.normalize('NFD')
        .replace(/([\u0304\u0301\u030c\u0300])([aeiou\u0308]*(?:ng(?![aeiou])|n(?![aeiougü])|r(?![aeiou]))?)/g, (_, m, rest) => rest + digits[m])
        .normalize('NFC')
      expect(comparePinyin(typed, w.p, w.h), `${w.h} ${typed}`).toBe('exact')
    }
  })

  it('splits every word into one coloured syllable per character', () => {
    for (const w of allWords) {
      const parts = syllables(w.p)
      expect(parts.map((s) => s.text).join('')).toBe(w.p)
      expect(parts.length, w.p).toBe(w.h.replace(/(?<=.)(?<!女)儿/, '').length)
    }
    expect(syllables('wǒ bù máng').map((s) => s.tone)).toEqual([3, 4, 2])
    expect(syllables('xièxie').map((s) => s.tone)).toEqual([4, 5])
  })

  it('tells wrong tones from wrong sounds, and accepts tone changes of 不', () => {
    expect(comparePinyin('mai4', 'mǎi', '买')).toBe('tones')
    expect(comparePinyin('mai', 'mǎi', '买')).toBe('tones')
    expect(comparePinyin('mei3', 'mǎi', '买')).toBe('wrong')
    expect(comparePinyin('bu2ke4qi', 'bùkèqi', '不客气')).toBe('exact')
  })
})

describe('memory', () => {
  it('spreads reviews out while answers are right', () => {
    let p = emptyProgress()
    let now = NOW
    const gaps: number[] = []
    for (let i = 0; i < 4; i++) {
      p = record(p, outcome('w|忙|read', true), now)
      gaps.push(p.items['w|忙|read'].ivl)
      now = p.items['w|忙|read'].due
    }
    expect(gaps.slice(0, 2)).toEqual([1, 3])
    expect(gaps[2]).toBeGreaterThan(3)
    expect(gaps[3]).toBeGreaterThan(gaps[2])
  })

  it('keeps a mistake open until it is answered correctly twice', () => {
    let p = record(emptyProgress(), outcome('w|忙|read', false), NOW)
    expect(openMistakes(p)).toEqual(['w|忙|read'])
    p = record(p, outcome('w|忙|read', true), NOW + 1)
    expect(openMistakes(p)).toHaveLength(1)
    p = record(p, outcome('w|忙|read', true), NOW + DAY)
    expect(openMistakes(p)).toHaveLength(0)
    expect(p.mistakes).toHaveLength(1)
  })

  it('does not stretch the interval for early practice', () => {
    let p = record(emptyProgress(), outcome('w|忙|read', true), NOW)
    p = record(p, outcome('w|忙|read', true), NOW + 1000)
    expect(p.items['w|忙|read'].ivl).toBe(1)
  })

  it('marks a text as wrong, and takes the mark away again', () => {
    const text = { zh: '我很忙。', p: 'wǒ hěn máng', en: 'I am busy.', about: 'Example sentence' }
    const marked = toggleReport(emptyProgress(), text, NOW)
    expect(openReports(marked)).toEqual([{ ...text, at: NOW, open: true }])
    expect(openReports(toggleReport(marked, text, NOW + 1))).toEqual([])
  })

  it('reads progress saved before reports and review length existed', () => {
    const old: Record<string, unknown> = { ...emptyProgress(), settings: { audio: 'on', rate: 1 } }
    delete old.reports
    const p = parseProgress(JSON.stringify(old))!
    expect(p.reports).toEqual({})
    expect(p.settings).toEqual({ audio: 'on', rate: 1, review: 15 })
  })

  it('counts the streak and rejects foreign files', () => {
    let p = emptyProgress()
    for (const d of [0, 1, 2, 4]) p = record(p, outcome('w|忙|read', true), NOW - d * DAY)
    expect(streak(p, NOW)).toBe(3)
    expect(parseProgress(JSON.stringify(p))).toEqual(p)
    expect(parseProgress('{"a":1}')).toBeNull()
    expect(parseProgress('nope')).toBeNull()
  })
})

describe('exercises', () => {
  it('offers a word that was confused before as a wrong option', () => {
    const word = wordByHanzi.get('水')!
    let p = emptyProgress()
    p = record(p, outcome('w|水|read', false, { confusedWith: '忙' }), NOW)
    for (let seed = 1; seed < 20; seed++) {
      expect(distractors(word, context(p, true, seed), false).map((w) => w.h)).toContain('忙')
    }
  })

  it('never offers a homophone when the question is audio only', () => {
    for (let seed = 1; seed < 40; seed++) {
      const ex = makeExercise('w|他|listen', context(undefined, true, seed))!
      expect(ex.kind === 'choice' && ex.options.map((o) => o.word)).not.toContain('她')
    }
  })

  it('accepts another word with the same meaning', () => {
    const p = emptyProgress()
    p.items['w|这里|recall'] = { reps: 2, lapses: 0, ivl: 3, ease: 2.3, due: 0, debt: 0 }
    expect(grade(makeExercise('w|这里|recall', context(p))!, '这儿').ok).toBe(true)
    const where = makeExercise('s|你家在哪里？|write', context())!
    expect(grade(where, '你家在哪儿').ok).toBe(true)
    expect(grade(where, '你家在这儿').ok).toBe(false)
  })

  it('accepts a word that sounds the same in a dictation', () => {
    const p = emptyProgress()
    p.items['w|玩|listen'] = { reps: 2, lapses: 0, ivl: 3, ease: 2.3, due: 0, debt: 0 }
    const ex = makeExercise('w|玩|listen', context(p))!
    expect(grade(ex, '完').ok).toBe(true)
    expect(grade(ex, '忘').ok).toBe(false)
  })

  it('gets harder once an item is known', () => {
    const p = emptyProgress()
    expect(makeExercise('w|忙|recall', context(p))?.kind).toBe('choice')
    p.items['w|忙|recall'] = { reps: 2, lapses: 0, ivl: 3, ease: 2.3, due: 0, debt: 0 }
    expect(makeExercise('w|忙|recall', context(p))?.kind).toBe('type')
  })

  it('diagnoses typed answers', () => {
    const pinyin = makeExercise('w|忙|pinyin', context())!
    expect(grade(pinyin, 'mang2').ok).toBe(true)
    expect(grade(pinyin, 'mang4')).toMatchObject({ ok: false, tag: 'tone' })
    expect(grade(pinyin, 'meng2')).toMatchObject({ ok: false, tag: 'sound' })
    const write = makeExercise('s|认识你很高兴。|write', context())!
    expect(grade(write, '很高兴认识你').ok).toBe(true)
    expect(grade(write, '你认识很高兴')).toMatchObject({ ok: false, tag: 'order' })
  })

  it.each([1, 2, 3, 4])('accepts its own answer for every exercise of HSK %i', (level) => {
    const own = chapters.filter((c) => c.level === level)
    for (const strong of [false, true]) {
      const p = emptyProgress()
      const keys = [
        ...own.flatMap((c) => c.sentences.flatMap((s) =>
          ['build', 'listen', 'write', 'speak'].map((k) => `s|${s.t.replaceAll(' ', '')}|${k}`))),
        ...own.flatMap((c) => c.words).flatMap((w) => ['read', 'listen', 'pinyin', 'recall'].map((k) => `w|${w.h}|${k}`)),
        ...own.flatMap((c) => c.grammar.flatMap((g) => g.checks.map((k) => `g|${k.id}`))),
        ...own.flatMap((c) => c.sounds.groups.flat().map((s) => `p|${s.h}`)),
        ...own.flatMap((c) => c.dialogue.questions.map((_, i) => `d|${c.id}|${i}`)),
      ]
      for (const key of keys) {
        if (strong) p.items[key] = { reps: 5, lapses: 0, ivl: 9, ease: 2.3, due: 0, debt: 0 }
        const ex = makeExercise(key, context(p))
        if (!ex && /^w\|[吗的呢了得过吧们地着啊子]\|listen$/.test(key)) continue
        expect(ex, key).not.toBeNull()
        if (ex!.kind === 'choice') {
          expect(ex!.options.filter((o) => o.right), key).toHaveLength(1)
          expect(new Set(ex!.options.map((o) => o.label)).size, key).toBe(ex!.options.length)
          expect(grade(ex!, ex!.options.find((o) => o.right)!.label).ok, key).toBe(true)
        }
        if (ex!.kind === 'type') {
          const answers = ex!.want === 'pinyin' ? [ex!.p] : ex!.want === 'hanzi' ? ex!.answers : [ex!.p, ...ex!.answers]
          for (const a of answers) expect(grade(ex!, a).ok, `${key} ${a}`).toBe(true)
        }
        if (ex!.kind === 'order') {
          for (const c of ex!.answers[0]) expect(ex!.tiles.join('')).toContain(c)
          expect(grade(ex!, ex!.answers[0]).ok, key).toBe(true)
        }
      }
    }
  })
})

describe('canPractise', () => {
  it('agrees with makeExercise on every key', () => {
    const keys = [
      ...allWords.flatMap((w) => ['read', 'listen', 'pinyin', 'recall', 'speak', 'tone', 'other'].map((k) => `w|${w.h}|${k}`)),
      ...chapters.flatMap((c) => c.sentences.flatMap((s) => ['build', 'listen', 'write', 'speak', 'other'].map((k) => `s|${s.t.replaceAll(' ', '')}|${k}`))),
      ...chapters.flatMap((c) => c.grammar.flatMap((g) => g.checks.map((k) => `g|${k.id}`))),
      ...chapters.flatMap((c) => c.sounds.groups.flat().map((s) => `p|${s.h}`)),
      ...chapters.flatMap((c) => [0, 1, 2].map((i) => `d|${c.id}|${i}`)),
      'w|旧词|read', 's|旧句子。|build', 'g|none', 'p|无', 'd|c0|0', 'h|你', 'match',
    ]
    for (const audio of [true, false]) {
      const wrong = keys.filter((k) => canPractise(k, audio) !== (makeExercise(k, context(emptyProgress(), audio)) !== null))
      expect(wrong).toEqual([])
    }
  })
})

describe('sessions', () => {
  const steps: Step[] = ['sounds', 'words', 'grammar', 'listening', 'speaking', 'writing', 'checkpoint']

  it('builds every step of every chapter, with and without audio', () => {
    for (const c of chapters) for (const step of steps) for (const audio of [true, false]) {
      const session = buildStep(c, step, context(emptyProgress(), audio))
      expect(session.length, `${c.id} ${step} ${audio}`).toBeGreaterThan(1)
      if (!audio) expect(session.some((e) => e.kind !== 'intro' && e.audio)).toBe(false)
    }
  })

  it('brings old mistakes into the sessions of later chapters, but not into checkpoints', () => {
    const p = record(emptyProgress(), outcome('w|忙|read', false), NOW)
    const keys = (step: Step) => buildStep(chapters[2], step, context(p)).map((e) => e.key)
    expect(keys('grammar')).toContain('w|忙|read')
    expect(keys('checkpoint')).not.toContain('w|忙|read')
    expect(buildRepair(context(p)).map((e) => e.key)).toEqual(['w|忙|read'])
  })

  it('forgets mistakes on exercises that no longer exist', () => {
    const p = record(emptyProgress(), outcome('s|旧句子。|build', false), NOW)
    expect(openMistakes(p)).toEqual([])
  })

  it('moves to the next level when every chapter of a level is passed', () => {
    let p = emptyProgress()
    expect(currentLevel(p)).toBe(1)
    for (const c of chapters.filter((c) => c.level === 1)) p = recordStep(p, c.id, 'checkpoint', 0.9)
    expect(currentLevel(p)).toBe(2)
    expect(unlocked(p, chapters.findIndex((c) => c.level === 2))).toBe(true)
  })

  it('reviews what is due, mistakes first', () => {
    let p = record(emptyProgress(), outcome('w|好|read', true), NOW)
    p = record(p, outcome('w|忙|read', false), NOW)
    expect(dueKeys(context(p), NOW)).toEqual([])
    expect(dueKeys(context(p), NOW + 2 * DAY)).toEqual(['w|忙|read', 'w|好|read'])
    expect(buildReview(context(p), NOW + 2 * DAY)).toHaveLength(2)
  })

  it('repeats a missed exercise later in the session, at most twice', () => {
    const ctx = context()
    let queue = buildStep(chapters[0], 'grammar', ctx)
    const { key } = queue[0]
    const size = queue.length
    queue = requeue(queue, 0, key, ctx)
    expect(queue[4].key).toBe(key)
    queue = requeue(requeue(queue, 4, key, ctx), 8, key, ctx)
    expect(queue).toHaveLength(size + 2)
  })

  it('mixes tones, words and sentences in every speaking step', () => {
    for (const c of chapters) {
      const kinds = buildStep(c, 'speaking', context()).map((e) => e.key.split('|')[0] + e.key.split('|')[2])
      expect(new Set(kinds), c.id).toEqual(new Set(['wtone', 'wspeak', 'sspeak']))
    }
  })

  it('keeps a chapter open once it was started, even if new chapters are added before it', () => {
    const at = chapters.findIndex((c) => c.id === 'c7')
    expect(unlocked(emptyProgress(), at)).toBe(false)
    expect(unlocked(recordStep(emptyProgress(), 'c7', 'words', 1), at)).toBe(true)
  })

  it('never puts two words with the same meaning in one matching exercise', () => {
    for (const c of chapters) for (let seed = 1; seed < 10; seed++) {
      const match = buildStep(c, 'words', context(undefined, true, seed)).find((e) => e.kind === 'match')!
      const meanings = match.kind === 'match' ? match.pairs.map((w) => w.en) : []
      expect(new Set(meanings).size).toBe(meanings.length)
    }
  })

  it('makes reviews as long as the settings say', () => {
    let p = emptyProgress()
    for (const w of allWords.slice(0, 60)) p = record(p, outcome(`w|${w.h}|read`, true), NOW)
    const size = (review: number) => buildReview(context({ ...p, settings: { ...p.settings, review } }), NOW + 2 * DAY).length
    expect([15, 30, 50].map(size)).toEqual([15, 30, 50])
  })

  it('asks about a whole level in a skip test, with and without audio', () => {
    for (const level of [1, 2, 3, 4]) for (const audio of [true, false]) for (const seed of [1, 2, 3]) {
      const test = buildSkipTest(level, context(emptyProgress(), audio, seed))
      expect(test, `HSK ${level} ${audio}`).toHaveLength(30)
      expect(new Set(test.map((e) => e.key)).size).toBe(30)
      if (!audio) expect(test.some((e) => e.audio)).toBe(false)
      const own = chapters.filter((c) => c.level === level)
      const asked = own.filter((c) => test.some((e) => c.words.some((w) => e.key.startsWith(`w|${w.h}|`))))
      expect(asked.length).toBeGreaterThanOrEqual(Math.min(own.length, 14) - 2)
      const known = new Set(taughtWords(emptyProgress(), level).map((w) => w.h))
      expect(own.every((c) => c.words.every((w) => known.has(w.h)))).toBe(true)
    }
  })

  it('counts a skipped level and those before it as passed, and keeps better scores', () => {
    const p = passLevel(recordStep(emptyProgress(), 'c1', 'checkpoint', 1), 2, 0.85)
    expect(chapters.filter((c) => passed(p, c.id)).every((c) => c.level <= 2)).toBe(true)
    expect(currentLevel(p)).toBe(3)
    expect(p.steps.c1.checkpoint).toBe(1)
    expect(p.steps.c2.checkpoint).toBe(0.85)
  })

  it('unlocks the next chapter at 80%', () => {
    expect(unlocked(recordStep(emptyProgress(), 'c1', 'checkpoint', 0.79), 1)).toBe(false)
    expect(unlocked(recordStep(emptyProgress(), 'c1', 'checkpoint', 0.8), 1)).toBe(true)
  })
})

describe('character input', () => {
  it('turns pinyin into characters piece by piece', () => {
    let text = 'wohenmang'
    for (const want of ['我', '很', '忙']) {
      const c = candidates(pending(text), chapters[0].words).find((x) => x.h === want)!
      text = applyCandidate(text, c)
    }
    expect(text).toBe('我很忙')
  })

  it('can produce every word in the course', () => {
    for (const w of allWords) {
      const run = w.p.normalize('NFD').replace(/[\u0304\u0301\u030c\u0300]/g, '').normalize('NFC').toLowerCase()
      expect(candidates(run, allWords).map((c) => c.h), w.h).toContain(w.h)
    }
  })
})
