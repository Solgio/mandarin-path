import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch39: Chapter = {
  id: 'c39',
  level: 3,
  title: 'A big country',
  zh: '中国地图',
  goal: 'Talk about regions, cities, mountains and rivers.',
  sounds: {
    title: 'ian and in',
    body: [
      '**ian** sounds like “yen”: the mouth opens in the middle.',
      '**in** stays closed all the way.',
      '连 lián has two steps, 邻 lín only one.',
    ],
    groups: soundGroups(`
间 jiān, 今 jīn
烟 yān, 因 yīn
连 lián, 邻 lín
剑 jiàn, 近 jìn
鲜 xiān, 辛 xīn`),
  },
  words: words(`
北方 | běifāng | the north (of a country)
南方 | nánfāng | the south (of a country)
东方 | dōngfāng | the East
西方 | xīfāng | the West
东北 | dōngběi | northeast
东南 | dōngnán | southeast
西北 | xīběi | northwest
西南 | xīnán | southwest
地图 | dìtú | map
地方 | dìfang | place
城市 | chéngshì | city
市 | shì | city, municipality (in names)
海 | hǎi | sea
河 | hé | river
山 | shān | mountain
船 | chuán | boat, ship
爬 | pá | to climb
国家 | guójiā | country, nation
世界 | shìjiè | world
有名 | yǒumíng | famous`),
  grammar: [
    {
      title: 'The one that …: 的 after a whole phrase',
      pattern: 'verb phrase + 的 + noun',
      body: [
        'What describes a noun comes **before** it, however long it is, and 的 joins the two.',
        '我去过**的**城市 is “the cities (that) I have been to”. There is no word for “that” or “who”.',
        '会说汉语**的**人 is “people who can speak Chinese”.',
      ],
      examples: sentences(`
这 是 我 住 过 的 城市。 | This is a city I have lived in.
去 北方 的 人 很 多。 | Many people go to the north.`),
      checks: [
        { id: 'g39-1', kind: 'judge', q: 'How do you say “the book I bought”?', en: 'the book I bought', options: ['我买的书', '书我买的吗', '买我书的'], why: 'The describing part comes first, then 的, then the noun.' },
        { id: 'g39-2', kind: 'gap', q: '我去过 ___ 地方不多。', en: 'The places I have been to are not many.', options: ['的', '得', '地'], why: '的 links a description to a noun.' },
      ],
    },
    {
      title: 'One of the most …: 最 … 的',
      pattern: '最 + adjective + 的 + noun',
      body: [
        'With a noun, 最 needs **的**: **最**大**的**城市, “the biggest city”.',
        'Add 世界上 or 中国 at the front to say where: 世界上最高的山.',
      ],
      examples: sentences(`
这 是 世界 上 最 高 的 山。 | This is the highest mountain in the world.
中国 最 有名 的 河 是 哪 条？ | Which is the most famous river in China?`),
      checks: [
        { id: 'g39-3', kind: 'judge', q: 'Which sentence is correct?', en: 'This is the biggest city.', options: ['这是最大的城市。', '这是最城市大。', '这是城市的最大。'], why: '最 + adjective + 的 stands before the noun.' },
        { id: 'g39-4', kind: 'gap', q: '他是我们班最高 ___ 学生。', en: 'He is the tallest student in our class.', options: ['的', '了', '着'], why: '的 joins 最高 and the noun.' },
      ],
    },
    {
      title: 'Ground or “-ly”: 地',
      pattern: '地图 dìtú · 地方 dìfang · 高兴地 de',
      body: [
        'You know 地 (de) as the ending “-ly”. As a noun it is **dì**, “ground, land”.',
        'In words it is always dì: **地**图 “map”, **地**方 “place”, 草**地** “lawn”, **地**铁 “underground”.',
      ],
      examples: sentences(`
你 是 什么 地方 人？ | Where are you from?`),
      checks: [
        { id: 'g39-5', kind: 'judge', q: 'In which word is 地 read de?', en: 'the ending “-ly”', options: ['高兴地说', '地图', '草地'], why: 'After an adjective and before a verb it is de.' },
        { id: 'g39-6', kind: 'judge', q: 'What does 地上 mean?', en: '地上', options: ['on the ground', 'highly', 'on the map'], why: 'Here 地 is dì, “ground”.' },
      ],
    },
  ],
  sentences: sentences(`
北方 的 冬天 比 南方 冷。 | Winters in the north are colder than in the south.
我 想 买 一 张 中国 地图。 | I would like to buy a map of China.
这 个 地方 很 有名。 | This place is famous.
他 家 在 东北。 | His home is in the northeast.
我们 去 西南 旅游 了。 | We went travelling in the southwest.
西北 的 山 很 高。 | The mountains in the northwest are high.
东南 的 城市 离 海 很 近。 | The cities in the southeast are near the sea.
西方 国家 也 有 很 多 人 学 汉语。 | Many people in Western countries learn Chinese too.
太阳 从 东方 出来。 | The sun comes up in the east.
我 喜欢 坐 船。 | I like travelling by boat.
河 上 有 两 条 船。 | There are two boats on the river.
星期天 我们 去 爬 山。 | We are going to climb a mountain on Sunday.
世界 上 有 很 多 国家。 | There are many countries in the world.
夏天 我 想 去 看 海。 | I would like to see the sea in summer.
这 个 市 有 三 个 机场。 | This city has three airports.
你 最 喜欢 哪个 城市？ | Which city do you like best?`),
  dialogue: {
    title: 'Holiday plans',
    lines: [
      { who: 'Li Ming', t: '你 看 地图， 这里 是 我 家， 在 东北。', en: 'Look at the map, this is my home, in the northeast.' },
      { who: 'Anna', t: '离 海 近 吗？', en: 'Is it near the sea?' },
      { who: 'Li Ming', t: '不 近。 但是 我们 那儿 的 山 很 有名。', en: 'No. But our mountains are famous.' },
      { who: 'Anna', t: '我 喜欢 爬 山！ 冬天 可以 去 吗？', en: 'I like climbing mountains! Can I go in winter?' },
      { who: 'Li Ming', t: '冬天 太 冷 了， 冬天 去 南方 吧。', en: 'It is too cold in winter, go to the south then.' },
      { who: 'Anna', t: '好， 夏天 去 北方， 冬天 去 南方！', en: 'Good, the north in summer and the south in winter!' },
    ],
    questions: [
      { q: 'Where is Li Ming from?', options: ['The northeast', 'The south', 'The northwest'] },
      { q: 'When does he advise going to the south?', options: ['In winter', 'In summer', 'In spring'] },
    ],
  },
}
