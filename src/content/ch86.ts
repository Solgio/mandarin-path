import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch86: Chapter = {
  id: 'c86',
  level: 4,
  title: 'Getting ready for the feast',
  zh: '祝贺你',
  goal: 'Prepare a celebration, book, call a repairman and congratulate.',
  sounds: {
    title: 'Short falls and long highs',
    body: [
      'A falling first syllable is short and sharp, a high one is long and even.',
      'In the second row, **shìli** ends in a light syllable.',
    ],
    groups: soundGroups(`
去世 qùshì, 趋势 qūshì
实力 shílì, 势力 shìli, 失利 shīlì`),
  },
  words: words(`
师傅 | shīfu | (polite address for skilled workers); master
上门 | shàngmén | to come to somebody’s home
装 | zhuāng | to install; to pack; to pretend
顺利 | shùnlì | smooth, without problems
祝贺 | zhùhè | to congratulate
红包 | hóngbāo | red envelope (with money)
假 | jiǎ | false, fake
可惜 | kěxī | what a pity
多样 | duōyàng | varied, diverse
干活儿 | gànhuór | to work (with one’s hands)
背 | bēi | to carry on one’s back
背包 | bēibāo | backpack
订 | dìng | to book, to order
定 | dìng | to fix, to decide
估计 | gūjì | to estimate, to reckon
剩 | shèng | to be left over
赶 | gǎn | to hurry, to rush for
赶上 | gǎnshàng | to catch up with, to be in time for
就是 | jiùshì | exactly; it is just that; even if
也许 | yěxǔ | perhaps
加上 | jiāshàng | to add; plus
功夫 | gōngfu | kung fu; skill; effort
道 | dào | (measure word for dishes, questions); way
待 | dāi | to stay (somewhere)`),
  grammar: [
    {
      title: 'Perhaps, probably, I reckon: 也许, 可能, 大概, 估计',
      pattern: '也许 / 可能 / 大概 + sentence · 我估计 + sentence',
      body: [
        '**也许** and 可能 leave it open, 大概 is more likely. **我估计** shows that you worked it out.',
        '也许 may stand before or after the subject.',
      ],
      examples: sentences(`
也许 他 今天 不 来 了。 | Perhaps he is not coming today.
我 估计 要 两 个 小时 才 能 装 好。 | I reckon it will take two hours to install.`),
      checks: [
        { id: 'h86-1', kind: 'judge', q: 'Which one is the least certain?', en: 'He is coming.', options: ['他也许会来。', '他肯定会来。', '他一定会来。'], why: '也许 is “perhaps”.' },
        { id: 'h86-2', kind: 'gap', q: '从这里到机场，我 ___ 要一个小时。', en: 'From here to the airport, I reckon it takes an hour.', options: ['估计', '也许是', '决定'], why: '我估计 introduces your estimate.' },
      ],
    },
    {
      title: 'To book and to fix: 订 and 定',
      pattern: '订 + ticket, room, table · 定 + time, place',
      body: [
        'They sound the same. **订** reserves something: **订**票, **订**房间. **定** settles something: **定**时间.',
        'After a verb, 定 means “firmly”: 说**定**了 “that\'s settled”.',
      ],
      examples: sentences(`
我 订 了 一 张 六 个 人 的 桌子。 | I have booked a table for six.
时间 定 在 星期 六 晚上。 | The time is set for Saturday evening.`),
      checks: [
        { id: 'h86-3', kind: 'gap', q: '我想 ___ 两张去上海的机票。', en: 'I would like to book two plane tickets to Shanghai.', options: ['订', '定', '等'], why: 'Tickets are booked: 订.' },
        { id: 'h86-4', kind: 'gap', q: '见面的地点还没 ___ 下来。', en: 'The meeting place has not been fixed yet.', options: ['定', '订', '停'], why: 'A decision is 定.' },
      ],
    },
    {
      title: 'To be left over: 剩',
      pattern: '(还)剩 + amount · verb + 剩 + 的',
      body: [
        '**剩** or **剩下** gives what remains: 只**剩**五分钟了.',
        '吃**剩**的饭 are leftovers. **赶** is to hurry, **赶上** to make it in time.',
      ],
      examples: sentences(`
还 剩 三 道 题 没 做。 | There are still three questions left to do.
快 跑， 还 能 赶上 最后 一 班 车！ | Run, we can still catch the last bus!`),
      checks: [
        { id: 'h86-5', kind: 'judge', q: 'Which sentence is correct?', en: 'There are only two dumplings left.', options: ['只剩两个饺子了。', '只两个饺子剩了吗了。', '两个只饺子剩。'], why: '剩 + amount.' },
        { id: 'h86-6', kind: 'gap', q: '我们没 ___ 火车，只好坐大巴。', en: 'We did not catch the train and had to take the coach.', options: ['赶上', '剩下', '装上'], why: '赶上 is “to be in time for”.' },
      ],
    },
  ],
  sentences: sentences(`
师傅， 去 火车 站 多少 钱？ | Driver, how much is it to the station?
修 空调 的 师傅 明天 上门。 | The man who repairs air conditioners is coming tomorrow.
我 的 电脑 装 了 新 的 地图。 | A new map is installed on my computer.
祝 你 工作 顺利！ | I hope your work goes smoothly!
祝贺 你 找 到 了 新 工作！ | Congratulations on your new job!
过年 的 时候 孩子 们 能 得到 红包。 | At New Year children get red envelopes.
这个 牌子 的 包 是 假 的。 | The bag of this brand is a fake.
真 可惜， 你 没 看 到 那 场 演出。 | What a pity that you missed that show.
这个 城市 的 文化 丰富 多样。 | The culture of this city is rich and varied.
爸爸 正在 院子 里 干活儿。 | Dad is working in the yard.
弟弟 背 着 书包 去 上学。 | My little brother goes to school with his bag on his back.
我 的 背包 太 重 了。 | My backpack is too heavy.
我们 要 赶 八 点 的 飞机。 | We have to catch the eight o'clock plane.
他 就是 我 说 过 的 那个 人。 | He is the very person I told you about.
加上 我， 一共 有 七 个 人。 | Including me there are seven people.
他 从 小 就 学 中国 功夫。 | He has learned kung fu since he was little.
这 道 菜 是 我 自己 做 的。 | I made this dish myself.
我 想 在 家 待 一 天， 哪儿 也 不 去。 | I want to stay at home for a day and go nowhere.`),
  dialogue: {
    title: 'The birthday dinner',
    lines: [
      { who: 'Li Ming', t: '爷爷 的 生日 晚餐， 你 订 餐厅 了 吗？', en: 'Grandpa\'s birthday dinner, have you booked a restaurant?' },
      { who: 'Wang Fang', t: '订 了， 时间 定 在 晚上 六 点。', en: 'Yes, it is set for six in the evening.' },
      { who: 'Li Ming', t: '一共 多少 人？', en: 'How many people in all?' },
      { who: 'Wang Fang', t: '加上 亲戚， 估计 有 二 十 个。', en: 'With the relatives, I reckon about twenty.' },
      { who: 'Li Ming', t: '可惜 叔叔 在 国 外， 也许 赶 不 上 了。', en: 'A pity that uncle is abroad, perhaps he will not make it.' },
      { who: 'Wang Fang', t: '他 刚 发 来 短信， 路上 很 顺利， 五 点 就 到！', en: 'He has just sent a message, the journey is going smoothly, he arrives at five!' },
    ],
    questions: [
      { q: 'When is the dinner?', options: ['At six', 'At five', 'At eight'] },
      { q: 'What news is there from the uncle?', options: ['He will be there in time', 'He cannot come', 'He missed his plane'] },
    ],
  },
}
