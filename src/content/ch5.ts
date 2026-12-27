import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch5: Chapter = {
  id: 'c5',
  level: 1,
  title: 'Eating and shopping',
  zh: '多少钱',
  goal: 'Say what you would like, ask the price and react to it.',
  sounds: {
    title: 'u and ü',
    body: [
      '**ü** does not exist in English. Say “ee”, keep your tongue exactly there, and round your lips as if to whistle.',
      'After **j, q, x** and **y**, the dots are dropped in writing but the sound is still ü: 去 qù, 学 xué, 月 yuè.',
      'After **n** and **l** the dots matter: 女 nǚ and 努 nǔ are different sounds. When typing, you can write **v** for ü: nv3.',
    ],
    groups: soundGroups(`
女 nǚ, 努 nǔ
绿 lǜ, 路 lù
鱼 yú, 无 wú
雨 yǔ, 五 wǔ
去 qù, 处 chù`),
  },
  words: words(`
吃 | chī | to eat
喝 | hē | to drink
想 | xiǎng | would like to, to want to
要 | yào | to want (something)
买 | mǎi | to buy
喜欢 | xǐhuan | to like
茶 | chá | tea
水 | shuǐ | water
牛奶 | niúnǎi | milk
米饭 | mǐfàn | (cooked) rice
面包 | miànbāo | bread
苹果 | píngguǒ | apple
菜 | cài | dish, vegetables
*杯 | bēi | cup of, glass of (measure word)
多少 | duōshao | how much, how many
钱 | qián | money
块 | kuài | yuan (spoken)
贵 | guì | expensive
太 | tài | too, extremely
了 | le | (completes 太 … 了)
好吃 | hǎochī | tasty`),
  grammar: [
    {
      title: '想, 要 and 喜欢',
      pattern: 'subject + 想 / 要 / 喜欢 + verb + object',
      body: [
        '**想** + verb is a polite wish: 我想喝茶, “I would like to drink tea”.',
        '**要** is firmer, and can be followed directly by a thing. Use it to order: 我要一杯茶, “I’ll have a cup of tea”.',
        '**喜欢** is “to like”, followed by a noun or a verb. No “to” is needed.',
        'For “do not want to”, use **不想**. 不要 before a verb usually means “don’t!”',
      ],
      examples: sentences(`
我 想 吃 苹果。 | I would like to eat an apple.
我 要 两 杯 水。 | I want two glasses of water.
她 喜欢 喝 茶。 | She likes drinking tea.`),
      checks: [
        { id: 'xiang-1', kind: 'gap', q: '我 ___ 喝牛奶。', en: 'I like drinking milk.', options: ['喜欢', '多少', '太'], why: '喜欢 can be followed directly by a verb.' },
        { id: 'xiang-2', kind: 'judge', q: 'You are ordering. Which sentence fits best?', en: 'I’ll have a cup of tea.', options: ['我要一杯茶。', '我想一杯茶。', '我喜欢一杯茶。'], why: '要 takes a thing directly. 想 needs a verb such as 喝 after it.' },
        { id: 'xiang-3', kind: 'judge', q: 'Which sentence is correct?', en: 'I do not want to eat bread.', options: ['我不想吃面包。', '我想面包不吃。', '我没有想吃面包。'], why: '不 goes before 想, the first verb.' },
      ],
    },
    {
      title: 'Asking the price',
      pattern: 'thing + 多少钱？',
      body: [
        '**多少** asks “how much / how many” for any amount. Unlike 几, it does not need a measure word.',
        'Prices need no verb: 苹果五块, “the apples are five yuan”. You may add 钱: 五块钱.',
        'With **这** and **那** before a noun, use a measure word: 这**个**苹果, “this apple”. The noun can be left out: 这个多少钱？',
      ],
      examples: sentences(`
牛奶 多少 钱？ | How much is the milk?
这 个 面包 六 块。 | This bread is six yuan.`),
      checks: [
        { id: 'price-1', kind: 'gap', q: '这个 ___ 钱？', en: 'How much is this?', options: ['多少', '几个', '什么'], why: '多少钱 is the fixed way to ask a price.' },
        { id: 'price-2', kind: 'judge', q: 'Which sentence is correct?', en: 'This apple is three yuan.', options: ['这个苹果三块。', '这苹果个三块。', '个这苹果三块。'], why: 'The order is 这 + measure word + noun, then the price.' },
      ],
    },
    {
      title: 'Too much: 太 … 了',
      pattern: '太 + adjective + 了',
      body: [
        'Wrap the adjective in **太 … 了** to say “too …”: 太贵了！ “Too expensive!”',
        'With a positive adjective it is praise: 太好吃了！ “So tasty!”',
        'In the negative, drop 了: 不太贵, “not too expensive”.',
      ],
      examples: sentences(`
太 贵 了！ | Too expensive!
太 好 了！ | Great!`),
      checks: [
        { id: 'tai-1', kind: 'gap', q: '太贵 ___ ！', en: 'Too expensive!', options: ['了', '吗', '的'], why: 'In exclamations, 太 pairs with 了 at the end.' },
        { id: 'tai-2', kind: 'judge', q: 'Which sentence is correct?', en: 'This dish is not too expensive.', options: ['这个菜不太贵。', '这个菜太不贵了。', '这个菜不太贵了。'], why: 'After 不太 there is no 了.' },
      ],
    },
  ],
  sentences: sentences(`
你 想 吃 什么？ | What would you like to eat?
我 想 吃 米饭。 | I would like to eat rice.
我 要 一 杯 茶。 | I want a cup of tea.
他 喜欢 喝 牛奶。 | He likes drinking milk.
我 不 喜欢 喝 茶。 | I do not like drinking tea.
我 不 想 喝 水。 | I do not want to drink water.
我 想 买 苹果。 | I would like to buy apples.
这 个 多少 钱？ | How much is this?
这 个 三 十 块。 | This is thirty yuan. | 这 个 三 十 块 钱。
太 贵 了！ | Too expensive!
中国 菜 很 好吃。 | Chinese food is tasty.
这 个 菜 太 好吃 了！ | This dish is so tasty!
你 要 几 个 面包？ | How many loaves of bread do you want?`),
  dialogue: {
    title: 'At the shop',
    lines: [
      { who: 'Seller', t: '你好！ 你 想 买 什么？', en: 'Hello! What would you like to buy?' },
      { who: 'Anna', t: '苹果 多少 钱？', en: 'How much are the apples?' },
      { who: 'Seller', t: '十 块。', en: 'Ten yuan.' },
      { who: 'Anna', t: '太 贵 了！ 面包 呢？', en: 'Too expensive! And the bread?' },
      { who: 'Seller', t: '一 个 面包 六 块。', en: 'One loaf is six yuan.' },
      { who: 'Anna', t: '我 要 两 个 面包， 谢谢！', en: 'I want two loaves, thank you!' },
    ],
    questions: [
      { q: 'What does Anna buy?', options: ['Bread', 'Apples', 'Apples and bread'] },
      { q: 'How much does she have to pay?', options: ['12 yuan', '6 yuan', '10 yuan', '22 yuan'] },
    ],
  },
}
