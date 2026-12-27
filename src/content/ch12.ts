import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch12: Chapter = {
  id: 'c12',
  level: 2,
  title: 'Birthdays and plans',
  zh: '生日快乐',
  goal: 'Talk about experiences and plans, and congratulate someone.',
  sounds: {
    title: 'Endings -en and -eng',
    body: [
      '**-en** ends with the tip of the tongue behind the upper teeth, as in “broken”.',
      '**-eng** ends at the back of the mouth, and the vowel is deeper, a bit like “ung” in “hung”.',
    ],
    groups: soundGroups(`
门 mén, 萌 méng
分 fēn, 风 fēng
深 shēn, 生 shēng
真 zhēn, 争 zhēng
跟 gēn, 耕 gēng`),
  },
  words: words(`
生日 | shēngrì | birthday
快乐 | kuàilè | happy
送 | sòng | to give (as a present)
花 | huā | flower
希望 | xīwàng | to hope
准备 | zhǔnbèi | to prepare, to plan to
告诉 | gàosu | to tell
等 | děng | to wait
一会儿 | yīhuìr | a little while
门口 | ménkǒu | entrance, doorway
开始 | kāishǐ | to start
考试 | kǎoshì | exam; to take an exam
快要 | kuàiyào | about to
次 | cì | time (how often)
过 | guo | (have ever done)
懂 | dǒng | to understand
意思 | yìsi | meaning
为什么 | wèishénme | why
虽然 | suīrán | although
但是 | dànshì | but
别 | bié | don't`),
  grammar: [
    {
      title: 'Experiences with 过',
      pattern: 'verb + 过',
      body: [
        '**过** after a verb means you have done it at some point in your life: 我去过中国, “I have been to China”.',
        'The negative keeps 过: 我没去过. This differs from 了, which disappears after 没.',
        'To count, add **次**: 我去过两次, “I have been twice”.',
      ],
      examples: sentences(`
你 吃 过 中国 菜 吗？ | Have you ever eaten Chinese food?
我 没 坐 过 飞机。 | I have never been on a plane.`),
      checks: [
        { id: 'guo-1', kind: 'gap', q: '我没看 ___ 这个电影。', en: 'I have never seen this film.', options: ['过', '了', '得'], why: 'After 没, 了 disappears, but 过 stays.' },
        { id: 'guo-2', kind: 'judge', q: 'Which sentence is correct?', en: 'I have been to China once.', options: ['我去过一次中国。', '我过去一次中国。', '我一次中国去过了吗。'], why: '过 follows the verb directly, and the count comes after it.' },
      ],
    },
    {
      title: 'About to happen: 快要 … 了',
      pattern: '快要 + verb + 了',
      body: [
        '**快要 … 了** wraps something that is about to happen: 快要下雨了, “it is about to rain”.',
      ],
      examples: sentences(`
电影 快要 开始 了。 | The film is about to start.`),
      checks: [
        { id: 'kuaiyao-1', kind: 'gap', q: '快要考试 ___ 。', en: 'The exam is coming up.', options: ['了', '过', '吗'], why: '快要 is completed by 了 at the end.' },
      ],
    },
    {
      title: 'Although … but',
      pattern: '虽然 + A， 但是 + B',
      body: [
        'Like 因为 … 所以, this is a pair: **虽然** opens and **但是** answers. English uses only one of them, Chinese keeps 但是.',
      ],
      examples: sentences(`
虽然 很 贵， 但是 很 漂亮。 | Although it is expensive, it is beautiful.`),
      checks: [
        { id: 'suiran-1', kind: 'judge', q: 'Which sentence is correct?', en: 'Although I am tired, I am happy.', options: ['虽然我很累，但是我很高兴。', '但是我很累，虽然我很高兴。', '虽然我很累，所以我很高兴。'], why: '虽然 introduces the contrast and 但是 the main point.' },
      ],
    },
    {
      title: 'Telling someone not to: 别',
      pattern: '别 + verb',
      body: [
        '**别** before a verb is “don’t”: 别去！ With 了 at the end it means “stop doing it”: 别说了！',
      ],
      examples: sentences(`
别 告诉 她！ | Do not tell her!
别 等 我 了。 | Stop waiting for me.`),
      checks: [
        { id: 'bie-1', kind: 'gap', q: '___ 忘了！', en: 'Do not forget!', options: ['别', '没', '过'], why: '别 is used for telling someone not to do something.' },
      ],
    },
  ],
  sentences: sentences(`
生日 快乐！ | Happy birthday!
明天 是 我 的 生日。 | Tomorrow is my birthday. | 明天 是 我 生日。
你 去 过 中国 吗？ | Have you ever been to China?
我 没 去 过 中国。 | I have never been to China.
我 看 过 这 个 电影。 | I have seen this film.
快要 考试 了。 | The exam is coming up soon.
虽然 很 累， 但是 我 很 高兴。 | Although I am tired, I am happy. | 虽然 我 很 累， 但是 我 很 高兴。
别 说 了！ | Stop talking!
你 等 我 一会儿。 | Wait for me a little while. | 等 我 一会儿。
你 为什么 学习 汉语？ | Why are you studying Chinese?
这 是 什么 意思？ | What does this mean?
我 听 懂 了。 | I understood what I heard.
我 准备 送 她 花。 | I am planning to give her flowers. | 我 准备 给 她 送 花。
电影 几 点 开始？ | What time does the film start?`),
  dialogue: {
    title: 'A surprise for Anna',
    lines: [
      { who: 'Li Ming', t: '明天 是 安娜 的 生日。 你 准备 送 什么？', en: 'Tomorrow is Anna’s birthday. What are you planning to give?' },
      { who: 'Friend', t: '我 准备 送 花。 你 呢？', en: 'I am planning to give flowers. And you?' },
      { who: 'Li Ming', t: '我 想 给 她 做 中国 菜。', en: 'I would like to cook Chinese food for her.' },
      { who: 'Friend', t: '她 吃 过 中国 菜 吗？', en: 'Has she ever eaten Chinese food?' },
      { who: 'Li Ming', t: '吃 过 一 次， 她 觉得 很 好吃。 别 告诉 她！', en: 'Once, and she thought it was tasty. Do not tell her!' },
    ],
    questions: [
      { q: 'What will Li Ming do for Anna?', options: ['Cook Chinese food', 'Give her flowers', 'Take her to a restaurant'] },
      { q: 'How often has Anna eaten Chinese food?', options: ['Once', 'Never', 'Every day'] },
    ],
  },
}
