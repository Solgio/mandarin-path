import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch72: Chapter = {
  id: 'c72',
  level: 4,
  title: 'Finding a job',
  zh: '面试',
  goal: 'Read a job advert, go to an interview, talk about pay.',
  sounds: {
    title: 'Money words',
    body: [
      '**jiǎngjīn** “bonus” has a low first syllable, **jiāngjìn** “nearly” a high one and then a fall.',
      'Before a pause, a third tone may rise a little at the end.',
    ],
    groups: soundGroups(`
奖金 jiǎngjīn, 将近 jiāngjìn
智能 zhìnéng, 只能 zhǐnéng, 职能 zhínéng`),
  },
  words: words(`
招聘 | zhāopìn | to recruit; recruitment
应聘 | yìngpìn | to apply for a job
面试 | miànshì | (job) interview
职业 | zhíyè | profession, occupation
工资 | gōngzī | wages, salary
收入 | shōurù | income
奖金 | jiǎngjīn | bonus, prize money
经验 | jīngyàn | experience
能力 | nénglì | ability
符合 | fúhé | to meet, to match
信息 | xìnxī | information
态度 | tàidù | attitude
适应 | shìyìng | to get used to, to adapt
正式 | zhèngshì | formal, official
单位 | dānwèi | workplace, organisation; unit
竞争 | jìngzhēng | to compete; competition
表格 | biǎogé | form (to fill in)
表 | biǎo | table, form; watch
证明 | zhèngmíng | to prove; certificate
是否 | shìfǒu | whether
能否 | néng fǒu | can or cannot, whether possible
另 | lìng | other, another
另外 | lìngwài | besides; the other
打工 | dǎgōng | to do a part-time or casual job
赚 | zhuàn | to earn`),
  grammar: [
    {
      title: 'Whether or not: 是否 and 能否',
      pattern: 'subject + 是否 / 能否 + verb',
      body: [
        '**是否** is 是不是 in writing, **能否** is 能不能. Neither takes 吗.',
        'They also stand inside a longer sentence: 我不知道他**是否**同意.',
      ],
      examples: sentences(`
您 是否 有 工作 经验？ | Do you have work experience?
请 告诉 我 您 能否 参加 面试。 | Please let me know whether you can come to the interview.`),
      checks: [
        { id: 'h72-1', kind: 'judge', q: 'Which sentence is correct?', en: 'Do you agree? (formal)', options: ['您是否同意？', '您是否同意吗？', '您同意是否？'], why: '是否 already makes the question, so no 吗.' },
        { id: 'h72-2', kind: 'gap', q: '我想知道你明天 ___ 来。', en: 'I would like to know whether you can come tomorrow.', options: ['能否', '否则', '不能吗'], why: '能否 = 能不能.' },
      ],
    },
    {
      title: 'Another: 另 and 另外',
      pattern: '另 + number + measure word · 另外 + 的 / number · 另外，…',
      body: [
        '**另外** before a noun is “the other”: **另外**两个人. **另** is its short form: **另**一个.',
        'At the start of a sentence **另外** adds a point: “besides”.',
      ],
      examples: sentences(`
一 个 单位 给 的 工资 高， 另 一 个 离 家 近。 | One employer pays more, the other is close to home.
这个 工作 很 有意思， 另外， 奖金 也 不 少。 | The job is interesting, and besides, the bonus is good.`),
      checks: [
        { id: 'h72-3', kind: 'gap', q: '我不喜欢这件，请给我看 ___ 一件。', en: 'I do not like this one, please show me the other one.', options: ['另', '再', '又'], why: '另 + 一 + measure word.' },
        { id: 'h72-4', kind: 'judge', q: 'What does 另外 do at the start of a sentence?', en: '另外，…', options: ['It adds another point', 'It says “but”', 'It gives a reason'], why: 'There it means “besides”.' },
      ],
    },
    {
      title: 'Meeting the conditions: 符合, 适合, 合适',
      pattern: 'A 符合 B 的条件 · A 适合 B · A 很合适',
      body: [
        '**符合** needs an object such as 条件 or 要求: 他**符合**我们的要求.',
        '**适合** takes a person or a use: 这个工作**适合**你. **合适** is an adjective without object: 很**合适**.',
      ],
      examples: sentences(`
你 的 能力 符合 我们 的 要求。 | Your abilities meet our requirements.
我 觉得 老师 这个 职业 很 适合 你。 | I think teaching is a profession that suits you.`),
      checks: [
        { id: 'h72-5', kind: 'gap', q: '对不起，您不 ___ 我们的条件。', en: 'Sorry, you do not meet our conditions.', options: ['符合', '合适', '适应'], why: '符合 goes with 条件.' },
        { id: 'h72-6', kind: 'judge', q: 'Which sentence is correct?', en: 'This job suits her well.', options: ['这个工作很适合她。', '这个工作很合适她。', '这个工作很符合她。'], why: '合适 takes no object; 适合 does.' },
      ],
    },
  ],
  sentences: sentences(`
那 家 公司 正在 招聘 经理。 | That company is looking for a manager.
今天 有 二 十 个 人 来 应聘。 | Twenty people applied for the job today.
明天 上午 我 有 一 个 面试。 | I have an interview tomorrow morning.
这个 月 的 工资 还 没 发。 | This month's wages have not been paid yet.
他 的 收入 比 以前 高 了。 | His income is higher than before.
年底 公司 会 发 奖金。 | The company pays a bonus at the end of the year.
她 有 五 年 的 工作 经验。 | She has five years of work experience.
这个 信息 是 在 网上 看 到 的。 | I saw this information online.
他 对 顾客 的 态度 很 好。 | He has a good attitude towards customers.
我 还 没 适应 新 的 工作。 | I have not got used to my new job yet.
面试 要 穿 正式 的 衣服。 | You should wear formal clothes to an interview.
你 在 哪个 单位 工作？ | Where do you work?
现在 找 工作 竞争 很 大。 | There is a lot of competition for jobs now.
请 先 填写 这 张 表格。 | Please fill in this form first.
姓名 写 在 表 的 上面。 | Write your name at the top of the form.
你 有 毕业 证明 吗？ | Do you have a certificate of graduation?
寒假 我 在 饭馆 打工。 | In the winter holidays I work in a restaurant.
打工 一 个 月 能 赚 两 千 块。 | You can earn two thousand yuan a month with a casual job.`),
  dialogue: {
    title: 'The interview',
    lines: [
      { who: 'Manager', t: '请 介绍 一下 你 自己。', en: 'Please introduce yourself.' },
      { who: 'Anna', t: '我 去年 大学 毕业， 会 说 三 种 语言。', en: 'I graduated from university last year and speak three languages.' },
      { who: 'Manager', t: '你 是否 有 工作 经验？', en: 'Do you have any work experience?' },
      { who: 'Anna', t: '上学 的 时候 我 在 旅馆 打工， 学 到 了 很 多。', en: 'When I was a student I worked in a hotel and learned a lot.' },
      { who: 'Manager', t: '很 好， 你 的 条件 符合 我们 的 要求。 你 对 工资 有 什么 要求？', en: 'Good, you meet our requirements. What salary do you expect?' },
      { who: 'Anna', t: '六 千 左右。 另外， 我 想 问 一下， 能否 在 家 工作？', en: 'About six thousand. Besides, may I ask whether I can work from home?' },
      { who: 'Manager', t: '一 个 星期 一 天。 欢迎 你！', en: 'One day a week. Welcome!' },
    ],
    questions: [
      { q: 'Where did Anna work as a student?', options: ['In a hotel', 'In a bank', 'At a school'] },
      { q: 'How often can she work from home?', options: ['One day a week', 'Never', 'Every day'] },
    ],
  },
}
