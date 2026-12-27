import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch20: Chapter = {
  id: 'c20',
  level: 1,
  title: 'Going out',
  zh: '去哪里玩',
  goal: 'Plan an outing, say what you are doing right now and whether you have time.',
  sounds: {
    title: 'uan and uang',
    body: [
      'As with -an and -ang, only the ending differs: **uan** closes with the tip of the tongue, **uang** stays open at the back.',
      '晚 wǎn (late) and 网 wǎng (net) are a useful pair to practise.',
    ],
    groups: soundGroups(`
关 guān, 光 guāng
船 chuán, 床 chuáng
万 wàn, 忘 wàng
环 huán, 皇 huáng
晚 wǎn, 网 wǎng`),
  },
  words: words(`
请问 | qǐngwèn | excuse me, may I ask
这边 | zhèbiān | this side, this way
那边 | nàbian | that side, that way
车 | chē | car, vehicle
开 | kāi | to open, to switch on; to drive
开车 | kāichē | to drive a car
火车 | huǒchē | train
到 | dào | to arrive; to
电影院 | diànyǐngyuàn | cinema
玩 | wán | to play, to have fun
好玩儿 | hǎowánr | fun
唱 | chàng | to sing
歌 | gē | song
好听 | hǎotīng | pleasant to listen to
正在 | zhèngzài | in the middle of (doing)
时间 | shíjiān | time
事 | shì | matter, thing to do
没事 | méishì | it's nothing; to be free
去年 | qùnián | last year
明年 | míngnián | next year`),
  grammar: [
    {
      title: 'Happening right now: 正在',
      pattern: 'subject + 正在 + verb (+ 呢)',
      body: [
        '**正在** before the verb means the action is going on at this moment: 她正在唱歌.',
        'You will often hear **呢** at the end as well. It adds nothing you need to translate.',
      ],
      examples: sentences(`
我们 正在 吃 饭 呢。 | We are eating.
老师 正在 打电话。 | The teacher is on the phone.`),
      checks: [
        { id: 'zhengzai-1', kind: 'judge', q: 'Which sentence is correct?', en: 'I am listening to a song right now.', options: ['我正在听歌。', '我听正在歌。', '我听歌正在。'], why: '正在 comes directly before the verb.' },
        { id: 'zhengzai-2', kind: 'gap', q: '他 ___ 开车，不能打电话。', en: 'He is driving, he cannot phone.', options: ['正在', '去年', '好听'], why: 'The action is in progress at this moment.' },
      ],
    },
    {
      title: 'Having time, having something on',
      pattern: '有时间 / 有事 (+ verb)',
      body: [
        '**有时间** means “to have time”. What you have time for simply follows: 我没有时间去玩.',
        '**有事** means you have something to do. It is a polite way to decline without explaining: 对不起，我有事.',
        '**没事** is the opposite: “to have nothing on”. It is also a common reply to 对不起: “it’s nothing, never mind”.',
      ],
      examples: sentences(`
你 有 时间 喝 茶 吗？ | Do you have time to drink tea?`),
      checks: [
        { id: 'shijian-1', kind: 'judge', q: 'Which sentence is correct?', en: 'I have no time to watch television.', options: ['我没有时间看电视。', '我不有时间看电视。', '我看电视没有时间吗。'], why: '有 is negated with 没, and the activity follows 时间.' },
        { id: 'shijian-2', kind: 'gap', q: '对不起，我今天有 ___ 。', en: 'Sorry, I have something to do today.', options: ['事', '歌', '明年'], why: '有事 is the usual polite excuse.' },
        { id: 'shijian-3', kind: 'judge', q: 'Someone says 对不起. What is a natural reply?', en: 'Never mind.', options: ['没事。', '不客气。', '再见。'], why: '不客气 answers 谢谢. For an apology say 没事 or 没关系.' },
      ],
    },
    {
      title: '好 + verb: nice to …',
      pattern: '好 + 吃 / 喝 / 看 / 听 / 玩儿',
      body: [
        '**好** before some verbs makes an adjective: 好吃 “nice to eat”, 好看 “nice to look at”, 好听 “nice to hear”, 好玩儿 “fun”.',
        'Because they are adjectives, they take 很: 这个歌很好听.',
      ],
      examples: sentences(`
那 本 书 很 好看。 | That book is a good read.
中国 茶 很 好 喝。 | Chinese tea is nice to drink.`),
      checks: [
        { id: 'hao-1', kind: 'gap', q: '她唱的歌很 ___ 。', en: 'The songs she sings sound lovely.', options: ['好听', '好吃', '好看'], why: 'You hear a song, so 好听.' },
        { id: 'hao-2', kind: 'judge', q: 'Which one describes a fun place?', en: 'This place is great fun.', options: ['这里很好玩儿。', '这里很好听。', '这里很好喝。'], why: '好玩儿 comes from 玩, to have fun.' },
      ],
    },
    {
      title: 'Years: last, this, next',
      pattern: '去年 · 今年 · 明年',
      body: [
        'These follow the pattern of 昨天, 今天, 明天, except that last year is **去年**, “the year that went”.',
        'Like all time words they stand before the verb.',
      ],
      examples: sentences(`
去年 我 在 中国。 | I was in China last year.`),
      checks: [
        { id: 'nian-1', kind: 'judge', q: 'Which sentence is correct?', en: 'I would like to go to China next year.', options: ['我明年想去中国。', '我想去中国明年。', '我昨年想去中国。'], why: 'Time goes before the verb, and “next year” is 明年.' },
      ],
    },
  ],
  sentences: sentences(`
请问， 电影院 在 哪儿？ | Excuse me, where is the cinema?
火车 几 点 到？ | What time does the train arrive?
我 会 开车。 | I can drive.
我们 开车 去 玩 吧。 | Let us drive somewhere and have fun.
她 正在 唱 歌。 | She is singing right now. | 她 正在 唱 歌 呢。
这 个 歌 很 好听。 | This song is pleasant to listen to.
你 晚上 有 时间 吗？ | Do you have time in the evening? | 晚上 你 有 时间 吗？
对不起， 我 有 事。 | Sorry, I have something to do.
我 明天 没事， 我们 去 玩 吧。 | I am free tomorrow, let us go out and have fun. | 明天 我 没事， 我们 去 玩 吧。
我 明年 想 去 中国。 | I would like to go to China next year. | 明年 我 想 去 中国。
去年 我 在 英国 学习。 | Last year I studied in Britain. | 我 去年 在 英国 学习。
出租车 在 那边。 | The taxi is over there.
请 来 这边。 | Please come this way.
那里 非常 好玩儿！ | It is great fun there!
我 爸爸 的 车 是 新 的。 | My dad's car is new. | 爸爸 的 车 是 新 的。`),
  dialogue: {
    title: 'Plans for the evening',
    lines: [
      { who: 'Li Ming', t: '安娜， 你 正在 做 什么 呢？', en: 'Anna, what are you doing right now?' },
      { who: 'Anna', t: '我 正在 听 歌。', en: 'I am listening to songs.' },
      { who: 'Li Ming', t: '你 晚上 有 时间 吗？ 我们 去 电影院 吧。', en: 'Do you have time this evening? Let us go to the cinema.' },
      { who: 'Anna', t: '对不起， 晚上 我 有 事。 明天 可以 吗？', en: 'Sorry, I have something on this evening. Is tomorrow all right?' },
      { who: 'Li Ming', t: '可以！ 我 开车 去 你 家， 七 点 到。', en: 'It is! I will drive to your home and arrive at seven.' },
      { who: 'Anna', t: '太 好 了， 明天 见！', en: 'Great, see you tomorrow!' },
    ],
    questions: [
      { q: 'Why can Anna not go this evening?', options: ['She has something to do', 'She is ill', 'She has no car'] },
      { q: 'How will they go tomorrow?', options: ['By car', 'By train', 'By taxi'] },
    ],
  },
}
