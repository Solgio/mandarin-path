import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch63: Chapter = {
  id: 'c63',
  level: 4,
  title: 'Weather report',
  zh: '气温下降',
  goal: 'Understand a weather report and talk about temperatures.',
  sounds: {
    title: 'Listening for numbers with a tail',
    body: [
      'In a forecast the number comes just before **dù**: èrshí dù. **líng xià** before it means “below zero”.',
      'In the rows below, first decide whether the word starts with a fall or a rise.',
    ],
    groups: soundGroups(`
汽车 qìchē, 骑车 qíchē
气温 qìwēn, 奇文 qíwén
提醒 tíxǐng, 体型 tǐxíng`),
  },
  words: words(`
气候 | qìhòu | climate
气温 | qìwēn | air temperature
温度 | wēndù | temperature
低温 | dīwēn | low temperature
高温 | gāowēn | high temperature
降温 | jiàngwēn | to get colder, to cool down
降 | jiàng | to fall, to drop
下降 | xiàjiàng | to go down, to decline
零下 | líng xià | below zero
摄氏度 | shèshìdù | degree Celsius
寒冷 | hánlěng | cold, freezing
暖和 | nuǎnhuo | pleasantly warm
凉 | liáng | cool, cold
云 | yún | cloud
阳光 | yángguāng | sunshine
亮 | liàng | bright
吹 | chuī | to blow
外出 | wàichū | to go out
及时 | jíshí | in time, without delay
忽然 | hūrán | suddenly
提醒 | tíxǐng | to remind
广播 | guǎngbō | broadcast, radio
收听 | shōutīng | to listen to (the radio)
大约 | dàyuē | approximately
之间 | zhījiān | between`),
  grammar: [
    {
      title: 'Between: 之间',
      pattern: 'A 和 B + 之间 · 在 … 之间',
      body: [
        '**之间** comes after both ends: 八点到十点**之间**, 朋友**之间**.',
        'With a range of numbers you can put 在 in front: 气温**在**十度到十五度**之间**.',
      ],
      examples: sentences(`
今天 气温 在 五 度 到 十 度 之间。 | Today the temperature is between five and ten degrees.
学校 和 医院 之间 有 一 个 公园。 | There is a park between the school and the hospital.`),
      checks: [
        { id: 'h63-1', kind: 'judge', q: 'Which sentence is correct?', en: 'The bank is between the school and the shop.', options: ['银行在学校和商店之间。', '银行之间在学校和商店。', '银行在之间学校和商店。'], why: '之间 comes after both things.' },
        { id: 'h63-2', kind: 'gap', q: '我下午三点到五点 ___ 有时间。', en: 'I have time between three and five in the afternoon.', options: ['之间', '中间', '时间'], why: 'For a span of time use 之间.' },
      ],
    },
    {
      title: 'Suddenly: 忽然 and 突然',
      pattern: 'subject + 忽然 / 突然 + verb · 很突然',
      body: [
        'Before a verb the two are the same: 天**忽然**亮了.',
        'Only **突然** is also an adjective: 这件事很**突然**. 忽然 cannot follow 很.',
      ],
      examples: sentences(`
天 忽然 变 冷 了。 | It suddenly turned cold.`),
      checks: [
        { id: 'h63-3', kind: 'judge', q: 'Which sentence is correct?', en: 'The news was very sudden.', options: ['这个新闻很突然。', '这个新闻很忽然。', '这个新闻忽然很。'], why: 'Only 突然 can be an adjective.' },
        { id: 'h63-4', kind: 'gap', q: '刚才还是晴天，___ 下雨了。', en: 'It was sunny just now, and suddenly it rained.', options: ['忽然', '当然', '虽然'], why: '忽然 is “suddenly”.' },
      ],
    },
    {
      title: 'About: 大约, 大概, 左右',
      pattern: '大约 + number · number + 左右',
      body: [
        '**大约** is used with numbers, before them: **大约**二十度.',
        '**大概** can also mean “probably”: 他**大概**不来了. 大约 rarely does.',
        'Do not use 大约 and 左右 together.',
      ],
      examples: sentences(`
从 这里 到 机场 大约 要 一 个 小时。 | It takes about an hour from here to the airport.`),
      checks: [
        { id: 'h63-5', kind: 'judge', q: 'Which sentence is correct?', en: 'about thirty people', options: ['大约三十个人', '三十大约个人', '大约三十个人左右'], why: '大约 stands before the number, and one “about” is enough.' },
        { id: 'h63-6', kind: 'gap', q: '他 ___ 不知道这件事。', en: 'He probably does not know about this.', options: ['大概', '大约', '左右'], why: '“Probably” is 大概.' },
      ],
    },
  ],
  sentences: sentences(`
这里 的 气候 很 舒服， 冬天 不 冷， 夏天 不 热。 | The climate here is pleasant, not cold in winter and not hot in summer.
明天 的 最 高 气温 是 三 十 摄氏度。 | Tomorrow's highest temperature is thirty degrees Celsius.
水 的 温度 太 高， 不 能 喝。 | The water is too hot to drink.
低温 的 时候 开 车 要 小心。 | Drive carefully when temperatures are low.
这 个 星期 一直 是 高温 天气。 | It has been hot all week.
明天 要 降温， 多 穿 一 件 衣服。 | It will get colder tomorrow, put on something extra.
晚上 气温 降 到 零下 十 度。 | At night the temperature drops to ten below zero.
北方 的 冬天 十分 寒冷。 | Winter in the north is extremely cold.
春天 来 了， 天气 暖和 了。 | Spring is here, it has become warm.
晚上 气温 会 下降。 | The temperature will go down in the evening.
菜 凉 了， 快 吃 吧。 | The food is getting cold, eat up.
今天 天 上 没有 云。 | There are no clouds in the sky today.
房间 里 阳光 很 好。 | The room gets a lot of sunshine.
天 亮 了， 该 起床 了。 | It is light, time to get up.
风 把 我 的 帽子 吹 走 了。 | The wind blew my hat away.
下 大 雪 的 时候 最好 不要 外出。 | It is better not to go out in heavy snow.
病 了 要 及时 去 医院。 | If you are ill you should go to hospital without delay.
请 提醒 我 带 伞。 | Please remind me to take an umbrella.
爷爷 每 天 早上 收听 新闻 广播。 | Grandpa listens to the news on the radio every morning.`),
  dialogue: {
    title: 'Tomorrow\'s weather',
    lines: [
      { who: 'Mum', t: '广播 里 说 明天 要 降温。', en: 'The radio says it will get colder tomorrow.' },
      { who: 'Li Ming', t: '降 到 多少 度？', en: 'How cold will it get?' },
      { who: 'Mum', t: '零下 五 度 到 零 度 之间， 还 有 大 风。', en: 'Between minus five and zero, and very windy.' },
      { who: 'Li Ming', t: '今天 还 这么 暖和， 太 突然 了！', en: 'Today it is still so warm, how sudden!' },
      { who: 'Mum', t: '记得 穿 厚 外套， 戴 帽子。', en: 'Remember to wear a thick jacket and a hat.' },
      { who: 'Li Ming', t: '谢谢 妈妈 提醒 我！', en: 'Thanks for reminding me, Mum!' },
    ],
    questions: [
      { q: 'How cold will it be tomorrow?', options: ['Below zero', 'About five degrees', 'As warm as today'] },
      { q: 'What does Mum tell him to wear?', options: ['A thick jacket and a hat', 'Two sweaters', 'New shoes'] },
    ],
  },
}
