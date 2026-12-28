import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch64: Chapter = {
  id: 'c64',
  level: 4,
  title: 'The natural world',
  zh: '大自然',
  goal: 'Talk about nature, animals and protecting the environment.',
  sounds: {
    title: 'Rise, fall or stay low',
    body: [
      'Each row holds words with the same sounds. **bǎowèi** starts low, **bāowéi** starts high.',
      'In each row, first find the tone that differs.',
    ],
    groups: soundGroups(`
实验 shíyàn, 试验 shìyàn
环节 huánjié, 缓解 huǎnjiě
保卫 bǎowèi, 包围 bāowéi`),
  },
  words: words(`
大自然 | dàzìrán | nature (the natural world)
自然 | zìrán | natural; nature
森林 | sēnlín | forest
树林 | shùlín | wood, grove
植物 | zhíwù | plant
叶子 | yèzi | leaf
棵 | kē | (measure word for trees, plants)
老虎 | lǎohǔ | tiger
熊 | xióng | bear
江 | jiāng | large river
海洋 | hǎiyáng | ocean
桥 | qiáo | bridge
深 | shēn | deep
星星 | xīngxing | star
夜 | yè | night
夜晚 | yèwǎn | night, evening
地球 | dìqiú | the earth
生命 | shēngmìng | life
保护 | bǎohù | to protect
环保 | huánbǎo | environmental protection; eco-friendly
污染 | wūrǎn | to pollute; pollution
空气 | kōngqì | air
吸 | xī | to breathe in, to suck
土 | tǔ | earth, soil
*种树 | zhòngshù | to plant trees
*长大 | zhǎngdà | to grow up
而 | ér | and; but (written)`),
  grammar: [
    {
      title: 'The written link: 而',
      pattern: 'A 而 B',
      body: [
        '**而** joins two contrasting halves in writing: 这里很安静，**而**那里很热闹.',
        'It also joins two adjectives of the same kind: 美丽**而**安静.',
        'In speech, use 但是 for the first and 又 … 又 for the second.',
      ],
      examples: sentences(`
南方 很 暖和， 而 北方 已经 下 雪 了。 | It is warm in the south, while in the north it is already snowing.
这 是 一 个 安静 而 漂亮 的 地方。 | This is a quiet and pretty place.`),
      checks: [
        { id: 'h64-1', kind: 'gap', q: '哥哥喜欢运动，___ 弟弟喜欢看书。', en: 'The older brother likes sport, while the younger one likes reading.', options: ['而', '或', '把'], why: '而 sets two halves against each other.' },
        { id: 'h64-2', kind: 'judge', q: 'Which one sounds like writing, not like chatting?', en: 'It is small and warm.', options: ['小而暖和', '又小又暖和', '小，也暖和'], why: '而 belongs to the written language.' },
      ],
    },
    {
      title: 'Protect it from harm',
      pattern: '保护 + thing · 不要污染 + thing',
      body: [
        '**保护** and **污染** are verbs with an object: **保护**环境, **污染**空气.',
        '**污染** is also a noun: 空气**污染**很严重.',
        '**环保** is short for 环境保护 and works like an adjective: 这样做很**环保**.',
      ],
      examples: sentences(`
我们 要 保护 森林 和 海洋。 | We must protect the forests and the oceans.
坐 地铁 比 开 车 更 环保。 | Taking the underground is greener than driving.`),
      checks: [
        { id: 'h64-3', kind: 'gap', q: '我们应该 ___ 环境。', en: 'We should protect the environment.', options: ['保护', '环保', '污染'], why: '保护 is the verb that takes 环境.' },
        { id: 'h64-4', kind: 'judge', q: 'Which sentence is correct?', en: 'This river is badly polluted.', options: ['这条河的污染很严重。', '这条河很污染。', '这条河严重污染很。'], why: '污染 is no adjective: say that the pollution is serious.' },
      ],
    },
    {
      title: 'Counting nature: 棵, 条, 只, 座',
      pattern: 'number + measure word + noun',
      body: [
        'Trees and plants take **棵**: 一**棵**树. Rivers and fish take **条**, animals **只**, mountains and bridges **座**.',
        '**种** has two readings: 一**种** (zhǒng) “a kind”, but **种**树 (zhòng) “to plant trees”. **长** is cháng “long”, but zhǎng in **长**大 “to grow up”.',
      ],
      examples: sentences(`
院子 里 有 两 棵 苹果 树。 | There are two apple trees in the yard.
江 上 有 一 座 大 桥。 | There is a big bridge over the river.`),
      checks: [
        { id: 'h64-5', kind: 'gap', q: '公园里有很多 ___ 大树。', en: 'There are a lot of big trees in the park.', options: ['棵', '条', '座'], why: 'Trees take 棵.' },
        { id: 'h64-6', kind: 'gap', q: '那 ___ 桥有一百年了。', en: 'That bridge is a hundred years old.', options: ['座', '棵', '只'], why: 'Bridges take 座.' },
      ],
    },
  ],
  sentences: sentences(`
我 喜欢 在 大自然 里 散步。 | I like walking in nature.
这里 的 自然 环境 很 好。 | The natural environment here is good.
老虎 住 在 森林 里。 | Tigers live in the forest.
植物 需要 阳光 和 水。 | Plants need sunshine and water.
秋天 到 了， 叶子 都 变 了 颜色。 | Autumn has come and the leaves have all changed colour.
每 年 春天 我们 都 去 种树。 | We go and plant trees every spring.
孩子 长大 了， 衣服 都 小 了。 | The child has grown up, all the clothes are too small.
熊 冬天 在 睡觉。 | Bears sleep in winter.
这 条 江 又 长 又 深。 | This river is long and deep.
海洋 里 有 很 多 鱼。 | There are a lot of fish in the ocean.
今天 晚上 能 看见 很 多 星星。 | You can see a lot of stars tonight.
他 工作 到 深 夜。 | He worked until late at night.
夏天 的 夜晚 很 凉快。 | Summer nights are cool.
地球 是 我们 的 家。 | The earth is our home.
有 水 的 地方 才 有 生命。 | There is life only where there is water.
除了 工作 以外， 她 还 参加 环保 活动。 | Besides her work she takes part in environmental activities.
汽车 太 多， 空气 污染 很 严重。 | There are too many cars, the air pollution is serious.
早上 去 树林 里 吸 一 口 新鲜 空气。 | In the morning go into the wood and take a breath of fresh air.
这里 的 土 是 红色 的。 | The soil here is red.`),
  dialogue: {
    title: 'In the forest',
    lines: [
      { who: 'Anna', t: '这里 的 空气 真 好！', en: 'The air is so good here!' },
      { who: 'Li Ming', t: '是 啊， 这些 树 都 有 一 百 多 年 了。', en: 'Yes, these trees are all more than a hundred years old.' },
      { who: 'Anna', t: '森林 里 有 老虎 吗？', en: 'Are there tigers in the forest?' },
      { who: 'Li Ming', t: '以前 有， 但是 现在 只 有 熊。', en: 'There used to be, but now there are only bears.' },
      { who: 'Anna', t: '熊？ 我们 快 走 吧！', en: 'Bears? Let\'s go quickly!' },
      { who: 'Li Ming', t: '别 怕， 它们 住 在 很 远 的 山 里。 你 看， 这儿 有 垃圾， 我们 把 它 带 走 吧。', en: 'Do not be afraid, they live in the mountains far away. Look, there is rubbish here, let\'s take it with us.' },
    ],
    questions: [
      { q: 'Which animals live there now?', options: ['Bears', 'Tigers', 'Wolves'] },
      { q: 'What do they take with them?', options: ['Rubbish', 'Leaves', 'Flowers'] },
    ],
  },
}
