import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch25: Chapter = {
  id: 'c25',
  level: 2,
  title: 'New Year at home',
  zh: '回家过年',
  goal: 'Describe a scene, order food and celebrate with the family.',
  sounds: {
    title: 'ui and uai',
    body: [
      '**ui** is really “u-ei”, like “way”: 会 huì.',
      '**uai** opens wide, like “why”: 坏 huài.',
      'Saying 坏 instead of 会 changes “can” into “broken”, so open your mouth clearly.',
    ],
    groups: soundGroups(`
归 guī, 乖 guāi
贵 guì, 怪 guài
会 huì, 坏 huài
回 huí, 怀 huái
愧 kuì, 快 kuài`),
  },
  words: words(`
过年 | guònián | to celebrate New Year
*过生日 | guò shēngrì | to celebrate a birthday
肉 | ròu | meat
鱼 | yú | fish
红茶 | hóngchá | black tea
绿茶 | lǜchá | green tea
鸟 | niǎo | bird
床 | chuáng | bed
笑 | xiào | to laugh, to smile
着 | zhe | (state that continues)
动 | dòng | to move
游 | yóu | to swim
坏 | huài | broken; bad
没意思 | méiyìsi | boring
那样 | nàyàng | like that
啊 | a | (adds warmth or surprise)`),
  grammar: [
    {
      title: 'A state that continues: 着',
      pattern: 'verb + 着',
      body: [
        '**着** after a verb describes how things are, not what someone is doing: 门开**着**, “the door is open”.',
        'Between two verbs it shows how the second is done: 笑**着**说, “say with a smile”.',
        'Compare 正在, which is for an action in progress: 他正在开门, “he is opening the door”.',
      ],
      examples: sentences(`
他 穿 着 一 件 红色 的 衣服。 | He is wearing red clothes.
爷爷 喜欢 坐 着 看 书。 | Grandpa likes to read sitting down.`),
      checks: [
        { id: 'zhe-1', kind: 'gap', q: '电视还开 ___ 。', en: 'The television is still on.', options: ['着', '过', '得'], why: 'It is a state that continues. 过 would mean it has been on at some time.' },
        { id: 'zhe-2', kind: 'judge', q: 'Which sentence is correct?', en: 'She said with a smile: “Thank you.”', options: ['她笑着说：“谢谢。”', '她说着笑：“谢谢。”', '她着笑说：“谢谢。”'], why: '着 follows the verb that describes the manner, and the main verb comes last.' },
      ],
    },
    {
      title: 'Celebrating and spending time: 过',
      pattern: '过 (guò) + 年 / 生日',
      body: [
        'As a full verb, **过** is said guò, with a clear fourth tone. It means to pass or celebrate a time: 过年, 过生日.',
        'The light 过 (guo) after a verb is the one you know from 去过, “have been”.',
      ],
      examples: sentences(`
你 想 怎么 过生日？ | How would you like to celebrate your birthday?`),
      checks: [
        { id: 'guo4-1', kind: 'judge', q: 'In which one is 过 pronounced guò, with the full tone?', en: 'guò', options: ['我们回家过年。', '我吃过鱼。', '他没来过。'], why: 'In 过年 it is the main verb. After another verb it is light.' },
      ],
    },
    {
      title: 'Ordering: another 点',
      pattern: '点 + 菜',
      body: [
        'You know 点 from the clock. As a verb it means **to order** food in a restaurant: 点菜.',
        '点两个菜 is “order two dishes”.',
      ],
      examples: sentences(`
你 点 菜 吧， 我 都 喜欢。 | You order, I like everything.`),
      checks: [
        { id: 'dian-1', kind: 'judge', q: 'You are sitting in a restaurant. What does 我们点菜吧 mean?', en: '我们点菜吧。', options: ['Let us order.', 'Let us cook.', 'It is time to eat.'], why: '点 is the verb “to order” here.' },
        { id: 'dian-2', kind: 'gap', q: '我们 ___ 了一条鱼、两个菜。', en: 'We ordered one fish and two vegetable dishes.', options: ['点', '动', '笑'], why: '点 is used for choosing from a menu.' },
      ],
    },
    {
      title: 'Adding feeling: 啊',
      pattern: 'sentence + 啊',
      body: [
        '**啊** at the end makes a sentence warmer or shows surprise: 真漂亮啊！',
        'It has no meaning of its own, and the sentence is complete without it. It is spoken, not used in formal writing.',
      ],
      examples: sentences(`
你 的 狗 真 大 啊！ | Your dog is so big!`),
      checks: [
        { id: 'a-1', kind: 'gap', q: '今天真冷 ___ ！', en: 'It is so cold today!', options: ['啊', '吗', '着'], why: 'An exclamation, not a question, so 啊 and not 吗.' },
      ],
    },
  ],
  sentences: sentences(`
过年 的 时候 我们 都 回 家。 | We all go home for New Year. | 过年 时 我们 都 回 家。 | 我们 过年 的 时候 都 回 家。
我 在 家 过生日。 | I celebrate my birthday at home.
你 喝 红茶 还是 绿茶？ | Are you having black tea or green tea? | 你 要 红茶 还是 绿茶？ | 你 要 喝 红茶 还是 绿茶？ | 你 想 喝 红茶 还是 绿茶？
我们 点 菜 吧。 | Let us order.
我 不 吃 肉。 | I do not eat meat.
奶奶 做 的 鱼 最 好吃。 | The fish grandma makes is the tastiest.
她 笑 着 说 再见。 | She says goodbye with a smile.
门 开 着。 | The door is open.
鱼 在 水 里 游。 | The fish is swimming in the water. | 鱼 正在 水 里 游。
鸟 都 飞 走 了。 | The birds have all flown away.
我 的 手机 坏 了。 | My phone is broken. | 我 手机 坏 了。
别 动！ | Do not move! | 不要 动！
这 个 电影 没意思。 | This film is boring. | 这 个 电影 很 没意思。
别 那样 说。 | Do not talk like that. | 你 别 那样 说。 | 不要 那样 说。
猫 在 床 上 睡觉。 | The cat is sleeping on the bed. | 猫 正在 床 上 睡觉。
这里 真 漂亮 啊！ | It is so beautiful here! | 这儿 真 漂亮 啊！`),
  dialogue: {
    title: 'New Year with Li Ming’s family',
    lines: [
      { who: 'Li Ming', t: '安娜， 你 过年 回 国 吗？', en: 'Anna, are you going back to your country for New Year?' },
      { who: 'Anna', t: '不 回， 机票 太 贵 了。', en: 'No, the plane ticket is too expensive.' },
      { who: 'Li Ming', t: '一 个 人 过年 没意思。 来 我 家 吧！', en: 'New Year alone is boring. Come to my home!' },
      { who: 'Anna', t: '真 的 吗？ 太 好 了！ 我 买 什么？', en: 'Really? Great! What should I buy?' },
      { who: 'Li Ming', t: '不要 买 东西。 奶奶 做 鱼 和 肉， 我们 一起 做 饺子。', en: 'Do not buy anything. Grandma is making fish and meat, and we will make dumplings together.' },
      { who: 'Anna', t: '好 啊！ 我 准备 一些 绿茶 送 给 奶奶。', en: 'Lovely! I will get some green tea to give to grandma.' },
    ],
    questions: [
      { q: 'Why is Anna not flying home?', options: ['The ticket is too expensive', 'She has an exam', 'She has to work'] },
      { q: 'What will Anna give to grandma?', options: ['Green tea', 'Fish', 'Dumplings'] },
    ],
  },
}
