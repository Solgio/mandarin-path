import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch34: Chapter = {
  id: 'c34',
  level: 3,
  title: 'What are they like?',
  zh: '他像谁',
  goal: 'Describe people: looks, age and character, and correct a wrong idea.',
  sounds: {
    title: 'q and ch',
    body: [
      '**q** is made with a flat tongue and a smile, **ch** with the tongue curled back.',
      'Both have a strong puff of air.',
      'Smile for 七, relax the lips for 吃.',
    ],
    groups: soundGroups(`
起 qǐ, 尺 chǐ
敲 qiāo, 超 chāo
前 qián, 缠 chán
枪 qiāng, 昌 chāng
勤 qín, 陈 chén`),
  },
  words: words(`
聊 | liáo | to chat about
聊天儿 | liáotiānr | to chat
胖 | pàng | fat, chubby
瘦 | shòu | thin
矮 | ǎi | short (in height)
年轻 | niánqīng | young
老 | lǎo | old (of people)
老人 | lǎorén | old person
大人 | dàren | grown-up
男人 | nánrén | man
女人 | nǚrén | woman
聪明 | cōngmíng | clever
可爱 | kě'ài | cute
热情 | rèqíng | warm, friendly
短 | duǎn | short (in length)
裙子 | qúnzi | skirt
像 | xiàng | to look like, to be like
好像 | hǎoxiàng | to seem
其实 | qíshí | actually
认为 | rènwéi | to believe, to be of the opinion
以为 | yǐwéi | to think (wrongly)`),
  grammar: [
    {
      title: 'Looking alike: 像',
      pattern: 'A + 像 + B · 好像 + sentence',
      body: [
        '**像** compares two people or things: 她**像**妈妈, “she looks like her mother”.',
        '**好像** is “it seems”: 他**好像**不高兴. It stands before what seems to be true.',
      ],
      examples: sentences(`
他 很 像 他 爸爸。 | He looks a lot like his father.
她 好像 生病 了。 | She seems to be ill.`),
      checks: [
        { id: 'l34-1', kind: 'gap', q: '你很 ___ 我的一个朋友。', en: 'You look a lot like a friend of mine.', options: ['像', '好像', '一样'], why: '像 takes the other person directly.' },
        { id: 'l34-2', kind: 'judge', q: 'Which sentence is correct?', en: 'It seems he does not know.', options: ['他好像不知道。', '他不好像知道。', '他像不知道好。'], why: '不 belongs to the verb after 好像.' },
      ],
    },
    {
      title: 'Thinking right and thinking wrong: 认为 and 以为',
      pattern: '我认为 … · 我以为 …',
      body: [
        '**认为** introduces an opinion you still hold. 觉得 is the everyday word for it.',
        '**以为** is for something you believed, but it turned out to be wrong: 我**以为**你是学生, “I thought you were a student (but you are not)”.',
      ],
      examples: sentences(`
我 认为 他 很 聪明。 | I believe he is clever.
我 以为 她 是 老师。 | I thought she was a teacher.`),
      checks: [
        { id: 'l34-3', kind: 'gap', q: '我 ___ 今天是星期一，其实是星期二。', en: 'I thought it was Monday, but it is Tuesday.', options: ['以为', '认为', '认识'], why: 'The idea was wrong, so 以为.' },
        { id: 'l34-4', kind: 'judge', q: 'He says 我以为你不来了. Did you come?', en: '我以为你不来了', options: ['Yes', 'No', 'We cannot know'], why: '以为 tells you that his idea was wrong.' },
      ],
    },
    {
      title: 'Old and young, big and small',
      pattern: '年轻 / 老 · 大 / 小 · 新 / 旧',
      body: [
        'People are 年轻 or **老**, things are 新 or **旧**. An old friend, 老朋友, is one you have known for long.',
        'To compare ages, say 大 and 小: 他比我**大**两岁.',
        '长 has a second reading, **zhǎng**, “to grow”, and also “head of”: 校长. 孩子长大了 is “the child has grown up”.',
      ],
      examples: sentences(`
他 是 我 的 老 朋友。 | He is an old friend of mine.
我 比 她 大 三 岁。 | I am three years older than her.`),
      checks: [
        { id: 'l34-5', kind: 'judge', q: 'What does 老朋友 mean?', en: '老朋友', options: ['a friend for many years', 'an old man', 'a former friend'], why: '老 is about how long you have known each other.' },
        { id: 'l34-6', kind: 'gap', q: '我的手机太 ___ 了，想买新的。', en: 'My phone is too old, I want a new one.', options: ['旧', '老', '年轻'], why: 'Things are 旧, people are 老.' },
      ],
    },
  ],
  sentences: sentences(`
我们 一起 聊天儿 吧。 | Let's have a chat.
你们 在 聊 什么？ | What are you chatting about?
我 的 猫 很 胖。 | My cat is chubby.
他 比 去年 瘦 了。 | He is thinner than last year.
她 个子 比较 矮。 | She is fairly short.
我们 的 老师 很 年轻。 | Our teacher is young.
那 位 老人 是 谁？ | Who is that old person?
大人 和 孩子 都 喜欢 这 个 电影。 | Grown-ups and children both like this film.
那个 男人 是 我 哥哥。 | That man is my older brother.
穿 红色 裙子 的 女人 是 谁？ | Who is the woman in the red skirt?
你 的 孩子 真 可爱！ | Your child is really cute!
这里 的 人 很 热情。 | People here are friendly.
她 的 头发 很 短。 | Her hair is short.
汉语 其实 不 太 难。 | Chinese is actually not too difficult.
这 个 小朋友 很 聪明。 | This little one is clever.`),
  dialogue: {
    title: 'Who is that?',
    lines: [
      { who: 'Anna', t: '那个 女人 是 你 姐姐 吗？', en: 'Is that woman your older sister?' },
      { who: 'Li Ming', t: '不 是， 她 是 我 妈妈！', en: 'No, she is my mother!' },
      { who: 'Anna', t: '真 的 吗？ 她 好 年轻， 我 以为 是 你 姐姐。', en: 'Really? She is so young, I thought she was your sister.' },
      { who: 'Li Ming', t: '大家 都 说 我 像 妈妈。', en: 'Everybody says I look like my mother.' },
      { who: 'Anna', t: '你 好像 比 她 高。', en: 'You seem to be taller than her.' },
      { who: 'Li Ming', t: '对， 她 比较 矮。 她 很 热情， 我们 过去 聊天儿 吧。', en: 'Yes, she is fairly short. She is friendly, let’s go over and chat.' },
    ],
    questions: [
      { q: 'Who is the woman?', options: ['Li Ming’s mother', 'Li Ming’s sister', 'Li Ming’s teacher'] },
      { q: 'What do they decide to do?', options: ['Go and chat with her', 'Go home', 'Call her'] },
    ],
  },
}
