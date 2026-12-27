import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch48: Chapter = {
  id: 'c48',
  level: 3,
  title: 'Making your point',
  zh: '讲清楚',
  goal: 'Explain, give examples, compare and disagree politely.',
  sounds: {
    title: 'All four tones once more',
    body: [
      'Say each row slowly: high, rising, low, falling.',
      'Exaggerate at first. Clear tones matter more than speed.',
      'Then say the row backwards.',
    ],
    groups: soundGroups(`
鸭 yā, 芽 yá, 哑 yǎ, 亚 yà
棵 kē, 壳 ké, 可 kě, 客 kè
欺 qī, 齐 qí, 企 qǐ, 弃 qì
偷 tōu, 投 tóu, 透 tòu`),
  },
  words: words(`
对话 | duìhuà | dialogue; to have a dialogue
比如 | bǐrú | for example
根据 | gēnjù | according to; basis
可是 | kěshì | but, however
可 | kě | but (short form)
只是 | zhǐshì | it is just that; only
以上 | yǐshàng | above, more than
以下 | yǐxià | below, less than
页 | yè | page
中 | zhōng | middle; among, in
有用 | yǒuyòng | useful
难题 | nántí | hard problem
不同 | bù tóng | different
一般 | yìbān | ordinary; generally
员 | yuán | (ending: person with a job)
服务 | fúwù | to serve; service
怎样 | zěnyàng | how (written and spoken)
咱们 | zánmen | we (you and I)
报纸 | bàozhǐ | newspaper`),
  grammar: [
    {
      title: 'Three ways to say “but”: 但是, 可是, 只是',
      pattern: 'A，但是 / 可是 / 只是 B',
      body: [
        '**可是** is as strong as 但是 and very common in speech. In writing it can shrink to **可**.',
        '**只是** is softer, “it is just that …”: 这件衣服很好看，**只是**有点儿贵.',
      ],
      examples: sentences(`
我 想 去， 可是 没有 时间。 | I would like to go, but I have no time.
这 个 房子 很 好， 只是 有点儿 小。 | This house is good, it is just a bit small.`),
      checks: [
        { id: 'q48-1', kind: 'judge', q: 'Which sentence is the most polite?', en: 'It is good, but …', options: ['很好，只是有点儿长。', '很好，可是太长了！', '不好，太长了！'], why: '只是 and 有点儿 soften the criticism.' },
        { id: 'q48-2', kind: 'gap', q: '他很累，___ 还在工作。', en: 'He is tired, but he is still working.', options: ['可是', '比如', '根据'], why: '可是 is “but”.' },
      ],
    },
    {
      title: 'Not the same: 不同 and 不一样',
      pattern: 'A 跟 B 不同 · 不同的 + noun',
      body: [
        '**不同** means the same as 不一样 but sounds more formal. It never takes a further adjective.',
        'Before a noun it needs 的: **不同的**文化.',
      ],
      examples: sentences(`
南方 和 北方 的 习惯 不同。 | Habits in the south and the north are different.
我们 来自 不同 的 国家。 | We come from different countries.`),
      checks: [
        { id: 'q48-3', kind: 'judge', q: 'Which sentence is correct?', en: 'My method is different from his.', options: ['我跟他的方法不同。', '我不同他的方法跟。', '我跟不同他的方法。'], why: '跟 joins the two, 不同 comes last.' },
        { id: 'q48-4', kind: 'gap', q: '他们说 ___ 的语言。', en: 'They speak different languages.', options: ['不同', '同意', '一样高'], why: '不同的 + noun.' },
      ],
    },
    {
      title: 'More than, fewer than: 以上 and 以下',
      pattern: 'number + 以上 / 以下',
      body: [
        'They stand **after** the number and its measure word: 十个**以上**, “ten or more”.',
        'In a text, 以上 points to what you have just read and 以下 to what comes next.',
      ],
      examples: sentences(`
这里 有 一 百 人 以上。 | There are more than a hundred people here.
十 岁 以下 的 孩子 不用 买 票。 | Children under ten need no ticket.`),
      checks: [
        { id: 'q48-5', kind: 'judge', q: 'Who gets in free? 六岁以下不用票。', en: '六岁以下不用票', options: ['small children', 'people over six', 'everybody'], why: '以下 is “below”.' },
        { id: 'q48-6', kind: 'judge', q: 'Which sentence is correct?', en: 'More than five hundred yuan.', options: ['五百块以上', '以上五百块', '五百以上块'], why: '以上 comes after the number and the unit.' },
      ],
    },
    {
      title: 'We, with or without you: 咱们 and 我们',
      pattern: '咱们 = you and I · 我们 = we (maybe without you)',
      body: [
        '**咱们** always includes the person you speak to: **咱们**走吧.',
        '我们 can include them or not. In doubt, 我们 is never wrong.',
        '员 makes words for people with a role: 运动**员**, 服务**员** “waiter”.',
      ],
      examples: sentences(`
咱们 一起 去 吧！ | Let's go together!
服务 员， 请 给 我 菜单。 | Waiter, the menu, please.`),
      checks: [
        { id: 'q48-7', kind: 'judge', q: 'When can you NOT say 咱们?', en: '“we”', options: ['when the listener is not part of the group', 'when you speak to a friend', 'when you suggest something'], why: '咱们 includes the listener.' },
      ],
    },
  ],
  sentences: sentences(`
老师 给 我们 讲 了 一 个 故事。 | The teacher told us a story.
请 看 第 五 页 的 对话。 | Please look at the dialogue on page five.
我 喜欢 运动， 比如 跑步 和 游泳。 | I like sport, for example running and swimming.
这 本 词典 很 有用。 | This dictionary is useful.
这 是 一 个 难题。 | This is a hard problem.
我 一般 七 点 起床。 | I generally get up at seven.
这 家 饭馆 的 服务 很 好。 | The service in this restaurant is good.
你 是 怎样 学习 汉语 的？ | How did you learn Chinese?
爷爷 每 天 看 报纸。 | Grandpa reads the newspaper every day.
咱们 什么 时候 见面？ | When shall we meet?
他 的 汉语 水平 一般。 | His Chinese is average.
学生 中 有 三 个 是 留学生。 | Among the students, three are from abroad.
根据 他 说 的， 会议 是 下午 三 点。 | According to what he said, the meeting is at three.
我 想 帮 你， 可 我 不 会。 | I want to help you, but I do not know how.`),
  dialogue: {
    title: 'Printed or online?',
    lines: [
      { who: 'Li Ming', t: '咱们 班 有 多少 人 看 报纸？', en: 'How many people in our class read a newspaper?' },
      { who: 'Anna', t: '很 少， 十 个 以下。 大家 都 在 网上 看 新闻。', en: 'Few, fewer than ten. Everybody reads the news online.' },
      { who: 'Li Ming', t: '我 认为 报纸 很 有用， 可是 有点儿 贵。', en: 'I think newspapers are useful, but they are a bit expensive.' },
      { who: 'Anna', t: '网上 的 新闻 有时 不 清楚。', en: 'The news online is sometimes not clear.' },
      { who: 'Li Ming', t: '对， 比如 昨天 的 新闻， 我 没 看 明白。', en: 'Right, for example yesterday’s news, I did not understand it.' },
      { who: 'Anna', t: '报纸 上 讲 得 比较 清楚。 你 看 第 二 页。', en: 'The newspaper explains it more clearly. Look at page two.' },
    ],
    questions: [
      { q: 'How do most classmates read the news?', options: ['Online', 'In the newspaper', 'On television'] },
      { q: 'What is good about the newspaper?', options: ['It explains things clearly', 'It is cheap', 'It is quick'] },
    ],
  },
}
