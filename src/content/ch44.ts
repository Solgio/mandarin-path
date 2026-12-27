import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch44: Chapter = {
  id: 'c44',
  level: 3,
  title: 'How things change',
  zh: '我的变化',
  goal: 'Talk about before and after, and how your life has changed.',
  sounds: {
    title: 'First or second tone?',
    body: [
      'The first tone stays high and flat. The second climbs up to that height.',
      'If the start of the syllable is lower than its end, it is the second.',
      'Hold 呼 like a sung note, and pull 胡 upwards.',
    ],
    groups: soundGroups(`
青 qīng, 情 qíng
呼 hū, 胡 hú
方 fāng, 防 fáng
猪 zhū, 竹 zhú
椒 jiāo, 嚼 jiáo`),
  },
  words: words(`
以前 | yǐqián | before, in the past
以后 | yǐhòu | after, in the future
后来 | hòulái | later on (in the past)
变成 | biànchéng | to turn into
变化 | biànhuà | change (that you notice)
发展 | fāzhǎn | to develop; development
出生 | chūshēng | to be born
前年 | qiánnián | the year before last
后年 | hòunián | the year after next
越 | yuè | the more … (used twice)
好久 | hǎojiǔ | for a long time
久 | jiǔ | long (of time)
不久 | bùjiǔ | soon after, not long
刚 | gāng | just, a moment ago
刚才 | gāngcái | a moment ago, just now
刚刚 | gānggāng | only just
直到 | zhídào | until
结婚 | jiéhūn | to get married
夫妻 | fūqī | married couple
爱人 | àiren | husband or wife`),
  grammar: [
    {
      title: 'More and more: 越来越 and 越 … 越',
      pattern: '越来越 + adjective · 越 A 越 B',
      body: [
        '**越来越** shows a change that goes on: 天气**越来越**冷, “colder and colder”.',
        '**越 … 越** links two things that grow together: **越**学**越**有意思, “the more you learn, the more interesting it gets”.',
        '越 already says “more”, so do not add 很.',
      ],
      examples: sentences(`
你 的 汉语 越 来 越 好 了。 | Your Chinese is getting better and better.
他 越 走 越 快。 | He walks faster and faster.`),
      checks: [
        { id: 'v44-1', kind: 'judge', q: 'Which sentence is correct?', en: 'It is getting hotter and hotter.', options: ['天气越来越热。', '天气越来越很热。', '天气越热来越。'], why: 'No 很 after 越来越.' },
        { id: 'v44-2', kind: 'gap', q: '这本书越看 ___ 有意思。', en: 'The more I read this book, the more interesting it gets.', options: ['越', '更', '很'], why: '越 comes in pairs.' },
      ],
    },
    {
      title: 'Before and after: 以前 and 以后',
      pattern: 'event + 以前 / 以后',
      body: [
        'English puts “before” and “after” first, Chinese puts them **last**: 吃饭**以前**, “before eating”.',
        'Alone they mean “in the past” and “from now on”.',
        '**后来** is only for the past: “later on, afterwards”.',
      ],
      examples: sentences(`
睡觉 以前 我 喜欢 看 书。 | I like reading before I go to sleep.
下班 以后 我们 去 吃 饭 吧。 | Let's go and eat after work.`),
      checks: [
        { id: 'v44-3', kind: 'judge', q: 'Which sentence is correct?', en: 'After class I go home.', options: ['下课以后我回家。', '以后下课我回家。', '我回家下课以后了。'], why: '以后 follows the event.' },
        { id: 'v44-4', kind: 'gap', q: '我以前住在北方，___ 搬到了南方。', en: 'I used to live in the north, later I moved to the south.', options: ['后来', '以后', '刚才'], why: 'One past event after another takes 后来.' },
      ],
    },
    {
      title: 'Just now: 刚, 刚刚 and 刚才',
      pattern: '刚 + verb · 刚才 = a time word',
      body: [
        '**刚** and **刚刚** stand before the verb: something happened very recently, 我**刚**到.',
        '**刚才** is a time, like 今天: **刚才**有人找你, “someone was looking for you a moment ago”.',
        'After 刚 there is normally no 了 at the end.',
      ],
      examples: sentences(`
我 刚 下班。 | I have just finished work.
刚才 谁 打电话 了？ | Who called a moment ago?`),
      checks: [
        { id: 'v44-5', kind: 'gap', q: '___ 你去哪儿了？', en: 'Where did you go a moment ago?', options: ['刚才', '刚', '刚刚'], why: 'At the start of the sentence you need a time word.' },
        { id: 'v44-6', kind: 'judge', q: 'What does 他们刚结婚 mean?', en: '他们刚结婚', options: ['They have just got married.', 'They are about to marry.', 'They married long ago.'], why: '刚 is “just, very recently”.' },
      ],
    },
    {
      title: 'The past: 过去 with another meaning',
      pattern: '过去 guòqu = go over · 过去 guòqù = the past',
      body: [
        'You know 过去 as “go over there”. As a noun it means **the past**: 过去的生活.',
        '过去 and 以前 are close, but only 以前 can follow an event.',
      ],
      examples: sentences(`
以前 的 生活 跟 现在 不 一样。 | Life in the past was different from now.`),
      checks: [
        { id: 'v44-7', kind: 'judge', q: 'What does 过去的事 mean?', en: '过去的事', options: ['things of the past', 'going over to do something', 'a thing nearby'], why: 'Before 的 and a noun, 过去 is “the past”.' },
      ],
    },
  ],
  sentences: sentences(`
我 是 前年 来 中国 的。 | I came to China the year before last.
这 个 城市 变化 很 大。 | This city has changed a lot.
雪 变成 了 水。 | The snow turned into water.
他们 夫妻 都 是 老师。 | The couple are both teachers.
我 爱人 在 医院 工作。 | My husband works at a hospital.
他们 后年 想 结婚。 | They want to get married the year after next.
你 是 哪 年 出生 的？ | What year were you born?
这 几 年 中国 发展 得 很 快。 | China has developed fast in the last few years.
好久 不 见！ | Long time no see!
你 等 了 多 久？ | How long did you wait?
他 直到 十 二 点 才 睡觉。 | He did not go to sleep until twelve.
不久 以后， 他们 搬家 了。 | Not long after, they moved house.
我 刚刚 起床。 | I have only just got up.
我 以前 不 喜欢 喝 茶。 | I did not like tea before.
后来 他 离开 了 公司。 | Later on he left the company.`),
  dialogue: {
    title: 'Long time no see',
    lines: [
      { who: 'Woman', t: '好久 不 见！ 你 变化 真 大。', en: 'Long time no see! You have really changed.' },
      { who: 'Li Ming', t: '是 啊， 我 比 以前 瘦 了。', en: 'Yes, I am thinner than before.' },
      { who: 'Woman', t: '你 还 住 在 学校 附近 吗？', en: 'Do you still live near the school?' },
      { who: 'Li Ming', t: '不， 刚 搬家。 那里 越 来 越 贵 了。', en: 'No, I have just moved. It was getting more and more expensive there.' },
      { who: 'Woman', t: '我 去年 结婚 了， 这 是 我 爱人。', en: 'I got married last year, this is my husband.' },
      { who: 'Li Ming', t: '太 好 了！ 以后 我们 要 常 见面。', en: 'Great! We must meet often from now on.' },
    ],
    questions: [
      { q: 'Why did Li Ming move?', options: ['It was getting expensive', 'He got married', 'He changed jobs'] },
      { q: 'What is new for the woman?', options: ['She got married', 'She moved house', 'She lost weight'] },
    ],
  },
}
