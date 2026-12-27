import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch10: Chapter = {
  id: 'c10',
  level: 2,
  title: 'Which one is better?',
  zh: '哪个好',
  goal: 'Compare things, choose between two options and bargain.',
  sounds: {
    title: 'ian and iang',
    body: [
      '**ian** sounds like “yen”, not “yan”: 钱 qián, 点 diǎn.',
      '**iang** keeps an open “a” and ends in “ng”: 想 xiǎng, 两 liǎng.',
      'So the difference is in the vowel as well as in the ending.',
    ],
    groups: soundGroups(`
先 xiān, 香 xiāng
钱 qián, 墙 qiáng
见 jiàn, 酱 jiàng
年 nián, 娘 niáng
盐 yán, 羊 yáng`),
  },
  words: words(`
比 | bǐ | compared to, than
最 | zuì | most
还是 | háishi | or (in questions)
颜色 | yánsè | colour
红色 | hóngsè | red
黑色 | hēisè | black
白色 | báisè | white
裤子 | kùzi | trousers
条 | tiáo | (measure word for long things)
长 | cháng | long
高 | gāo | tall, high
不错 | bùcuò | not bad, pretty good
这么 | zhème | so, this much
绿色 | lǜsè | green
手表 | shǒubiǎo | wristwatch
包 | bāo | bag
这样 | zhèyàng | like this, this way
那么 | nàme | so, that much`),
  grammar: [
    {
      title: 'Comparing with 比',
      pattern: 'A + 比 + B + adjective (+ difference)',
      body: [
        'The order is fixed: 哥哥**比**弟弟高, “the older brother is taller than the younger one”.',
        'Never put 很 before the adjective here.',
        'The size of the difference goes last: 我比他大**三岁**, 今天比昨天冷**一点儿**.',
      ],
      examples: sentences(`
地铁 比 公交车 快。 | The metro is faster than the bus.
这 个 比 那 个 贵 十 块。 | This one is ten yuan more expensive than that one.`),
      checks: [
        { id: 'bi-1', kind: 'judge', q: 'Which sentence is correct?', en: 'I am taller than him.', options: ['我比他高。', '我比他很高。', '我高比他。'], why: 'No 很 in a comparison with 比, and the adjective comes last.' },
        { id: 'bi-2', kind: 'judge', q: 'Which sentence is correct?', en: 'My older sister is two years older than me.', options: ['姐姐比我大两岁。', '姐姐比我两岁大。', '姐姐大两岁比我。'], why: 'The difference comes after the adjective.' },
        { id: 'bi-3', kind: 'gap', q: '飞机 ___ 出租车快。', en: 'The plane is faster than the taxi.', options: ['比', '最', '还是'], why: '比 stands between the two things compared.' },
      ],
    },
    {
      title: 'The most: 最',
      pattern: '最 + adjective or verb',
      body: [
        '**最** makes the superlative: 最好, “best”; 最贵, “most expensive”.',
        'It also goes with verbs of feeling: 我最喜欢红色, “I like red best”.',
      ],
      examples: sentences(`
这 件 衣服 最 漂亮。 | This piece of clothing is the prettiest.`),
      checks: [
        { id: 'zui-1', kind: 'gap', q: '我 ___ 喜欢喝咖啡。', en: 'I like drinking coffee best.', options: ['最', '比', '一点儿'], why: '最 before 喜欢 means “like best”.' },
      ],
    },
    {
      title: 'Choosing: 还是',
      pattern: 'A + 还是 + B？',
      body: [
        'In a question that offers a choice, “or” is **还是**. No 吗 is needed: 你喝茶还是喝咖啡？',
      ],
      examples: sentences(`
你 想 今天 去 还是 明天 去？ | Do you want to go today or tomorrow?`),
      checks: [
        { id: 'haishi-1', kind: 'judge', q: 'Which sentence is correct?', en: 'Do you drink tea or coffee?', options: ['你喝茶还是喝咖啡？', '你喝茶还是喝咖啡吗？', '还是你喝茶喝咖啡？'], why: '还是 already makes it a question, so there is no 吗.' },
      ],
    },
    {
      title: '“The red one”: 的 without a noun',
      pattern: 'description + 的',
      body: [
        'A description before a noun takes **的**: 红色的裤子, “red trousers”.',
        'When the noun is clear, leave it out: 红色的, “the red one”.',
        '便宜一点儿的 is “a slightly cheaper one”. One-syllable adjectives such as 新 and 小 often drop 的 before a noun.',
      ],
      examples: sentences(`
我 要 黑色 的。 | I want the black one.
漂亮 的 衣服 | beautiful clothes`),
      checks: [
        { id: 'deone-1', kind: 'gap', q: '我喜欢白色 ___ 。', en: 'I like the white one.', options: ['的', '了', '吗'], why: '的 stands in for the noun: “the white one”.' },
      ],
    },
  ],
  sentences: sentences(`
哥哥 比 弟弟 高。 | The older brother is taller than the younger brother.
这 条 裤子 比 那 条 贵。 | These trousers are more expensive than those. | 这 条 裤子 比 那 条 裤子 贵。
我 比 他 大 三 岁。 | I am three years older than him.
今天 比 昨天 冷 一点儿。 | Today is a little colder than yesterday.
地铁 比 公交车 快。 | The metro is faster than the bus.
我 最 喜欢 红色。 | I like red best.
你 喝 茶 还是 喝 咖啡？ | Do you drink tea or coffee? | 你 喝 茶 还是 咖啡？
你 喜欢 黑色 的 还是 白色 的？ | Do you like the black one or the white one?
这 件 衣服 非常 漂亮。 | This piece of clothing is extremely pretty.
我 可以 看 那 条 裤子 吗？ | May I look at those trousers?
这 条 裤子 太 长 了。 | These trousers are too long.
有 便宜 一点儿 的 吗？ | Is there a slightly cheaper one?
你 的 新 衣服 真 好看！ | Your new clothes look really good!
我 不 喜欢 这样 的 包。 | I do not like bags like this.
那 个 手表 那么 贵！ | That watch is so expensive!`),
  dialogue: {
    title: 'Buying trousers',
    lines: [
      { who: 'Seller', t: '你 想 买 什么 颜色 的 裤子？', en: 'What colour trousers would you like to buy?' },
      { who: 'Li Ming', t: '黑色 的。 这 条 多少 钱？', en: 'Black ones. How much is this pair?' },
      { who: 'Seller', t: '九 十 块。 白色 的 比 黑色 的 便宜 十 块。', en: 'Ninety yuan. The white ones are ten yuan cheaper than the black ones.' },
      { who: 'Li Ming', t: '白色 的 太 长 了。 黑色 的 可以 便宜 一点儿 吗？', en: 'The white ones are too long. Can the black ones be a little cheaper?' },
      { who: 'Seller', t: '八 十 五 块。', en: 'Eighty-five yuan.' },
      { who: 'Li Ming', t: '好， 我 买 了！', en: 'All right, I will take them!' },
    ],
    questions: [
      { q: 'Which trousers does Li Ming buy?', options: ['The black ones', 'The white ones', 'The red ones'] },
      { q: 'How much does he pay?', options: ['85 yuan', '90 yuan', '80 yuan', '75 yuan'] },
    ],
  },
}
