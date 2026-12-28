import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch33: Chapter = {
  id: 'c33',
  level: 3,
  title: 'School days',
  zh: '学校的一天',
  goal: 'Talk about school, terms and holidays, and borrow books.',
  sounds: {
    title: 'x and sh',
    body: [
      'For **x** the tongue lies flat with its tip down, and the lips smile.',
      'For **sh** the tongue curls back, and the sound is darker.',
      'x is only followed by i or ü. After sh the letter i is not the “ee” of **xǐ**: in **shǐ** the tongue stays curled back.',
    ],
    groups: soundGroups(`
喜 xǐ, 史 shǐ
夏 xià, 厦 shà
想 xiǎng, 赏 shǎng
现 xiàn, 扇 shàn
谢 xiè, 社 shè`),
  },
  words: words(`
校园 | xiàoyuán | campus, school grounds
校长 | xiàozhǎng | headteacher
初中 | chūzhōng | junior secondary school
年级 | niánjí | year (at school), grade
班级 | bānjí | class, form (at school)
学期 | xuéqī | school term
放学 | fàngxué | to finish school (for the day)
放假 | fàngjià | to have a holiday
假期 | jiàqī | holiday period
数学 | shùxué | mathematics
历史 | lìshǐ | history
黑板 | hēibǎn | blackboard
成绩 | chéngjì | results, marks
图书馆 | túshūguǎn | library
借 | jiè | to borrow, to lend
男生 | nánshēng | male student, boy
女生 | nǚshēng | female student, girl
迟到 | chídào | to be late
认真 | rènzhēn | careful, serious
才 | cái | only then, not until`),
  grammar: [
    {
      title: 'Later than expected: 才',
      pattern: 'time + 才 + verb',
      body: [
        '**才** says that something happened later or more slowly than expected: 他十点**才**来, “he did not come until ten”.',
        'It is the opposite of 就: 他八点**就**来了 is early, 他十点**才**来 is late.',
        'After 才 there is no 了 at the end.',
      ],
      examples: sentences(`
他 九 点 才 起床。 | He did not get up until nine.
我 昨天 才 知道。 | I only found out yesterday.`),
      checks: [
        { id: 'c33-1', kind: 'gap', q: '八点上课，他八点半 ___ 到。', en: 'Class is at eight, he did not arrive until half past.', options: ['才', '就', '已经'], why: 'Later than expected calls for 才.' },
        { id: 'c33-2', kind: 'judge', q: 'Which sentence is correct?', en: 'She did not go to bed until twelve.', options: ['她十二点才睡觉。', '她才十二点睡觉了。', '她十二点睡觉才。'], why: 'The time comes first, then 才, then the verb.' },
      ],
    },
    {
      title: 'Borrowing and lending: 借',
      pattern: '跟 + person + 借 · 借给 + person',
      body: [
        '**借** goes both ways. 我**跟**他**借**书 is “I borrow a book from him”.',
        '我**借给**他一本书 is “I lend him a book”. The 给 makes the difference.',
        'To give it back is 还, here read **huán**. It is the same character as 还 hái, “still”.',
      ],
      examples: sentences(`
我 跟 同学 借 了 一 本 书。 | I borrowed a book from a classmate.
你 能 把 铅笔 借 给 我 吗？ | Can you lend me your pencil?`),
      checks: [
        { id: 'c33-3', kind: 'judge', q: 'What does 我借给他一百块 mean?', en: '我借给他一百块', options: ['I lend him a hundred yuan.', 'I borrow a hundred yuan from him.', 'I give him back a hundred yuan.'], why: '借给 is to lend to someone.' },
        { id: 'c33-4', kind: 'gap', q: '我 ___ 老师借了两本书。', en: 'I borrowed two books from the teacher.', options: ['跟', '把', '比'], why: 'You borrow 跟 somebody, but 从 a place.' },
      ],
    },
    {
      title: 'Verbs that come apart: 放假, 上课, 睡觉',
      pattern: 'verb + number or time + noun',
      body: [
        'Some verbs are really verb + noun: 放**假**, 上**课**, 睡**觉**, 开**会**, 见**面**.',
        'How long, or 了 and 过, go in between: 放三天**假**, 睡了八个小时**觉**.',
      ],
      examples: sentences(`
我们 上 了 三 个 小时 课。 | We had class for three hours.`),
      checks: [
        { id: 'c33-5', kind: 'judge', q: 'Which sentence is correct?', en: 'We have three days off.', options: ['我们放三天假。', '我们放假三天假。', '我们三天假放。'], why: 'The time splits 放假.' },
        { id: 'c33-6', kind: 'judge', q: 'Which sentence is correct?', en: 'I slept for eight hours.', options: ['我睡了八个小时觉。', '我睡觉了八个小时觉。', '我八个小时觉睡。'], why: 'The duration goes between 睡 and 觉.' },
      ],
    },
  ],
  sentences: sentences(`
我们 的 校园 很 大。 | Our campus is big.
校长 正在 跟 老师 说话。 | The headteacher is talking to a teacher.
我 弟弟 上 初中 一 年级。 | My younger brother is in the first year of junior secondary school.
我们 班级 有 二 十 个 男生。 | There are twenty boys in our class.
女生 的 成绩 比较 好。 | The girls' results are fairly good.
这 个 学期 我 学 历史。 | I am studying history this term.
数学 比 历史 难。 | Mathematics is harder than history.
你 几 点 放学？ | What time do you finish school?
我们 什么 时候 放假？ | When do we have holidays?
假期 你 想 去 哪儿？ | Where would you like to go in the holidays?
老师 在 黑板 上 写 字。 | The teacher writes on the blackboard.
我 去 图书馆 借 书。 | I am going to the library to borrow books.
对不起， 我 迟到 了。 | Sorry, I am late.
她 学习 很 认真。 | She studies carefully.
你 怎么 现在 才 来？ | Why have you only come now?`),
  dialogue: {
    title: 'Late again',
    lines: [
      { who: 'Teacher', t: '李明， 你 怎么 迟到 了？', en: 'Li Ming, why are you late?' },
      { who: 'Li Ming', t: '对不起， 老师， 我 八 点 才 起床。', en: 'Sorry, I did not get up until eight.' },
      { who: 'Teacher', t: '你 的 数学 成绩 不错， 但是 学习 不 认真。', en: 'Your mathematics results are not bad, but you do not study carefully.' },
      { who: 'Li Ming', t: '我 昨天 在 图书馆 看 书， 很 晚 才 回 家。', en: 'I was reading in the library yesterday, and only got home late.' },
      { who: 'Teacher', t: '看 什么 书？', en: 'What were you reading?' },
      { who: 'Li Ming', t: '历史 书。 这 个 假期 我 想 看 完。', en: 'A history book. I want to finish it in the holidays.' },
    ],
    questions: [
      { q: 'Why was Li Ming late?', options: ['He got up late', 'The bus was late', 'He was ill'] },
      { q: 'What did he read?', options: ['A history book', 'A mathematics book', 'A dictionary'] },
    ],
  },
}
