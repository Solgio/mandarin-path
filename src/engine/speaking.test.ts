import { describe, expect, it } from 'vitest'
import { chapters, joined, sentencePinyin } from '../content'
import { assessSpeech, SPEAK_PASS, spellOut } from './speaking'

const verdicts = (text: string, p: string, ...guesses: string[]) =>
  assessSpeech(text, p, guesses).syllables.map((s) => s.verdict)

describe('speaking check', () => {
  it('gives every course sentence full marks when it is recognised exactly', () => {
    for (const s of chapters.flatMap((c) => c.sentences)) {
      expect(assessSpeech(joined(s), sentencePinyin(s.t), [joined(s)]).score, s.t).toBe(1)
    }
  })

  it('has a reading for every character it has to judge', () => {
    for (const s of chapters.flatMap((c) => c.sentences)) {
      const result = assessSpeech(joined(s), sentencePinyin(s.t), ['嗯'])
      for (const x of result.syllables) expect(x.p, s.t).not.toBe('')
    }
  })

  it('judges the sound, not the character that was guessed', () => {
    expect(verdicts('他是老师', 'tā shì lǎoshī', '她事老师')).toEqual(['good', 'good', 'good', 'good'])
  })

  it('points at the wrong syllable, and tells tone from sound', () => {
    expect(verdicts('我买水', 'wǒ mǎi shuǐ', '我卖水')).toEqual(['good', 'tone', 'good'])
    expect(verdicts('我不忙', 'wǒ bù máng', '我不能')).toEqual(['good', 'good', 'bad'])
    expect(verdicts('我不忙', 'wǒ bù máng', '我忙')).toEqual(['good', 'bad', 'good'])
  })

  it('does not pass a different sentence, and uses the closest guess', () => {
    expect(assessSpeech('我很忙', 'wǒ hěn máng', ['你好吗']).score).toBeLessThan(SPEAK_PASS)
    expect(assessSpeech('我很忙', 'wǒ hěn máng', ['你好吗', '我很忙']).score).toBe(1)
  })

  it('understands numbers and times written as digits', () => {
    expect(spellOut('现在3:30。')).toBe('现在三点半')
    expect(spellOut('10:10')).toBe('十点十分')
    expect(spellOut('我20岁')).toBe('我二十岁')
    expect(verdicts('他两点上班', 'tā liǎng diǎn shàngbān', '他2点上班')).not.toContain('bad')
  })

  it('accepts 哪儿 with or without 儿', () => {
    expect(assessSpeech('你在哪儿', 'nǐ zài nǎr', ['你在哪']).score).toBe(1)
    expect(assessSpeech('你在哪儿', 'nǐ zài nǎr', ['你在哪儿']).score).toBe(1)
  })
})
