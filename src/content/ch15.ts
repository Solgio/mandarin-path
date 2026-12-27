import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch15: Chapter = {
  id: 'c15',
  level: 1,
  title: 'The people around me',
  zh: '我的家人',
  goal: 'Talk about your family in more detail and say where people live.',
  sounds: {
    title: 'ao and ou',
    body: [
      '**ao** opens wide and then rounds, close to “ow” in “how”: 好 hǎo.',
      '**ou** starts already rounded, like “oh”: 都 dōu.',
      'The mouth is clearly more open for **ao**.',
    ],
    groups: soundGroups(`
好 hǎo, 吼 hǒu
烧 shāo, 收 shōu
到 dào, 豆 dòu
桃 táo, 头 tóu
绕 rào, 肉 ròu`),
  },
  words: words(`
家人 | jiārén | family members
孩子 | háizi | child
儿子 | érzi | son
女儿 | nǚ'ér | daughter
男 | nán | male
女 | nǚ | female
男朋友 | nánpéngyou | boyfriend
女朋友 | nǚpéngyou | girlfriend
先生 | xiānsheng | Mr, sir
女士 | nǚshì | Ms, madam
小朋友 | xiǎopéngyǒu | little one (speaking to a child)
们 | men | (plural, for people)
他们 | tāmen | they
她们 | tāmen | they (only women)
它 | tā | it
它们 | tāmen | they (things, animals)
口 | kǒu | (measure word for family members)
年 | nián | year
今年 | jīnnián | this year
住 | zhù | to live (somewhere)
爱 | ài | to love
小 | xiǎo | small, young
漂亮 | piàoliang | beautiful, pretty`),
  grammar: [
    {
      title: 'More than one person: 们',
      pattern: 'pronoun or person + 们',
      body: [
        '**们** makes a plural, but only for people: 我们, 他们, 孩子们.',
        'Do not use it after a number, because the number already says how many: 三个朋友, not 三个朋友们.',
        '他们 is for men or mixed groups, 她们 for women only and 它们 for things. All three sound the same.',
      ],
      examples: sentences(`
孩子 们 都 在 学校。 | The children are all at school.
他们 是 我 的 朋友。 | They are my friends.`),
      checks: [
        { id: 'men-1', kind: 'judge', q: 'Which sentence is correct?', en: 'I have three friends.', options: ['我有三个朋友。', '我有三个朋友们。', '我有三朋友们。'], why: 'After a number, 们 is not used.' },
        { id: 'men-2', kind: 'gap', q: '他 ___ 都是大学生。', en: 'They are all university students.', options: ['们', '口', '本'], why: '他 becomes plural with 们.' },
      ],
    },
    {
      title: 'Family size and age',
      pattern: '家 + 有 + number + 口人 · 今年 + number + 岁',
      body: [
        'Family members are counted with **口**: 我家有四口人. You can also use 个.',
        'Ages often come with **今年** (this year): 他今年三十岁.',
        'Ask children 你几岁？ and adults 你多大？',
      ],
      examples: sentences(`
你 家 有 几 口 人？ | How many people are there in your family?
我 今年 二 十 岁。 | I am twenty this year.`),
      checks: [
        { id: 'kou-1', kind: 'gap', q: '我家有五 ___ 人。', en: 'There are five people in my family.', options: ['口', '本', '杯'], why: '口 is the measure word for members of a family.' },
        { id: 'kou-2', kind: 'judge', q: 'Which sentence is correct?', en: 'My son is six this year.', options: ['我儿子今年六岁。', '我儿子六岁是年。', '我儿子今年六年。'], why: 'Ages take 岁, and no 是 is needed.' },
      ],
    },
    {
      title: 'Living somewhere: 住在',
      pattern: 'subject + 住在 + place',
      body: [
        'With **住**, the place comes after the verb: 我住**在**意大利. This is an exception to “place before verb”.',
        'To ask, use 你住在哪儿？',
      ],
      examples: sentences(`
他们 住 在 中国。 | They live in China.`),
      checks: [
        { id: 'zhu-1', kind: 'judge', q: 'Which sentence is correct?', en: 'She lives in Italy.', options: ['她住在意大利。', '她住意大利在。', '她是住意大利人。'], why: '在 and the place follow 住.' },
        { id: 'zhu-2', kind: 'gap', q: '你住 ___ 哪儿？', en: 'Where do you live?', options: ['在', '是', '有'], why: '住 is followed by 在 and the place.' },
      ],
    },
  ],
  sentences: sentences(`
我 家 有 四 口 人。 | There are four people in my family. | 我 家 有 四 个 人。
这 是 我 的 家人。 | This is my family. | 这 是 我 家人。
他们 有 两 个 孩子。 | They have two children.
她 儿子 今年 五 岁。 | Her son is five this year. | 她 的 儿子 今年 五 岁。
我 女儿 很 漂亮。 | My daughter is pretty. | 我 的 女儿 很 漂亮。
你 住 在 哪儿？ | Where do you live?
我 住 在 意大利。 | I live in Italy.
她 男朋友 是 英国 人。 | Her boyfriend is British. | 她 的 男朋友 是 英国 人。
你 有 女朋友 吗？ | Do you have a girlfriend?
先生， 您 好！ | Hello, sir!
女士， 您 想 喝 什么？ | Madam, what would you like to drink?
小朋友， 你 几 岁？ | How old are you, little one?
我 爱 我 的 家人。 | I love my family. | 我 爱 我 家人。
她们 都 是 学生。 | They are all students. (women)`),
  dialogue: {
    title: 'Meeting the family',
    lines: [
      { who: 'Li Ming', t: '安娜， 你 家 有 几 口 人？', en: 'Anna, how many people are there in your family?' },
      { who: 'Anna', t: '三 口 人： 我 爸爸、 妈妈 和 我。', en: 'Three: my dad, my mum and me.' },
      { who: 'Li Ming', t: '他们 住 在 哪儿？', en: 'Where do they live?' },
      { who: 'Anna', t: '他们 住 在 意大利。 你 有 孩子 吗？', en: 'They live in Italy. Do you have children?' },
      { who: 'Li Ming', t: '有， 我 有 一 个 女儿， 今年 六 岁。', en: 'Yes, I have a daughter, she is six this year.' },
      { who: 'Anna', t: '她 很 漂亮！', en: 'She is pretty!' },
    ],
    questions: [
      { q: 'Where do Anna’s parents live?', options: ['In Italy', 'In China', 'In Britain'] },
      { q: 'How old is Li Ming’s child?', options: ['Six', 'Three', 'Five'] },
    ],
  },
}
