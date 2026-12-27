import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch8: Chapter = {
  id: 'c8',
  level: 2,
  title: 'Weather and health',
  zh: '你怎么了',
  goal: 'Describe the weather and explain how you feel, and why.',
  sounds: {
    title: 'ie and üe',
    body: [
      '**ie** is like “ye” in “yes”: 写 xiě.',
      '**üe** begins with the rounded ü and opens to the same “e”: 学 xué, 觉 jué.',
      'After j, q, x and y it is written **ue** without the dots, but still said with ü.',
    ],
    groups: soundGroups(`
写 xiě, 雪 xuě
节 jié, 决 jué
切 qiē, 缺 quē
列 liè, 略 lüè
叶 yè, 月 yuè`),
  },
  words: words(`
天气 | tiānqì | weather
冷 | lěng | cold
热 | rè | hot
晴 | qíng | sunny, clear
阴 | yīn | overcast
下雨 | xiàyǔ | to rain
外面 | wàimiàn | outside
身体 | shēntǐ | body, health
舒服 | shūfu | comfortable, well
累 | lèi | tired
疼 | téng | to hurt
头 | tóu | head
眼睛 | yǎnjing | eye
生病 | shēngbìng | to fall ill
药 | yào | medicine
休息 | xiūxi | to rest
觉得 | juéde | to feel, to think that
真 | zhēn | really
有点儿 | yǒudiǎnr | a bit (too)
怎么样 | zěnmeyàng | how is it?
因为 | yīnwèi | because
所以 | suǒyǐ | so, therefore`),
  grammar: [
    {
      title: 'Opinions and feelings with 觉得',
      pattern: 'subject + 觉得 + statement',
      body: [
        '**觉得** covers both “to feel” and “to think that”. A whole statement follows, with no word for “that”: 我觉得他很忙.',
        'To say you do not think so, negate 觉得: 我**不**觉得冷.',
      ],
      examples: sentences(`
我 觉得 这 个 菜 很 好吃。 | I think this dish is tasty.
我 不 觉得 累。 | I do not feel tired.`),
      checks: [
        { id: 'juede-1', kind: 'judge', q: 'Which sentence is correct?', en: 'I think today is really hot.', options: ['我觉得今天真热。', '今天我热真觉得。', '我今天真热觉得。'], why: '觉得 comes first and the whole statement follows it.' },
        { id: 'juede-2', kind: 'gap', q: '你 ___ 这个电影怎么样？', en: 'What do you think of this film?', options: ['觉得', '所以', '因为'], why: '觉得 asks for an opinion.' },
      ],
    },
    {
      title: 'A bit too much: 有点儿',
      pattern: 'subject + 有点儿 + adjective',
      body: [
        '**有点儿** before an adjective means “a bit”, for things you are not happy about: 有点儿冷, 有点儿贵.',
        'Do not use it for praise. For something good, use 很 or 真.',
      ],
      examples: sentences(`
今天 有点儿 冷。 | It is a bit cold today.
我 有点儿 累。 | I am a bit tired.`),
      checks: [
        { id: 'youdian-1', kind: 'gap', q: '这件衣服 ___ 贵。', en: 'These clothes are a bit expensive.', options: ['有点儿', '怎么样', '所以'], why: '有点儿 goes before an adjective to express a mild complaint.' },
        { id: 'youdian-2', kind: 'judge', q: 'Which sentence sounds natural?', en: 'The weather is really good.', options: ['天气真好。', '天气有点儿好。', '天气好有点儿。'], why: '有点儿 is for negative things, so praise needs 真 or 很.' },
      ],
    },
    {
      title: 'Topic first: 我头疼',
      pattern: 'person + part + description',
      body: [
        'Chinese often names the topic first and then comments on it. 我头疼 is literally “me, head hurts”: “I have a headache”.',
        'In the same way: 他身体很好, “he is in good health”.',
      ],
      examples: sentences(`
我 眼睛 疼。 | My eyes hurt.
妈妈 身体 很 好。 | Mum is in good health.`),
      checks: [
        { id: 'topic-1', kind: 'judge', q: 'Which sentence is correct?', en: 'I have a headache.', options: ['我头疼。', '我有头疼是。', '疼我头。'], why: 'First the person, then the part, then what is the matter. No 有 or 是 is needed.' },
      ],
    },
    {
      title: 'Because and so',
      pattern: '因为 + reason， 所以 + result',
      body: [
        'The reason comes first with **因为**, then the result with **所以**. English uses only one of the two words; Chinese usually keeps both.',
      ],
      examples: sentences(`
因为 他 生病 了， 所以 没 来。 | He did not come because he is ill.`),
      checks: [
        { id: 'yinwei-1', kind: 'gap', q: '因为我很累， ___ 我想休息。', en: 'Because I am tired, I want to rest.', options: ['所以', '因为', '觉得'], why: '所以 introduces the result.' },
        { id: 'yinwei-2', kind: 'judge', q: 'Which sentence is correct?', en: 'Because it rained, I did not go out.', options: ['因为下雨，所以我没出去。', '所以下雨，因为我没出去。', '我没出去所以，因为下雨。'], why: '因为 goes with the reason and 所以 with the result.' },
      ],
    },
  ],
  sentences: sentences(`
今天 天气 怎么样？ | How is the weather today?
今天 很 冷。 | It is cold today.
昨天 下雨 了。 | It rained yesterday.
外面 真 热！ | It is really hot outside!
我 觉得 有点儿 累。 | I feel a bit tired.
我 头 疼。 | I have a headache.
他 身体 很 好。 | He is in good health. | 他 的 身体 很 好。
她 生病 了。 | She is ill.
因为 下雨， 所以 我 没 出去。 | Because it rained, I did not go out. | 因为 下雨 了， 所以 我 没 出去。
我 想 在 家 休息。 | I would like to rest at home.
你 吃 药 了 吗？ | Have you taken your medicine?
明天 不 下雨。 | It is not going to rain tomorrow.
你 觉得 这 个 电影 怎么样？ | What do you think of this film?`),
  dialogue: {
    title: 'Not feeling well',
    lines: [
      { who: 'Anna', t: '你 怎么 了？', en: 'What is the matter?' },
      { who: 'Li Ming', t: '我 不 舒服， 头 很 疼。', en: 'I am not well, my head hurts.' },
      { who: 'Anna', t: '你 去 医院 了 吗？', en: 'Did you go to the hospital?' },
      { who: 'Li Ming', t: '没有。 因为 外面 下雨， 所以 我 没 去。', en: 'No. I did not go because it is raining outside.' },
      { who: 'Anna', t: '你 在 家 休息， 我 给 你 买 药。', en: 'You rest at home, I will buy medicine for you.' },
    ],
    questions: [
      { q: 'What is wrong with Li Ming?', options: ['He has a headache', 'He is cold', 'He is tired of the rain'] },
      { q: 'What will Anna do?', options: ['Buy medicine', 'Take him to the hospital', 'Go home to rest'] },
    ],
  },
}
