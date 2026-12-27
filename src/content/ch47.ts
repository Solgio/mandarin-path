import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch47: Chapter = {
  id: 'c47',
  level: 3,
  title: 'Studying abroad',
  zh: '去留学',
  goal: 'Talk about plans, conditions and reasons.',
  sounds: {
    title: 'w and hu',
    body: [
      '**w** is only the lips. **hu** adds a rough breath from the back of the mouth.',
      '腕 wàn is soft at the start, 换 huàn scrapes a little.',
      'Some southern speakers turn hu into w or f, so listen for the breath.',
    ],
    groups: soundGroups(`
腕 wàn, 换 huàn
微 wēi, 挥 huī
问 wèn, 混 hùn
握 wò, 货 huò
伟 wěi, 毁 huǐ`),
  },
  words: words(`
讲 | jiǎng | to tell, to explain
打算 | dǎsuàn | to plan; plan
机会 | jīhuì | chance, opportunity
如果 | rúguǒ | if
的话 | dehuà | if (at the end of the condition)
留学 | liúxué | to study abroad
留学生 | liúxuéshēng | foreign student
语言 | yǔyán | language
外语 | wàiyǔ | foreign language
外地 | wàidì | other parts of the country
来自 | láizì | to come from (a place)
懂得 | dǒngde | to know how to, to grasp
除了 | chúle | except for, besides
以外 | yǐwài | apart from (after the noun)
不但 | búdàn | not only
而且 | érqiě | but also, moreover
得到 | dédào | to get, to obtain
为了 | wèile | in order to
名单 | míngdān | list of names
名人 | míngrén | famous person`),
  grammar: [
    {
      title: 'If: 如果 … 就',
      pattern: '如果 + condition (+ 的话)，就 + result',
      body: [
        '**如果** is “if”. The second half usually has **就** after its subject.',
        '**的话** at the end of the condition means the same. You can use one of them or both.',
      ],
      examples: sentences(`
如果 有 机会， 我 就 去 中国 留学。 | If I have the chance, I will study in China.
下雨 的话， 我们 就 不 去 了。 | If it rains, we will not go.`),
      checks: [
        { id: 'y47-1', kind: 'gap', q: '___ 你有时间，就来我家玩吧。', en: 'If you have time, come round to my place.', options: ['如果', '虽然', '因为'], why: '如果 is “if”.' },
        { id: 'y47-2', kind: 'judge', q: 'Which sentence is correct?', en: 'If you are tired, rest.', options: ['你累的话，就休息吧。', '的话你累，就休息吧。', '你累就，的话休息吧。'], why: '的话 closes the condition.' },
      ],
    },
    {
      title: 'Besides and except: 除了 … 以外',
      pattern: '除了 A (以外)，还 / 也 … · 除了 A (以外)，都 …',
      body: [
        'With **还** or **也** it means “besides”: 除了汉语，我**还**会说英语.',
        'With **都** it means “except”: 除了他，我们**都**去.',
        '以外 can be left out.',
      ],
      examples: sentences(`
除了 汉语 以外， 我 还 想 学 别的 语言。 | Besides Chinese I would also like to learn other languages.
除了 他 以外， 大家 都 同意。 | Everybody agrees except him.`),
      checks: [
        { id: 'y47-3', kind: 'judge', q: '除了李明，大家都来了。 Did Li Ming come?', en: '除了李明，大家都来了', options: ['No', 'Yes', 'We cannot know'], why: 'With 都, 除了 is “except”.' },
        { id: 'y47-4', kind: 'gap', q: '除了唱歌，她 ___ 会跳舞。', en: 'Besides singing she can also dance.', options: ['还', '都', '才'], why: '“Besides” goes with 还 or 也.' },
      ],
    },
    {
      title: 'Not only … but also: 不但 … 而且',
      pattern: '不但 A，而且 B',
      body: [
        '**不但 … 而且** adds a second, stronger point: 她**不但**聪明，**而且**很努力.',
        'With one subject, it stands before 不但. 还 or 也 can support 而且.',
      ],
      examples: sentences(`
他 不但 会 说 汉语， 而且 说 得 很 好。 | He not only speaks Chinese, he speaks it well.`),
      checks: [
        { id: 'y47-5', kind: 'gap', q: '这件衣服不但好看，___ 很便宜。', en: 'This dress is not only pretty but also cheap.', options: ['而且', '但是', '或者'], why: '不但 is followed by 而且.' },
        { id: 'y47-6', kind: 'judge', q: 'Which sentence is correct?', en: 'She is not only young but also clever.', options: ['她不但年轻，而且聪明。', '她而且年轻，不但聪明。', '不但她年轻聪明而且。'], why: '不但 opens the first point and 而且 the second.' },
      ],
    },
    {
      title: 'What for: 为了',
      pattern: '为了 + goal，sentence',
      body: [
        '**为了** names a goal, normally at the start: **为了**学好汉语，他去了中国.',
        'It answers “what for?”. 因为 answers “why?” with a cause.',
      ],
      examples: sentences(`
为了 健康， 他 每 天 锻炼。 | He exercises every day for his health.`),
      checks: [
        { id: 'y47-7', kind: 'gap', q: '___ 买房子，他们努力工作。', en: 'They work hard in order to buy a house.', options: ['为了', '因为', '除了'], why: 'Buying a house is the goal, not the cause.' },
      ],
    },
  ],
  sentences: sentences(`
请 你 讲 一 讲 你 的 打算。 | Please tell us about your plans.
你 假期 有 什么 打算？ | What plans do you have for the holidays?
我 打算 明年 出国 留学。 | I plan to study abroad next year.
这 是 一 个 好 机会。 | This is a good opportunity.
我们 学校 有 很 多 留学生。 | There are many foreign students at our school.
你 会 说 几 种 语言？ | How many languages can you speak?
学习 外语 需要 时间。 | Learning a foreign language takes time.
他 在 外地 工作。 | He works in another part of the country.
这些 学生 来自 不 一样 的 国家。 | These students come from different countries.
她 懂得 怎么 照顾 孩子。 | She knows how to look after children.
他 得到 了 新 工作。 | He got a new job.
名单 上 没有 我 的 名字。 | My name is not on the list.
他 想 变成 名人。 | He wants to become a famous person.
如果 你 不 懂， 就 问 我。 | If you do not understand, ask me.
为了 学 汉语， 我 每 天 看 中国 电影。 | To learn Chinese I watch Chinese films every day.
她 不但 会 唱 歌， 而且 会 跳舞。 | She can not only sing but also dance.`),
  dialogue: {
    title: 'A big plan',
    lines: [
      { who: 'Li Ming', t: '安娜， 你 明年 有 什么 打算？', en: 'Anna, what are your plans for next year?' },
      { who: 'Anna', t: '如果 有 机会 的话， 我 想 在 中国 留学。', en: 'If I have the chance, I would like to study in China.' },
      { who: 'Li Ming', t: '太 好 了！ 你 想 学 什么？', en: 'Great! What would you like to study?' },
      { who: 'Anna', t: '除了 汉语 以外， 我 还 想 学 历史。', en: 'Besides Chinese, I would also like to study history.' },
      { who: 'Li Ming', t: '学 历史 很 难， 而且 要 看 很 多 书。', en: 'Studying history is hard, and you have to read many books.' },
      { who: 'Anna', t: '我 知道。 为了 留学， 我 现在 每 天 练习 汉语。', en: 'I know. I practise Chinese every day now so that I can study abroad.' },
    ],
    questions: [
      { q: 'What would Anna like to study?', options: ['Chinese and history', 'Only Chinese', 'Chinese and mathematics'] },
      { q: 'What does she do every day?', options: ['She practises Chinese', 'She reads history books', 'She works'] },
    ],
  },
}
