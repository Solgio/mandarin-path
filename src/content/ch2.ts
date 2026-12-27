import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch2: Chapter = {
  id: 'c2',
  level: 1,
  title: 'Who are you?',
  zh: '你叫什么',
  goal: 'Say your name, where you are from and which languages you speak.',
  sounds: {
    title: 'j, q, x and zh, ch, sh',
    body: [
      'For **j, q, x**, keep the tip of your tongue down behind your lower teeth and smile. **x** is close to a soft “sh”, **j** to the “j” in “jeep”, and **q** to the “ch” in “cheap” with a puff of air.',
      'For **zh, ch, sh, r**, curl the tip of your tongue up and back. **sh** is like “sh” in “shirt”, **zh** like “j” in “jerk”, **ch** like “ch” in “church”.',
      'The **i** in zhi, chi, shi and ri is not an “ee”. It only holds the consonant: 是 shì sounds near “shr”.',
    ],
    groups: soundGroups(`
七 qī, 吃 chī
西 xī, 诗 shī
鸡 jī, 知 zhī
叫 jiào, 照 zhào
小 xiǎo, 少 shǎo`),
  },
  words: words(`
是 | shì | to be (am, is, are)
叫 | jiào | to be called
什么 | shénme | what
名字 | míngzi | name
人 | rén | person
哪 | nǎ | which
国 | guó | country
中国 | Zhōngguó | China
*意大利 | Yìdàlì | Italy
*英国 | Yīngguó | the United Kingdom, Britain
他 | tā | he, him
她 | tā | she, her
学生 | xuésheng | student
也 | yě | also, too
呢 | ne | (and what about …?)
认识 | rènshi | to know (a person), to meet
高兴 | gāoxìng | happy, glad
说 | shuō | to speak, to say
汉语 | Hànyǔ | the Chinese language
会 | huì | can (a learned skill)
*李明 | LǐMíng | Li Ming (a name)
*安娜 | Ānnà | Anna (a name)`),
  grammar: [
    {
      title: '是 links two nouns',
      pattern: 'A + 是 + B',
      body: [
        'Use **是** when both sides are nouns: 我是学生, “I am a student”. The negative is **不是**.',
        'Do not use 是 before an adjective. “I am busy” is 我很忙, not 我是忙.',
        'Nationality is the country plus **人**: 中国人 is a Chinese person, 意大利人 an Italian.',
      ],
      examples: sentences(`
我 是 学生。 | I am a student.
他 不 是 老师。 | He is not a teacher.`),
      checks: [
        { id: 'shi-1', kind: 'gap', q: '她 ___ 老师。', en: 'She is a teacher.', options: ['是', '很', '也'], why: '老师 is a noun, so you need 是. 很 is only for adjectives.' },
        { id: 'shi-2', kind: 'judge', q: 'Which sentence is correct?', en: 'I am glad.', options: ['我很高兴。', '我是高兴。', '我高兴是。'], why: '高兴 is an adjective, so it takes 很, not 是.' },
        { id: 'shi-3', kind: 'gap', q: '他 ___ 中国人。', en: 'He is not Chinese.', options: ['不是', '是不', '很不'], why: '不 comes directly before 是.' },
      ],
    },
    {
      title: 'Question words stay in place',
      pattern: 'question word sits where the answer will go',
      body: [
        'With words like **什么** (what) and **哪** (which), keep the order of a statement and put the question word where the answer goes.',
        '你叫**什么**名字？ → 我叫**安娜**。',
        'These questions do not take 吗. 吗 is only for yes/no questions.',
      ],
      examples: sentences(`
你 叫 什么 名字？ | What is your name?
你 是 哪 国 人？ | Which country are you from?`),
      checks: [
        { id: 'wh-1', kind: 'judge', q: 'Which sentence is correct?', en: 'What is your name?', options: ['你叫什么名字？', '什么名字你叫？', '你叫什么名字吗？'], why: '什么 stays after the verb, and there is no 吗 because this is not a yes/no question.' },
        { id: 'wh-2', kind: 'gap', q: '你是 ___ 国人？', en: 'Which country are you from?', options: ['哪', '吗', '呢'], why: '哪 means “which”: 哪国人 is “a person from which country”.' },
      ],
    },
    {
      title: '也 and 呢',
      pattern: 'subject + 也 + verb · noun + 呢？',
      body: [
        '**也** (also) goes after the subject and before the verb. It never goes at the end, unlike English “too”.',
        '**呢** sends the same question back: 我是学生，你呢？ “I’m a student, and you?”',
      ],
      examples: sentences(`
她 也 是 学生。 | She is a student too.
我 很 好， 你 呢？ | I am well, and you?`),
      checks: [
        { id: 'ye-1', kind: 'judge', q: 'Which sentence is correct?', en: 'I am a student too.', options: ['我也是学生。', '我是学生也。', '也我是学生。'], why: '也 always sits between the subject and the verb.' },
        { id: 'ne-1', kind: 'gap', q: '我是老师，你 ___ ？', en: 'I am a teacher, and you?', options: ['呢', '吗', '也'], why: '呢 after a noun or pronoun means “and what about …?”' },
      ],
    },
    {
      title: 'Learned skills with 会',
      pattern: 'subject + 会 + verb',
      body: [
        '**会** means you can do something because you learned it, such as a language. The next verb follows directly: 我会说汉语.',
        'The negative is **不会**.',
      ],
      examples: sentences(`
我 会 说 汉语。 | I can speak Chinese.
他 不 会 说 汉语。 | He cannot speak Chinese.`),
      checks: [
        { id: 'hui-1', kind: 'gap', q: '我 ___ 说汉语。', en: 'I can speak Chinese.', options: ['会', '是', '叫'], why: 'Speaking a language is a learned skill, so use 会.' },
        { id: 'hui-2', kind: 'judge', q: 'Which sentence is correct?', en: 'She cannot speak Chinese.', options: ['她不会说汉语。', '她会不说汉语。', '她说不会汉语。'], why: '不 goes before 会, the first verb.' },
      ],
    },
  ],
  sentences: sentences(`
我 是 学生。 | I am a student.
他 是 老师。 | He is a teacher.
我 不 是 老师。 | I am not a teacher.
你 是 学生 吗？ | Are you a student?
你 叫 什么 名字？ | What is your name?
我 叫 安娜。 | My name is Anna.
你 是 哪 国 人？ | Which country are you from?
我 是 意大利 人。 | I am Italian.
李明 是 中国 人。 | Li Ming is Chinese.
她 也 是 中国 人。 | She is Chinese too.
我 是 学生， 你 呢？ | I am a student, and you?
认识 你 很 高兴。 | Nice to meet you. | 很 高兴 认识 你。
我 会 说 汉语。 | I can speak Chinese.
他 不 会 说 汉语。 | He cannot speak Chinese.`),
  dialogue: {
    title: 'A first meeting',
    lines: [
      { who: 'Li Ming', t: '你好！ 你 叫 什么 名字？', en: 'Hello! What is your name?' },
      { who: 'Anna', t: '我 叫 安娜， 你 呢？', en: 'My name is Anna, and you?' },
      { who: 'Li Ming', t: '我 叫 李明。 你 是 哪 国 人？', en: 'My name is Li Ming. Which country are you from?' },
      { who: 'Anna', t: '我 是 意大利 人。', en: 'I am Italian.' },
      { who: 'Li Ming', t: '你 会 说 汉语！ 认识 你 很 高兴。', en: 'You can speak Chinese! Nice to meet you.' },
    ],
    questions: [
      { q: 'Where is Anna from?', options: ['Italy', 'China', 'Britain'] },
      { q: 'What does Li Ming notice about Anna?', options: ['She speaks Chinese', 'She is a teacher', 'She is busy'] },
    ],
  },
}
