import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch87: Chapter = {
  id: 'c87',
  level: 4,
  title: 'Useful and simple',
  zh: '有效的方法',
  goal: 'Explain what works, what is needed and what is not.',
  sounds: {
    title: 'jīběn, a word to build on',
    body: [
      '**jīběn** is high and then low. In a sentence the low tone hardly rises.',
      'The first row has the same two syllables with three tone patterns.',
    ],
    groups: soundGroups(`
有限 yǒuxiàn, 优先 yōuxiān, 悠闲 yōuxián
机器 jīqì, 极其 jíqí, 激起 jīqǐ`),
  },
  words: words(`
作用 | zuòyòng | effect, function
有效 | yǒuxiào | effective; valid
起到 | qǐdào | to have (an effect), to play (a role)
快速 | kuàisù | fast, rapid
关键 | guānjiàn | key point; crucial
基本 | jīběn | basic; basically
基本上 | jīběnshàng | basically, on the whole
便于 | biànyú | to be convenient for
不便 | búbiàn | inconvenient
不必 | búbì | need not
无 | wú | not to have, without (written)
无法 | wúfǎ | to be unable to
停止 | tíngzhǐ | to stop
通 | tōng | to lead to; to get through; open
进入 | jìnrù | to enter
进行 | jìnxíng | to carry out, to be in progress
复杂 | fùzá | complicated
标准 | biāozhǔn | standard
能够 | nénggòu | to be able to
目前 | mùqián | at present
从中 | cóngzhōng | from it, out of it
出现 | chūxiàn | to appear
更加 | gèngjiā | even more
已 | yǐ | already (written)
少见 | shǎojiàn | rare
准 | zhǔn | accurate; to allow; surely`),
  grammar: [
    {
      title: 'Carry out: 进行',
      pattern: '对 + topic + 进行 + two-syllable verb',
      body: [
        '**进行** is formal and takes an activity as its object: **进行**讨论, **进行**调查.',
        'The object is a two-syllable word and has nothing after it. The topic goes in front with **对**.',
      ],
      examples: sentences(`
我们 对 这个 问题 进行 了 讨论。 | We held a discussion about this question.
比赛 正在 进行。 | The match is in progress.`),
      checks: [
        { id: 'h87-1', kind: 'judge', q: 'Which sentence is correct?', en: 'They are carrying out a survey on traffic.', options: ['他们对交通进行调查。', '他们进行调查交通。', '他们进行查交通。'], why: 'The topic goes in front with 对.' },
        { id: 'h87-2', kind: 'gap', q: '医生给他 ___ 了检查。', en: 'The doctor carried out an examination on him.', options: ['进行', '进入', '举行'], why: '进行 + 检查.' },
      ],
    },
    {
      title: 'To have an effect: 对 … 起到 … 作用',
      pattern: '对 + target + 起到 / 有 + … + 作用',
      body: [
        '**作用** is what something does: 这种药**对**咳嗽**有作用**.',
        '**起到** goes with 作用 only, not with 影响. **有效** says the same as an adjective: 很**有效**.',
      ],
      examples: sentences(`
这个 方法 对 学习 起到 了 很 大 的 作用。 | This method has done a lot for my studies.
这 种 药 对 头痛 很 有效。 | This medicine is effective against headaches.`),
      checks: [
        { id: 'h87-3', kind: 'gap', q: '广告对生意起到了很大的 ___ 。', en: 'The advertisement did a lot for the business.', options: ['作用', '影响力', '使用'], why: '起到 … 作用 is a fixed pair.' },
        { id: 'h87-4', kind: 'judge', q: 'Which sentence is correct?', en: 'This medicine is effective against coughs.', options: ['这种药对咳嗽很有效。', '这种药很有效对咳嗽。', '这种药对很有效咳嗽。'], why: '对 + target comes before 有效.' },
      ],
    },
    {
      title: 'Without, unable, unnecessary: 无, 无法, 不必',
      pattern: '无 + noun · 无法 + verb · 不必 + verb',
      body: [
        '**无** is 没有 in writing: **无**人, **无**糖. **无法** is 没有办法: “cannot possibly”.',
        '**不必** is 不用: “there is no need”. Its opposite is 必须, not 必.',
      ],
      examples: sentences(`
我 无法 理解 他 的 做法。 | I cannot understand the way he acts.
这 种 饮料 无 糖。 | This drink is sugar-free.
你 不必 担心， 问题 基本上 解决 了。 | You need not worry, the problem is basically solved.`),
      checks: [
        { id: 'h87-5', kind: 'judge', q: 'What does 无糖 on a bottle mean?', en: '无糖', options: ['no sugar', 'a lot of sugar', 'sweet'], why: '无 is “without”.' },
        { id: 'h87-6', kind: 'gap', q: '今天是星期日，___ 早起。', en: 'Today is Sunday, no need to get up early.', options: ['不必', '无法', '必须'], why: '不必 is “need not”.' },
      ],
    },
  ],
  sentences: sentences(`
关键 是 不要 放弃。 | The key is not to give up.
请 大家 快速 离开 教室。 | Everybody, please leave the classroom quickly.
这些 是 最 基本 的 语法。 | These are the most basic grammar points.
这个 小 词典 便于 旅行 的 时候 使用。 | This small dictionary is handy when travelling.
给 您 带 来 不便， 十分 抱歉。 | We are very sorry for the inconvenience.
此 路 不 通。 | This road leads nowhere.
请 停止 使用 手机。 | Please stop using your phone.
请 不要 进入 那个 房间。 | Please do not enter that room.
情况 比 我们 想 的 复杂。 | The situation is more complicated than we thought.
她 的 普通话 很 标准。 | Her Mandarin is up to standard.
只要 努力， 你 就 能够 成功。 | If you work hard you will be able to succeed.
目前 我 没有 找 工作 的 打算。 | At present I do not plan to look for a job.
他 从 失败 中 学 到 了 很 多， 我 也 从中 学 到 了 不 少。 | He learned a lot from failing, and I learned quite a bit from it too.
天 上 出现 了 许多 星星。 | Many stars appeared in the sky.
运动 以后 她 更加 有 自信 了。 | Since she started exercising she is even more confident.
会议 已 结束。 | The meeting has ended.
这 种 动物 很 少见。 | This kind of animal is rare.
我 的 手表 不 太 准。 | My watch is not very accurate.`),
  dialogue: {
    title: 'A good method',
    lines: [
      { who: 'Anna', t: '你 学 英语 有 什么 有效 的 方法？', en: 'Do you have an effective method for learning English?' },
      { who: 'Li Ming', t: '不 复杂， 关键 是 每 天 练习 十 分钟。', en: 'It is not complicated, the key is to practise for ten minutes every day.' },
      { who: 'Anna', t: '只要 十 分钟？ 能够 起到 作用 吗？', en: 'Just ten minutes? Can that have any effect?' },
      { who: 'Li Ming', t: '能。 目前 我 基本上 可以 看 懂 英语 新闻 了。', en: 'Yes. At present I can basically understand the news in English.' },
      { who: 'Anna', t: '那 我 不必 买 这么 多 书 了。', en: 'Then I need not buy so many books.' },
      { who: 'Li Ming', t: '对， 天 天 练习 比 买 书 更加 重要。', en: 'Right, practising every day is even more important than buying books.' },
    ],
    questions: [
      { q: 'What is the key to Li Ming\'s method?', options: ['Practising a little every day', 'Buying many books', 'Living abroad'] },
      { q: 'What can he do now?', options: ['Understand the news', 'Write a novel', 'Teach English'] },
    ],
  },
}
