import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch57: Chapter = {
  id: 'c57',
  level: 4,
  title: 'Tastes and cooking',
  zh: '酸甜苦辣',
  goal: 'Talk about tastes, ingredients and Chinese food.',
  sounds: {
    title: 's, sh and x',
    body: [
      '**s** is a clean hiss behind the teeth, **sh** has the tongue curled back, **x** is soft and flat.',
      'Listen for the first consonant only, then for the tones.',
    ],
    groups: soundGroups(`
食堂 shítáng, 试探 shìtàn
四十 sìshí, 事实 shìshí, 逝世 shìshì
厨师 chúshī, 出事 chūshì`),
  },
  words: words(`
味道 | wèidào | taste, flavour
味 | wèi | taste, smell (short form)
酸 | suān | sour
辣 | là | hot, spicy
苦 | kǔ | bitter
咸 | xián | salty
香 | xiāng | fragrant, tasty
鲜 | xiān | fresh, savoury
盐 | yán | salt
油 | yóu | oil; greasy
汤 | tāng | soup
烤 | kǎo | to roast, to bake
刀 | dāo | knife
西红柿 | xīhóngshì | tomato
厨师 | chúshī | cook, chef
尤其 | yóuqí | especially
各种 | gèzhǒng | all kinds of
中餐 | zhōngcān | Chinese food
白酒 | báijiǔ | Chinese spirits
葡萄 | pútao | grapes
葡萄酒 | pútaojiǔ | wine
干杯 | gānbēi | cheers; to empty one’s glass
小吃 | xiǎochī | snack, street food
美食 | měishí | fine food, delicacy
食物 | shíwù | food`),
  grammar: [
    {
      title: 'Especially: 尤其',
      pattern: 'general statement，尤其 + 是 + example',
      body: [
        '**尤其** picks one case out of a group: 我喜欢中餐，**尤其**是饺子.',
        'Before a noun it usually takes **是**. Before a verb or adjective it stands alone.',
        '特别 can do the same, but 特别 also means “very”.',
      ],
      examples: sentences(`
他 喜欢 吃 面条儿， 尤其 是 辣 的。 | He likes noodles, especially spicy ones.
这里 的 冬天 很 冷， 尤其 是 晚上。 | Winter here is cold, especially at night.`),
      checks: [
        { id: 'h57-1', kind: 'gap', q: '我爱吃水果，___ 是葡萄。', en: 'I love fruit, especially grapes.', options: ['尤其', '其实', '比如说'], why: '尤其是 picks out one case.' },
        { id: 'h57-2', kind: 'judge', q: 'Which sentence is correct?', en: 'I like sport, especially swimming.', options: ['我喜欢运动，尤其是游泳。', '尤其我喜欢运动，是游泳。', '我喜欢运动，游泳尤其是。'], why: '尤其 follows the general statement.' },
      ],
    },
    {
      title: 'How does it taste?',
      pattern: 'thing + 有点儿 / 太 + taste · 又 + A + 又 + B',
      body: [
        '有点儿 + taste is a mild complaint: 汤**有点儿**咸. 太 is a strong one.',
        '**又酸又甜** joins two tastes.',
        '**香** praises both smell and taste: 真**香**！ **鲜** is the full, savoury taste of a good soup or fish.',
      ],
      examples: sentences(`
汤 有点儿 咸， 你 放 了 多少 盐？ | The soup is a bit salty, how much salt did you put in?
这个 菜 又 酸 又 甜， 很 好吃。 | This dish is sweet and sour, very tasty.`),
      checks: [
        { id: 'h57-3', kind: 'gap', q: '这个药太 ___ 了，我不想吃。', en: 'This medicine is too bitter, I do not want to take it.', options: ['苦', '香', '鲜'], why: '香 and 鲜 are praise.' },
        { id: 'h57-4', kind: 'judge', q: 'What does a guest say to praise the soup?', en: 'the soup', options: ['汤真鲜！', '汤太咸了！', '汤有点儿苦。'], why: '鲜 is a compliment.' },
      ],
    },
    {
      title: 'All kinds of: 各种',
      pattern: '各种 + noun · 各种各样的 + noun',
      body: [
        '**各种** needs no measure word: **各种**水果, **各种**颜色.',
        'The longer **各种各样的** is livelier.',
      ],
      examples: sentences(`
市 里 有 各种 小吃。 | There are all kinds of snacks in the city.`),
      checks: [
        { id: 'h57-5', kind: 'judge', q: 'Which sentence is correct?', en: 'There are all kinds of vegetables here.', options: ['这里有各种菜。', '这里有各种个菜。', '这里有菜各种。'], why: '各种 stands right before the noun.' },
        { id: 'h57-6', kind: 'gap', q: '冰箱里有 ___ 饮料。', en: 'There are all kinds of drinks in the fridge.', options: ['各种', '一种', '多么'], why: '各种 is “all kinds of”.' },
      ],
    },
  ],
  sentences: sentences(`
奶奶 做 的 菜 味道 最 好。 | Grandma's cooking tastes best.
这 是 牛奶 味 的 冰激凌。 | This is milk-flavoured ice cream.
这个 苹果 太 酸 了。 | This apple is too sour.
你 能 吃 辣 的 吗？ | Can you eat spicy food?
咖啡 不 放 糖 有点儿 苦。 | Coffee without sugar is a bit bitter.
面包 刚 烤 好， 真 香！ | The bread has just been baked, it smells so good!
鱼 汤 很 鲜。 | The fish soup is savoury.
医生 说 要 少 吃 油 和 盐。 | The doctor says I should eat less oil and salt.
这 把 刀 不 好 用。 | This knife is not good.
我 最 会 做 西红柿 鸡蛋 面。 | What I cook best is noodles with tomato and egg.
他 是 一 位 有名 的 厨师。 | He is a famous chef.
很 多 外国 人 喜欢 吃 中餐。 | Many foreigners like Chinese food.
白酒 太 辣， 我 不 喜欢 喝。 | Chinese spirits are too strong, I do not like them.
葡萄 可以 做 葡萄酒。 | Wine can be made from grapes.
为 我们 的 友谊 干杯！ | To our friendship, cheers!
这个 城市 的 美食 很 有名。 | The food of this city is famous.
冰箱 里 没有 食物 了。 | There is no food left in the fridge.`),
  dialogue: {
    title: 'Learning to cook',
    lines: [
      { who: 'Anna', t: '真 香 啊！ 你 在 做 什么？', en: 'That smells good! What are you making?' },
      { who: 'Li Ming', t: '西红柿 鸡蛋 汤。 你 尝 一下。', en: 'Tomato and egg soup. Try some.' },
      { who: 'Anna', t: '味道 不错， 不过 稍微 有点儿 咸。', en: 'It tastes good, but it is slightly salty.' },
      { who: 'Li Ming', t: '盐 放 多 了。 我 再 加 一点儿 水。', en: 'I put in too much salt. I will add a little water.' },
      { who: 'Anna', t: '你 是 跟 谁 学 的？', en: 'Who taught you?' },
      { who: 'Li Ming', t: '我 爸爸。 他 是 厨师， 尤其 会 做 烤 鱼。', en: 'My dad. He is a chef, he is especially good at roast fish.' },
    ],
    questions: [
      { q: 'What is wrong with the soup?', options: ['It is a bit salty', 'It is too hot', 'It is sour'] },
      { q: 'What is his father\'s speciality?', options: ['Roast fish', 'Tomato soup', 'Noodles'] },
    ],
  },
}
