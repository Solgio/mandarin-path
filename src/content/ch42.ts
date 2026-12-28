import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch42: Chapter = {
  id: 'c42',
  level: 3,
  title: 'Holidays and visitors',
  zh: '过节',
  goal: 'Celebrate, invite people and be a good guest.',
  sounds: {
    title: 'uo and ou',
    body: [
      '**uo** opens from “oo” to “o”: 多 duō.',
      '**ou** closes from “o” to “oo”: 兜 dōu.',
      'They are mirror images, so listen to where the sound ends.',
    ],
    groups: soundGroups(`
多 duō, 兜 dōu
缩 suō, 搜 sōu
桌 zhuō, 粥 zhōu
落 luò, 陋 lòu
做 zuò, 奏 zòu`),
  },
  words: words(`
节日 | jiérì | festival, holiday
过节 | guòjié | to celebrate a festival
节 | jié | festival; (measure word for lessons)
新年 | xīnnián | New Year
礼物 | lǐwù | present
晚会 | wǎnhuì | evening party
表演 | biǎoyǎn | to perform; performance
节目 | jiémù | programme, act
见面 | jiànmiàn | to meet up
欢迎 | huānyíng | to welcome; welcome
开心 | kāixīn | cheerful, happy
客人 | kèrén | guest
做客 | zuòkè | to be a guest
周末 | zhōumò | weekend
工作日 | gōngzuòrì | working day
休假 | xiūjià | to be on leave
生活 | shēnghuó | life; to live
习惯 | xíguàn | habit; to be used to
文化 | wénhuà | culture
感到 | gǎndào | to feel (an emotion)`),
  grammar: [
    {
      title: 'Meeting someone: 跟 … 见面',
      pattern: 'A + 跟 + B + 见面',
      body: [
        '**见面** cannot take a person after it. The person goes first, with 跟: 我**跟**朋友**见面**.',
        'It comes apart: 见**过两次**面, “have met twice”.',
        'If you want the person after the verb, use 见 alone: 见朋友.',
      ],
      examples: sentences(`
我 周末 跟 同学 见面。 | I am meeting a classmate at the weekend.
我们 见 过 一 次 面。 | We have met once.`),
      checks: [
        { id: 'n42-1', kind: 'judge', q: 'Which sentence is correct?', en: 'I am meeting him tomorrow.', options: ['我明天跟他见面。', '我明天见面他。', '我见面他明天。'], why: '见面 takes no object, so use 跟.' },
        { id: 'n42-2', kind: 'gap', q: '我想 ___ 老朋友见面。', en: 'I would like to meet an old friend.', options: ['跟', '把', '向'], why: '跟 … 见面.' },
      ],
    },
    {
      title: 'Used to it: 习惯',
      pattern: '习惯 + noun or verb · 对 … 不习惯',
      body: [
        'As a verb, **习惯** is “to be used to”: 我**习惯**早起床.',
        'As a noun, it is “habit”: 一个好**习惯**.',
        '习惯了 says that you have got used to something.',
      ],
      examples: sentences(`
我 已经 习惯 了 这里 的 生活。 | I have already got used to life here.
早 睡 是 一 个 好 习惯。 | Going to bed early is a good habit.`),
      checks: [
        { id: 'n42-3', kind: 'gap', q: '我 ___ 用筷子吃饭了。', en: 'I have got used to eating with chopsticks.', options: ['习惯', '欢迎', '见面'], why: '习惯 is “to be used to”.' },
        { id: 'n42-4', kind: 'judge', q: 'What does 生活习惯 mean?', en: '生活习惯', options: ['daily habits', 'to live well', 'a new life'], why: '习惯 is a noun here.' },
      ],
    },
    {
      title: 'The many faces of 节',
      pattern: '节日 · 过节 · 一节课 · 节目',
      body: [
        '**节** is a “joint”, and from that a special point in the year: a **festival**, 新年是一个大**节日**.',
        'It also counts lessons: 今天有三**节**课.',
        '节目 is one act of a show, or a television programme.',
      ],
      examples: sentences(`
我 上午 有 两 节 课。 | I have two lessons in the morning.
今天 是 什么 节？ | What festival is it today?`),
      checks: [
        { id: 'n42-5', kind: 'gap', q: '下午我有一 ___ 汉语课。', en: 'I have one Chinese lesson in the afternoon.', options: ['节', '件', '条'], why: '节 counts lessons.' },
        { id: 'n42-6', kind: 'judge', q: 'What do you watch on television?', en: 'on television', options: ['节目', '节日', '过节'], why: '节目 is a programme.' },
      ],
    },
  ],
  sentences: sentences(`
新年 快乐！ | Happy New Year!
这 是 送 给 你 的 礼物。 | This is a present for you.
你们 怎么 过节？ | How do you celebrate the festival?
晚会 的 节目 很 好看。 | The acts at the party are good to watch.
她 在 晚会 上 表演 了 一 个 节目。 | She performed an act at the party.
欢迎 来 我 家 做客！ | You are welcome to visit us at home!
家 里 来 客人 了。 | We have guests at home.
工作日 我 很 忙， 周末 休息。 | I am busy on working days and rest at weekends.
他 下 个 月 休假。 | He is on leave next month.
收到 礼物 我 很 开心。 | I was happy to receive a present.
听见 这 件 事， 我 感到 很 高兴。 | Hearing about this, I feel happy.
春天 有 一 个 重要 的 节日。 | There is an important festival in spring.
我 想 学习 中国 文化。 | I would like to learn about Chinese culture.
周末 我们 在 哪儿 见面？ | Where shall we meet at the weekend?`),
  dialogue: {
    title: 'New Year at Li Ming’s',
    lines: [
      { who: 'Li Ming', t: '安娜， 新年 你 想 来 我 家 做客 吗？', en: 'Anna, would you like to come to our home at New Year?' },
      { who: 'Anna', t: '太 好 了！ 要 带 什么 礼物？', en: 'Great! What present should I bring?' },
      { who: 'Li Ming', t: '不用 带 礼物， 你 来 我们 就 很 开心。', en: 'You need not bring one, we are happy if you come.' },
      { who: 'Anna', t: '你们 晚上 做 什么？', en: 'What do you do in the evening?' },
      { who: 'Li Ming', t: '先 吃 晚饭， 然后 一起 看 电视 节目。', en: 'First we have dinner, then we watch television together.' },
      { who: 'Anna', t: '我 很 想 看 看 你们 怎么 过节。', en: 'I would really like to see how you celebrate.' },
    ],
    questions: [
      { q: 'What does Li Ming say about presents?', options: ['She need not bring one', 'She should bring fruit', 'His mother likes flowers'] },
      { q: 'What do they do after dinner?', options: ['Watch television', 'Go to a party', 'Visit friends'] },
    ],
  },
}
