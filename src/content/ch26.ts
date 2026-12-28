import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch26: Chapter = {
  id: 'c26',
  level: 3,
  title: 'A new home',
  zh: '搬家',
  goal: 'Describe a flat and its neighbourhood, and talk about moving.',
  sounds: {
    title: 'b and p',
    body: [
      'Neither sound uses the voice. The difference is the **puff of air** after p.',
      'Hold your hand before your mouth: 跑 pǎo blows on it, 宝 bǎo does not.',
      'English “b” in “big” is close to b, but the Chinese one is softer.',
    ],
    groups: soundGroups(`
边 biān, 偏 piān
冰 bīng, 乒 pīng
布 bù, 铺 pù
宝 bǎo, 跑 pǎo
笔 bǐ, 匹 pǐ`),
  },
  words: words(`
搬 | bān | to move (something heavy)
搬家 | bānjiā | to move house
房子 | fángzi | house, flat
屋子 | wūzi | room (in a home)
小区 | xiǎoqū | housing estate
附近 | fùjìn | nearby
邻居 | línjū | neighbour
层 | céng | storey, layer (measure word)
电梯 | diàntī | lift
楼梯 | lóutī | stairs
环境 | huánjìng | surroundings, environment
安静 | ānjìng | quiet
方便 | fāngbiàn | convenient
旧 | jiù | old (of things)
满意 | mǎnyì | satisfied
灯 | dēng | lamp, light
沙发 | shāfā | sofa
卫生间 | wèishēngjiān | bathroom (in a flat)
一直 | yìzhí | all along; straight on
决定 | juédìng | to decide; decision`),
  grammar: [
    {
      title: 'Moving something somewhere: 搬到',
      pattern: 'verb + 到 + place',
      body: [
        '**到** after a verb shows where the action ends: 搬**到**五楼 is “move to the fifth floor”.',
        'It works with other verbs of movement too: 走到车站, 跑到学校, 回到家.',
      ],
      examples: sentences(`
我们 搬 到 三 楼 了。 | We have moved to the third floor.
他 走 到 门口。 | He walks to the door.`),
      checks: [
        { id: 'm26-1', kind: 'gap', q: '他们搬 ___ 新房子了。', en: 'They have moved to a new house.', options: ['到', '从', '往'], why: '到 marks where the move ends. 从 is where it starts.' },
        { id: 'm26-2', kind: 'judge', q: 'Which sentence is correct?', en: 'She runs to the station.', options: ['她跑到车站。', '她到跑车站。', '她跑车站到。'], why: '到 comes right after the verb, then the place.' },
      ],
    },
    {
      title: 'Without a break: 一直',
      pattern: '一直 + verb · 一直 + 走',
      body: [
        'With time, **一直** means the whole time, without a break: 我**一直**住在这儿.',
        'With directions, it means straight on: **一直**往前走.',
        'It stands before the verb, and before 不, 没 and 在.',
      ],
      examples: sentences(`
我 一直 住 在 这个 小区。 | I have always lived on this estate.
一直 往 前 走。 | Go straight ahead.`),
      checks: [
        { id: 'm26-3', kind: 'judge', q: 'Where does 一直 go?', en: 'He has been waiting for you all along.', options: ['他一直在等你。', '他在等你一直。', '一直他在等你。'], why: '一直 follows the person and comes before 在 and the verb.' },
        { id: 'm26-4', kind: 'judge', q: 'What does 一直往前走 tell you to do?', en: '一直往前走', options: ['go straight on', 'always walk in front', 'go back'], why: 'With a direction, 一直 means “straight”.' },
      ],
    },
    {
      title: 'Satisfied with: 对 … 满意',
      pattern: 'A + 对 + B + 很满意',
      body: [
        'You know 对 as “right, correct”. Before a noun it means **towards, about**.',
        'In Chinese you are satisfied “about” something, and it comes first: 我**对**房子很满意.',
      ],
      examples: sentences(`
我 对 新 房子 很 满意。 | I am very satisfied with the new house.
她 对 环境 不 满意。 | She is not happy with the surroundings.`),
      checks: [
        { id: 'm26-5', kind: 'gap', q: '我 ___ 这个小区很满意。', en: 'I am satisfied with this estate.', options: ['对', '给', '跟'], why: '满意 goes with 对.' },
        { id: 'm26-6', kind: 'judge', q: 'Which sentence is correct?', en: 'He is not satisfied with the hotel.', options: ['他对酒店不满意。', '他不满意对酒店。', '他满意酒店不对。'], why: '对 and its noun come before 满意.' },
      ],
    },
  ],
  sentences: sentences(`
我们 下 个 月 搬家。 | We are moving house next month.
这 个 房子 很 旧， 但是 很 便宜。 | This house is old, but cheap.
我 家 在 五 层。 | My flat is on the fifth storey. | 我 家 在 五 楼。
电梯 坏 了， 我们 走 楼梯 吧。 | The lift is broken, let's take the stairs.
小区 附近 有 超市。 | There is a supermarket near the estate.
这里 的 环境 很 安静。 | The surroundings here are quiet.
我 的 邻居 是 医生。 | My neighbour is a doctor.
坐 地铁 很 方便。 | It is convenient to take the metro.
屋子 里 有 一 个 沙发。 | There is a sofa in the room.
请 帮 我 搬 一下 桌子。 | Please help me move the table.
我们 决定 买 这 个 房子。 | We have decided to buy this house.
卫生间 的 灯 坏 了。 | The light in the bathroom is broken.
你 对 新 工作 满意 吗？ | Are you satisfied with your new job?
他 一直 没 给 我 打电话。 | He has not called me all this time.`),
  dialogue: {
    title: 'Looking at a flat',
    lines: [
      { who: 'Woman', t: '这 个 房子 在 六 层， 有 电梯。', en: 'This flat is on the sixth storey, there is a lift.' },
      { who: 'Anna', t: '附近 有 地铁 站 吗？', en: 'Is there a metro station nearby?' },
      { who: 'Woman', t: '有， 走路 五 分钟， 很 方便。', en: 'Yes, five minutes on foot, very convenient.' },
      { who: 'Anna', t: '邻居 怎么样？ 晚上 安静 吗？', en: 'What are the neighbours like? Is it quiet at night?' },
      { who: 'Woman', t: '很 安静。 你 对 房子 满意 吗？', en: 'Very quiet. Are you satisfied with the flat?' },
      { who: 'Anna', t: '满意， 但是 沙发 有点儿 旧。 我 明天 再 决定。', en: 'Yes, but the sofa is a bit old. I will decide tomorrow.' },
    ],
    questions: [
      { q: 'What does Anna not like?', options: ['The sofa is old', 'The neighbours are noisy', 'There is no lift'] },
      { q: 'When will Anna decide?', options: ['Tomorrow', 'Today', 'Next month'] },
    ],
  },
}
