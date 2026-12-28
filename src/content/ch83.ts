import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch83: Chapter = {
  id: 'c83',
  level: 4,
  title: 'Saving and counting',
  zh: '节约用水',
  goal: 'Save money and resources, queue, and count all sorts of things.',
  sounds: {
    title: 'Thanks and saving',
    body: [
      '**jiéyuē** “to save” rises and then stays high. Do not let the second syllable fall.',
      'In the first row all four tones appear. Say them slowly in order.',
    ],
    groups: soundGroups(`
不知 bùzhī, 不值 bùzhí, 不止 bùzhǐ, 布置 bùzhì
接触 jiēchù, 解除 jiěchú, 杰出 jiéchū`),
  },
  words: words(`
节约 | jiéyuē | to save, to use sparingly
浪费 | làngfèi | to waste
零花钱 | línghuāqián | pocket money
存 | cún | to save (money), to store
算 | suàn | to calculate; to count as
数 | shù | number
克 | kè | gram
千克 | qiānkè | kilogram
量 | liáng | to measure
倍 | bèi | times, -fold
步 | bù | step
项 | xiàng | item; (measure word for tasks, rules)
片 | piàn | slice; (measure word for flat things)
趟 | tàng | (measure word for trips)
列 | liè | to list; row; (measure word for trains)
排 | pái | row; to arrange in a line
排队 | páiduì | to queue
组 | zǔ | group; to form
小组 | xiǎozǔ | small group, team
内 | nèi | inside, within
以内 | yǐnèi | within, less than
共 | gòng | altogether, in total
整 | zhěng | whole; exactly
整个 | zhěnggè | the whole
任何 | rènhé | any`),
  grammar: [
    {
      title: 'Times as much: 倍',
      pattern: 'A 是 B 的 + number + 倍 · 比 B 多 + number + 倍',
      body: [
        '这个房间**是**那个**的两倍**: twice as large.',
        'With 比 and 多 only the **extra** part counts: **比**去年**多一倍** is also twice as much.',
      ],
      examples: sentences(`
今年 的 人数 是 去年 的 两 倍。 | There are twice as many people as last year.
市区 的 房租 比 这里 贵 一 倍。 | The rent in the centre is double what it is here.`),
      checks: [
        { id: 'h83-1', kind: 'judge', q: 'A costs 10 yuan. B 是 A 的三倍。 What does B cost?', en: '三倍', options: ['30 yuan', '40 yuan', '13 yuan'], why: '是 … 的三倍 is three times the amount.' },
        { id: 'h83-2', kind: 'judge', q: 'A costs 10 yuan. B 比 A 贵一倍。 What does B cost?', en: '贵一倍', options: ['20 yuan', '10 yuan', '11 yuan'], why: '贵一倍 adds the full amount once.' },
      ],
    },
    {
      title: 'Any: 任何',
      pattern: '任何 + noun + 都 / 也',
      body: [
        '**任何** stands before a noun without a measure word: **任何**人, **任何**问题.',
        '都 or 也 usually follows. In speech people often say 什么 … 都 instead.',
      ],
      examples: sentences(`
任何 人 都 可以 参加。 | Anybody can take part.
他 没有 任何 问题。 | He has no problems at all.`),
      checks: [
        { id: 'h83-3', kind: 'judge', q: 'Which sentence is correct?', en: 'You can come at any time.', options: ['你任何时候都可以来。', '你都任何时候可以来。', '你可以来任何都时候。'], why: '任何 + noun + 都 + verb.' },
        { id: 'h83-4', kind: 'gap', q: '我今天不想见 ___ 人。', en: 'I do not want to see anybody today.', options: ['任何', '所有个', '为什么'], why: '任何人 is “anybody”.' },
      ],
    },
    {
      title: 'More measure words: 趟, 片, 项, 步',
      pattern: 'number + measure word + noun',
      body: [
        '**趟** counts trips: 去了一**趟**上海. **片** counts flat, thin things: 一**片**面包, 两**片**药.',
        '**项** counts tasks, rules and sports: 三**项**任务. **步** counts steps: 走了一万**步**.',
      ],
      examples: sentences(`
我 今天 去 了 两 趟 银行。 | I went to the bank twice today.
早饭 我 吃 了 两 片 面包。 | I had two slices of bread for breakfast.`),
      checks: [
        { id: 'h83-5', kind: 'gap', q: '大夫说一天吃三 ___ 药。', en: 'The doctor says to take three tablets a day.', options: ['片', '趟', '步'], why: 'Tablets are flat: 片.' },
        { id: 'h83-6', kind: 'gap', q: '我下午要回家一 ___ 。', en: 'I have to go home for a moment this afternoon.', options: ['趟', '项', '片'], why: 'A trip there and back is 趟.' },
      ],
    },
  ],
  sentences: sentences(`
洗 手 的 时候 要 节约 用 水。 | Save water when you wash your hands.
别 浪费 食物。 | Do not waste food.
妈妈 每 个 星期 给 我 二 十 块 零花钱。 | Mum gives me twenty yuan pocket money every week.
他 把 钱 存 在 银行 里。 | He keeps his money in the bank.
你 算 一下 一共 多少 钱。 | Work out how much it is altogether.
请 写 一 个 一 百 以内 的 数。 | Please write a number below a hundred.
一 千克 就 是 一 千 克。 | One kilogram is a thousand grams.
大夫 给 孩子 量 了 身高。 | The doctor measured the child's height.
护士 给 我 量 了 体温。 | The nurse took my temperature.
我 每 天 走 一 万 步。 | I walk ten thousand steps every day.
今天 有 三 项 任务。 | There are three tasks today.
一 列 火车 进 站 了。 | A train is coming into the station.
我们 坐 在 第 一 排。 | We are sitting in the first row.
买 票 要 排队。 | You have to queue for tickets.
我们 小组 有 四 个 人， 你 在 哪 一 组？ | There are four people in our group, which group are you in?
这里 禁止 入 内。 | No entry.
请 在 三 天 以内 回复。 | Please reply within three days.
我们 班 共 有 三 十 个 学生。 | There are thirty students in our class in total.
现在 是 九 点 整。 | It is exactly nine o'clock.
他 整个 周末 都 在 睡觉。 | He slept the whole weekend.`),
  dialogue: {
    title: 'Where has the money gone?',
    lines: [
      { who: 'Anna', t: '奇怪， 我 的 钱 又 花 完 了。', en: 'Strange, my money is all gone again.' },
      { who: 'Li Ming', t: '我们 来 算 一 算。 咖啡 呢？', en: 'Let\'s work it out. What about coffee?' },
      { who: 'Anna', t: '每 天 两 杯， 一共 六 十 块。', en: 'Two cups a day, sixty yuan in all.' },
      { who: 'Li Ming', t: '一 个 月 就 是 一 千 八 百！ 比 你 的 饭 钱 多 一 倍。', en: 'That is one thousand eight hundred a month! Twice what you spend on food.' },
      { who: 'Anna', t: '啊？ 太 浪费 了！ 我 要 开始 存 钱。', en: 'What? What a waste! I will start saving.' },
      { who: 'Li Ming', t: '好。 那 今天 的 咖啡……？', en: 'Good. So today\'s coffee…?' },
      { who: 'Anna', t: '你 请客！', en: 'It is on you!' },
    ],
    questions: [
      { q: 'What does Anna spend too much on?', options: ['Coffee', 'Clothes', 'Taxis'] },
      { q: 'How much is that a month?', options: ['1,800 yuan', '600 yuan', '60 yuan'] },
    ],
  },
}
