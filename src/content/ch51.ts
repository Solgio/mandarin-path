import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch51: Chapter = {
  id: 'c51',
  level: 4,
  title: 'True friends',
  zh: '友谊',
  goal: 'Make friends, apologise, forgive and have fun together.',
  sounds: {
    title: 'The same sounds, other tones',
    body: [
      'In each row only the tones change.',
      'Clap the shape of the tones first, then say the word.',
    ],
    groups: soundGroups(`
笑话 xiàohua, 消化 xiāohuà
时间 shíjiān, 实践 shíjiàn, 事件 shìjiàn
信任 xìnrèn, 新人 xīnrén`),
  },
  words: words(`
友谊 | yǒuyì | friendship
友情 | yǒuqíng | friendly feelings, friendship
友好 | yǒuhǎo | friendly
打招呼 | dǎ zhāohu | to greet, to say hello
互相 | hùxiāng | each other
相互 | xiānghù | mutual; each other (written)
理解 | lǐjiě | to understand (a person, a reason)
原谅 | yuánliàng | to forgive
误会 | wùhuì | to misunderstand; misunderstanding
道歉 | dàoqiàn | to apologise
抱歉 | bàoqiàn | sorry (polite)
感谢 | gǎnxiè | to thank
礼貌 | lǐmào | manners; polite
客气 | kèqi | polite, modest
开玩笑 | kāi wánxiào | to joke
笑话 | xiàohua | joke
好笑 | hǎoxiào | funny, laughable
有趣 | yǒuqù | interesting, amusing
无聊 | wúliáo | boring; bored
愉快 | yúkuài | cheerful, pleasant
俩 | liǎ | two (people; spoken)
故意 | gùyì | on purpose
陪 | péi | to keep somebody company
不仅 | bùjǐn | not only
并且 | bìngqiě | and also, moreover
祝 | zhù | to wish`),
  grammar: [
    {
      title: 'Each other: 互相 and 相互',
      pattern: 'A 和 B + 互相 + verb',
      body: [
        '**互相** stands right before the verb: 朋友要**互相**帮助.',
        '**相互** means the same. It is more formal, and it can also stand before a noun: **相互**关系.',
      ],
      examples: sentences(`
同学 们 要 互相 帮助。 | Classmates should help each other.
他们 俩 互相 不 认识。 | The two of them do not know each other.`),
      checks: [
        { id: 'h51-1', kind: 'judge', q: 'Which sentence is correct?', en: 'We learn from each other.', options: ['我们互相学习。', '互相我们学习。', '我们学习互相。'], why: '互相 goes between the subject and the verb.' },
        { id: 'h51-2', kind: 'gap', q: '朋友应该 ___ 理解。', en: 'Friends should understand each other.', options: ['互相', '一直', '自己'], why: '互相 is “each other”.' },
      ],
    },
    {
      title: 'Not only … but also: 不仅 … 并且',
      pattern: '不仅 + A，并且 / 而且 / 还 / 也 + B',
      body: [
        '**不仅** is a more formal 不但. The second half takes 而且, **并且**, 还 or 也.',
        '**并且** adds a further action or quality and belongs more to writing than to speech.',
      ],
      examples: sentences(`
他 不仅 道歉 了， 并且 请 我 吃 了 饭。 | He not only apologised, he also invited me to a meal.
她 不仅 有 礼貌， 还 很 有趣。 | She is not only polite but also fun.`),
      checks: [
        { id: 'h51-3', kind: 'gap', q: '这个故事 ___ 有趣，而且很短。', en: 'This story is not only amusing but also short.', options: ['不仅', '虽然', '因为'], why: '不仅 … 而且 works like 不但 … 而且.' },
        { id: 'h51-4', kind: 'judge', q: 'Which sentence is correct?', en: 'She can not only sing but also dance.', options: ['她不仅会唱歌，还会跳舞。', '她会不仅唱歌，跳舞还会。', '不仅她会唱歌，会还跳舞。'], why: 'One subject: it stands before 不仅.' },
      ],
    },
    {
      title: 'Four ways to be sorry',
      pattern: '对不起 · 不好意思 · 抱歉 · 向 … 道歉',
      body: [
        '**抱歉** is something you say: 很**抱歉**，我来晚了. It is politer than 对不起.',
        '**道歉** is what you do. The person comes before it, with 向 or 跟: 我**向**他**道歉**了.',
      ],
      examples: sentences(`
很 抱歉， 我 迟到 了。 | I am very sorry, I am late.
你 应该 向 她 道歉。 | You should apologise to her.`),
      checks: [
        { id: 'h51-5', kind: 'judge', q: 'Which sentence is correct?', en: 'I apologised to the teacher.', options: ['我向老师道歉了。', '我道歉老师了。', '我抱歉老师了。'], why: '道歉 takes no object: the person goes first, with 向 or 跟.' },
        { id: 'h51-6', kind: 'gap', q: '真 ___ ，我忘了给你打电话。', en: 'I am really sorry, I forgot to call you.', options: ['抱歉', '道歉', '感谢'], why: 'After 真 or 很 you need 抱歉, the feeling.' },
      ],
    },
  ],
  sentences: sentences(`
我们 的 友谊 已经 有 十 年 了。 | Our friendship is already ten years old.
友情 对 我 很 重要。 | Friendship is important to me.
这里 的 人 都 很 友好。 | The people here are all friendly.
他 每 天 跟 邻居 打招呼。 | He says hello to the neighbours every day.
相互 了解 需要 时间。 | Getting to know each other takes time.
我 能 理解 你 为什么 生气。 | I can understand why you are angry.
对不起， 请 原谅 我。 | Sorry, please forgive me.
你 误会 了， 我 不 是 那个 意思。 | You misunderstood, I did not mean that.
非常 感谢 大家 的 帮助。 | Thank you all very much for your help.
别 客气， 多 吃 一点儿。 | Do not be shy, have some more.
我 是 跟 你 开玩笑 的。 | I was joking with you.
爷爷 给 我们 讲 了 一 个 笑话。 | Grandpa told us a joke.
这 件 事 一点儿 也 不 好笑。 | This is not funny at all.
周末 一 个 人 在 家 很 无聊。 | It is boring to be home alone at the weekend.
祝 你 周末 愉快！ | Have a pleasant weekend!
对不起， 我 不 是 故意 的。 | Sorry, I did not do it on purpose.
你 能 陪 我 去 医院 吗？ | Can you come to the hospital with me?`),
  dialogue: {
    title: 'Only a joke',
    lines: [
      { who: 'Li Ming', t: '安娜 怎么 不 跟 我 打招呼？', en: 'Why does Anna not say hello to me?' },
      { who: 'Wang Fang', t: '你 昨天 说 她 的 裙子 很 好笑。', en: 'Yesterday you said her skirt was funny.' },
      { who: 'Li Ming', t: '我 是 开玩笑 的， 不 是 故意 的！', en: 'I was joking, I did not mean it!' },
      { who: 'Wang Fang', t: '她 误会 了。 你 快 去 向 她 道歉 吧。', en: 'She misunderstood. Go and apologise to her.' },
      { who: 'Li Ming', t: '她 会 原谅 我 吗？', en: 'Will she forgive me?' },
      { who: 'Wang Fang', t: '会 的， 你们 俩 是 好 朋友。', en: 'She will, the two of you are good friends.' },
    ],
    questions: [
      { q: 'Why is Anna angry?', options: ['Because of a joke about her skirt', 'Because Li Ming was late', 'Because he forgot her birthday'] },
      { q: 'What should Li Ming do?', options: ['Apologise', 'Buy a new skirt', 'Tell another joke'] },
    ],
  },
}
