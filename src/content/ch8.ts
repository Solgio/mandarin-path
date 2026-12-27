import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch8: Chapter = {
  id: 'c8',
  level: 2,
  title: 'How do you feel?',
  zh: '你怎么了',
  goal: 'Explain what hurts, ask for help and give reasons.',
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
晴 | qíng | sunny, clear
阴 | yīn | overcast
外面 | wàimiàn | outside
身体 | shēntǐ | body, health
舒服 | shūfu | comfortable, well
累 | lèi | tired
疼 | téng | to hurt
头 | tóu | head
眼睛 | yǎnjing | eye
药 | yào | medicine
因为 | yīnwèi | because
所以 | suǒyǐ | so, therefore
手 | shǒu | hand
药店 | yàodiàn | pharmacy
洗手间 | xǐshǒujiān | toilet, bathroom
可能 | kěnéng | maybe, possibly
帮 | bāng | to help
帮忙 | bāngmáng | to help`),
  grammar: [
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
    {
      title: 'Helping someone do something',
      pattern: '帮 + person + verb',
      body: [
        '**帮** is followed by the person and then by what you do for them: 帮我买药, “help me buy medicine” or “buy medicine for me”.',
        '**帮忙** already contains its object and takes no person after it: 你可以帮忙吗？',
      ],
      examples: sentences(`
我 帮 你 做饭。 | I will help you cook.
你 能 帮忙 吗？ | Can you help?`),
      checks: [
        { id: 'bang-1', kind: 'judge', q: 'Which sentence is correct?', en: 'Can you help me look for my phone?', options: ['你可以帮我找手机吗？', '你可以帮忙我找手机吗？', '你可以我帮找手机吗？'], why: '帮 takes the person directly. 帮忙 cannot be followed by a person.' },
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
你 觉得 这 个 电影 怎么样？ | What do you think of this film?
你 可以 帮 我 买 药 吗？ | Can you help me buy medicine?
请问， 洗手间 在 哪儿？ | Excuse me, where is the toilet?
明天 可能 下雨。 | It may rain tomorrow. | 明天 可能 会 下雨。`),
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
