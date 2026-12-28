import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch49: Chapter = {
  id: 'c49',
  level: 3,
  title: 'The last stretch',
  zh: '最后一课',
  goal: 'Look back, talk about daily routines and finish HSK 3.',
  sounds: {
    title: 'Three neighbours: j, zh, z',
    body: [
      'These three rows differ only in where the tongue is: flat for **j q x**, curled back for **zh ch sh**, behind the teeth for **z c s**.',
      'Say each row three times, slowly.',
      'If you can hear all three, you have mastered the hardest sounds of Chinese.',
    ],
    groups: soundGroups(`
基 jī, 织 zhī, 姿 zī
骑 qí, 池 chí, 词 cí
希 xī, 失 shī, 丝 sī
寄 jì, 质 zhì, 自 zì`),
  },
  words: words(`
洗澡 | xǐzǎo | to have a bath or shower
耳机 | ěrjī | headphones
一块儿 | yíkuàir | together (spoken)
分开 | fēnkāi | to separate, apart
干 | gàn | to do (spoken)
起 | qǐ | to rise, to get up
常见 | cháng jiàn | commonly seen
常用 | cháng yòng | commonly used
最好 | zuìhǎo | had better; best
大概 | dàgài | probably, roughly
半天 | bàntiān | half a day; a long time
好多 | hǎoduō | a lot of (spoken)
受 | shòu | to receive, to suffer
受到 | shòudào | to be given, to meet with
封 | fēng | (measure word for letters)
信 | xìn | letter; to believe
室 | shì | room (in compounds)
地点 | dìdiǎn | place, venue
结束 | jiéshù | to end
最后 | zuìhòu | last; finally`),
  grammar: [
    {
      title: 'Good advice: 最好',
      pattern: 'person + 最好 + verb',
      body: [
        '**最好** before a verb is “had better”: 你**最好**早点儿睡.',
        'Before 的 and a noun it is still “best”: 最好的朋友.',
        '“Had better not” is 最好**别** or 最好**不要**.',
      ],
      examples: sentences(`
你 最好 先 问 老师。 | You had better ask the teacher first.
她 是 我 最好 的 朋友。 | She is my best friend.`),
      checks: [
        { id: 'w49-1', kind: 'gap', q: '外面很冷，你 ___ 穿大衣。', en: 'It is cold outside, you had better wear a coat.', options: ['最好', '最后', '最近'], why: '最后 is “last” and 最近 “recently”.' },
        { id: 'w49-2', kind: 'judge', q: 'Which sentence is correct?', en: 'You had better not go.', options: ['你最好别去。', '你别最好去。', '你不最好去。'], why: '别 comes after 最好.' },
      ],
    },
    {
      title: 'Together and apart: 一块儿 and 分开',
      pattern: '一块儿 + verb · 分开 + verb',
      body: [
        '**一块儿** is the spoken twin of 一起.',
        '**分开** is the opposite, “separately”: 我们**分开**走.',
      ],
      examples: sentences(`
咱们 一块儿 去 吧。 | Let's go together.
请 把 衣服 分开 洗。 | Please wash the clothes separately.`),
      checks: [
        { id: 'w49-3', kind: 'gap', q: '我跟同事 ___ 吃午饭。', en: 'I have lunch together with my colleagues.', options: ['一块儿', '一般', '一共'], why: '一块儿 means the same as 一起.' },
        { id: 'w49-4', kind: 'judge', q: 'What does 分开放 mean?', en: '分开放', options: ['put (them) in separate places', 'put (them) together', 'open (them)'], why: '分开 is “apart”.' },
      ],
    },
    {
      title: 'What are you doing? 干, 做 and 办',
      pattern: '干 = spoken · 做 = general · 办 = formalities',
      body: [
        '**干** (gàn) is the relaxed word: 你在**干**什么？',
        '**做** is general and also “to make”: 做饭, 做作业. **办** is for things to be settled: 办卡, 办护照.',
      ],
      examples: sentences(`
你 在 干 什么？ | What are you doing?`),
      checks: [
        { id: 'w49-5', kind: 'gap', q: '我去银行 ___ 一张卡。', en: 'I am going to the bank to get a card.', options: ['办', '干', '起'], why: 'Official things are 办.' },
        { id: 'w49-6', kind: 'judge', q: 'What does a friend ask with 你干什么呢？', en: '你干什么呢？', options: ['What are you up to?', 'What is your job?', 'Is it clean?'], why: '干什么 is an informal “what are you doing”.' },
      ],
    },
    {
      title: 'From start to end: 开始, 最后, 结束',
      pattern: '开始 → 后来 → 最后 → 结束',
      body: [
        '**最后** is “finally, in the end” or “last”: 最后一天, “the last day”.',
        '**结束** is the verb “to end”: 比赛**结束**了. 完 only follows another verb: 看完.',
      ],
      examples: sentences(`
会议 五 点 结束。 | The meeting ends at five.
最后， 我们 都 同意 了。 | In the end we all agreed.`),
      checks: [
        { id: 'w49-7', kind: 'gap', q: '电影几点 ___ ？', en: 'What time does the film end?', options: ['结束', '最后', '完成'], why: '结束 is the verb for an event that ends.' },
        { id: 'w49-8', kind: 'judge', q: 'What is 最后一课?', en: '最后一课', options: ['the last lesson', 'the best lesson', 'after the lesson'], why: '最后 is “last”.' },
      ],
    },
  ],
  sentences: sentences(`
我 早上 洗澡， 他 晚上 洗澡。 | I shower in the morning, he showers in the evening.
我 的 耳机 坏 了， 听 不 见。 | My headphones are broken, I cannot hear anything.
这 是 常用 的 词。 | This is a commonly used word.
这 种 鸟 在 南方 很 常见。 | This kind of bird is common in the south.
他 大概 三 十 岁。 | He is about thirty.
我 找 了 半天 也 没 找 到。 | I searched for a long time and did not find it.
桌子 上 有 好多 书。 | There are a lot of books on the table.
她 受到 了 大家 的 欢迎。 | She was welcomed by everybody.
我 给 奶奶 写 了 一 封 信。 | I wrote grandma a letter.
见面 的 地点 在 哪儿？ | Where is the meeting place?
这 是 最后 一 节 课。 | This is the last lesson.
他 每 天 早 睡 早 起。 | He goes to bed early and gets up early every day.
考试 结束 以后 我们 去 旅游。 | After the exam is over we will go travelling.
会议 室 在 二 楼。 | The meeting room is on the second floor.
运动 太 少， 健康 会 受 影响。 | With too little exercise, your health will suffer.`),
  dialogue: {
    title: 'The last lesson',
    lines: [
      { who: 'Teacher', t: '这 是 咱们 的 最后 一 节 课。 大家 感到 怎么样？', en: 'This is our last lesson. How does everybody feel?' },
      { who: 'Anna', t: '我 很 开心， 可是 也 有点儿 难过。', en: 'I am happy, but also a bit sad.' },
      { who: 'Li Ming', t: '我们 学 了 好多 常用 的 词。', en: 'We have learned a lot of common words.' },
      { who: 'Teacher', t: '对。 以后 最好 每 天 复习 一会儿。', en: 'Right. From now on you had better revise a little every day.' },
      { who: 'Anna', t: '老师， 课 结束 以后 我们 一块儿 吃 饭， 行 吗？', en: 'Shall we eat together after the lesson?' },
      { who: 'Teacher', t: '当然！ 今天 我 请客。', en: 'Of course! It is on me today.' },
    ],
    questions: [
      { q: 'What does the teacher advise?', options: ['Revise a little every day', 'Read the newspaper', 'Take an exam'] },
      { q: 'What do they do after the lesson?', options: ['Eat together', 'Go home', 'Watch a film'] },
    ],
  },
}
