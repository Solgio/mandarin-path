import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch58: Chapter = {
  id: 'c58',
  level: 4,
  title: 'Eating out every day',
  zh: '午餐吃什么',
  goal: 'Talk about meals, snacks and paying in a restaurant.',
  sounds: {
    title: 'c and q, z and j',
    body: [
      '**c** and **z** are hissed behind the teeth. **q** and **j** are soft, with the tongue flat.',
      'Meals end in **cān**: 早餐, 午餐, 晚餐.',
    ],
    groups: soundGroups(`
餐厅 cāntīng, 倾听 qīngtīng
座位 zuòwèi, 作为 zuòwéi
结束 jiéshù, 借书 jièshū`),
  },
  words: words(`
餐厅 | cāntīng | restaurant, dining room
快餐 | kuàicān | fast food
早餐 | zǎocān | breakfast
午餐 | wǔcān | lunch
晚餐 | wǎncān | dinner
食堂 | shítáng | canteen
食品 | shípǐn | food product
零食 | língshí | snacks
饼干 | bǐnggān | biscuit
巧克力 | qiǎokèlì | chocolate
馒头 | mántou | steamed bun
果汁 | guǒzhī | fruit juice
汽水 | qìshuǐ | fizzy drink
酸奶 | suānnǎi | yoghurt
茶叶 | cháyè | tea leaves
月饼 | yuèbing | mooncake
结账 | jiézhàng | to pay the bill
座位 | zuòwèi | seat
座 | zuò | seat; (measure word for mountains, buildings)
份 | fèn | portion, copy
顿 | dùn | (measure word for meals)
够 | gòu | enough
不够 | búgòu | not enough
随便 | suíbiàn | casual; as one likes
扫码 | sǎomǎ | to scan a QR code
受不了 | shòubuliǎo | cannot stand
*中秋节 | Zhōngqiūjié | Mid-Autumn Festival`),
  grammar: [
    {
      title: 'Enough: 够',
      pattern: '够 + adjective + 了 · verb + 够 + 了',
      body: [
        '**够** stands before an adjective, 够大了, or after a verb, 吃**够**了.',
        '**不够** is “not enough”: 钱**不够**, 时间**不够**, **不够**辣.',
      ],
      examples: sentences(`
这些 菜 够 吃 了。 | This is enough food.
我 带 的 钱 不够。 | I did not bring enough money.`),
      checks: [
        { id: 'h58-1', kind: 'judge', q: 'Which sentence is correct?', en: 'This table is not big enough.', options: ['这张桌子不够大。', '这张桌子不大够。', '这张桌子大不够。'], why: '不够 comes before the adjective.' },
        { id: 'h58-2', kind: 'gap', q: '五个人吃两个菜，___ 吗？', en: 'Two dishes for five people, is that enough?', options: ['够', '满', '饱'], why: '够 is “enough”.' },
      ],
    },
    {
      title: 'Portions and meals: 份 and 顿',
      pattern: 'number + 份 + dish · number + 顿 + 饭',
      body: [
        '**份** counts servings, newspapers and copies: 一**份**饺子, 一**份**报纸.',
        '**顿** counts meals: 一天三**顿**饭.',
        '**座** counts large things that stay where they are: 一**座**山.',
      ],
      examples: sentences(`
我 要 一 份 饺子 和 一 杯 果汁。 | I would like a portion of dumplings and a glass of juice.
他 一 天 只 吃 两 顿 饭。 | He eats only two meals a day.`),
      checks: [
        { id: 'h58-3', kind: 'gap', q: '昨天我们一起吃了一 ___ 饭。', en: 'Yesterday we had a meal together.', options: ['顿', '份', '座'], why: 'Meals are counted with 顿.' },
        { id: 'h58-4', kind: 'gap', q: '城市北边有一 ___ 山。', en: 'There is a mountain north of the city.', options: ['座', '顿', '份'], why: 'Mountains and buildings take 座.' },
      ],
    },
    {
      title: 'As you like: 随便',
      pattern: '随便 + verb · 随便你',
      body: [
        '**随便** before a verb is “freely, without thinking”: **随便**看看 “just looking”.',
        'As an answer it means “anything is fine”, but too often it sounds as if you did not care.',
      ],
      examples: sentences(`
我 只是 随便 看 看。 | I am just looking.
这些 零食 你 随便 吃。 | Have as many of these snacks as you like.`),
      checks: [
        { id: 'h58-5', kind: 'judge', q: 'A shop assistant asks what you need. You are just looking.', en: 'just looking', options: ['我随便看看。', '我看随便。', '随便你看。'], why: '随便 comes before the verb.' },
        { id: 'h58-6', kind: 'judge', q: 'What does 我受不了了 mean?', en: '我受不了了', options: ['I cannot stand it any more', 'I did not receive it', 'I am not finished'], why: '受不了 is “cannot bear”.' },
      ],
    },
  ],
  sentences: sentences(`
这 家 餐厅 的 服务 很 好。 | The service in this restaurant is good.
经常 吃 快餐 对 身体 不 好。 | Eating fast food often is bad for you.
早餐 我 吃 了 一 个 馒头。 | I had a steamed bun for breakfast.
公司 有 食堂， 午餐 很 便宜。 | The company has a canteen, lunch is cheap.
晚餐 你 想 吃 什么？ | What would you like for dinner?
这 种 食品 要 放 在 冰箱 里。 | This food has to be kept in the fridge.
女儿 喜欢 吃 巧克力 饼干。 | My daughter likes chocolate biscuits.
前面 有 一 座 很 高 的 山。 | There is a high mountain ahead.
别 喝 那么 多 汽水。 | Do not drink so many fizzy drinks.
他 每 天 晚上 喝 一 杯 酸奶。 | He has a yoghurt every evening.
我 给 父母 买 了 一些 茶叶。 | I bought some tea for my parents.
中秋节 我们 一起 吃 月饼。 | At the Mid-Autumn Festival we eat mooncakes together.
服务 员， 结账！ | Waiter, the bill, please!
请问， 这个 座位 有 人 吗？ | Excuse me, is this seat taken?
扫码 就 能 点 菜。 | You can order by scanning the code.
太 热 了， 我 受不了 了！ | It is too hot, I cannot stand it!
零食 吃 多 了， 就 吃 不 下 饭 了。 | If you eat too many snacks, you have no room for a meal.`),
  dialogue: {
    title: 'Lunch break',
    lines: [
      { who: 'Li Ming', t: '午餐 去 食堂 还是 去 外面？', en: 'For lunch, the canteen or outside?' },
      { who: 'Anna', t: '随便。 不过 食堂 的 菜 我 吃 够 了。', en: 'I do not mind. But I have had enough of the canteen food.' },
      { who: 'Li Ming', t: '那 去 对面 的 餐厅 吧， 他们 的 汤 很 鲜。', en: 'Then let\'s go to the restaurant opposite, their soup is good.' },
      { who: 'Anna', t: '人 这么 多， 还 有 座位 吗？', en: 'So many people, are there any seats left?' },
      { who: 'Li Ming', t: '窗户 旁边 有 两 个。 扫码 点 菜 吧。', en: 'There are two by the window. Let\'s scan the code and order.' },
      { who: 'Anna', t: '我 要 一 份 饺子， 一 杯 果汁。 今天 我 结账！', en: 'I will have a portion of dumplings and a juice. Today I am paying!' },
    ],
    questions: [
      { q: 'Why does Anna not want the canteen?', options: ['She is tired of its food', 'It is too expensive', 'It is closed'] },
      { q: 'Where do they sit?', options: ['By the window', 'By the door', 'Outside'] },
    ],
  },
}
