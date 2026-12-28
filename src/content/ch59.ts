import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch59: Chapter = {
  id: 'c59',
  level: 4,
  title: 'Shopping online',
  zh: '网上购物',
  goal: 'Buy things online, pay by phone and send parcels.',
  sounds: {
    title: 'Pay attention to the second tone',
    body: [
      '**zhīfù** “to pay” and **zhìfú** “uniform” differ only in the tones.',
      'A second tone rises like a question, a first tone stays high and flat.',
    ],
    groups: soundGroups(`
支付 zhīfù, 制服 zhìfú, 致富 zhìfù
现金 xiànjīn, 先进 xiānjìn`),
  },
  words: words(`
购物 | gòuwù | to go shopping
购买 | gòumǎi | to purchase
网购 | wǎnggòu | to shop online
商品 | shāngpǐn | goods, product
顾客 | gùkè | customer
市场 | shìchǎng | market
零钱 | língqián | small change
现金 | xiànjīn | cash
支付 | zhīfù | to pay (formal)
付 | fù | to pay
免费 | miǎnfèi | free of charge
费 | fèi | fee; to cost, to use up
费用 | fèiyong | cost, expenses
收费 | shōufèi | to charge a fee
会员 | huìyuán | member
快递 | kuàidì | express delivery, parcel
寄 | jì | to send by post
逛 | guàng | to stroll around (shops)
线上 | xiànshàng | online
线下 | xiànxià | offline, in person
数量 | shùliàng | quantity
货 | huò | goods, stock
竟然 | jìngrán | unexpectedly, to one’s surprise
差点儿 | chàdiǎnr | almost, nearly
省 | shěng | to save (money, time); province`),
  grammar: [
    {
      title: 'What a surprise: 竟然',
      pattern: 'subject + 竟然 + verb',
      body: [
        '**竟然** shows that you did not expect it at all: 他**竟然**忘了我的生日！',
        'It always stands after the subject.',
      ],
      examples: sentences(`
这么 大 的 商场 竟然 不 收 现金。 | Such a big shopping centre, and it does not take cash!
他 竟然 买 了 二 十 双 鞋。 | He actually bought twenty pairs of shoes.`),
      checks: [
        { id: 'h59-1', kind: 'gap', q: '快递 ___ 今天就到了！', en: 'The parcel arrived today already, who would have thought!', options: ['竟然', '当然', '虽然'], why: '竟然 shows surprise.' },
        { id: 'h59-2', kind: 'judge', q: 'Which sentence is correct?', en: 'He actually does not know me!', options: ['他竟然不认识我！', '竟然他不认识我！', '他不竟然认识我！'], why: '竟然 comes after the subject and before 不.' },
      ],
    },
    {
      title: 'Nearly: 差点儿',
      pattern: '差点儿 + bad thing · 差点儿没 + good thing',
      body: [
        '**差点儿** + something bad: it did **not** happen. 我**差点儿**迟到: I was in time.',
        'With something you wanted, **差点儿没** means it just worked out: **差点儿没**买到票, “I only just got a ticket”.',
      ],
      examples: sentences(`
我 差点儿 忘 了 付 钱。 | I almost forgot to pay.
路上 车 很 多， 我们 差点儿 迟到。 | There was a lot of traffic, we were nearly late.`),
      checks: [
        { id: 'h59-3', kind: 'judge', q: '我差点儿迟到。 Were you late?', en: '我差点儿迟到。', options: ['No, I was just in time', 'Yes, a little', 'Yes, very late'], why: 'It nearly happened, so it did not.' },
        { id: 'h59-4', kind: 'gap', q: '我 ___ 把手机丢了。', en: 'I almost lost my phone.', options: ['差点儿', '一点儿', '有点儿'], why: '差点儿 is “almost”.' },
      ],
    },
    {
      title: 'Paying: 付, 支付, 花, 费',
      pattern: '用 + means + 付 / 支付',
      body: [
        '**付** is the everyday verb: **付**钱. **支付** is its formal twin, seen in apps.',
        '**花** is to spend: **花**了五十块. **费** is to use up a lot: 很**费**时间.',
        '费 after a noun is a fee: 电**费** “electricity bill”, 水**费**, 停车费.',
      ],
      examples: sentences(`
可以 用 手机 支付 吗？ | Can I pay by phone?
走路 太 费 时间 了， 打车 吧。 | Walking takes too much time, let's take a taxi.`),
      checks: [
        { id: 'h59-5', kind: 'gap', q: '我用信用卡 ___ 钱。', en: 'I pay by credit card.', options: ['付', '费', '省'], why: '付钱 is “to pay”.' },
        { id: 'h59-6', kind: 'judge', q: 'What is 电费?', en: '电费', options: ['the electricity bill', 'an electric car', 'free electricity'], why: 'noun + 费 is the fee for it.' },
      ],
    },
  ],
  sentences: sentences(`
周末 商场 里 购物 的 人 很 多。 | At the weekend there are many shoppers in the mall.
购买 这个 商品 可以 打 八 折。 | You get 20% off if you purchase this product.
网购 又 方便 又 便宜。 | Shopping online is convenient and cheap.
这 家 店 的 顾客 都 很 年轻。 | The customers of this shop are all young.
妈妈 去 市场 买 菜。 | Mum goes to the market to buy vegetables.
我 没有 零钱， 只有 一 张 一 百 的。 | I have no change, only a hundred note.
现在 很 少 有 人 用 现金。 | Few people use cash now.
这 杯 茶 是 免费 的。 | This tea is free.
这个 月 的 费用 太 高 了。 | The expenses this month are too high.
这个 公园 不 收费。 | This park does not charge.
会员 可以 便宜 十 块 钱。 | Members get ten yuan off.
你 的 快递 到 了。 | Your parcel has arrived.
我 要 给 父母 寄 一些 苹果。 | I want to send my parents some apples.
我们 去 逛 商店 吧。 | Let's go and look around the shops.
线上 的 价格 比 线下 便宜。 | The price online is lower than in the shop.
这 种 商品 数量 不 多。 | There is not much of this product.
对不起， 这 件 衣服 没有 货 了。 | Sorry, this item is out of stock.
坐 地铁 比 打车 省 钱。 | Taking the underground is cheaper than a taxi.`),
  dialogue: {
    title: 'Three parcels',
    lines: [
      { who: 'Li Ming', t: '你 又 网购 了？ 三 个 快递！', en: 'You have been shopping online again? Three parcels!' },
      { who: 'Anna', t: '会员 免费 寄， 价格 也 比 线下 便宜。', en: 'Delivery is free for members, and the prices are lower than in the shops.' },
      { who: 'Li Ming', t: '一共 花 了 多少 钱？', en: 'How much did you spend in all?' },
      { who: 'Anna', t: '两 百 块。 省 了 一 百 多 呢！', en: 'Two hundred. I saved more than a hundred!' },
      { who: 'Li Ming', t: '这个 盒子 里 是 什么？', en: 'What is in this box?' },
      { who: 'Anna', t: '是 你 的 生日 礼物。 我 差点儿 忘 了 告诉 你！', en: 'It is your birthday present. I almost forgot to tell you!' },
    ],
    questions: [
      { q: 'Why does Anna shop online?', options: ['It is cheaper', 'The shops are closed', 'She has no time'] },
      { q: 'What is in the box?', options: ['A present for Li Ming', 'Shoes for Anna', 'Nothing'] },
    ],
  },
}
