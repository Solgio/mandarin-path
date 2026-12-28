import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch68: Chapter = {
  id: 'c68',
  level: 4,
  title: 'Town and country',
  zh: '城市和农村',
  goal: 'Describe where places are, high and low, town and country.',
  sounds: {
    title: 'b, p and the compass',
    body: [
      '**běibù** has two **b** without a puff of air. Do not let it turn into p.',
      'In **dǐxia** the second syllable is light.',
    ],
    groups: soundGroups(`
北部 běibù, 被捕 bèibǔ
底下 dǐxia, 地下 dìxià, 低下 dīxià
于是 yúshì, 浴室 yùshì`),
  },
  words: words(`
首都 | shǒudū | capital city
市区 | shìqū | city centre, urban area
郊区 | jiāoqū | suburbs
农村 | nóngcūn | countryside
村 | cūn | village
前方 | qiánfāng | ahead; the front
底 | dǐ | bottom; end (of a period)
底下 | dǐxia | under, underneath
东部 | dōngbù | the eastern part
西部 | xībù | the western part
南部 | nánbù | the southern part
北部 | běibù | the northern part
各地 | gèdì | everywhere, all places
区 | qū | district, area
路过 | lùguò | to pass by
熟悉 | shúxi | to know well, to be familiar with
熟 | shú | familiar; ripe, cooked
从此 | cóngcǐ | from then on
于是 | yúshì | so, and then
公共 | gōnggòng | public
城 | chéng | town, city (wall)
剧院 | jùyuàn | theatre
使馆 | shǐguǎn | embassy
低 | dī | low
低于 | dīyú | lower than
高于 | gāoyú | higher than
*北京 | Běijīng | Beijing`),
  grammar: [
    {
      title: 'One thing led to another: 于是',
      pattern: 'event，于是 + next event',
      body: [
        '**于是** links two events: the second follows from the first. 雨很大，**于是**我们回家了.',
        '所以 gives a logical result. 于是 tells a story, so it does not go with 因为.',
      ],
      examples: sentences(`
天气 很 好， 于是 我们 去 了 郊区。 | The weather was good, so we went to the suburbs.
他 找 不 到 路， 于是 问 了 一 个 警察。 | He could not find the way, so he asked a policeman.`),
      checks: [
        { id: 'h68-1', kind: 'gap', q: '因为他病了，___ 没来上课。', en: 'Because he was ill, he did not come to class.', options: ['所以', '于是', '可是'], why: 'After 因为 comes 所以, not 于是.' },
        { id: 'h68-2', kind: 'judge', q: 'Which sentence is correct?', en: 'The restaurant was full, so we went to another one.', options: ['餐厅满了，于是我们去了别的地方。', '因为餐厅满了，于是我们去别的地方。', '于是餐厅满了，我们去了别的地方。'], why: '于是 stands at the start of the second event.' },
      ],
    },
    {
      title: 'From then on: 从此',
      pattern: 'event，从此 + new situation',
      body: [
        '**从此** marks a turning point: 他病了一次，**从此**不喝酒了.',
        'What follows is a lasting state or habit, not a single action.',
      ],
      examples: sentences(`
他们 在 北京 认识， 从此 变成 了 好 朋友。 | They met in Beijing and have been good friends ever since.`),
      checks: [
        { id: 'h68-3', kind: 'gap', q: '他搬到了农村，___ 过上了安静的生活。', en: 'He moved to the countryside and has led a quiet life since.', options: ['从此', '从来', '从前'], why: '从此 is “from then on”.' },
        { id: 'h68-4', kind: 'judge', q: 'After 从此, what kind of sentence fits?', en: '从此…', options: ['他每天跑步。', '他昨天跑步了。', '他去跑一下。'], why: 'A lasting habit follows 从此.' },
      ],
    },
    {
      title: 'Higher than, lower than: 高于 and 低于',
      pattern: 'A + 高于 / 低于 + B',
      body: [
        'In written comparisons **于** follows the adjective: 今年的气温**高于**去年.',
        'In speech use 比: 今年比去年热.',
      ],
      examples: sentences(`
郊区 的 房租 低于 市区。 | Rents in the suburbs are lower than in the centre.
今天 的 气温 高于 三 十 度。 | Today's temperature is above thirty degrees.`),
      checks: [
        { id: 'h68-5', kind: 'judge', q: 'Which sentence is correct?', en: 'The price here is lower than there.', options: ['这里的价格低于那里。', '这里的价格比那里低于。', '这里低于的价格那里。'], why: '低于 stands between the two things and needs no 比.' },
        { id: 'h68-6', kind: 'gap', q: '每个月的费用不能 ___ 三千块。', en: 'The monthly expenses must not be higher than three thousand yuan.', options: ['高于', '比高', '高'], why: 'Adjective + 于 + number.' },
      ],
    },
  ],
  sentences: sentences(`
北京 是 中国 的 首都。 | Beijing is the capital of China.
市区 的 房子 比 郊区 贵 得 多。 | Flats in the centre are much dearer than in the suburbs.
我 爷爷 奶奶 住 在 农村。 | My grandparents live in the countryside.
这个 村 只有 一 百 个 人。 | This village has only a hundred people.
前方 五 百 米 有 加油站。 | There is a petrol station five hundred metres ahead.
下 个 月 底 我们 考试。 | We have an exam at the end of next month.
猫 在 桌子 底下 睡觉。 | The cat is sleeping under the table.
东部 的 城市 比 西部 多。 | There are more cities in the east than in the west.
南部 很 热， 北部 比较 凉快。 | It is hot in the south, the north is cooler.
这里 的 学生 来自 世界 各地。 | The students here come from all over the world.
你 住 在 哪个 区？ | Which district do you live in?
我 每 天 路过 那 家 面包 店。 | I pass that bakery every day.
我 对 这里 的 路 很 熟悉。 | I know the roads here well.
我 跟 他 不 太 熟。 | I do not know him very well.
公共 厕所 在 公园 旁边。 | The public toilet is next to the park.
城 里 有 一 个 很 大 的 剧院。 | There is a big theatre in town.
护照 丢 了， 要 去 使馆 办 新 的。 | If you lose your passport you have to get a new one at the embassy.
这 把 椅子 太 低 了。 | This chair is too low.`),
  dialogue: {
    title: 'Moving to the country',
    lines: [
      { who: 'Wang Fang', t: '听说 你 要 从 市区 搬 到 农村 去？', en: 'I hear you are moving from the city to the countryside?' },
      { who: 'Li Ming', t: '对， 那里 空气 好， 房租 也 低。', en: 'Yes, the air is good there, and the rent is low too.' },
      { who: 'Wang Fang', t: '可是 没有 地铁， 你 怎么 上班？', en: 'But there is no underground, how will you get to work?' },
      { who: 'Li Ming', t: '有 公共 汽车， 四 十 分钟 就 到 城 里。', en: 'There is a bus, it takes forty minutes into town.' },
      { who: 'Wang Fang', t: '你 对 那里 熟悉 吗？', en: 'Do you know the place well?' },
      { who: 'Li Ming', t: '很 熟， 我 奶奶 就 住 在 那个 村。', en: 'Very well, my grandma lives in that village.' },
    ],
    questions: [
      { q: 'Why does Li Ming like the countryside?', options: ['Good air and low rent', 'The underground', 'The theatre'] },
      { q: 'Who lives in the village?', options: ['His grandma', 'Wang Fang', 'His boss'] },
    ],
  },
}
