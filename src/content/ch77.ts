import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch77: Chapter = {
  id: 'c77',
  level: 4,
  title: 'Books and art',
  zh: '作家和读者',
  goal: 'Talk about novels, writers, articles and works of art.',
  sounds: {
    title: 'Stories on stage and on the phone',
    body: [
      '**xìjù** is drama in general, **xǐjù** is comedy: only the first tone tells you which.',
      'In **tónghuà** “fairy tale” the voice first rises, in **tōnghuà** “phone call” it stays high.',
    ],
    groups: soundGroups(`
童话 tónghuà, 通话 tōnghuà
戏剧 xìjù, 喜剧 xǐjù`),
  },
  words: words(`
小说 | xiǎoshuō | novel, story
作家 | zuòjiā | writer
作者 | zuòzhě | author
作品 | zuòpǐn | work (of literature or art)
作文 | zuòwén | essay, composition
文章 | wénzhāng | article, essay
文字 | wénzì | characters, script; writing
篇 | piān | (measure word for articles)
杂志 | zázhì | magazine
读者 | dúzhě | reader
日记 | rìjì | diary
首 | shǒu | (measure word for songs, poems)
丰富 | fēngfù | rich, plentiful; to enrich
详细 | xiángxì | detailed
真正 | zhēnzhèng | real, genuine
其中 | qízhōng | among them, in it
获奖 | huòjiǎng | to win a prize
奖 | jiǎng | prize, award
获得 | huòdé | to win, to obtain
幅 | fú | (measure word for paintings)
艺术 | yìshù | art
敲 | qiāo | to knock
者 | zhě | (ending: person who)
之 | zhī | (written form of “of”)
内心 | nèixīn | heart, inner self`),
  grammar: [
    {
      title: 'People who …: 者, 家, 员',
      pattern: 'verb + 者 · field + 家 · job + 员',
      body: [
        '**者** makes “one who does it”: 作**者**, 读**者**, 记**者** “reporter”.',
        '**家** is an expert or a famous name: 作**家**, 画**家**, 科学**家**. **员** is a role: 运动**员**.',
        '作者 is whoever wrote this text. 作家 is a writer by profession.',
      ],
      examples: sentences(`
这 本 小说 的 作者 是 一 位 有名 的 作家。 | The author of this novel is a famous writer.`),
      checks: [
        { id: 'h77-1', kind: 'gap', q: '这篇作文的 ___ 是一个小学生。', en: 'The author of this essay is a primary school pupil.', options: ['作者', '作家', '作品'], why: 'A pupil can be the 作者, but is not a 作家.' },
        { id: 'h77-2', kind: 'judge', q: 'What is a 读者?', en: '读者', options: ['a person who reads', 'a person who writes', 'a book'], why: '读 + 者, “one who reads”.' },
      ],
    },
    {
      title: 'Among them: 其中',
      pattern: 'group with a number，其中 + part',
      body: [
        '**其中** looks back at a group just named: 我有五本小说，**其中**两本是中文的.',
        'The group must come first. 其中 never follows a noun directly.',
      ],
      examples: sentences(`
我 有 十 本 小说， 其中 三 本 是 英语 的。 | I have ten novels, three of them in English.`),
      checks: [
        { id: 'h77-3', kind: 'gap', q: '我们班有二十个人，___ 八个是男生。', en: 'There are twenty people in our class, eight of them boys.', options: ['其中', '之中的', '中间'], why: '其中 refers back to the group.' },
        { id: 'h77-4', kind: 'judge', q: 'Which sentence is correct?', en: 'He has written six books, one of which won a prize.', options: ['他写了六本书，其中一本获奖了。', '他写了六本书其中，一本获奖了。', '其中他写了六本书，一本获奖了。'], why: '其中 opens the second half.' },
      ],
    },
    {
      title: 'The old “of”: 之',
      pattern: 'A + 之 + B',
      body: [
        '**之** is 的 in classical and formal Chinese. You meet it in set phrases and in titles.',
        '**…之一** is “one of”: 最有名的作家**之一**. It comes at the very end.',
      ],
      examples: sentences(`
他 是 中国 最 有名 的 作家 之 一。 | He is one of the most famous writers in China.
看 书 是 我 的 爱好 之 一。 | Reading is one of my hobbies.`),
      checks: [
        { id: 'h77-5', kind: 'judge', q: 'Which sentence is correct?', en: 'This is one of the best novels.', options: ['这是最好的小说之一。', '这是之一最好的小说。', '这是一之最好的小说。'], why: '之一 comes last.' },
        { id: 'h77-6', kind: 'gap', q: '北京是世界上最大的城市 ___ 一。', en: 'Beijing is one of the biggest cities in the world.', options: ['之', '的', '得'], why: '“One of” is 之一.' },
      ],
    },
  ],
  sentences: sentences(`
我 最近 在 看 一 本 历史 小说。 | I am reading a historical novel at the moment.
这个 作家 的 作品 翻译 成 了 很 多 语言。 | This writer's works have been translated into many languages.
老师 让 我们 写 一 篇 作文。 | The teacher asked us to write an essay.
这 篇 文章 写 得 很 好。 | This article is well written.
汉字 是 一 种 很 老 的 文字。 | Chinese characters are an old script.
飞机 上 有 免费 的 杂志。 | There are free magazines on the plane.
这 次 的 参赛 者 都 很 年轻。 | The competitors are all young this time.
读者 都 很 喜欢 她 的 小说。 | Readers love her novels.
她 每 天 晚上 写 日记。 | She writes her diary every evening.
这 首 歌 很 好听。 | This song is lovely.
图书馆 的 书 很 丰富。 | The library has a rich collection of books.
请 详细 介绍 一下。 | Please tell us about it in detail.
他 是 我 真正 的 朋友。 | He is a real friend of mine.
这个 作品 去年 获奖 了。 | This work won a prize last year.
她 获得 了 第 一 名， 奖 是 一 台 电脑。 | She came first, and the prize was a computer.
客厅 里 挂 着 一 幅 画。 | There is a painting in the living room.
姐姐 的 专业 是 艺术。 | My sister's subject is art.
进 门 以前 请 先 敲 门。 | Please knock before you come in.
这 首 歌 感动 了 我 的 内心。 | This song touched my heart.`),
  dialogue: {
    title: 'A good book',
    lines: [
      { who: 'Anna', t: '你 在 看 什么？', en: 'What are you reading?' },
      { who: 'Li Ming', t: '一 本 小说， 去年 获奖 的。', en: 'A novel, it won a prize last year.' },
      { who: 'Anna', t: '作者 是 谁？ 我 认识 吗？', en: 'Who is the author? Do I know them?' },
      { who: 'Li Ming', t: '是 一 位 年轻 的 女 作家。 她 以前 给 杂志 写 文章。', en: 'A young woman writer. She used to write articles for magazines.' },
      { who: 'Anna', t: '内容 有趣 吗？', en: 'Is it interesting?' },
      { who: 'Li Ming', t: '非常 丰富！ 一共 十 个 故事， 其中 三 个 让 我 哭 了。', en: 'There is so much in it! Ten stories in all, and three of them made me cry.' },
    ],
    questions: [
      { q: 'What did the author do before?', options: ['She wrote for magazines', 'She was a teacher', 'She painted'] },
      { q: 'How many stories made Li Ming cry?', options: ['Three', 'Ten', 'One'] },
    ],
  },
}
