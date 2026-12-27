import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch36: Chapter = {
  id: 'c36',
  level: 3,
  title: 'Dinner out',
  zh: '我请客',
  goal: 'Order food and drinks, say what tastes good and pay the bill.',
  sounds: {
    title: 'ia and ie',
    body: [
      '**ia** opens wide at the end: 加 jiā.',
      '**ie** closes to an “e” like in “yes”: 接 jiē.',
      'Keep your jaw low for ia.',
    ],
    groups: soundGroups(`
加 jiā, 接 jiē
价 jià, 界 jiè
假 jiǎ, 姐 jiě
牙 yá, 爷 yé
瞎 xiā, 歇 xiē`),
  },
  words: words(`
菜单 | càidān | menu
饿 | è | hungry
渴 | kě | thirsty
饱 | bǎo | full (after eating)
尝 | cháng | to taste
糖 | táng | sugar, sweets
甜 | tián | sweet
鸡 | jī | chicken
蛋糕 | dàngāo | cake
啤酒 | píjiǔ | beer
酒 | jiǔ | alcohol, wine
饮料 | yǐnliào | (cold) drink
矿泉水 | kuàngquánshuǐ | mineral water
冰 | bīng | ice
冰激凌 | bīngjīlíng | ice cream
方便面 | fāngbiànmiàn | instant noodles
新鲜 | xīnxiān | fresh
外卖 | wàimài | takeaway
请客 | qǐngkè | to treat (someone to a meal)
一共 | yígòng | altogether
差不多 | chàbuduō | almost, about the same`),
  grammar: [
    {
      title: 'Eaten enough: 饱, 完, 好 after a verb',
      pattern: '吃饱 · 吃完 · 做好',
      body: [
        '吃**饱** is “eat until full”, 吃**完** “eat it all up”.',
        '做**好** means something is done and ready: 饭做**好**了, “dinner is ready”.',
        'The question is 吃饱了吗？ The negative is 没吃饱.',
      ],
      examples: sentences(`
我 吃 饱 了， 谢谢。 | I am full, thank you.
饭 做 好 了， 来 吃 吧！ | The meal is ready, come and eat!`),
      checks: [
        { id: 'f36-1', kind: 'gap', q: '我吃 ___ 了，不想再吃了。', en: 'I am full, I do not want any more.', options: ['饱', '饿', '到'], why: '吃饱 is “to have eaten enough”.' },
        { id: 'f36-2', kind: 'judge', q: 'Someone says 饭做好了. What does it mean?', en: '饭做好了', options: ['Dinner is ready.', 'Dinner was good.', 'Somebody should cook.'], why: 'Verb + 好 means done and ready.' },
      ],
    },
    {
      title: 'Some, no matter what: question words with 都',
      pattern: 'question word + 都 + verb',
      body: [
        'A question word before **都** means “every” or “any”: 我什么**都**吃, “I eat everything”.',
        'With 不 it is “nothing, nobody”: 我什么都**不**想喝.',
        '也 can replace 都 in negative sentences.',
      ],
      examples: sentences(`
我 什么 都 喜欢 吃。 | I like eating everything.
今天 谁 都 不 想 做饭。 | Nobody wants to cook today.`),
      checks: [
        { id: 'f36-3', kind: 'judge', q: 'What does 我什么都不想吃 mean?', en: '我什么都不想吃', options: ['I do not want to eat anything.', 'What do you not want to eat?', 'I want to eat everything.'], why: 'Question word + 都不 is “nothing”.' },
        { id: 'f36-4', kind: 'gap', q: '这里的菜，我什么 ___ 想尝。', en: 'I want to taste every dish here.', options: ['都', '就', '才'], why: '什么 … 都 is “everything”.' },
      ],
    },
    {
      title: 'I am paying: 请客 and 请',
      pattern: '我请客 · 我请你吃饭',
      body: [
        '**请客** has no object: 今天我**请客**, “it is on me today”.',
        'With a person, use 请 alone: 我**请**你吃饭. You already know 请 as “please”.',
      ],
      examples: sentences(`
今天 我 请客！ | It is on me today!
我 想 请 你 喝 咖啡。 | I would like to invite you for a coffee.`),
      checks: [
        { id: 'f36-5', kind: 'judge', q: 'Which sentence is correct?', en: 'I will treat you to a meal.', options: ['我请你吃饭。', '我请客你吃饭。', '我你请吃饭。'], why: 'With a person, use 请 instead of 请客.' },
        { id: 'f36-6', kind: 'judge', q: 'Who pays when someone says 我请客?', en: '我请客', options: ['The person who says it', 'The guest', 'Everyone pays for themselves'], why: '请客 is to treat others.' },
      ],
    },
  ],
  sentences: sentences(`
请 给 我 看 一下 菜单。 | Please show me the menu.
我 很 饿， 我们 吃 什么？ | I am hungry, what shall we eat?
我 渴 了， 想 喝 水。 | I am thirsty, I would like some water.
你 尝 一下 这 个 菜。 | Taste this dish.
这 个 蛋糕 太 甜 了。 | This cake is too sweet.
我 喝 咖啡 不 放 糖。 | I take my coffee without sugar.
我 不 吃 鸡， 吃 鱼。 | I do not eat chicken, I eat fish.
你 想 喝 啤酒 还是 饮料？ | Would you like a beer or a soft drink?
开车 不 能 喝 酒。 | You must not drink alcohol when you drive.
我 去 买 矿泉水。 | I am going to buy mineral water.
请 不要 放 冰。 | No ice, please.
孩子 都 喜欢 吃 冰激凌。 | All children like ice cream.
晚上 我 吃 了 方便面。 | I had instant noodles in the evening.
这里 的 鱼 很 新鲜。 | The fish here is fresh.
今天 不 做饭， 叫 外卖 吧。 | Let's not cook today, let's order a takeaway.
一共 多少 钱？ | How much is it altogether?
他们 两 个 差不多 高。 | The two of them are about the same height.`),
  dialogue: {
    title: 'It is on me',
    lines: [
      { who: 'Li Ming', t: '你 想 吃 什么？ 今天 我 请客。', en: 'What would you like to eat? It is on me today.' },
      { who: 'Anna', t: '我 很 饿， 什么 都 想 吃！', en: 'I am hungry, I want to eat everything!' },
      { who: 'Li Ming', t: '他们 的 鸡 很 好吃， 鱼 也 很 新鲜。', en: 'Their chicken is tasty, and the fish is fresh too.' },
      { who: 'Anna', t: '好。 我 不 喝 酒， 要 矿泉水， 不 放 冰。', en: 'Good. I do not drink alcohol, I would like mineral water without ice.' },
      { who: 'Li Ming', t: '吃 完 饭， 你 想 尝 尝 蛋糕 吗？', en: 'Would you like to taste the cake after the meal?' },
      { who: 'Anna', t: '不要 了， 谢谢， 我 差不多 吃 饱 了。', en: 'No, thank you, I am almost full.' },
    ],
    questions: [
      { q: 'What does Anna drink?', options: ['Mineral water without ice', 'Beer', 'Water with ice'] },
      { q: 'Why does she not want cake?', options: ['She is almost full', 'It is too sweet', 'It is too expensive'] },
    ],
  },
}
