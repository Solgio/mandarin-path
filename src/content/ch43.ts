import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch43: Chapter = {
  id: 'c43',
  level: 3,
  title: 'What interests you?',
  zh: '你的兴趣',
  goal: 'Talk about interests, news, music and habits.',
  sounds: {
    title: 'Second or fourth tone?',
    body: [
      'The second tone rises, as if you ask “yes?”. The fourth falls, as if you say “no!”.',
      'Start low for the second and high for the fourth.',
      'In words like 习惯 they stand side by side.',
    ],
    groups: soundGroups(`
棋 qí, 气 qì
毛 máo, 帽 mào
题 tí, 剃 tì
城 chéng, 秤 chèng
园 yuán, 愿 yuàn`),
  },
  words: words(`
兴趣 | xìngqù | interest
感兴趣 | gǎn xìngqù | to be interested
音乐 | yīnyuè | music
游戏 | yóuxì | game
故事 | gùshi | story
画家 | huàjiā | painter
电子书 | diànzǐshū | e-book
网站 | wǎngzhàn | website
新闻 | xīnwén | news
关于 | guānyú | about, on (a topic)
有关 | yǒuguān | related to
了解 | liǎojiě | to know well, to find out about
关注 | guānzhù | to follow (news, a person)
平时 | píngshí | normally, on ordinary days
常 | cháng | often (short form)
常常 | chángcháng | often (doubled form)
总 | zǒng | always (short form)
总是 | zǒngshì | always
最近 | zuìjìn | recently
一边 | yìbiān | at the same time (used twice)`),
  grammar: [
    {
      title: 'Interested in: 对 … 感兴趣',
      pattern: 'A + 对 + B + 感兴趣',
      body: [
        'As with 满意, the topic comes first with **对**: 我**对**音乐很**感兴趣**.',
        'The negative puts 不 before 感兴趣. 没有兴趣 is also common.',
      ],
      examples: sentences(`
我 对 历史 很 感兴趣。 | I am very interested in history.
他 对 体育 不 感兴趣。 | He is not interested in sport.`),
      checks: [
        { id: 'i43-1', kind: 'judge', q: 'Which sentence is correct?', en: 'She is interested in music.', options: ['她对音乐感兴趣。', '她感兴趣对音乐。', '她感兴趣音乐对。'], why: '对 and the topic come first.' },
        { id: 'i43-2', kind: 'gap', q: '你 ___ 什么感兴趣？', en: 'What are you interested in?', options: ['对', '给', '关于'], why: 'The pattern is 对 … 感兴趣.' },
      ],
    },
    {
      title: 'Two things at once: 一边 … 一边',
      pattern: '一边 + verb，一边 + verb',
      body: [
        'Put **一边** before each of two actions one person does at the same time.',
        'Both need to be things that take time: 一边听音乐，一边写作业.',
      ],
      examples: sentences(`
我 一边 吃 饭， 一边 看 新闻。 | I watch the news while I eat.
别 一边 走路， 一边 看 手机。 | Do not look at your phone while you walk.`),
      checks: [
        { id: 'i43-3', kind: 'gap', q: '她一边唱歌，___ 跳舞。', en: 'She sings and dances at the same time.', options: ['一边', '然后', '还是'], why: '一边 is used twice.' },
        { id: 'i43-4', kind: 'judge', q: 'Which sentence is correct?', en: 'He listens to music while he runs.', options: ['他一边跑步，一边听音乐。', '他跑步一边，听音乐一边。', '一边他跑步听音乐。'], why: '一边 stands before each verb.' },
      ],
    },
    {
      title: 'About: 关于',
      pattern: '关于 + topic · 关于 … 的 + noun',
      body: [
        '**关于** names a topic: 一本**关于**中国的书, “a book about China”.',
        'At the start of a sentence, a comma follows: 关于这个问题，我不知道.',
      ],
      examples: sentences(`
我 想 看 一 本 关于 画家 的 书。 | I would like to read a book about painters.
关于 这 件 事， 我 不 太 了解。 | I do not know much about this matter.`),
      checks: [
        { id: 'i43-5', kind: 'gap', q: '这是一个 ___ 动物的故事。', en: 'This is a story about animals.', options: ['关于', '感兴趣', '最近'], why: '关于 + topic + 的 describes the noun.' },
        { id: 'i43-6', kind: 'judge', q: 'Which phrase is correct?', en: 'news about sport', options: ['关于体育的新闻', '体育关于新闻', '新闻的关于体育'], why: '关于 + topic + 的 + noun.' },
      ],
    },
  ],
  sentences: sentences(`
你 有 什么 兴趣？ | What interests do you have?
我 常 听 音乐。 | I often listen to music.
孩子 都 喜欢 听 故事。 | All children like listening to stories.
他 总是 玩 游戏。 | He is always playing games.
你 平时 看 电子书 吗？ | Do you normally read e-books?
我 在 网站 上 看 新闻。 | I read the news on a website.
我 常常 关注 体育 新闻。 | I often follow the sports news.
我 想 了解 有关 中国 的 事情。 | I would like to find out about things related to China.
你 最近 忙 吗？ | Have you been busy recently?
她 想 做 一 名 画家。 | She wants to be a painter.
妈妈 总 说 我 太 瘦。 | Mum always says I am too thin.
我 最近 在 看 一 个 很 好 的 故事。 | I am reading a very good story at the moment.
这 个 游戏 没意思。 | This game is boring.
他 对 什么 都 感兴趣。 | He is interested in everything.`),
  dialogue: {
    title: 'What are you reading?',
    lines: [
      { who: 'Li Ming', t: '你 最近 在 看 什么 书？', en: 'What are you reading at the moment?' },
      { who: 'Anna', t: '一 本 关于 中国 历史 的 电子书。', en: 'An e-book about Chinese history.' },
      { who: 'Li Ming', t: '你 对 历史 感兴趣 吗？', en: 'Are you interested in history?' },
      { who: 'Anna', t: '对， 我 平时 一边 坐 地铁， 一边 看 书。', en: 'Yes, I normally read while I take the metro.' },
      { who: 'Li Ming', t: '我 坐 地铁 的 时候 总是 听 音乐。', en: 'I always listen to music on the metro.' },
      { who: 'Anna', t: '你 也 可以 听 故事， 这 个 网站 上 有 很 多。', en: 'You can listen to stories too, there are many on this website.' },
    ],
    questions: [
      { q: 'What is Anna reading?', options: ['A book about history', 'The news', 'A story about animals'] },
      { q: 'What does Li Ming do on the metro?', options: ['Listen to music', 'Read', 'Play games'] },
    ],
  },
}
