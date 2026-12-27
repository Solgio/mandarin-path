import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch19: Chapter = {
  id: 'c19',
  level: 1,
  title: 'Is it raining?',
  zh: '天气怎么样',
  goal: 'Talk about the weather, resting and seeing the doctor.',
  sounds: {
    title: 'eng and ong',
    body: [
      '**eng** has relaxed lips and a neutral vowel, like “ung” in “hung”: 冷 lěng.',
      '**ong** has rounded lips from the start: 中 zhōng.',
      'Look at the lips in a mirror. They must not round for **eng**.',
    ],
    groups: soundGroups(`
等 děng, 懂 dǒng
冷 lěng, 拢 lǒng
疼 téng, 同 tóng
正 zhèng, 众 zhòng
更 gèng, 共 gòng`),
  },
  words: words(`
天气 | tiānqì | weather
冷 | lěng | cold
热 | rè | hot
雨 | yǔ | rain
下雨 | xiàyǔ | to rain
雪 | xuě | snow
有点儿 | yǒudiǎnr | a bit (too)
病 | bìng | illness
生病 | shēngbìng | to fall ill
看病 | kànbìng | to see a doctor
休息 | xiūxi | to rest
日 | rì | day, date (written)
星期日 | xīngqīrì | Sunday
见 | jiàn | to meet (someone)
看见 | kànjiàn | to see
听 | tīng | to listen
听见 | tīngjiàn | to hear
说话 | shuōhuà | to talk`),
  grammar: [
    {
      title: 'Weather sentences',
      pattern: '(time or place) + 下雨 / 下雪 · 会 + 下雨',
      body: [
        'There is no “it” in weather sentences: 今天下雨 is simply “today falls rain”. Snow works the same way: 下雪.',
        'For something likely in the future, use **会**: 明天会下雨, “it will rain tomorrow”. You already know 会 as “can”.',
      ],
      examples: sentences(`
明天 会 下 雪。 | It will snow tomorrow.
今天 天气 不 好。 | The weather is not good today.`),
      checks: [
        { id: 'xia-1', kind: 'judge', q: 'Which sentence is correct?', en: 'It is raining today.', options: ['今天下雨。', '今天是下雨它。', '它今天雨。'], why: 'No “it” and no 是: 下雨 is the verb.' },
        { id: 'xia-2', kind: 'gap', q: '明天 ___ 下雨吗？', en: 'Will it rain tomorrow?', options: ['会', '见', '很'], why: '会 expresses what is likely to happen.' },
      ],
    },
    {
      title: 'A bit too much: 有点儿',
      pattern: 'subject + 有点儿 + adjective',
      body: [
        '**有点儿** before an adjective means “a bit”, for things you are not happy about: 有点儿冷, 有点儿贵.',
        'Do not use it for praise. For something good, use 很 or 真.',
        'Compare 一点儿, which stands after a verb or before a noun: 吃一点儿, 一点儿水.',
      ],
      examples: sentences(`
今天 有点儿 热。 | It is a bit hot today.
我 有点儿 忙。 | I am a bit busy.`),
      checks: [
        { id: 'youdian-1', kind: 'gap', q: '这件衣服 ___ 贵。', en: 'These clothes are a bit expensive.', options: ['有点儿', '一点儿', '看见'], why: '有点儿 goes before an adjective to express a mild complaint.' },
        { id: 'youdian-2', kind: 'judge', q: 'Which sentence sounds natural?', en: 'The weather is really good.', options: ['天气真好。', '天气有点儿好。', '天气好有点儿。'], why: '有点儿 is for negative things, so praise needs 真 or 很.' },
      ],
    },
    {
      title: 'Looking and seeing',
      pattern: '看 → 看见 · 听 → 听见',
      body: [
        '**看** and **听** are what you do: look, listen. With **见** they become the result: 看见, to see; 听见, to hear.',
        'Use the 见 form when you ask whether something can be perceived: 你能听见吗？',
      ],
      examples: sentences(`
我 能 看见 你。 | I can see you.
他 喜欢 听 我 说话。 | He likes listening to me talk.`),
      checks: [
        { id: 'jian-1', kind: 'gap', q: '你能 ___ 我说话吗？', en: 'Can you hear me talking?', options: ['听见', '听', '看'], why: 'It is about the result, whether the sound reaches you.' },
        { id: 'jian-2', kind: 'gap', q: '我晚上喜欢 ___ 电视。', en: 'I like watching television in the evening.', options: ['看', '看见', '听见'], why: 'Watching is an activity, so plain 看.' },
      ],
    },
    {
      title: 'Spoken and written dates',
      pattern: '号 = 日 · 星期天 = 星期日',
      body: [
        'In speech you say 八月九**号** and 星期**天**. In writing, on signs and on tickets you will see 八月九**日** and 星期**日**. The meaning is the same.',
      ],
      examples: sentences(`
十 月 一 日 | 1 October
星期日 我 休息。 | I rest on Sunday.`),
      checks: [
        { id: 'ri-1', kind: 'judge', q: 'Which one can you see on a ticket for 3 May?', en: '3 May', options: ['五月三日', '三日五月', '五日三月'], why: 'Month before day, with 日 in writing.' },
      ],
    },
  ],
  sentences: sentences(`
今天 天气 很 好。 | The weather is good today.
今天 有点儿 冷。 | It is a bit cold today.
昨天 很 热。 | It was hot yesterday.
明天 会 下雨 吗？ | Will it rain tomorrow?
今天 下 雪。 | It is snowing today.
他 去 医院 看病。 | He is going to the hospital to see a doctor.
你 想 休息 吗？ | Would you like to rest?
我们 星期日 休息。 | We rest on Sunday. | 星期日 我们 休息。
你 能 听见 我 说话 吗？ | Can you hear me talking?
我 能 看见 你 家。 | I can see your home. | 我 能 看见 你 的 家。
上课 的 时候 不要 说话。 | Do not talk during class.
生病 的 时候 要 休息。 | You have to rest when you are ill.
我 喜欢 听 雨。 | I like listening to the rain.
明天 见！ | See you tomorrow!`),
  dialogue: {
    title: 'Bad weather',
    lines: [
      { who: 'Anna', t: '喂， 李明， 你 能 听见 吗？', en: 'Hello, Li Ming, can you hear me?' },
      { who: 'Li Ming', t: '能。 今天 天气 怎么样？', en: 'I can. How is the weather today?' },
      { who: 'Anna', t: '有点儿 冷， 下午 会 下 雪。', en: 'A bit cold, it will snow in the afternoon.' },
      { who: 'Li Ming', t: '我们 在 家 休息 吧。', en: 'Let us rest at home.' },
      { who: 'Anna', t: '好。 星期日 天气 会 很 好， 我们 星期日 见！', en: 'All right. The weather will be good on Sunday, see you on Sunday!' },
    ],
    questions: [
      { q: 'What will the weather be like in the afternoon?', options: ['Snow', 'Rain', 'Hot and sunny'] },
      { q: 'When will they meet?', options: ['On Sunday', 'This afternoon', 'Tomorrow'] },
    ],
  },
}
