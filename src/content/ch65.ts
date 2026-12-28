import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch65: Chapter = {
  id: 'c65',
  level: 4,
  title: 'Holiday plans',
  zh: '暑假旅行',
  goal: 'Plan a trip, talk about sights and give travel tips.',
  sounds: {
    title: 'dùjià and friends',
    body: [
      'The first syllable falls, the second falls again: **dùjià**. In **dújiā** the voice goes up and then stays high.',
      'Many travel words have two fourth tones, as in **dùjià** and **jìhuà**. Do not let the second one rise.',
    ],
    groups: soundGroups(`
度假 dùjià, 独家 dújiā
参观 cānguān, 餐馆 cānguǎn
美丽 měilì, 魅力 mèilì`),
  },
  words: words(`
旅行 | lǚxíng | to travel; trip
旅客 | lǚkè | traveller, passenger
旅馆 | lǚguǎn | hotel, inn
度假 | dùjià | to spend a holiday
假日 | jiàrì | holiday, day off
节假日 | jiéjiàrì | public holidays
导游 | dǎoyóu | tour guide
参观 | cānguān | to visit (a place), to look around
景点 | jǐngdiǎn | tourist sight
景区 | jǐngqū | scenic area
景色 | jǐngsè | scenery, view
风景 | fēngjǐng | landscape
美丽 | měilì | beautiful
美景 | měijǐng | beautiful scenery
美 | měi | beautiful
著名 | zhùmíng | famous
拍 | pāi | to take (a photo); to pat
千万 | qiānwàn | (in warnings) be sure to; ten million
签证 | qiānzhèng | visa
游玩 | yóuwán | to go sightseeing, to have fun
计划 | jìhuà | plan; to plan
安排 | ānpái | to arrange; arrangement
要是 | yàoshi | if (spoken)
顺便 | shùnbiàn | on the way, while at it
暑假 | shǔjià | summer holidays
*上海 | Shànghǎi | Shanghai`),
  grammar: [
    {
      title: 'If, in speech: 要是 … 就',
      pattern: '要是 + condition，(subject) + 就 + verb',
      body: [
        '**要是** is a relaxed 如果: **要是**下雨，我们**就**不去了.',
        'Both can end with 的话: **要是**有时间**的话**.',
      ],
      examples: sentences(`
要是 有 时间， 我 就 去 海 边 度假。 | If I have time, I will spend my holiday at the seaside.
要是 你 不 想 去， 就 告诉 我。 | If you do not want to go, tell me.`),
      checks: [
        { id: 'h65-1', kind: 'gap', q: '___ 明天天气好，我们就去爬山。', en: 'If the weather is good tomorrow, we will go hiking.', options: ['要是', '但是', '还是'], why: '要是 … 就 is “if … then”.' },
        { id: 'h65-2', kind: 'judge', q: 'Which sentence is correct?', en: 'If it is too expensive, I will not buy it.', options: ['要是太贵，我就不买了。', '要是太贵，就我不买了。', '太贵要是，我就不买了。'], why: '就 comes after the subject.' },
      ],
    },
    {
      title: 'While you are at it: 顺便',
      pattern: 'main errand，顺便 + second errand',
      body: [
        '**顺便** adds something that costs no extra trip: 我去超市，**顺便**买牛奶.',
        'The main purpose comes first, 顺便 stands before the second verb.',
      ],
      examples: sentences(`
我 去 上海 开会， 顺便 看 一 个 朋友。 | I am going to Shanghai for a meeting and will visit a friend while I am there.
你 下 楼 的 时候， 顺便 把 垃圾 扔 了。 | When you go down, take the rubbish out on your way.`),
      checks: [
        { id: 'h65-3', kind: 'gap', q: '我去图书馆还书，___ 借了一本小说。', en: 'I returned a book to the library and borrowed another while I was there.', options: ['顺便', '方便', '随便'], why: '顺便 is “while at it”.' },
        { id: 'h65-4', kind: 'judge', q: 'Which sentence is correct?', en: 'When you go out, buy some bread on the way.', options: ['你出去的时候顺便买面包。', '你顺便的时候出去买面包。', '你出去的时候买面包顺便。'], why: '顺便 comes before the second verb.' },
      ],
    },
    {
      title: 'A serious warning: 千万',
      pattern: '千万 + 别 / 不要 / 要 + verb',
      body: [
        '**千万** makes a warning urgent: **千万别**忘了带护照！',
        'It is mostly advice to others. About yourself it is a strong reminder: 我**千万**不能迟到.',
      ],
      examples: sentences(`
千万 别 忘 了 带 护照！ | Whatever you do, do not forget your passport!
路上 千万 要 小心。 | Be sure to take care on the way.`),
      checks: [
        { id: 'h65-5', kind: 'judge', q: 'Which sentence is correct?', en: 'Be sure not to be late!', options: ['千万别迟到！', '别千万迟到！', '迟到千万别！'], why: '千万 comes before 别.' },
        { id: 'h65-6', kind: 'gap', q: '晚上一个人 ___ 不要去那里。', en: 'Do not go there alone at night, whatever you do.', options: ['千万', '顺便', '竟然'], why: '千万 strengthens the warning.' },
      ],
    },
  ],
  sentences: sentences(`
今年 暑假 你 有 什么 计划？ | What are your plans for the summer holidays?
他们 坐 火车 去 旅行。 | They are travelling by train.
旅客 们 请 注意， 火车 快 到 站 了。 | Passengers, please note that the train is arriving.
我们 住 在 一 家 小 旅馆 里。 | We are staying at a small inn.
假日 的 时候 景点 人 很 多。 | On holidays the sights are crowded.
导游 给 我们 介绍 了 这个 城市 的 历史。 | The guide told us about the history of the city.
昨天 我们 参观 了 一 个 学校。 | Yesterday we visited a school.
这个 景区 不 收费。 | This scenic area is free.
山 上 的 景色 真 美。 | The view from the mountain is beautiful.
我 喜欢 南方 的 风景。 | I like the landscape of the south.
这 是 一 座 美丽 的 城市。 | This is a beautiful city.
很 多 人 来 这里 看 美景。 | Many people come here for the beautiful scenery.
这 是 中国 最 著名 的 景点。 | This is the most famous sight in China.
你 能 帮 我们 拍 一 张 照片 吗？ | Can you take a photo of us?
去 中国 旅行 要 办 签证 吗？ | Do you need a visa to travel to China?
周末 我们 去 公园 游玩。 | At the weekend we go to the park to have fun.
节假日 的 旅馆 都 很 贵。 | Hotels are all expensive on public holidays.
导游 已经 安排 好 了 午餐。 | The guide has already arranged lunch.`),
  dialogue: {
    title: 'Where shall we go?',
    lines: [
      { who: 'Anna', t: '暑假 我 想 去 旅行， 你 有 什么 好 地方？', en: 'I want to travel in the summer holidays, do you know a good place?' },
      { who: 'Li Ming', t: '要是 你 喜欢 风景， 就 去 南方 吧。', en: 'If you like landscapes, go to the south.' },
      { who: 'Anna', t: '那里 有 什么 著名 的 景点？', en: 'What famous sights are there?' },
      { who: 'Li Ming', t: '有 山 有 水， 景色 美 极 了。 你 还 可以 顺便 尝 一下 那里 的 小吃。', en: 'Mountains and water, the scenery is beautiful. And you can try the local snacks while you are there.' },
      { who: 'Anna', t: '太 好 了！ 我 马上 安排。', en: 'Great! I will arrange it right away.' },
      { who: 'Li Ming', t: '千万 别 忘 了 早 一点儿 买 票， 暑假 人 很 多！', en: 'Be sure to buy your tickets early, it is crowded in summer!' },
    ],
    questions: [
      { q: 'What does Li Ming praise?', options: ['The scenery of the south', 'The hotels in the north', 'The museums'] },
      { q: 'What does he warn her about?', options: ['Buying tickets early', 'The food', 'The weather'] },
    ],
  },
}
