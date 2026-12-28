import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch66: Chapter = {
  id: 'c66',
  level: 4,
  title: 'At the airport',
  zh: '飞机推迟了',
  goal: 'Check in, pass security and cope with delays.',
  sounds: {
    title: 'Boarding, register, grade',
    body: [
      'Three words with the same letters: **dēngjī**, **dēngjì**, **děngjí**. At the airport you want the first one.',
      '**qǔ** has ü, not u: after q the two dots are left out in writing.',
    ],
    groups: soundGroups(`
登机 dēngjī, 登记 dēngjì, 等级 děngjí
推出 tuīchū, 退出 tuìchū`),
  },
  words: words(`
登机 | dēngjī | to board a plane
航班 | hángbān | flight
降落 | jiàngluò | to land
转机 | zhuǎnjī | to change planes
转 | zhuǎn | to turn, to change
安检 | ānjiǎn | security check
证件 | zhèngjiàn | (identity) papers
证 | zhèng | certificate, card (in compounds)
身份证 | shēnfènzhèng | ID card
出口 | chūkǒu | exit; to export
入口 | rùkǒu | entrance
入 | rù | to enter (written)
取 | qǔ | to fetch, to pick up
推迟 | tuīchí | to postpone, to delay
取消 | qǔxiāo | to cancel
国籍 | guójí | nationality
出行 | chūxíng | to travel, to go out
大厅 | dàtīng | hall, lobby
目的地 | mùdìdì | destination
等到 | děngdào | to wait until; by the time
提前 | tíqián | in advance, ahead of time
准时 | zhǔnshí | punctual, on time
到来 | dàolái | to arrive; arrival
之前 | zhīqián | before
之后 | zhīhòu | after
乘客 | chéngkè | passenger
乘坐 | chéngzuò | to travel by, to ride
乘 | chéng | to travel by; times (in multiplication)
*睡着 | shuìzháo | to fall asleep`),
  grammar: [
    {
      title: 'Before and after: 之前 and 之后',
      pattern: 'time / event + 之前 / 之后',
      body: [
        'They follow the event: 登机**之前**, 三天**之后**. They are a bit more formal than 以前 and 以后.',
        '以前 alone can mean “in the past”. **之前** alone means “before that”.',
      ],
      examples: sentences(`
登机 之前 要 过 安检。 | You have to go through security before boarding.
飞机 起飞 之后， 请 不要 打 电话。 | After take-off please do not make phone calls.`),
      checks: [
        { id: 'h66-1', kind: 'judge', q: 'Which sentence is correct?', en: 'Wash your hands before eating.', options: ['吃饭之前要洗手。', '之前吃饭要洗手。', '吃饭要之前洗手。'], why: '之前 follows the event.' },
        { id: 'h66-2', kind: 'gap', q: '下课 ___ 我去找你。', en: 'I will come to you after class.', options: ['之后', '然后', '后来'], why: 'After an event use 之后 or 以后.' },
      ],
    },
    {
      title: 'Early, on time, late: 提前, 准时, 推迟',
      pattern: '提前 / 推迟 + amount of time',
      body: [
        '**提前** and **推迟** take the length of time after them: **提前**两个小时到, **推迟**一天.',
        '**准时** has no amount: 飞机**准时**起飞.',
      ],
      examples: sentences(`
请 提前 两 个 小时 到 机场。 | Please be at the airport two hours early.
会议 推迟 到 下 个 星期 了。 | The meeting has been put off until next week.`),
      checks: [
        { id: 'h66-3', kind: 'gap', q: '航班 ___ 了一个小时，我们要等。', en: 'The flight has been delayed by an hour, we have to wait.', options: ['推迟', '提前', '准时'], why: 'A delay is 推迟.' },
        { id: 'h66-4', kind: 'judge', q: 'Which sentence is correct?', en: 'We arrived ten minutes early.', options: ['我们提前十分钟到了。', '我们十分钟提前到了。', '我们到了提前十分钟。'], why: 'The amount follows 提前, and the verb comes last.' },
      ],
    },
    {
      title: 'Travelling by: 乘, 乘坐, 坐',
      pattern: '乘 / 乘坐 / 坐 + vehicle + 去 + place',
      body: [
        '**坐** is what people say. **乘坐** and **乘** are what signs and announcements say.',
        'Signs love short words: **入口** “way in”, **出口** “way out”, 请勿… “please do not”.',
      ],
      examples: sentences(`
欢迎 乘坐 本 次 航班。 | Welcome aboard this flight.
你 可以 先 乘 地铁， 再 转 公交车。 | You can take the underground first and then change to a bus.`),
      checks: [
        { id: 'h66-5', kind: 'judge', q: 'You tell a friend how you got here.', en: 'by bus', options: ['我坐公交车来的。', '我乘坐本次公交车来的。', '我入公交车来的。'], why: 'In conversation use 坐.' },
        { id: 'h66-6', kind: 'gap', q: '请从二号 ___ 进来。', en: 'Please come in through entrance two.', options: ['入口', '出口', '路口'], why: '入 is “enter”.' },
      ],
    },
  ],
  sentences: sentences(`
请 问， 登机 口 在 哪儿？ | Excuse me, where is the boarding gate?
我们 的 航班 是 上午 九 点 的。 | Our flight is at nine in the morning.
飞机 半 个 小时 以后 降落。 | The plane lands in half an hour.
安检 的 时候 要 把 电脑 拿 出来。 | At security you have to take out your computer.
请 把 证件 准备 好。 | Please have your papers ready.
学生 证 可以 买 便宜 的 票。 | With a student card you can buy cheaper tickets.
住 酒店 要 带 身份证。 | You need your ID card to stay at a hotel.
出口 在 大厅 的 左边。 | The exit is on the left of the hall.
请 在 这里 取 行李。 | Please pick up your luggage here.
因为 下 大 雪， 航班 取消 了。 | The flight was cancelled because of heavy snow.
你 的 国籍 是 什么？ | What is your nationality?
节假日 出行 的 人 特别 多。 | A lot of people travel on public holidays.
我们 终于 到 了 目的地。 | We have finally reached our destination.
等到 他 来 的 时候， 飞机 已经 起飞 了。 | By the time he came the plane had already taken off.
大家 都 在 等 新年 的 到来。 | Everybody is waiting for the arrival of the new year.
乘客 们 请 坐 好。 | Passengers, please take your seats.
我 太 累 了， 在 飞机 上 睡着 了。 | I was so tired that I fell asleep on the plane.
坐 这个 航班 不用 转机。 | You do not have to change planes on this flight.
没有 票 不 能 入 场。 | No entry without a ticket.
请 从 左边 的 入口 进去。 | Please go in through the entrance on the left.
二 乘 三 是 六。 | Two times three is six.`),
  dialogue: {
    title: 'Delayed',
    lines: [
      { who: 'Anna', t: '请问， 去 上海 的 航班 准时 起飞 吗？', en: 'Excuse me, is the flight to Shanghai leaving on time?' },
      { who: 'Clerk', t: '对不起， 因为 天气 不 好， 推迟 两 个 小时。', en: 'Sorry, because of the bad weather it is delayed by two hours.' },
      { who: 'Anna', t: '两 个 小时？ 我 在 上海 还 要 转机！', en: 'Two hours? I have to change planes in Shanghai!' },
      { who: 'Clerk', t: '别 着急， 请 给 我 看 一下 您 的 证件。 我 帮 您 换 一 个 航班。', en: 'Do not worry, please show me your papers. I will change your flight.' },
      { who: 'Anna', t: '太 感谢 了！ 那 我 的 行李 呢？', en: 'Thank you so much! And my luggage?' },
      { who: 'Clerk', t: '到 了 目的地 之后 再 取 就 行 了。', en: 'You can pick it up when you get to your destination.' },
    ],
    questions: [
      { q: 'Why is the flight delayed?', options: ['Bad weather', 'A strike', 'A lost passenger'] },
      { q: 'Where does Anna pick up her luggage?', options: ['At her destination', 'In Shanghai', 'Here'] },
    ],
  },
}
