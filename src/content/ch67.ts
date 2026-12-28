import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch67: Chapter = {
  id: 'c67',
  level: 4,
  title: 'Traffic',
  zh: '又堵车了',
  goal: 'Drive, park, change lines and understand traffic rules.',
  sounds: {
    title: 'Cars and lorries',
    body: [
      '**huǒchē** “train” starts low, **huòchē** “lorry” falls. **chēzhàn** ends with a fall, **chēzhǎn** stays low.',
      'In **ch** a puff of air follows the consonant, in **zh** there is none.',
    ],
    groups: soundGroups(`
车站 chēzhàn, 车展 chēzhǎn
火车 huǒchē, 货车 huòchē
失去 shīqù, 市区 shìqū`),
  },
  words: words(`
交通 | jiāotōng | traffic, transport
堵车 | dǔchē | traffic jam; to be stuck in traffic
停车 | tíngchē | to park, to stop (a car)
停车场 | tíngchēchǎng | car park
停 | tíng | to stop
车位 | chēwèi | parking space
车速 | chēsù | speed (of a car)
速度 | sùdù | speed
加油站 | jiāyóuzhàn | petrol station
公路 | gōnglù | highway, main road
公里 | gōnglǐ | kilometre
高速 | gāosù | high speed; motorway
交警 | jiāojǐng | traffic police
警察 | jǐngchá | police officer
大巴 | dàbā | coach, large bus
动车 | dòngchē | fast train
电动车 | diàndòngchē | electric scooter or car
换乘 | huànchéng | to change (trains, buses)
十字路口 | shízì lùkǒu | crossroads
道路 | dàolù | road, way
街道 | jiēdào | street
售票员 | shòupiàoyuán | ticket seller
危险 | wēixiǎn | dangerous; danger
禁止 | jìnzhǐ | to forbid
距离 | jùlí | distance
不得不 | bùdébù | cannot but, to have to
*堵 | dǔ | blocked, jammed`),
  grammar: [
    {
      title: 'I have to, though I do not want to: 不得不',
      pattern: 'subject + 不得不 + verb',
      body: [
        '**不得不** is a double “no” that makes a strong “must”: 我**不得不**走路去.',
        'It is like 只好, but it can also be used about big, long-lasting things and sounds more formal.',
      ],
      examples: sentences(`
路 上 堵车， 我们 不得不 下 车 走路。 | There was a traffic jam, we had to get off and walk.`),
      checks: [
        { id: 'h67-1', kind: 'judge', q: '我不得不去。 Do I go?', en: '我不得不去。', options: ['Yes, I have no choice', 'No, I must not', 'No, I do not want to'], why: 'Two negatives make a strong yes.' },
        { id: 'h67-2', kind: 'gap', q: '最后一班地铁没有了，我 ___ 打车。', en: 'The last underground had gone, I had to take a taxi.', options: ['不得不', '不得', '不能'], why: '不得不 is “to have no choice”.' },
      ],
    },
    {
      title: 'How far, how fast',
      pattern: 'A 离 B 有 + number + 公里 · 每小时 + number + 公里',
      body: [
        'Distance uses **离** and **有**: 我家**离**公司**有**五**公里**.',
        'The noun **距离** goes with 和 … 的: 两个城市**的距离**.',
        'Speed is given per hour: **每小时**三百公里.',
      ],
      examples: sentences(`
我 家 离 公司 有 十 公里。 | My home is ten kilometres from the office.
动车 的 速度 是 每 小时 二 百 五 十 公里。 | The fast train does two hundred and fifty kilometres an hour.`),
      checks: [
        { id: 'h67-3', kind: 'judge', q: 'Which sentence is correct?', en: 'The station is three kilometres from here.', options: ['车站离这里有三公里。', '车站有三公里离这里。', '车站三公里距离这里有。'], why: 'A 离 B 有 + distance.' },
        { id: 'h67-4', kind: 'gap', q: '两个城市的 ___ 是八百公里。', en: 'The distance between the two cities is eight hundred kilometres.', options: ['距离', '离', '速度'], why: 'You need the noun: 距离.' },
      ],
    },
    {
      title: 'Signs that say no: 禁止',
      pattern: '禁止 + verb',
      body: [
        '**禁止** is the strongest “do not” and is found on signs: **禁止**停车, **禁止**拍照.',
        'When speaking to people, say 不能, 不可以 or 请不要.',
      ],
      examples: sentences(`
这里 禁止 停车。 | No parking here.`),
      checks: [
        { id: 'h67-5', kind: 'judge', q: 'What does the sign 禁止拍照 mean?', en: '禁止拍照', options: ['No photos', 'Photo shop', 'Please take a photo'], why: '禁止 forbids what follows.' },
        { id: 'h67-6', kind: 'gap', q: '医院里 ___ 抽烟。', en: 'Smoking is forbidden in hospitals.', options: ['禁止', '停止', '可以'], why: '禁止 is “to forbid”.' },
      ],
    },
  ],
  sentences: sentences(`
这个 城市 的 交通 很 方便。 | Transport in this city is convenient.
早上 八 点 左右 总是 堵车。 | There is always a traffic jam at about eight in the morning.
停车场 已经 满 了， 没有 车位。 | The car park is full, there is no space.
雨 停 了， 我们 走 吧。 | The rain has stopped, let's go.
车速 太 快 很 危险。 | Driving too fast is dangerous.
前面 有 一 个 加油站。 | There is a petrol station ahead.
这 条 公路 是 去年 修 的。 | This highway was built last year.
我们 走 高速， 两 个 小时 就 到。 | We take the motorway and will be there in two hours.
交警 让 他 停 下来。 | The traffic police made him stop.
手机 丢 了， 你 应该 去 找 警察。 | If your phone is lost, you should go to the police.
坐 大巴 去 机场 只要 二 十 块。 | The coach to the airport is only twenty yuan.
他 每 天 骑 电动车 上班。 | He rides an electric scooter to work every day.
在 十字路口 往 右 走。 | Turn right at the crossroads.
下 雪 以后 道路 很 危险。 | The roads are dangerous after snow.
这 条 街道 又 干净 又 安静。 | This street is clean and quiet.
现在 公交车 上 没有 售票员 了。 | There are no ticket sellers on buses any more.
两 个 城市 之间 的 距离 很 远。 | The distance between the two cities is long.
去 机场 要 在 这 站 换乘。 | For the airport you change at this station.`),
  dialogue: {
    title: 'Stuck in traffic',
    lines: [
      { who: 'Anna', t: '喂， 你 到 哪儿 了？ 电影 快 开始 了！', en: 'Hello, where are you? The film is about to start!' },
      { who: 'Li Ming', t: '我 还 在 路 上， 堵车 堵 得 很 厉害。', en: 'I am still on the way, the traffic is terrible.' },
      { who: 'Anna', t: '离 电影院 还 有 多 远？', en: 'How far is it to the cinema?' },
      { who: 'Li Ming', t: '只有 两 公里， 不过 车 都 停 着 不 动。', en: 'Only two kilometres, but no car is moving.' },
      { who: 'Anna', t: '那 你 下 车 换乘 地铁 吧， 地铁 不 会 堵。', en: 'Then get out and change to the underground, there are no jams there.' },
      { who: 'Li Ming', t: '不行 啊， 今天 是 我 自己 开 车！', en: 'I cannot, I am driving myself today!' },
    ],
    questions: [
      { q: 'How far is Li Ming from the cinema?', options: ['Two kilometres', 'Twenty kilometres', 'One stop'] },
      { q: 'Why can he not take the underground?', options: ['He is driving his own car', 'It is closed', 'He has no ticket'] },
    ],
  },
}
