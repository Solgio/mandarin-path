import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch73: Chapter = {
  id: 'c73',
  level: 4,
  title: 'In the office',
  zh: '加班',
  goal: 'Handle documents, tasks and overtime.',
  sounds: {
    title: 'Copies, answers and seconds',
    body: [
      '**fùyìn** “to photocopy” has two falling tones. Say it like two short orders.',
      'In **tōngzhī** both tones are high and level.',
    ],
    groups: soundGroups(`
复合 fùhé, 符合 fúhé
同时 tóngshí, 同事 tóngshì
指定 zhǐdìng, 制定 zhìdìng`),
  },
  words: words(`
加班 | jiābān | to work overtime
办公 | bàngōng | to work (in an office)
办理 | bànlǐ | to handle, to go through (formalities)
办事 | bànshì | to run errands, to handle affairs
负责 | fùzé | to be responsible for
负责人 | fùzérén | person in charge
打印 | dǎyìn | to print
打印机 | dǎyìnjī | printer
复印 | fùyìn | to photocopy
文件 | wénjiàn | document, file
材料 | cáiliào | material
资料 | zīliào | data, material, documents
任务 | rènwu | task
部门 | bùmén | department
通知 | tōngzhī | to notify; notice
出差 | chūchāi | to go on a business trip
辛苦 | xīnkǔ | hard, exhausting; to work hard
压力 | yālì | pressure, stress
压 | yā | to press, to weigh on
共同 | gòngtóng | common, joint; together
同时 | tóngshí | at the same time
由 | yóu | by, from (names who does it)
继续 | jìxù | to continue
再次 | zàicì | once more
秒 | miǎo | second (of time)`),
  grammar: [
    {
      title: 'Who is in charge: 由 and 负责',
      pattern: 'thing + 由 + person + 负责 / verb · person + 负责 + thing',
      body: [
        '**由** points to the person whose job it is: 这个任务**由**我负责.',
        'It is not 被: nothing bad happens to anyone, only the roles are clear.',
      ],
      examples: sentences(`
这个 任务 由 你 负责。 | You are in charge of this task.
我 负责 准备 会议 材料。 | I am responsible for preparing the meeting papers.`),
      checks: [
        { id: 'h73-1', kind: 'gap', q: '这次会议 ___ 李经理介绍计划。', en: 'At this meeting Manager Li will present the plan.', options: ['由', '被', '把'], why: '由 names the person whose job it is.' },
        { id: 'h73-2', kind: 'judge', q: 'Which sentence is correct?', en: 'She is in charge of this department.', options: ['这个部门由她负责。', '这个部门她由负责。', '由这个部门负责她。'], why: '由 stands before the person.' },
      ],
    },
    {
      title: 'At the same time: 同时',
      pattern: 'A，同时 + B · 在 … 的同时',
      body: [
        '**同时** links two things that happen together, or adds a second point: “and also”.',
        '一边 … 一边 needs one person doing two actions. 同时 works for different people too.',
      ],
      examples: sentences(`
他们 俩 同时 到 了 办公室。 | The two of them reached the office at the same time.
他 是 经理， 同时 也 是 我 的 朋友。 | He is the manager and also my friend.`),
      checks: [
        { id: 'h73-3', kind: 'judge', q: 'Which sentence is correct?', en: 'The two of them spoke at the same time.', options: ['他们俩同时说话了。', '同时他们俩说话了一边。', '他们俩说话同时了。'], why: '同时 stands before the verb.' },
        { id: 'h73-4', kind: 'gap', q: '她学习的 ___ 还在打工。', en: 'While studying she also has a job.', options: ['同时', '同事', '小时'], why: '同时 is “at the same time”; 同事 is “colleague”.' },
      ],
    },
    {
      title: 'Go on, once more: 继续 and 再次',
      pattern: '继续 + verb · 再次 + verb',
      body: [
        '**继续** carries on something that was not finished: 休息以后**继续**开会.',
        '**再次** repeats something and is formal: **再次**感谢大家. In speech use 再 for the future and 又 for the past.',
      ],
      examples: sentences(`
我们 休息 十 分钟， 然后 继续 开会。 | We take a ten-minute break, then go on with the meeting.
再次 感谢 您 的 帮助。 | Thank you once again for your help.`),
      checks: [
        { id: 'h73-5', kind: 'gap', q: '雨停了，比赛 ___ 。', en: 'The rain has stopped, the match goes on.', options: ['继续', '再次', '同时'], why: 'An interrupted match 继续.' },
        { id: 'h73-6', kind: 'judge', q: 'Which one is formal?', en: 'Welcome back!', options: ['欢迎您再次来北京。', '你又来北京了！', '你再来玩儿吧！'], why: '再次 belongs to formal language.' },
      ],
    },
  ],
  sentences: sentences(`
这个 星期 我 每 天 加班 到 九 点。 | This week I work overtime until nine every day.
他 在 家 里 办公。 | He works from home.
办理 护照 要 多 长 时间？ | How long does it take to get a passport?
爸爸 出去 办事 了。 | Dad has gone out on some business.
您 是 这里 的 负责人 吗？ | Are you the person in charge here?
请 帮 我 打印 两 份。 | Please print two copies for me.
打印机 又 坏 了！ | The printer is broken again!
我 要 复印 身份证。 | I need to photocopy my ID card.
文件 在 你 的 桌子 上。 | The document is on your desk.
这些 资料 我 看 了 三 遍。 | I have read this material three times.
今天 的 任务 是 收拾 办公室。 | Today's task is tidying up the office.
你 在 哪个 部门 工作？ | Which department do you work in?
公司 通知 大家 明天 放假。 | The company has told everybody that tomorrow is a day off.
他 经常 去 上海 出差。 | He often goes to Shanghai on business.
大家 辛苦 了！ | Thank you all for your hard work!
年底 工作 压力 很 大。 | There is a lot of pressure at work at the end of the year.
别 把 东西 压 在 我 的 帽子 上。 | Do not put things on top of my hat.
保护 环境 是 我们 共同 的 任务。 | Protecting the environment is our common task.
请 等 我 三 十 秒。 | Please wait for me for thirty seconds.`),
  dialogue: {
    title: 'Late at the office',
    lines: [
      { who: 'Anna', t: '都 九 点 了， 你 还 在 加班？', en: 'It is nine already, and you are still working?' },
      { who: 'Li Ming', t: '明天 要 开会， 材料 由 我 准备。', en: 'There is a meeting tomorrow and I have to prepare the papers.' },
      { who: 'Anna', t: '辛苦 了！ 要 我 帮忙 吗？', en: 'You work so hard! Do you need any help?' },
      { who: 'Li Ming', t: '你 能 帮 我 复印 这些 文件 吗？ 打印机 坏 了。', en: 'Can you photocopy these documents? The printer is broken.' },
      { who: 'Anna', t: '没 问题。 复印 多少 份？', en: 'No problem. How many copies?' },
      { who: 'Li Ming', t: '十 五 份。 谢谢！ 明天 我 出差， 今天 必须 完成。', en: 'Fifteen. Thank you! I am going on a business trip tomorrow, it has to be done today.' },
    ],
    questions: [
      { q: 'Why is Li Ming still at work?', options: ['He is preparing a meeting', 'He lost a file', 'The boss is there'] },
      { q: 'What does Anna do?', options: ['She copies documents', 'She repairs the printer', 'She goes home'] },
    ],
  },
}
