import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch29: Chapter = {
  id: 'c29',
  level: 3,
  title: 'At the office',
  zh: '办公室',
  goal: 'Talk about meetings, emails and problems at work.',
  sounds: {
    title: 'z and zh',
    body: [
      '**z** is made with the tongue tip behind the teeth, like “ds” in “kids”.',
      '**zh** is made with the tongue curled back, like a dark “j”.',
      'Many speakers in the south mix them up, so context helps when you listen.',
    ],
    groups: soundGroups(`
宗 zōng, 终 zhōng
资 zī, 之 zhī
暂 zàn, 站 zhàn
增 zēng, 蒸 zhēng
最 zuì, 坠 zhuì`),
  },
  words: words(`
办公室 | bàngōngshì | office (room)
同事 | tóngshì | colleague
经理 | jīnglǐ | manager
会议 | huìyì | meeting, conference
开会 | kāihuì | to have a meeting
开机 | kāijī | to switch on (a phone, a computer)
关机 | guānjī | to switch off (a phone, a computer)
邮件 | yóujiàn | email, post
邮箱 | yóuxiāng | mailbox
收 | shōu | to receive, to collect
收到 | shōudào | to have received
发 | fā | to send (a message)
重要 | zhòngyào | important
主要 | zhǔyào | main; mainly
完成 | wánchéng | to complete
必须 | bìxū | must
解决 | jiějué | to solve
检查 | jiǎnchá | to check
办 | bàn | to handle, to do
办法 | bànfǎ | way, solution
怎么办 | zěnme bàn | what to do
急 | jí | urgent; impatient`),
  grammar: [
    {
      title: 'Done and it worked: verb + 到',
      pattern: '收到 · 看到 · 找到 · 买到',
      body: [
        'After verbs of getting and noticing, **到** means the action **succeeded**: 找 is looking, 找**到** is finding.',
        'The negative past takes 没: 我**没**收到. “Cannot” puts 不 in the middle: 找**不**到.',
      ],
      examples: sentences(`
我 收到 你 的 邮件 了。 | I have received your email.
我 没 找 到 手机。 | I did not find my phone.`),
      checks: [
        { id: 'o29-1', kind: 'gap', q: '我找了一个小时，没找 ___ 。', en: 'I looked for an hour and did not find it.', options: ['到', '完', '过'], why: '找到 is “to find”.' },
        { id: 'o29-2', kind: 'judge', q: 'Which sentence is correct?', en: 'I cannot find my pen.', options: ['我找不到我的笔。', '我不找到我的笔。', '我找到不我的笔。'], why: '不 goes between the verb and 到.' },
      ],
    },
    {
      title: 'Must and need not: 必须',
      pattern: '必须 + verb · 不用 + verb',
      body: [
        '**必须** is a strong “must”. It has no form with 不 before it.',
        'The opposite, “need not”, is **不用**, which you will learn soon, or 可以不: 你可以不来.',
      ],
      examples: sentences(`
你 必须 今天 完成。 | You must finish it today.
我们 必须 解决 这个 问题。 | We must solve this problem.`),
      checks: [
        { id: 'o29-3', kind: 'judge', q: 'Which sentence is correct?', en: 'You must come at nine.', options: ['你必须九点来。', '你九点来必须。', '你必须来九点。'], why: '必须 stands before the time and the verb.' },
        { id: 'o29-4', kind: 'gap', q: '这个会议很重要，你 ___ 来。', en: 'This meeting is important, you must come.', options: ['必须', '可能', '有时'], why: '必须 is “must”.' },
      ],
    },
    {
      title: 'Two meanings of 会',
      pattern: '会 = can · 会 = meeting',
      body: [
        'You know 会 as “can”. As a noun it means **meeting**: 开会 is “to hold a meeting”, 有一个会 “there is a meeting”.',
        'The noun follows 个 or a verb like 开. The verb “can” is followed by another verb.',
        '开会 comes apart: 开了两个小时**会**.',
      ],
      examples: sentences(`
我们 下午 开会。 | We have a meeting in the afternoon.
经理 正在 开会。 | The manager is in a meeting.`),
      checks: [
        { id: 'o29-5', kind: 'judge', q: 'What does 我有一个会 mean?', en: '我有一个会', options: ['I have a meeting.', 'I can do one.', 'I have one job.'], why: 'After 一个 there must be a noun.' },
        { id: 'o29-6', kind: 'judge', q: 'Which sentence is correct?', en: 'We had a two-hour meeting.', options: ['我们开了两个小时会。', '我们开会了两个小时会。', '我们两个小时开了。'], why: 'The duration goes between 开 and 会.' },
      ],
    },
  ],
  sentences: sentences(`
我 的 办公室 在 三 层。 | My office is on the third storey. | 我 的 办公室 在 三 楼。
同事 都 去 开会 了。 | My colleagues have all gone to a meeting.
经理 给 我 发 了 一 个 邮件。 | The manager sent me an email.
你 收到 我 的 邮件 了 吗？ | Have you received my email?
请 检查 一下 邮箱。 | Please check the mailbox.
今天 的 会议 很 重要。 | Today's meeting is important.
我们 的 主要 问题 是 时间。 | Our main problem is time.
电脑 坏 了， 怎么办？ | The computer is broken, what should we do?
我 有 一 个 好 办法。 | I have a good solution.
你 必须 先 开机。 | You must switch it on first.
看 电影 的 时候 请 关机。 | Please switch off your phone when you watch a film.
别 急， 我 来 办。 | Don't be impatient, I will handle it.
他 已经 完成 了 工作。 | He has already completed the work.
问题 解决 了。 | The problem is solved.
我 每 天 收 很 多 邮件。 | I receive many emails every day.`),
  dialogue: {
    title: 'A problem before the meeting',
    lines: [
      { who: 'Anna', t: '我 的 电脑 不 能 开机， 怎么办？', en: 'My computer will not switch on, what should I do?' },
      { who: 'Colleague', t: '别 急。 会议 几 点 开始？', en: 'Don’t worry. What time does the meeting start?' },
      { who: 'Anna', t: '十 点。 经理 说 这 个 会议 很 重要。', en: 'At ten. The manager says this meeting is important.' },
      { who: 'Colleague', t: '你 可以 先 开 我 的 电脑。', en: 'You can switch on my computer first.' },
      { who: 'Anna', t: '太 好 了！ 但是 我 必须 看 昨天 的 邮件。', en: 'Great! But I must look at yesterday’s email.' },
      { who: 'Colleague', t: '没 问题， 在 我 的 电脑 上 也 能 打开 邮箱。', en: 'No problem, you can open your mailbox on my computer too.' },
    ],
    questions: [
      { q: 'What is wrong?', options: ['The computer does not switch on', 'The email was not sent', 'Anna is late'] },
      { q: 'How do they solve it?', options: ['Anna uses a colleague’s computer', 'They start the meeting later', 'Anna buys a new computer'] },
    ],
  },
}
