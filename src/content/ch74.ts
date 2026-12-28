import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch74: Chapter = {
  id: 'c74',
  level: 4,
  title: 'Business and industry',
  zh: '做生意',
  goal: 'Talk about companies, growth, technology and advertising.',
  sounds: {
    title: 'To become, to be called',
    body: [
      '**chéngwéi** “to become” rises twice. **chēngwéi** “to be called” starts high.',
      '**jiārù** “to join” starts high and falls. **jiǎrú** “if” starts low and rises.',
    ],
    groups: soundGroups(`
成为 chéngwéi, 称为 chēngwéi
加入 jiārù, 假如 jiǎrú`),
  },
  words: words(`
生意 | shēngyi | business, trade
工厂 | gōngchǎng | factory
厂 | chǎng | factory (short form)
工人 | gōngrén | worker
经济 | jīngjì | economy; economic
增长 | zēngzhǎng | to grow; growth
增加 | zēngjiā | to increase
降低 | jiàngdī | to lower, to reduce
提供 | tígōng | to provide, to offer
产生 | chǎnshēng | to produce, to give rise to
管理 | guǎnlǐ | to manage; management
管 | guǎn | to be in charge of, to look after
技术 | jìshù | technology, skill
推出 | tuīchū | to launch, to bring out
广告 | guǎnggào | advertisement
吸引 | xīyǐn | to attract
成为 | chéngwéi | to become
大大 | dàdà | greatly
随着 | suízhe | along with, as
大量 | dàliàng | a large quantity of
目标 | mùbiāo | goal, target
加快 | jiākuài | to speed up
加强 | jiāqiáng | to strengthen
用来 | yònglái | to be used to
用于 | yòngyú | to be used for (written)
现有 | xiànyǒu | existing, current`),
  grammar: [
    {
      title: 'As things change: 随着',
      pattern: '随着 + noun + 的 + change，result',
      body: [
        '**随着** opens a sentence with one change and the main part names another: **随着**经济的增长，生活越来越好.',
        'What follows is a noun phrase: put **的** before the verb that names the change.',
      ],
      examples: sentences(`
随着 技术 的 发展， 生活 越 来 越 方便。 | As technology develops, life gets more and more convenient.
随着 年龄 的 增长， 他 变 得 很 有 耐心。 | As he grew older he became patient.`),
      checks: [
        { id: 'h74-1', kind: 'judge', q: 'Which sentence is correct?', en: 'As the economy grew, incomes rose.', options: ['随着经济的增长，收入提高了。', '随着经济很增长，收入提高了。', '经济随着增长，收入的提高了。'], why: '随着 + noun + 的 + change.' },
        { id: 'h74-2', kind: 'gap', q: '___ 天气变冷，来游泳的人少了。', en: 'As the weather got colder, fewer people came to swim.', options: ['随着', '随便', '顺便'], why: '随着 is “along with”.' },
      ],
    },
    {
      title: 'Up, down, faster, stronger',
      pattern: '增加 / 增长 · 降低 / 减少 · 加快 · 加强',
      body: [
        '**增加** and **减少** are about quantity: **增加**人数. **增长** is steady growth: 经济**增长**.',
        '**降低** and **提高** are about level: **降低**价格, **提高**水平.',
        '**加快** goes with speed, **加强** with work, study or management.',
      ],
      examples: sentences(`
工厂 增加 了 一 百 个 工人。 | The factory took on a hundred more workers.
我们 要 降低 费用， 加强 管理。 | We must lower costs and improve management.`),
      checks: [
        { id: 'h74-3', kind: 'gap', q: '我们应该 ___ 速度，否则会迟到。', en: 'We should speed up, otherwise we will be late.', options: ['加快', '加强', '增加'], why: 'Speed takes 加快.' },
        { id: 'h74-4', kind: 'gap', q: '这家店想 ___ 价格来吸引顾客。', en: 'This shop wants to attract customers by lowering prices.', options: ['降低', '减少', '下降'], why: 'A price is a level, and 降低 can take an object.' },
      ],
    },
    {
      title: 'What it is for: 用来 and 用于',
      pattern: 'thing + 用来 + verb · thing + 用于 + noun',
      body: [
        '**用来** is followed by a verb: 这个房间**用来**开会.',
        '**用于** is written style and is usually followed by a noun: 这种材料**用于**…',
      ],
      examples: sentences(`
这 台 电脑 用来 做 广告。 | This computer is used for making advertisements.
这 种 技术 用于 环保。 | This technology is used for environmental protection.`),
      checks: [
        { id: 'h74-5', kind: 'gap', q: '这台电脑是 ___ 上网的。', en: 'This computer is used for going online.', options: ['用来', '起来', '后来'], why: 'A verb follows, so 用来.' },
        { id: 'h74-6', kind: 'judge', q: 'Which sentence is correct?', en: 'This bag is for clothes.', options: ['这个袋子用来放衣服。', '这个袋子放衣服用来。', '用来这个袋子衣服放。'], why: 'thing + 用来 + verb + object.' },
      ],
    },
  ],
  sentences: sentences(`
他 在 上海 做 生意。 | He does business in Shanghai.
我 爸爸 在 工厂 工作。 | My dad works in a factory.
这个 厂 有 两 千 个 工人。 | This factory has two thousand workers.
这个 城市 的 经济 发展 得 很 快。 | The economy of this city is developing quickly.
酒店 给 客人 提供 免费 早餐。 | The hotel offers guests a free breakfast.
压力 太 大 会 产生 健康 问题。 | Too much stress leads to health problems.
这个 部门 由 她 管理。 | This department is managed by her.
在 我们 家， 妈妈 管 钱。 | In our family Mum looks after the money.
公司 推出 了 一 种 新 手机。 | The company has launched a new phone.
电视 上 的 广告 太 多 了。 | There are too many advertisements on television.
那里 的 美景 吸引 了 很 多 游客。 | The beautiful scenery there attracted many tourists.
我 想 成为 一 名 医生。 | I want to become a doctor.
新 方法 大大 提高 了 速度。 | The new method has greatly increased the speed.
我们 要 加快 速度， 否则 做 不 完。 | We must speed up, otherwise we will not finish.
工厂 每 天 要 用 大量 的 水。 | The factory uses a large quantity of water every day.
我 今年 的 目标 是 学 会 游泳。 | My goal for this year is to learn to swim.
现有 的 材料 不 够。 | The existing material is not enough.`),
  dialogue: {
    title: 'A new product',
    lines: [
      { who: 'Manager', t: '今年 的 生意 不错， 收入 增长 了 很 多。', en: 'Business is good this year, our income has grown a lot.' },
      { who: 'Li Ming', t: '是 啊， 新 广告 吸引 了 大量 顾客。', en: 'Yes, the new advertisement attracted a large number of customers.' },
      { who: 'Manager', t: '明年 的 目标 是 推出 三 种 新 商品。', en: 'Next year\'s goal is to launch three new products.' },
      { who: 'Li Ming', t: '那 工厂 要 增加 工人 吗？', en: 'Then does the factory need more workers?' },
      { who: 'Manager', t: '不用， 随着 技术 的 提高， 现有 的 工人 就 够 了。', en: 'No, as the technology improves the workers we have are enough.' },
      { who: 'Li Ming', t: '太 好 了， 这样 也 能 降低 费用。', en: 'Great, that lowers the costs too.' },
    ],
    questions: [
      { q: 'What brought more customers?', options: ['The new advertisement', 'Lower prices', 'A new shop'] },
      { q: 'Why are no new workers needed?', options: ['The technology is better', 'Business is bad', 'The factory is closing'] },
    ],
  },
}
