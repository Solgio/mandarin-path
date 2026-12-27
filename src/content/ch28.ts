import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch28: Chapter = {
  id: 'c28',
  level: 3,
  title: 'The four seasons',
  zh: '四季天气',
  goal: 'Compare seasons, describe the weather and how it changes.',
  sounds: {
    title: 'g and k',
    body: [
      'One more pair that differs only by the **puff of air**: k has it, g does not.',
      'Both are made at the back of the mouth. The voice starts only with the vowel.',
      'For 宽 kuān breathe out audibly before “uan”. For 官 guān do not.',
    ],
    groups: soundGroups(`
姑 gū, 哭 kū
该 gāi, 开 kāi
官 guān, 宽 kuān
鼓 gǔ, 苦 kǔ
刚 gāng, 康 kāng`),
  },
  words: words(`
春天 | chūntiān | spring
夏天 | xiàtiān | summer
秋天 | qiūtiān | autumn
冬天 | dōngtiān | winter
季节 | jìjié | season
四季 | sìjì | the four seasons
季 | jì | season (short form)
风 | fēng | wind
刮 | guā | to blow (of the wind)
太阳 | tàiyáng | sun
月亮 | yuèliang | moon
凉快 | liángkuai | pleasantly cool
伞 | sǎn | umbrella
雨衣 | yǔyī | raincoat
开花 | kāihuā | to bloom
草 | cǎo | grass
草地 | cǎodì | lawn, meadow
树 | shù | tree
更 | gèng | even more
比较 | bǐjiào | fairly; to compare
变 | biàn | to change, to become`),
  grammar: [
    {
      title: 'Becoming: 变 … 了',
      pattern: '变 + adjective + 了',
      body: [
        '**变** is “to become, to turn”. The new state follows it directly: 变冷, 变大, 变红.',
        '**了** closes the sentence, because something is different from before.',
        'Often 了 alone is enough: 天气冷了, “it has got cold”.',
      ],
      examples: sentences(`
天气 变 冷 了。 | It has become cold.
你 的 孩子 变 高 了。 | Your child has got taller.`),
      checks: [
        { id: 's28-1', kind: 'gap', q: '天 ___ 冷了。', en: 'It has turned cold.', options: ['变', '刮', '开'], why: '变 + adjective is “to become …”.' },
        { id: 's28-2', kind: 'judge', q: 'Which sentence is correct?', en: 'The weather has become warm.', options: ['天气变热了。', '天气热变了。', '变天气热了。'], why: '变 comes before the new state, and 了 shows the change.' },
      ],
    },
    {
      title: 'Even more, or fairly: 更 and 比较',
      pattern: 'A + 比 + B + 更 + adjective',
      body: [
        '**更** makes a comparison stronger: both are hot, but summer is **even** hotter: 夏天比春天**更**热.',
        '**比较** before an adjective means “fairly, rather”: 今天**比较**冷. Between two things it is the verb “to compare”.',
        'In a sentence with 比 you can use 更, but never 很 or 比较.',
      ],
      examples: sentences(`
今天 比 昨天 更 冷。 | Today is even colder than yesterday.
秋天 比较 凉快。 | Autumn is fairly cool.`),
      checks: [
        { id: 's28-3', kind: 'gap', q: '冬天冷，这里的冬天 ___ 冷。', en: 'Winter is cold, and winter here is even colder.', options: ['更', '比', '最好'], why: '更 is “even more”.' },
        { id: 's28-4', kind: 'judge', q: 'Which sentence is correct?', en: 'It is colder outside than here.', options: ['外面比这儿冷。', '外面比这儿很冷。', '外面比这儿比较冷。'], why: 'With 比, the adjective stands alone or with 更.' },
      ],
    },
    {
      title: 'The wind blows: 刮风',
      pattern: '刮风 · 下雨 · 下雪',
      body: [
        'Weather sentences often have no subject: 刮风了, “the wind is blowing”.',
        '大 and 小 stand before the noun or after it: 刮大风, or 风很大.',
      ],
      examples: sentences(`
今天 刮 大 风。 | There is a strong wind today.
外面 风 很 大。 | It is very windy outside.`),
      checks: [
        { id: 's28-5', kind: 'gap', q: '昨天 ___ 风了，很冷。', en: 'It was windy yesterday, very cold.', options: ['刮', '下', '开'], why: 'Wind goes with 刮, rain and snow with 下.' },
        { id: 's28-6', kind: 'judge', q: 'How do you say “the wind is strong”?', en: 'The wind is strong.', options: ['风很大。', '风很高。', '风很多。'], why: 'Wind is “big” in Chinese.' },
      ],
    },
  ],
  sentences: sentences(`
你 最 喜欢 哪个 季节？ | Which season do you like best?
春天 的 时候， 树 都 开花 了。 | In spring the trees are all in bloom.
夏天 太 热 了， 我 喜欢 秋天。 | Summer is too hot, I like autumn.
这里 的 冬天 经常 下 雪。 | It often snows here in winter.
这里 四季 都 很 凉快。 | It is cool here in all four seasons.
下雨 了， 拿 着 伞 吧。 | It is raining, take an umbrella.
我 没有 雨衣。 | I do not have a raincoat.
孩子 们 在 草地 上 玩。 | The children are playing on the grass.
今天 有 太阳， 但是 风 很 大。 | It is sunny today, but very windy.
晚上 的 月亮 很 漂亮。 | The moon is beautiful at night.
一 年 有 四 季， 这里 的 草 一直 是 绿色 的。 | A year has four seasons, and the grass here is always green.
她 的 房间 比 我 的 更 大。 | Her room is even bigger than mine.
昨天 刮 风 了， 今天 比较 舒服。 | It was windy yesterday, today is fairly pleasant.
秋天 到 了， 天气 变 凉快 了。 | Autumn has come, and the weather has turned cool.`),
  dialogue: {
    title: 'Which season is best?',
    lines: [
      { who: 'Anna', t: '今天 风 真 大！ 这里 的 冬天 一直 这么 冷 吗？', en: 'What a strong wind! Is winter here always this cold?' },
      { who: 'Li Ming', t: '是 啊， 一 月 更 冷。', en: 'Yes, January is even colder.' },
      { who: 'Anna', t: '我 不 喜欢 冬天。 哪个 季节 最 好？', en: 'I do not like winter. Which season is best?' },
      { who: 'Li Ming', t: '春天。 树 都 开花， 不 冷 也 不 热。', en: 'Spring. The trees are all in bloom, it is neither cold nor hot.' },
      { who: 'Anna', t: '春天 经常 下雨 吗？', en: 'Does it often rain in spring?' },
      { who: 'Li Ming', t: '有时 下， 出门 的 时候 要 拿 伞。', en: 'Sometimes. You should take an umbrella when you go out.' },
    ],
    questions: [
      { q: 'When is it coldest?', options: ['In January', 'In spring', 'Today'] },
      { q: 'What does Li Ming say about spring?', options: ['Take an umbrella', 'It is too hot', 'There is a lot of wind'] },
    ],
  },
}
