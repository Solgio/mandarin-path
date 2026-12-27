import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch35: Chapter = {
  id: 'c35',
  level: 3,
  title: 'Trying things on',
  zh: '试衣服',
  goal: 'Buy clothes and shoes: size, colour, fit and choice.',
  sounds: {
    title: 'j and zh',
    body: [
      '**j** has a flat tongue and smiling lips, **zh** a tongue curled back.',
      'Neither has a strong puff of air.',
      '几 jǐ is bright, 指 zhǐ is dark.',
    ],
    groups: soundGroups(`
几 jǐ, 指 zhǐ
家 jiā, 扎 zhā
交 jiāo, 招 zhāo
奖 jiǎng, 掌 zhǎng
借 jiè, 这 zhè`),
  },
  words: words(`
衬衫 | chènshān | shirt
大衣 | dàyī | coat
上衣 | shàngyī | top, jacket
短裤 | duǎnkù | shorts
鞋 | xié | shoe
双 | shuāng | pair of (measure word)
试 | shì | to try
换 | huàn | to change, to swap
合适 | héshì | suitable, a good fit
黄色 | huángsè | yellow
蓝 | lán | blue
选 | xuǎn | to pick
选择 | xuǎnzé | to choose; choice
角 | jiǎo | ten cents (a tenth of a yuan)
毛 | máo | ten cents (spoken)
大小 | dàxiǎo | size
其他 | qítā | other, the rest
别的 | biéde | something else, other
难看 | nánkàn | ugly
又 | yòu | again (it happened)
挺 | tǐng | quite`),
  grammar: [
    {
      title: 'Just a little: doubling a verb',
      pattern: 'verb + (一) + verb',
      body: [
        'Doubling a verb makes it short and relaxed: **试试** “have a try”, **看看** “have a look”.',
        '一 can stand in between: 试**一**试. Both mean the same as 试一下.',
        'With two syllables, double the whole word: 休息休息.',
      ],
      examples: sentences(`
我 可以 试 一 试 吗？ | May I try it on?
我 想 看 看 那 双 鞋。 | I would like to have a look at that pair of shoes.`),
      checks: [
        { id: 't35-1', kind: 'judge', q: 'Which sentence is correct?', en: 'May I try it on?', options: ['我可以试试吗？', '我可以试很吗？', '我试可以试吗？'], why: '试试 is a short, polite “have a try”.' },
        { id: 't35-2', kind: 'judge', q: 'How do you double 休息?', en: 'Have a little rest.', options: ['休息休息', '休休息息', '休息一息'], why: 'Two-syllable verbs are repeated as a whole.' },
      ],
    },
    {
      title: 'Again: 又 or 再',
      pattern: '又 + verb + 了 · 再 + verb',
      body: [
        '**又** is “again” for something that **has happened**: 他**又**来了.',
        '**再** is “again” for something still **to come**: 请**再**来.',
        '又 … 又 … joins two qualities: 又便宜又好看, “both cheap and good-looking”.',
      ],
      examples: sentences(`
你 又 买 鞋 了！ | You have bought shoes again!
这 件 大衣 又 贵 又 难看。 | This coat is both expensive and ugly.`),
      checks: [
        { id: 't35-3', kind: 'gap', q: '他昨天迟到，今天 ___ 迟到了。', en: 'He was late yesterday, and late again today.', options: ['又', '再', '还是'], why: 'It has already happened, so 又.' },
        { id: 't35-4', kind: 'gap', q: '这个很好吃，我明天想 ___ 来。', en: 'This is tasty, I want to come again tomorrow.', options: ['再', '又', '才'], why: 'Tomorrow is still to come, so 再.' },
      ],
    },
    {
      title: 'Small money: 角 and 毛',
      pattern: '一块 = 十毛 · 一元 = 十角',
      body: [
        'A yuan has ten **角**. In speech people say **毛**, just as they say 块 for 元.',
        'Tens of cents follow the yuan: 三块五毛, often just 三块五.',
      ],
      examples: sentences(`
这个 三 块 五 毛。 | This is 3.50 yuan.`),
      checks: [
        { id: 't35-5', kind: 'judge', q: 'How much is 两块八?', en: '两块八', options: ['2.80 yuan', '28 yuan', '2.08 yuan'], why: 'The last 毛 is often left out.' },
        { id: 't35-6', kind: 'judge', q: 'Which pair is the spoken form?', en: 'spoken money words', options: ['块 and 毛', '元 and 角', '元 and 毛'], why: 'You read 元 and 角 on prices, and say 块 and 毛.' },
      ],
    },
  ],
  sentences: sentences(`
这 件 衬衫 挺 好看 的。 | This shirt is quite nice.
天气 冷 了， 我 要 买 大衣。 | It has turned cold, I want to buy a coat.
这 件 上衣 有 黄色 的 吗？ | Do you have this top in yellow?
他 夏天 喜欢 穿 短裤。 | He likes wearing shorts in summer.
这 双 鞋 大小 合适 吗？ | Is this pair of shoes the right size?
太 小 了， 我 想 换 一 双。 | They are too small, I would like to swap them for another pair.
我 喜欢 那 条 蓝 裙子。 | I like that blue skirt.
你 选 哪 件？ | Which one do you pick?
我 不 知道 怎么 选择。 | I do not know how to choose.
你 还 要 别的 吗？ | Would you like anything else?
其他 颜色 都 没有 了。 | The other colours are all gone.
苹果 一 个 两 元 五 角。 | One apple is 2.50 yuan.
这 双 鞋 太 难看 了！ | These shoes are too ugly!
他 又 忘 了！ | He has forgotten again!
你 试 试 这 件 吧。 | Try this one on.`),
  dialogue: {
    title: 'In the shoe shop',
    lines: [
      { who: 'Anna', t: '你好， 我 想 试 一 试 这 双 鞋。', en: 'Hello, I would like to try on this pair of shoes.' },
      { who: 'Assistant', t: '好 的。 大小 合适 吗？', en: 'All right. Is the size right?' },
      { who: 'Anna', t: '有点儿 小， 能 换 大 一点儿 的 吗？', en: 'A bit small. Could I have a bigger one instead?' },
      { who: 'Assistant', t: '黄色 的 没有 大 的 了， 蓝 的 还 有。', en: 'There are no big ones left in yellow, but there are in blue.' },
      { who: 'Anna', t: '蓝 的 也 挺 好看。 我 买 这 双。', en: 'The blue ones look quite nice too. I will take this pair.' },
      { who: 'Assistant', t: '你 还 要 看 看 别的 吗？', en: 'Would you like to look at anything else?' },
    ],
    questions: [
      { q: 'What is wrong with the first pair?', options: ['It is too small', 'It is too expensive', 'It is ugly'] },
      { q: 'Which shoes does Anna buy?', options: ['The blue ones', 'The yellow ones', 'None'] },
    ],
  },
}
