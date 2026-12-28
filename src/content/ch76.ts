import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch76: Chapter = {
  id: 'c76',
  level: 4,
  title: 'Discussing ideas',
  zh: '讨论意见',
  goal: 'Give your view, agree, disagree and sum up.',
  sounds: {
    title: 'yì and yǐ, zhǔguān and zhǔguǎn',
    body: [
      '**yì** falls, **yī** is flat, **yí** rises. The syllable carries many meanings, so the tone must be right.',
      'Remember that 一 changes its own tone: it is said yí before a falling tone.',
    ],
    groups: soundGroups(`
意外 yìwài, 以外 yǐwài
主观 zhǔguān, 主管 zhǔguǎn`),
  },
  words: words(`
讨论 | tǎolùn | to discuss; discussion
意见 | yìjiàn | opinion; objection
看法 | kànfǎ | view, opinion
想法 | xiǎngfǎ | idea, thought
主意 | zhǔyi | idea, plan
建议 | jiànyì | to suggest; suggestion
商量 | shāngliang | to talk over, to consult
反对 | fǎnduì | to be against
支持 | zhīchí | to support; support
肯定 | kěndìng | certainly; to be sure
确实 | quèshí | indeed, really
考虑 | kǎolǜ | to consider
判断 | pànduàn | to judge; judgement
提 | tí | to raise, to mention; to carry
提出 | tíchū | to put forward
提到 | tídào | to mention
总结 | zǒngjié | to sum up; summary
理想 | lǐxiǎng | ideal
谈 | tán | to talk, to discuss
首先 | shǒuxiān | first of all
其次 | qícì | secondly
此外 | cǐwài | in addition
内容 | nèiróng | content
重视 | zhòngshì | to attach importance to
方面 | fāngmiàn | aspect, side`),
  grammar: [
    {
      title: 'Ordering your points: 首先, 其次, 此外, 最后',
      pattern: '首先 … 其次 … 此外 … 最后 …',
      body: [
        'In a talk or an essay: **首先** “first”, **其次** “second”, **此外** “besides”, **最后** “finally”.',
        'For steps in time use 先 … 然后 instead.',
      ],
      examples: sentences(`
首先， 价格 太 高； 其次， 质量 不 好。 | First, the price is too high; second, the quality is poor.
此外， 我们 还 要 考虑 时间。 | In addition we have to consider the time.`),
      checks: [
        { id: 'h76-1', kind: 'gap', q: '首先，我没有时间；___ ，我也没有钱。', en: 'First, I have no time; second, I have no money.', options: ['其次', '首先', '每次'], why: '其次 follows 首先.' },
        { id: 'h76-2', kind: 'judge', q: 'You explain a recipe.', en: 'Wash the tomatoes, then cook them.', options: ['先洗西红柿，然后做汤。', '首先洗西红柿，此外做汤。', '其次洗西红柿，首先做汤。'], why: 'Steps in time take 先 … 然后.' },
      ],
    },
    {
      title: 'Four kinds of idea: 看法, 想法, 主意, 意见',
      pattern: '对 + topic + 的看法 · 出主意 · 提意见',
      body: [
        '**看法** is a view on something: **对**这件事**的看法**. **想法** is whatever is in your head.',
        '**主意** is a clever plan: 好**主意**！ **意见** is an opinion that is asked for, or a complaint: 我对他有**意见**.',
        '**建议** is a suggestion and also the verb: 我**建议**你早点儿去.',
      ],
      examples: sentences(`
你 对 这个 问题 有 什么 看法？ | What is your view on this question?
我 建议 大家 先 讨论 一下。 | I suggest that we discuss it first.`),
      checks: [
        { id: 'h76-3', kind: 'gap', q: '去公园吃午餐？好 ___ ！', en: 'Lunch in the park? Good idea!', options: ['主意', '意见', '看法'], why: 'A clever plan is a 主意.' },
        { id: 'h76-4', kind: 'judge', q: 'What does 我对他有意见 mean?', en: '我对他有意见', options: ['I am not happy with him', 'I agree with him', 'I have an idea for him'], why: '有意见 politely says that you object.' },
      ],
    },
    {
      title: 'For and against: 支持, 反对, 肯定',
      pattern: '支持 / 反对 + person or idea · 肯定 + 会 / 要',
      body: [
        '**支持** and **反对** take what you are for or against directly: 我**支持**你.',
        '**肯定** before a verb is “definitely”: 他**肯定**会来. **确实** admits that something is true: 你说的**确实**对.',
      ],
      examples: sentences(`
父母 都 支持 我 的 计划。 | My parents both support my plan.
他 肯定 会 反对。 | He will definitely be against it.`),
      checks: [
        { id: 'h76-5', kind: 'gap', q: '我 ___ 你的看法，我觉得你说错了。', en: 'I am against your view, I think you are wrong.', options: ['反对', '支持', '肯定'], why: '反对 is “to be against”.' },
        { id: 'h76-6', kind: 'judge', q: 'Which sentence is correct?', en: 'She will certainly pass.', options: ['她肯定会通过。', '她会通过肯定。', '肯定她通过会。'], why: '肯定 stands before 会.' },
      ],
    },
  ],
  sentences: sentences(`
今天 我们 讨论 环境 问题。 | Today we discuss environmental problems.
大家 有 什么 意见， 请 告诉 我。 | If you have any opinions, please tell me.
这 只是 我 的 想法， 你 可以 不 同意。 | This is just my idea, you do not have to agree.
这个 主意 真 不错！ | This is a really good idea!
谢谢 你 的 建议。 | Thank you for your suggestion.
这 件 事 我 要 跟 家人 商量 一下。 | I have to talk this over with my family.
谢谢 大家 对 我 的 支持。 | Thank you all for your support.
你 说 得 对， 这 确实 是 我 的 错。 | You are right, this is indeed my fault.
我 需要 时间 考虑 考虑。 | I need time to think it over.
你 是 怎么 判断 的？ | How did you judge that?
会 上 他 提 了 一 个 好 问题。 | He raised a good question at the meeting.
她 提出 了 三 个 建议。 | She put forward three suggestions.
老师 提到 过 这 本 书。 | The teacher has mentioned this book.
最后， 我 来 总结 一下。 | Finally, let me sum up.
我 的 理想 是 成为 科学 家。 | My ideal is to become a scientist.
我们 谈 了 两 个 小时。 | We talked for two hours.
这 本 书 的 内容 很 有趣。 | The content of this book is interesting.
这个 学校 很 重视 体育。 | This school attaches great importance to sport.
在 工作 方面， 他 帮 了 我 很 多。 | He has helped me a lot at work.`),
  dialogue: {
    title: 'Where shall the class go?',
    lines: [
      { who: 'Li Ming', t: '我们 讨论 一下 周末 的 活动 吧。 谁 有 主意？', en: 'Let\'s discuss the weekend activity. Who has an idea?' },
      { who: 'Anna', t: '我 建议 去 爬 山。 首先， 空气 好； 其次， 不 花 钱。', en: 'I suggest hiking. First, the air is good; second, it costs nothing.' },
      { who: 'Wang Fang', t: '我 反对！ 广播 说 周末 肯定 会 下雨。', en: 'I am against it! The radio says it will definitely rain at the weekend.' },
      { who: 'Li Ming', t: '确实， 天气 方面 我们 要 考虑。 你 有 什么 想法？', en: 'Indeed, we have to consider the weather. What is your idea?' },
      { who: 'Wang Fang', t: '去 我 家 包 饺子！', en: 'Let\'s make dumplings at my place!' },
      { who: 'Anna', t: '好 主意！ 我 支持！', en: 'Good idea! I am for it!' },
    ],
    questions: [
      { q: 'Why is Wang Fang against hiking?', options: ['It is going to rain', 'It is expensive', 'She is ill'] },
      { q: 'What do they agree on?', options: ['Making dumplings', 'Going hiking', 'Staying at home'] },
    ],
  },
}
