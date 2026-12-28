import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch38: Chapter = {
  id: 'c38',
  level: 3,
  title: 'On the road',
  zh: '路上小心',
  goal: 'Ride, drive and find your way through the city safely.',
  sounds: {
    title: 'ü and iu(ou)',
    body: [
      '**yu** is ü: lips round, tongue forward, and nothing moves.',
      '**you** glides from i to “oh”.',
      '玉 yù stays still, 右 yòu moves.',
    ],
    groups: soundGroups(`
玉 yù, 右 yòu
余 yú, 游 yóu
宇 yǔ, 友 yǒu
须 xū, 修 xiū
距 jù, 旧 jiù`),
  },
  words: words(`
骑 | qí | to ride (a bike, a horse)
自行车 | zìxíngchē | bicycle
辆 | liàng | (measure word for vehicles)
汽车 | qìchē | motor car
司机 | sījī | driver
马路 | mǎlù | main road
路口 | lùkǒu | crossroads, junction
路边 | lùbiān | roadside
红绿灯 | hóng-lǜdēng | traffic lights
街 | jiē | street
向 | xiàng | towards, to (a direction)
方向 | fāngxiàng | direction
东 | dōng | east
西 | xī | west
南 | nán | south
北 | běi | north
中间 | zhōngjiān | middle, in between
经过 | jīngguò | to pass by
小心 | xiǎoxīn | careful; to be careful
着急 | zháojí | worried, in a hurry
安全 | ānquán | safe; safety`),
  grammar: [
    {
      title: 'Towards: 向',
      pattern: '向 + direction + verb',
      body: [
        '**向** points an action in a direction, like 往: **向**东走, “go east”.',
        '往 is only for movement. 向 also works for looking and speaking to: 他**向**我笑, “he smiles at me”.',
      ],
      examples: sentences(`
在 路口 向 左 走。 | Go left at the crossroads.
他 向 我 跑 过来。 | He runs towards me.`),
      checks: [
        { id: 'p38-1', kind: 'gap', q: '到了红绿灯，___ 右走。', en: 'At the traffic lights, go right.', options: ['向', '从', '离'], why: '向 gives the direction.' },
        { id: 'p38-2', kind: 'judge', q: 'Which sentence is correct?', en: 'Go north.', options: ['向北走。', '走向北吗去。', '北向走。'], why: '向 and the direction stand before the verb.' },
      ],
    },
    {
      title: 'While doing something else: 着',
      pattern: 'verb + 着 + verb',
      body: [
        'You know 着 for a state that continues. Before a second verb it tells **how** you do it: 骑**着**自行车去, “go by riding a bike”.',
        '站**着**吃 is “eat standing up”. Here 站 is the verb “to stand”, not a station.',
      ],
      examples: sentences(`
他 骑 着 自行车 去 上班。 | He goes to work by bike.
老师 笑 着 说： “很 好！” | The teacher says with a smile: “Very good!”`),
      checks: [
        { id: 'p38-3', kind: 'gap', q: '她笑 ___ 说“再见”。', en: 'She says goodbye with a smile.', options: ['着', '了', '过'], why: '着 marks the manner of the second action.' },
        { id: 'p38-4', kind: 'judge', q: 'What does 他站着看书 mean?', en: '他站着看书', options: ['He reads standing up.', 'He reads at the station.', 'He stopped reading.'], why: '站着 is “standing”.' },
      ],
    },
    {
      title: 'East, south, west, north',
      pattern: '东 南 西 北 + 边 / 面',
      body: [
        'Chinese speakers often use compass directions where English says left and right.',
        'Add 边 to make a place: 学校在银行的**东边**. The order for all four is 东南西北.',
        'Mixed directions start with 东 or 西: 东北 is “northeast”.',
      ],
      examples: sentences(`
银行 在 商场 的 东 边。 | The bank is east of the shopping centre.
一直 向 南 走。 | Go straight south.`),
      checks: [
        { id: 'p38-5', kind: 'judge', q: 'How do you say “northeast”?', en: 'northeast', options: ['东北', '北东', '北边东'], why: 'East or west comes first.' },
        { id: 'p38-6', kind: 'gap', q: '太阳从 ___ 边出来。', en: 'The sun comes up in the east.', options: ['东', '西', '北'], why: '东 is east.' },
      ],
    },
  ],
  sentences: sentences(`
我 每 天 骑 自行车 上学。 | I ride my bike to school every day.
路边 有 一 辆 汽车。 | There is a car at the roadside.
司机 正在 打电话。 | The driver is on the phone.
过 马路 要 小心。 | Be careful when you cross the road.
前面 有 红绿灯。 | There are traffic lights ahead.
这 条 街 很 长。 | This street is long.
方向 错 了！ | That is the wrong direction!
医院 在 学校 和 银行 中间。 | The hospital is between the school and the bank.
公交车 经过 你 家 吗？ | Does the bus pass by your home?
别 着急， 还 有 时间。 | Don't worry, there is still time.
晚上 走路 要 注意 安全。 | Mind your safety when you walk at night.
地铁 站 在 西 边。 | The metro station is on the west side.
我 家 在 路 北， 公司 在 路 南。 | My home is north of the road, the office is south of it.
这 位 司机 开 得 很 慢。 | This driver drives slowly.
骑 车 的 时候 别 看 手机。 | Do not look at your phone when you ride a bike.`),
  dialogue: {
    title: 'Which way?',
    lines: [
      { who: 'Anna', t: '请问， 去 图书馆 怎么 走？', en: 'Excuse me, how do I get to the library?' },
      { who: 'Man', t: '一直 向 东 走， 在 第 二 个 路口 往 左。', en: 'Go straight east, and turn left at the second crossroads.' },
      { who: 'Anna', t: '要 经过 银行 吗？', en: 'Do I pass the bank?' },
      { who: 'Man', t: '对， 图书馆 在 银行 和 学校 中间。', en: 'Yes, the library is between the bank and the school.' },
      { who: 'Anna', t: '我 骑 自行车 去， 安全 吗？', en: 'I am going by bike, is it safe?' },
      { who: 'Man', t: '安全， 但是 路口 的 汽车 很 多， 小心 一点儿。', en: 'Yes, but there are many cars at the crossroads, be a bit careful.' },
    ],
    questions: [
      { q: 'Where does Anna turn left?', options: ['At the second crossroads', 'At the traffic lights', 'After the library'] },
      { q: 'How is Anna travelling?', options: ['By bike', 'By bus', 'On foot'] },
    ],
  },
}
