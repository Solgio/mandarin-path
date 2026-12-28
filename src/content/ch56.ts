import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch56: Chapter = {
  id: 'c56',
  level: 4,
  title: 'Clothes and prices',
  zh: '买外套',
  goal: 'Describe what people wear, compare quality and prices.',
  sounds: {
    title: 'w and u, second and fourth',
    body: [
      'Every syllable here is one you know. The question is only which tone comes second.',
      'Say the pairs as a question and an answer.',
    ],
    groups: soundGroups(`
外套 wàitào, 外逃 wàitáo
毛衣 máoyī, 贸易 màoyì
价格 jiàgé, 嫁给 jiàgěi`),
  },
  words: words(`
戴 | dài | to wear (hat, glasses, watch)
眼镜 | yǎnjìng | glasses
袜子 | wàzi | socks
毛衣 | máoyī | sweater
皮鞋 | píxié | leather shoes
外套 | wàitào | jacket, coat
帽子 | màozi | hat
脱 | tuō | to take off (clothes)
厚 | hòu | thick
流行 | liúxíng | popular, in fashion
质量 | zhìliàng | quality
牌子 | páizi | brand; sign
牌 | pái | brand; card; plate
样子 | yàngzi | look, appearance; manner
适合 | shìhé | to suit, to fit
打折 | dǎzhé | to give a discount
降价 | jiàngjià | to lower the price
价格 | jiàgé | price
价钱 | jiàqián | price (spoken)
高价 | gāojià | high price
低价 | dījià | low price
男士 | nánshì | gentleman; men’s
十分 | shífēn | very, extremely
实在 | shízài | really, indeed
稍 | shāo | a little, slightly
稍微 | shāowēi | a little, slightly, a bit
*折 | zhé | tenths of the full price
*顶 | dǐng | (measure word for hats)`),
  grammar: [
    {
      title: 'To wear: 穿 and 戴',
      pattern: '穿 + clothes, shoes · 戴 + hat, glasses, watch',
      body: [
        'What you step or slip into is **穿**. What you put **on** head, eyes, hands or neck is **戴**.',
        'Clothes and shoes come off with **脱**. Hats, glasses and watches come off with 摘 (zhāi), which is not on the lists so far.',
      ],
      examples: sentences(`
他 戴 着 一 顶 黑色 的 帽子。 | He is wearing a black hat.
进 门 请 脱 鞋。 | Please take off your shoes when you come in.`),
      checks: [
        { id: 'h56-1', kind: 'gap', q: '我爷爷看书的时候要 ___ 眼镜。', en: 'My grandpa wears glasses to read.', options: ['戴', '穿', '带'], why: 'Glasses are 戴. 带 sounds the same but means “to bring”.' },
        { id: 'h56-2', kind: 'gap', q: '今天很冷，多 ___ 一件毛衣。', en: 'It is cold today, put on another sweater.', options: ['穿', '戴', '脱'], why: 'A sweater is 穿.' },
      ],
    },
    {
      title: '30% off is 七折: 打折',
      pattern: '打 + number + 折',
      body: [
        'The number says what you still **pay**: 打**八**折 is 80% of the price, 20% off.',
        '打折 comes apart, so the number goes in the middle.',
      ],
      examples: sentences(`
这 双 皮鞋 打 八 折。 | These leather shoes are 20% off.
现在 毛衣 都 在 打折。 | All sweaters are on sale now.`),
      checks: [
        { id: 'h56-3', kind: 'judge', q: 'A coat costs 100 yuan. 打七折. What do you pay?', en: '打七折', options: ['70 yuan', '30 yuan', '93 yuan'], why: 'The number is the part you pay.' },
        { id: 'h56-4', kind: 'judge', q: 'Which sentence is correct?', en: 'The hat is half price.', options: ['帽子打五折。', '帽子打折五。', '帽子五打折。'], why: 'The number goes between 打 and 折.' },
      ],
    },
    {
      title: 'A little: 稍 and 稍微',
      pattern: '稍微 + adjective + 一点儿 · 稍微 + 有点儿 + adjective',
      body: [
        '**稍微** needs a small amount after it: **稍微**大**一点儿**, **稍微**等**一下**.',
        '**稍** is the short form, used with one-syllable words: 请**稍**等.',
      ],
      examples: sentences(`
这 件 稍微 大 一点儿。 | This one is slightly bigger.
请 稍 等。 | One moment, please.`),
      checks: [
        { id: 'h56-5', kind: 'judge', q: 'Which sentence is correct?', en: 'This one is a little more expensive.', options: ['这件稍微贵一点儿。', '这件稍微贵。', '这件贵稍微一点儿。'], why: '稍微 needs 一点儿 or 一下 after the adjective or verb.' },
        { id: 'h56-6', kind: 'gap', q: '请 ___ 等，经理马上来。', en: 'One moment please, the manager is coming.', options: ['稍', '十分', '实在'], why: '请稍等 is a fixed polite phrase.' },
      ],
    },
  ],
  sentences: sentences(`
你 戴 眼镜 很 好看。 | Glasses suit you.
我 要 买 三 双 袜子。 | I want to buy three pairs of socks.
今天 很 热， 把 外套 脱 了 吧。 | It is hot today, take off your jacket.
冬天 要 穿 厚 衣服。 | In winter you should wear thick clothes.
今年 流行 什么 颜色？ | What colour is in fashion this year?
这个 牌子 的 衣服 质量 很 好。 | The clothes of this brand are of good quality.
你 的 手机 是 什么 牌 的？ | What brand is your phone?
看 他 的 样子， 好像 很 累。 | He looks tired.
红色 很 适合 你。 | Red suits you.
手机 又 降价 了。 | Phones have become cheaper again.
这个 价格 不 贵。 | This price is not high.
价钱 可以 再 便宜 一点儿 吗？ | Can the price be a little lower?
有的 人 低价 买 进来， 高价 卖 出去。 | Some people buy at a low price and sell at a high price.
男士 皮鞋 在 二 楼。 | Men's leather shoes are on the second floor.
我 对 这里 的 服务 十分 满意。 | I am extremely satisfied with the service here.
这 件 衣服 实在 太 贵 了。 | This piece of clothing is really too expensive.`),
  dialogue: {
    title: 'In the clothes shop',
    lines: [
      { who: 'Assistant', t: '先生， 您 想 买 什么？', en: 'Sir, what would you like?' },
      { who: 'Li Ming', t: '我 想 看 看 男士 外套。', en: 'I would like to see men\'s jackets.' },
      { who: 'Assistant', t: '这 件 今年 很 流行， 质量 也 好。', en: 'This one is in fashion this year, and the quality is good too.' },
      { who: 'Li Ming', t: '样子 不错， 不过 稍微 小 一点儿。', en: 'It looks good, but it is slightly small.' },
      { who: 'Assistant', t: '这 件 大 一 号， 您 试 试。 现在 打 六 折。', en: 'This is one size larger, try it. It is 40% off now.' },
      { who: 'Li Ming', t: '很 合适， 价格 也 不 贵， 我 买 了。', en: 'It fits, and the price is fine too, I will take it.' },
    ],
    questions: [
      { q: 'What was wrong with the first jacket?', options: ['It was a bit small', 'It was too thick', 'It was old'] },
      { q: 'How much does he pay?', options: ['60% of the price', '40% of the price', 'The full price'] },
    ],
  },
}
