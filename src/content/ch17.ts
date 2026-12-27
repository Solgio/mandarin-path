import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch17: Chapter = {
  id: 'c17',
  level: 1,
  title: 'Eating out',
  zh: '去饭店',
  goal: 'Suggest a place to eat, order food and say what you think of it.',
  sounds: {
    title: 'Same sounds, different melody',
    body: [
      'Whole words can differ only in their tones. 水饺 shuǐjiǎo are boiled dumplings, 睡觉 shuìjiào is to sleep: a classic mistake in a restaurant.',
      'Learn the melody of a word as a unit, not one syllable at a time.',
    ],
    groups: soundGroups(`
水饺 shuǐjiǎo, 睡觉 shuìjiào
北京 běijīng, 背景 bèijǐng
汉语 hànyǔ, 韩语 hányǔ
看书 kànshū, 砍树 kǎnshù
同志 tóngzhì, 统治 tǒngzhì`),
  },
  words: words(`
店 | diàn | shop
饭店 | fàndiàn | restaurant, hotel
饺子 | jiǎozi | dumplings
包子 | bāozi | steamed filled bun
面条儿 | miàntiáor | noodles
鸡蛋 | jīdàn | egg
水果 | shuǐguǒ | fruit
给 | gěi | to give; to, for (someone)
请 | qǐng | please; to invite
不要 | bùyào | don't; to not want
吧 | ba | (makes a suggestion)
还 | hái | also, still
再 | zài | again, once more
只 | zhǐ | only
一些 | yīxiē | some, a few
一点儿 | yīdiǎnr | a little
有的 | yǒude | some (of them)
有些 | yǒuxiē | some (of them)
觉得 | juéde | to feel, to think that
怎么样 | zěnmeyàng | how is it?
真 | zhēn | really
非常 | fēicháng | extremely`),
  grammar: [
    {
      title: 'Suggesting and asking politely',
      pattern: 'sentence + 吧 · 请 + verb · 不要 + verb',
      body: [
        '**吧** at the end turns a sentence into a suggestion: 我们去吧, “let’s go”.',
        '**请** at the beginning makes a request polite: 请坐, “please sit down”.',
        '**不要** before a verb means “don’t”: 不要买这个.',
      ],
      examples: sentences(`
我们 吃 饺子 吧。 | Let us eat dumplings.
请 坐！ | Please sit down!`),
      checks: [
        { id: 'ba-1', kind: 'gap', q: '我们去看电影 ___ 。', en: 'Let’s go and watch a film.', options: ['吧', '还', '只'], why: '吧 at the end makes a suggestion.' },
        { id: 'ba-2', kind: 'judge', q: 'Which one is a polite request?', en: 'Please give me a cup of tea.', options: ['请给我一杯茶。', '不要给我一杯茶。', '给我请一杯茶。'], why: '请 goes at the beginning.' },
      ],
    },
    {
      title: 'Doing something for someone: 给',
      pattern: 'subject + 给 + person + verb',
      body: [
        '**给** alone means “to give”: 她给我一杯茶.',
        'Before another verb it means “to” or “for” someone, and it comes **before** that verb: 我给妈妈打电话, “I call my mum”.',
      ],
      examples: sentences(`
我 给 你 做饭。 | I am cooking for you.
他 给 我 一 个 苹果。 | He gives me an apple.`),
      checks: [
        { id: 'gei-1', kind: 'judge', q: 'Which sentence is correct?', en: 'I am calling my friend.', options: ['我给朋友打电话。', '我打电话给朋友吗。', '我朋友给打电话。'], why: '给 and the person come before the verb.' },
        { id: 'gei-2', kind: 'gap', q: '妈妈 ___ 我做饭。', en: 'Mum cooks for me.', options: ['给', '和', '真'], why: '给 introduces the person who benefits.' },
      ],
    },
    {
      title: 'Opinions with 觉得',
      pattern: 'subject + 觉得 + statement',
      body: [
        '**觉得** covers both “to feel” and “to think that”. A whole statement follows, with no word for “that”: 我觉得他很忙.',
        'To say you do not think so, negate 觉得: 我**不**觉得贵.',
        '**怎么样** asks for an opinion: 这个菜怎么样？',
      ],
      examples: sentences(`
我 觉得 这 本 书 很 好。 | I think this book is good.
我 不 觉得 贵。 | I do not think it is expensive.`),
      checks: [
        { id: 'juede-1', kind: 'judge', q: 'Which sentence is correct?', en: 'I think this dish is really tasty.', options: ['我觉得这个菜真好吃。', '这个菜我真好吃觉得。', '我这个菜觉得真好吃吗。'], why: '觉得 comes first and the whole statement follows it.' },
        { id: 'juede-2', kind: 'gap', q: '你 ___ 这个电影怎么样？', en: 'What do you think of this film?', options: ['觉得', '认识', '不要'], why: '觉得 asks for an opinion.' },
      ],
    },
    {
      title: 'Also, again, only',
      pattern: 'subject + 还 / 再 / 只 + verb',
      body: [
        '**还** adds something: 我还要一个包子, “I also want a bun”. **再** repeats an action that is still to come: 再吃一点儿. **只** limits: 我只要水.',
        'All three go directly before the verb.',
      ],
      examples: sentences(`
你 还 要 什么？ | What else do you want?
我 只 有 十 块。 | I only have ten yuan.`),
      checks: [
        { id: 'hai-1', kind: 'gap', q: '我要饺子， ___ 要一杯茶。', en: 'I want dumplings, and also a cup of tea.', options: ['还', '吧', '真'], why: '还 adds one more thing to the order.' },
        { id: 'hai-2', kind: 'judge', q: 'Which sentence is correct?', en: 'I only drink water.', options: ['我只喝水。', '只我喝水。', '我喝水只。'], why: '只 stands right before the verb.' },
      ],
    },
  ],
  sentences: sentences(`
我们 去 饭店 吃 饭 吧。 | Let us go to a restaurant to eat.
这 个 饭店 怎么样？ | How is this restaurant?
我 觉得 这 个 菜 非常 好吃。 | I think this dish is extremely tasty.
请 给 我 一 杯 水。 | Please give me a glass of water.
我 想 买 一些 水果。 | I would like to buy some fruit.
你们 还 要 什么？ | What else do you want? (to several people)
再 吃 一点儿 吧！ | Have a little more!
我 只 要 一 个 包子。 | I only want one steamed bun.
妈妈 给 我们 做 面条儿。 | Mum makes noodles for us.
有的 人 不 喜欢 吃 鸡蛋。 | Some people do not like eating eggs. | 有些 人 不 喜欢 吃 鸡蛋。
不要 买 这 个， 太 贵 了！ | Do not buy this one, it is too expensive!
这 个 店 的 包子 真 好吃！ | The steamed buns in this shop are really tasty!
我 晚上 给 妈妈 打电话。 | I call my mother in the evening. | 晚上 我 给 妈妈 打电话。`),
  dialogue: {
    title: 'Ordering',
    lines: [
      { who: 'Waiter', t: '你们 想 吃 什么？', en: 'What would you like to eat?' },
      { who: 'Anna', t: '这儿 的 饺子 怎么样？', en: 'How are the dumplings here?' },
      { who: 'Waiter', t: '非常 好吃！', en: 'Extremely tasty!' },
      { who: 'Li Ming', t: '请 给 我们 三 十 个 饺子。', en: 'Please give us thirty dumplings.' },
      { who: 'Anna', t: '太 多 了！ 我们 要 二 十 个 吧。', en: 'Too many! Let us have twenty.' },
      { who: 'Waiter', t: '还 要 什么？', en: 'Anything else?' },
      { who: 'Li Ming', t: '再 要 两 杯 茶， 谢谢。', en: 'Two cups of tea as well, thank you.' },
    ],
    questions: [
      { q: 'How many dumplings do they order in the end?', options: ['20', '30', '12', '10'] },
      { q: 'What do they drink?', options: ['Tea', 'Water', 'Milk'] },
    ],
  },
}
