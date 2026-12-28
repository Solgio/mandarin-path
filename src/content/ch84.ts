import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch84: Chapter = {
  id: 'c84',
  level: 4,
  title: 'Cultures compared',
  zh: '国际交流',
  goal: 'Compare countries and customs, name similarities and differences.',
  sounds: {
    title: 'Regional, area and difference',
    body: [
      '**gèdì** has two falls in a row. The second one is just as strong as the first.',
      '**gègè** “each” falls twice. **gēge** “older brother” starts high and ends light.',
    ],
    groups: soundGroups(`
哥哥 gēge, 各个 gègè
地域 dìyù, 低于 dīyú, 抵御 dǐyù`),
  },
  words: words(`
国际 | guójì | international
交流 | jiāoliú | to exchange (ideas); exchange
亚洲 | Yàzhōu | Asia
全球 | quánqiú | the whole world, global
世纪 | shìjì | century
全 | quán | whole, complete
相比 | xiāngbǐ | to compare; compared (with)
相同 | xiāngtóng | the same, identical
同样 | tóngyàng | same, equally
相反 | xiāngfǎn | opposite; on the contrary
区别 | qūbié | difference; to distinguish
特点 | tèdiǎn | characteristic, feature
各 | gè | each, every
各个 | gègè | each, every single
各位 | gèwèi | everybody (polite address)
方式 | fāngshì | way, manner
做法 | zuòfǎ | way of doing things
说法 | shuōfǎ | way of saying something, wording
顺序 | shùnxù | order, sequence
分为 | fēnwéi | to divide into
部分 | bùfen | part, section
部 | bù | part; (measure word for films, books)
获取 | huòqǔ | to obtain, to acquire
有着 | yǒuzhe | to have (written)
对于 | duìyú | for, regarding
教学 | jiàoxué | teaching`),
  grammar: [
    {
      title: 'Compared with: 跟 … 相比',
      pattern: '跟 / 和 / 与 + B + 相比，A + adjective',
      body: [
        '**跟 … 相比** opens the sentence with the thing you compare to: **跟**北京**相比**，这里很安静.',
        'The main part has 更 or a simple adjective, but no 比.',
      ],
      examples: sentences(`
跟 大 城市 相比， 农村 的 生活 更 轻松。 | Compared with big cities, life in the countryside is easier.`),
      checks: [
        { id: 'h84-1', kind: 'judge', q: 'Which sentence is correct?', en: 'Compared with last year, prices are higher.', options: ['跟去年相比，价格更高了。', '跟去年相比，价格比更高了。', '相比跟去年，价格更高了。'], why: '跟 … 相比 frames the comparison; no second 比.' },
        { id: 'h84-2', kind: 'gap', q: '与南方 ___ ，北方的冬天更冷。', en: 'Compared with the south, winter in the north is colder.', options: ['相比', '相同', '相反'], why: '与 … 相比 is “compared with”.' },
      ],
    },
    {
      title: 'Same, different, opposite',
      pattern: 'A 跟 B 相同 / 不同 / 相反 · A 跟 B 有区别',
      body: [
        '**相同** is “identical”, **相反** is “the opposite”. Neither takes an object.',
        '**同样** stands before a noun or adjective: **同样**的问题, **同样**重要.',
        '**区别** is the noun: 这两个词**有**什么**区别**？',
      ],
      examples: sentences(`
我 的 看法 跟 你 相反。 | My view is the opposite of yours.
这 两 个 词 有 什么 区别？ | What is the difference between these two words?`),
      checks: [
        { id: 'h84-3', kind: 'gap', q: '我们的爱好 ___ ，都喜欢画画儿。', en: 'We have the same hobby, we both like painting.', options: ['相同', '相反', '相比'], why: '相同 is “the same”.' },
        { id: 'h84-4', kind: 'judge', q: 'Which sentence is correct?', en: 'We had the same problem.', options: ['我们遇到了同样的问题。', '我们遇到了问题同样。', '我们同样的遇到了问题。'], why: '同样的 stands before the noun.' },
      ],
    },
    {
      title: 'Regarding: 对于 and 对',
      pattern: '对于 + topic，… · topic + 分为 + number + 部分',
      body: [
        '**对于** opens a sentence with its topic and sounds formal: **对于**这个问题，各国的看法不同.',
        '对 can do the same, and only 对 can mean “towards”: 他**对**我很好.',
        '**各** is “each” out of a group: **各**国. **各位** addresses an audience.',
      ],
      examples: sentences(`
对于 外国 人， 汉字 是 最 难 的 部分。 | For foreigners the characters are the hardest part.
考试 分为 三 个 部分。 | The exam is divided into three parts.`),
      checks: [
        { id: 'h84-5', kind: 'judge', q: 'Which sentence is correct?', en: 'She is friendly to me.', options: ['她对我很友好。', '她对于我很友好。', '她很友好对于我。'], why: '“Towards somebody” is 对.' },
        { id: 'h84-6', kind: 'gap', q: '___ 老师、同学，大家好！', en: 'Dear teachers and fellow students!', options: ['各位', '各种', '每'], why: '各位 politely addresses people.' },
      ],
    },
  ],
  sentences: sentences(`
学院 每 年 举办 国际 交流 活动。 | Every year the college organises international exchange events.
中国 是 亚洲 最 大 的 国家。 | China is the largest country in Asia.
气候 变化 是 全球 的 问题。 | Climate change is a global problem.
我们 生活 在 二 十 一 世纪。 | We live in the twenty-first century.
全 世界 的 人 都 喜欢 音乐。 | People all over the world like music.
这 两 件 衣服 的 价格 相同。 | These two pieces of clothing cost the same.
吃 得 好 很 重要， 睡 得 好 同样 重要。 | Eating well is important, and sleeping well is equally important.
每 个 城市 都 有 自己 的 特点。 | Every city has its own character.
各 国 的 文化 都 不同。 | The cultures of all countries are different.
请 检查 各个 房间。 | Please check every single room.
每 个 人 的 学习 方式 不同。 | Everybody has a different way of learning.
我 不 同意 他 的 做法。 | I do not agree with the way he does things.
这个 词 在 南方 有 别的 说法。 | They have another word for this in the south.
这些 照片 的 顺序 不 对。 | These photos are in the wrong order.
这 部 电影 我 看 了 三 遍。 | I have seen this film three times.
互联网 是 获取 信息 的 重要 方式。 | The internet is an important way of getting information.
这个 城市 有着 两 千 年 的 历史。 | This city has a history of two thousand years.
这 位 老师 的 教学 经验 很 丰富。 | This teacher has a wealth of teaching experience.`),
  dialogue: {
    title: 'At the exchange meeting',
    lines: [
      { who: 'Host', t: '各位 朋友， 欢迎 参加 国际 文化 交流 活动！', en: 'Dear friends, welcome to our international cultural exchange!' },
      { who: 'Anna', t: '我 想 谈 谈 吃 饭 的 方式。 在 意大利， 我们 一 个 人 一 个 盘子。', en: 'I would like to talk about ways of eating. In Italy everybody has their own plate.' },
      { who: 'Li Ming', t: '中国 的 做法 相反， 大家 一起 吃 所有 的 菜。', en: 'In China it is the opposite, everybody shares all the dishes.' },
      { who: 'Anna', t: '对。 上 菜 的 顺序 也 有 区别， 我们 先 吃 面， 后 吃 肉。', en: 'Right. The order of dishes is different too: we eat pasta first and then meat.' },
      { who: 'Li Ming', t: '不过 有 一 点 是 相同 的。', en: 'But one thing is the same.' },
      { who: 'Anna', t: '是 什么？', en: 'What is it?' },
      { who: 'Li Ming', t: '妈妈 总是 说： “再 吃 一点儿！”', en: 'Mothers always say: “Eat a little more!”' },
    ],
    questions: [
      { q: 'What do they compare?', options: ['Ways of eating', 'Schools', 'Languages'] },
      { q: 'What is the same in both countries?', options: ['Mothers want you to eat more', 'The order of dishes', 'The plates'] },
    ],
  },
}
