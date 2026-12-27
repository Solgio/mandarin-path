import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch37: Chapter = {
  id: 'c37',
  level: 3,
  title: 'At the bank and the market',
  zh: '去银行',
  goal: 'Pay by card or cash, buy by weight and say what you need.',
  sounds: {
    title: 'u and ou',
    body: [
      '**u** keeps the lips small and round all the time.',
      '**ou** starts open, like “oh”, and then closes.',
      '督 dū does not move, 都 dōu does.',
    ],
    groups: soundGroups(`
都 dōu, 督 dū
丑 chǒu, 储 chǔ
手 shǒu, 鼠 shǔ
州 zhōu, 珠 zhū
漏 lòu, 鹿 lù`),
  },
  words: words(`
银行 | yínháng | bank
银行卡 | yínhángkǎ | bank card
信用卡 | xìnyòngkǎ | credit card
卡 | kǎ | card
纸 | zhǐ | paper
张 | zhāng | (measure word for flat things)
用 | yòng | to use
斤 | jīn | half a kilo
公斤 | gōngjīn | kilo
西瓜 | xīguā | watermelon
香蕉 | xiāngjiāo | banana
需要 | xūyào | to need; need
或者 | huòzhě | or (in statements)
或 | huò | or (written)
号码 | hàomǎ | number (phone, room)
行 | xíng | all right, OK
不用 | búyòng | need not
不行 | bùxíng | not OK, it will not do
加 | jiā | to add, plus`),
  grammar: [
    {
      title: 'Or: 或者 and 还是',
      pattern: 'statement: 或者 · question: 还是',
      body: [
        'In a question that offers a choice, “or” is **还是**: 你喝茶**还是**咖啡？',
        'In a statement, it is **或者**: 我想喝茶**或者**咖啡. In writing it is shortened to **或**.',
      ],
      examples: sentences(`
我 想 买 苹果 或者 香蕉。 | I would like to buy apples or bananas.
你 用 卡 还是 给 钱？ | Are you paying by card or in cash?`),
      checks: [
        { id: 'k37-1', kind: 'gap', q: '你今天去 ___ 明天去？', en: 'Are you going today or tomorrow?', options: ['还是', '或者', '或'], why: 'A question with a choice takes 还是.' },
        { id: 'k37-2', kind: 'gap', q: '我星期六 ___ 星期天去。', en: 'I am going on Saturday or Sunday.', options: ['或者', '还是', '然后'], why: 'A statement takes 或者.' },
      ],
    },
    {
      title: 'With a tool: 用',
      pattern: '用 + thing + verb',
      body: [
        '**用** is “to use”. Before another verb it names the tool, where English says “with”: **用**筷子吃饭, “eat with chopsticks”.',
        '**不用** before a verb means “need not”: 你**不用**来. It is the opposite of 必须.',
      ],
      examples: sentences(`
我 用 手机 买 东西。 | I shop with my phone.
今天 是 星期天， 不用 上班。 | Today is Sunday, no need to go to work.`),
      checks: [
        { id: 'k37-3', kind: 'judge', q: 'Which sentence is correct?', en: 'He writes with a pencil.', options: ['他用铅笔写字。', '他写字用铅笔的。', '他铅笔用写字。'], why: '用 and the tool come before the main verb.' },
        { id: 'k37-4', kind: 'judge', q: 'What does 你不用来 mean?', en: '你不用来', options: ['You need not come.', 'You must not come.', 'You do not use it.'], why: '不用 + verb is “need not”.' },
      ],
    },
    {
      title: 'Buying by weight: 斤',
      pattern: 'number + 斤 + thing',
      body: [
        'Markets sell by the **斤**, half a kilo. A kilo is **公斤**.',
        'The price goes with one 斤: 三块钱**一斤**, “three yuan a jin”.',
        '半斤 is a quarter of a kilo, 一斤半 is 750 grams.',
      ],
      examples: sentences(`
香蕉 四 块 钱 一 斤。 | Bananas are four yuan for half a kilo.
我 要 两 斤 苹果。 | I would like a kilo of apples.`),
      checks: [
        { id: 'k37-5', kind: 'judge', q: 'How much is 两斤?', en: '两斤', options: ['one kilo', 'two kilos', 'half a kilo'], why: 'One 斤 is half a kilo.' },
        { id: 'k37-6', kind: 'judge', q: 'Which sentence is correct?', en: 'How much is half a kilo?', options: ['多少钱一斤？', '一斤多少是钱？', '多少斤一钱？'], why: 'The price comes first, then the unit.' },
      ],
    },
  ],
  sentences: sentences(`
我 要 去 银行 办 卡。 | I need to go to the bank to get a card.
可以 用 信用卡 吗？ | Can I use a credit card?
请 给 我 一 张 纸。 | Please give me a sheet of paper.
你 的 电话 号码 是 多少？ | What is your phone number?
你 需要 什么？ | What do you need?
一 公斤 是 两 斤。 | One kilo is two jin.
这 个 西瓜 有 五 公斤。 | This watermelon weighs five kilos.
明天 见， 行 吗？ | See you tomorrow, all right?
不行， 太 贵 了！ | No way, too expensive!
五 加 三 是 八。 | Five plus three is eight.
你 不用 给 我 钱。 | You need not give me any money.
我 坐 地铁 或者 打车 去。 | I will go by metro or take a taxi.
这里 不 能 用 银行卡。 | You cannot use a bank card here.
请 写 姓名 或 电话 号码。 | Please write your name or phone number.`),
  dialogue: {
    title: 'At the market',
    lines: [
      { who: 'Anna', t: '香蕉 怎么 卖？', en: 'How much are the bananas?' },
      { who: 'Seller', t: '四 块 五 一 斤。', en: '4.50 yuan for half a kilo.' },
      { who: 'Anna', t: '我 要 两 斤。 西瓜 呢？', en: 'I would like a kilo. And the watermelon?' },
      { who: 'Seller', t: '西瓜 两 块 一 斤， 很 甜！', en: 'Watermelon is two yuan for half a kilo, very sweet!' },
      { who: 'Anna', t: '那 我 要 一 个。 可以 用 银行卡 吗？', en: 'Then I will take one. Can I use a bank card?' },
      { who: 'Seller', t: '不行， 用 手机 或者 给 钱 都 可以。', en: 'No, but by phone or in cash are both fine.' },
    ],
    questions: [
      { q: 'How much are a kilo of bananas?', options: ['9 yuan', '4.50 yuan', '2 yuan'] },
      { q: 'How can Anna pay?', options: ['With her phone', 'With a credit card', 'With a bank card'] },
    ],
  },
}
