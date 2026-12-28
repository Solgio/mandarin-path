import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch78: Chapter = {
  id: 'c78',
  level: 4,
  title: 'On stage',
  zh: '精彩的演出',
  goal: 'Talk about shows, music, opera and invitations.',
  sounds: {
    title: 'Plot, exhibition, spare time',
    body: [
      'Listen for the tone of the first syllable: it is the one that changes in each row.',
      '**zhǎn** stays low, **zhàn** falls. **qíng** rises, **qīng** stays high.',
    ],
    groups: soundGroups(`
展示 zhǎnshì, 战士 zhànshì
情节 qíngjié, 清洁 qīngjié`),
  },
  words: words(`
演 | yǎn | to act, to perform
演出 | yǎnchū | performance; to perform
演员 | yǎnyuán | actor, actress
演唱 | yǎnchàng | to sing (in public)
歌手 | gēshǒu | singer
歌声 | gēshēng | singing, sound of a song
京剧 | jīngjù | Peking opera
话剧 | huàjù | stage play
电视剧 | diànshìjù | TV series
播放 | bōfàng | to broadcast, to play (a recording)
弹 | tán | to play (piano, guitar)
钢琴 | gāngqín | piano
琴 | qín | musical instrument (strings, keys)
观看 | guānkàn | to watch (formal)
举 | jǔ | to lift, to raise
举办 | jǔbàn | to organise (an event)
举行 | jǔxíng | to take place, to hold (a ceremony)
动作 | dòngzuò | movement, action
响 | xiǎng | to sound, to ring; loud
邀请 | yāoqǐng | to invite; invitation
听众 | tīngzhòng | listeners, audience
不如 | bùrú | not as good as; it would be better to
当 | dāng | to work as, to be; when
庆祝 | qìngzhù | to celebrate
与 | yǔ | and, with (written)`),
  grammar: [
    {
      title: 'Not as good as: 不如',
      pattern: 'A 不如 B (+ adjective) · 不如 + suggestion',
      body: [
        'A **不如** B: B is better. 我的汉语**不如**他. An adjective may follow, always a good quality: **不如**他流利.',
        'At the start of a clause it suggests something better: **不如**我们去看电影吧.',
      ],
      examples: sentences(`
我 唱 得 不如 她 好听。 | I do not sing as well as she does.
天气 这么 好， 不如 出去 走 走。 | The weather is so nice, we had better go for a walk.`),
      checks: [
        { id: 'h78-1', kind: 'judge', q: '电视剧不如小说好看。 Which is better?', en: '电视剧不如小说好看。', options: ['the novel', 'the TV series', 'both the same'], why: 'A 不如 B: B is better.' },
        { id: 'h78-2', kind: 'judge', q: 'Which sentence is correct?', en: 'This piano is not as good as that one.', options: ['这台钢琴不如那台好。', '这台钢琴不如那台坏。', '这台钢琴那台不如好。'], why: 'After 不如 comes the good quality.' },
      ],
    },
    {
      title: 'When, and working as: 当',
      pattern: '当 + … + 的时候 · 当 + profession',
      body: [
        '**当 … 的时候** is a fuller “when”, usually at the start of the sentence.',
        '**当** + profession means to work as: 她想**当**演员.',
      ],
      examples: sentences(`
当 音乐 响 起来 的 时候， 大家 都 安静 了。 | When the music started, everybody fell silent.
我 妹妹 想 当 歌手。 | My sister wants to be a singer.`),
      checks: [
        { id: 'h78-3', kind: 'gap', q: '他长大以后想 ___ 医生。', en: 'He wants to be a doctor when he grows up.', options: ['当', '演员', '做法'], why: '当 + profession.' },
        { id: 'h78-4', kind: 'judge', q: 'Which sentence is correct?', en: 'When I got home he was asleep.', options: ['当我回家的时候，他睡着了。', '当我回家，时候他睡着了。', '我当回家的时候他，睡着了。'], why: '当 opens and 的时候 closes the clause.' },
      ],
    },
    {
      title: 'Holding an event: 举行 and 举办',
      pattern: 'event + 在 + place + 举行 · organiser + 举办 + event',
      body: [
        '**举行** looks at the event: 比赛在北京**举行**. **举办** looks at who organises it: 学校**举办**比赛.',
        'The object is always an event, such as 比赛, 会议, 活动, 晚会.',
      ],
      examples: sentences(`
晚会 在 学校 的 大厅 举行。 | The party takes place in the school hall.
我们 公司 举办 了 一 场 演出。 | Our company organised a show.`),
      checks: [
        { id: 'h78-5', kind: 'gap', q: '运动会下个月在操场 ___ 。', en: 'The sports meeting will be held on the sports ground next month.', options: ['举行', '进来', '举例'], why: 'An event 举行 at a place.' },
        { id: 'h78-6', kind: 'judge', q: 'Which one can you 举办?', en: '举办 …', options: ['一个比赛', '一个作业', '一个朋友'], why: '举办 needs an event.' },
      ],
    },
  ],
  sentences: sentences(`
他 在 话剧 里 演 一 个 老人。 | He plays an old man in the play.
今天 晚上 的 演出 几 点 开始？ | What time does tonight's performance start?
她 是 一 位 优秀 的 演员。 | She is an outstanding actress.
这 首 歌 是 谁 演唱 的？ | Who sings this song?
大家 都 很 喜欢 这个 歌手。 | Everybody likes this singer a lot.
院子 里 有 孩子 们 的 歌声。 | You can hear children singing in the yard.
爷爷 最 爱 听 京剧。 | Grandpa loves Peking opera most of all.
妈妈 每 天 晚上 看 电视剧。 | Mum watches TV series every evening.
广播 里 正在 播放 新闻。 | The news is on the radio.
我 弹 钢琴 弹 了 十 年。 | I have played the piano for ten years.
这 把 琴 很 贵。 | This instrument is expensive.
一 万 名 观众 观看 了 比赛。 | Ten thousand spectators watched the match.
知道 答案 的 人 请 举 手。 | If you know the answer please put your hand up.
请 跟 着 我 做 动作。 | Please copy my movements.
你 的 手机 响 了。 | Your phone is ringing.
谢谢 你 邀请 我 来 你 家。 | Thank you for inviting me to your home.
听众 朋友 们， 晚上 好！ | Good evening, dear listeners!
我们 一起 庆祝 新年 吧！ | Let's celebrate the New Year together!
这 本 书 的 名字 是 “老人 与 海”。 | The title of this book is “The Old Man and the Sea”.`),
  dialogue: {
    title: 'Two tickets',
    lines: [
      { who: 'Li Ming', t: '我 有 两 张 京剧 票， 想 邀请 你 去 看。', en: 'I have two tickets for the Peking opera and would like to invite you.' },
      { who: 'Anna', t: '京剧？ 我 恐怕 听 不 懂。', en: 'Peking opera? I am afraid I will not understand it.' },
      { who: 'Li Ming', t: '没关系， 演员 的 动作 很 精彩， 看 动作 就 能 懂。', en: 'Never mind, the actors\' movements are splendid, you can understand from those.' },
      { who: 'Anna', t: '演出 在 哪儿 举行？', en: 'Where is the performance?' },
      { who: 'Li Ming', t: '在 首都 剧院。 看 完 了 我 给 你 解释。', en: 'At the Capital Theatre. I will explain it to you afterwards.' },
      { who: 'Anna', t: '在 剧院 里 解释 不如 在 餐厅 里 解释！ 我 请客。', en: 'Better explain it in a restaurant than in the theatre! It is on me.' },
    ],
    questions: [
      { q: 'What is Anna worried about?', options: ['Not understanding the opera', 'The price', 'Being late'] },
      { q: 'What does Li Ming say will help?', options: ['The movements', 'The music', 'A book'] },
    ],
  },
}
