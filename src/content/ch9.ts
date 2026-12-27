import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch9: Chapter = {
  id: 'c9',
  level: 2,
  title: 'Finding your way',
  zh: '怎么走',
  goal: 'Ask for directions, and say how far away something is.',
  sounds: {
    title: 'r and l',
    body: [
      'For **l**, the tip of the tongue touches behind the upper teeth, as in “long”.',
      'For **r**, curl the tip back without touching anything and let your voice buzz a little. It is between English “r” and the “s” in “pleasure”.',
    ],
    groups: soundGroups(`
热 rè, 乐 lè
入 rù, 陆 lù
柔 róu, 楼 lóu
然 rán, 蓝 lán
荣 róng, 龙 lóng`),
  },
  words: words(`
走 | zǒu | to walk, to go
路 | lù | road, way
车站 | chēzhàn | station, stop
地铁 | dìtiě | underground, metro
公交车 | gōngjiāochē | bus
机场 | jīchǎng | airport
从 | cóng | from
离 | lí | away from (distance)
往 | wǎng | towards
远 | yuǎn | far
近 | jìn | near
左 | zuǒ | left
右 | yòu | right (side)
前面 | qiánmiàn | in front, ahead
后面 | hòumian | behind
旁边 | pángbiān | next to, beside
快 | kuài | fast
慢 | màn | slow
打车 | dǎchē | to take a taxi
路上 | lùshang | on the way`),
  grammar: [
    {
      title: 'Where things are',
      pattern: 'A + 在 + B + position',
      body: [
        'Position words follow the place, the opposite of English: 医院**旁边**, “next to the hospital”.',
        'The whole phrase goes after 在: 车站在医院旁边.',
      ],
      examples: sentences(`
商店 在 学校 后面。 | The shop is behind the school.
出租车 在 前面。 | The taxi is up ahead.`),
      checks: [
        { id: 'pos-1', kind: 'judge', q: 'Which sentence is correct?', en: 'The station is next to the school.', options: ['车站在学校旁边。', '车站在旁边学校。', '旁边学校在车站。'], why: 'The position word comes after the place.' },
      ],
    },
    {
      title: 'Distance with 离',
      pattern: 'A + 离 + B + 远 / 近',
      body: [
        '**离** measures the distance between two places: 我家离公司很远, “my home is far from the office”.',
        'Do not use 从 for this. 从 is for a starting point.',
      ],
      examples: sentences(`
机场 离 这儿 很 远。 | The airport is far from here.
我 家 离 地铁 很 近。 | My home is near the metro.`),
      checks: [
        { id: 'li-1', kind: 'gap', q: '学校 ___ 我家很近。', en: 'The school is near my home.', options: ['离', '从', '往'], why: '离 expresses the distance between two points.' },
        { id: 'li-2', kind: 'judge', q: 'Which sentence is correct?', en: 'Is the station far from here?', options: ['车站离这儿远吗？', '车站从这儿远吗？', '车站远离吗这儿？'], why: 'A 离 B, then 远, then 吗.' },
      ],
    },
    {
      title: 'From … to …, and how long',
      pattern: '从 + A + 到 + B + 要 + duration',
      body: [
        '**从** marks the start and **到** the end, for places and for times: 从三点到五点.',
        '**要** gives the time needed: 从我家到公司要二十分钟.',
        '分 is a point on the clock. **分钟** is a length of time.',
      ],
      examples: sentences(`
从 学校 到 商店 要 十 分钟。 | It takes ten minutes from the school to the shop.`),
      checks: [
        { id: 'cong-1', kind: 'gap', q: '___ 我家到医院要半个小时。', en: 'It takes half an hour from my home to the hospital.', options: ['从', '离', '往'], why: '从 … 到 … means “from … to …”.' },
        { id: 'cong-2', kind: 'gap', q: '从这儿到车站要五 ___ 。', en: 'It takes five minutes from here to the station.', options: ['分钟', '点', '分'], why: 'A length of time needs 分钟.' },
      ],
    },
    {
      title: 'Giving directions',
      pattern: '往 + direction + 走',
      body: [
        '**往** points the way: 往左走, “go left”.',
        'To ask the way, use 怎么走: 车站怎么走？',
      ],
      examples: sentences(`
往 右 走。 | Go right.
医院 怎么 走？ | How do I get to the hospital?`),
      checks: [
        { id: 'wang-1', kind: 'judge', q: 'Which sentence is correct?', en: 'Go left.', options: ['往左走。', '走往左。', '左走往。'], why: 'The direction comes before the verb 走.' },
      ],
    },
  ],
  sentences: sentences(`
请问， 车站 怎么 走？ | Excuse me, how do I get to the station?
往 左 走。 | Go left.
车站 在 医院 旁边。 | The station is next to the hospital.
商店 在 学校 后面。 | The shop is behind the school.
我 家 离 公司 很 远。 | My home is far from the office.
机场 离 这儿 远 吗？ | Is the airport far from here?
学校 离 车站 很 近。 | The school is near the station.
从 我 家 到 公司 要 二 十 分钟。 | It takes twenty minutes from my home to the office.
我 坐 地铁 上班。 | I go to work by metro. | 我 坐 地铁 去 上班。
公交车 太 慢 了！ | The bus is too slow!
我们 走 路 去 学校。 | We walk to school.
我们 打车 去 吧。 | Let us take a taxi.
我 在 路上。 | I am on my way.
从 这儿 到 机场 要 一 个 小时。 | It takes an hour from here to the airport.`),
  dialogue: {
    title: 'Asking the way',
    lines: [
      { who: 'Anna', t: '请问， 机场 怎么 走？', en: 'Excuse me, how do I get to the airport?' },
      { who: 'Passer-by', t: '机场 离 这儿 很 远， 你 坐 地铁 去。', en: 'The airport is far from here, take the metro.' },
      { who: 'Anna', t: '车站 在 哪儿？', en: 'Where is the station?' },
      { who: 'Passer-by', t: '往 右 走， 车站 在 医院 旁边。', en: 'Go right, the station is next to the hospital.' },
      { who: 'Anna', t: '从 这儿 到 机场 要 几 个 小时？', en: 'How many hours does it take from here to the airport?' },
      { who: 'Passer-by', t: '地铁 很 快， 要 四 十 分钟。', en: 'The metro is fast, it takes forty minutes.' },
    ],
    questions: [
      { q: 'How should Anna go to the airport?', options: ['By metro', 'By bus', 'On foot', 'By taxi'] },
      { q: 'How long does it take?', options: ['40 minutes', '4 hours', '14 minutes'] },
    ],
  },
}
