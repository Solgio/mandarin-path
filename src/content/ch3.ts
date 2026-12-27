import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch3: Chapter = {
  id: 'c3',
  level: 1,
  title: 'My family',
  zh: '我的家',
  goal: 'Introduce your family and say what you have.',
  sounds: {
    title: 'With or without a puff of air',
    body: [
      'Hold your hand in front of your mouth. **p, t, k** push out a clear puff of air. **b, d, g** push out almost none.',
      'Chinese b, d and g are not voiced as in English “bad”. They are nearer to the p, t, k in “spin”, “stop” and “skin”.',
      'The same contrast separates **j/q**, **zh/ch** and **z/c**.',
    ],
    groups: soundGroups(`
包 bāo, 抛 pāo
大 dà, 踏 tà
狗 gǒu, 口 kǒu
肚 dù, 兔 tù
哥 gē, 科 kē`),
  },
  words: words(`
的 | de | (links owner and thing, like 's)
有 | yǒu | to have, there is
没有 | méiyǒu | to not have, there is not
谁 | shéi | who
这 | zhè | this
那 | nà | that
家 | jiā | home, family
个 | gè | (general measure word)
几 | jǐ | how many (a small number)
一 | yī | one
两 | liǎng | two (of something)
三 | sān | three
爸爸 | bàba | father, dad
妈妈 | māma | mother, mum
哥哥 | gēge | older brother
姐姐 | jiějie | older sister
弟弟 | dìdi | younger brother
妹妹 | mèimei | younger sister
朋友 | péngyou | friend
和 | hé | and (between nouns)
都 | dōu | all, both
医生 | yīshēng | doctor
猫 | māo | cat
狗 | gǒu | dog`),
  grammar: [
    {
      title: 'Possession with 的',
      pattern: 'owner + 的 + thing',
      body: [
        '**的** works like English ’s: 老师的狗 is “the teacher’s dog”. With pronouns it makes “my”, “your”, “his”: 我的猫, “my cat”.',
        'With close family and friends, and with 家, you normally drop 的 after a pronoun: 我妈妈, 我朋友, 我家.',
      ],
      examples: sentences(`
这 是 老师 的 狗。 | This is the teacher's dog.
那 是 我 的 猫。 | That is my cat.
她 是 我 姐姐。 | She is my older sister.`),
      checks: [
        { id: 'de-1', kind: 'gap', q: '这是老师 ___ 猫。', en: 'This is the teacher’s cat.', options: ['的', '是', '个'], why: '的 links the owner to the thing owned.' },
        { id: 'de-2', kind: 'judge', q: 'Which sentence is correct?', en: 'That is my friend’s dog.', options: ['那是我朋友的狗。', '那是狗的我朋友。', '那是的我朋友狗。'], why: 'The owner comes first, then 的, then the thing.' },
      ],
    },
    {
      title: 'Having: 有 and 没有',
      pattern: 'subject + 有 / 没有 + noun',
      body: [
        '**有** means “to have”. It also means “there is” after a place or group: 我家有三个人, “there are three people in my family”.',
        '有 is the one verb that is never negated with 不. Its negative is **没有**.',
      ],
      examples: sentences(`
我 有 一 个 哥哥。 | I have an older brother.
我 没有 猫。 | I do not have a cat.`),
      checks: [
        { id: 'you-1', kind: 'judge', q: 'Which sentence is correct?', en: 'I do not have a younger brother.', options: ['我没有弟弟。', '我不有弟弟。', '我不是有弟弟。'], why: '有 is negated with 没, never with 不.' },
        { id: 'you-2', kind: 'gap', q: '我家 ___ 三个人。', en: 'There are three people in my family.', options: ['有', '是', '的'], why: '有 also expresses “there is / there are”.' },
      ],
    },
    {
      title: 'Counting needs a measure word',
      pattern: 'number + measure word + noun',
      body: [
        'You cannot put a number directly before a noun. A **measure word** goes between them, as in “three **sheets** of paper”. **个** is the general one and works for people.',
        '“Two” before a measure word is **两**, not 二: 两个妹妹.',
        'Ask about small quantities with **几**: 你有几个姐姐？',
      ],
      examples: sentences(`
两 个 朋友 | two friends
你 有 几 个 妹妹？ | How many younger sisters do you have?`),
      checks: [
        { id: 'ge-1', kind: 'gap', q: '我有三 ___ 朋友。', en: 'I have three friends.', options: ['个', '的', '都'], why: 'A measure word must stand between the number and the noun.' },
        { id: 'ge-2', kind: 'judge', q: 'Which sentence is correct?', en: 'She has two older brothers.', options: ['她有两个哥哥。', '她有两哥哥。', '她有个两哥哥。'], why: 'The order is number, measure word, noun.' },
        { id: 'ge-3', kind: 'gap', q: '你有 ___ 个弟弟？', en: 'How many younger brothers do you have?', options: ['几', '哪', '什么'], why: '几 asks for a small number and is followed by a measure word.' },
      ],
    },
    {
      title: '和 and 都',
      pattern: 'A 和 B + 都 + verb',
      body: [
        '**和** joins nouns only. It does not join sentences: you simply place those one after the other.',
        '**都** (both, all) refers back to the subject and goes just before the verb: 我爸爸和妈妈都是医生.',
      ],
      examples: sentences(`
我 有 猫 和 狗。 | I have a cat and a dog.
他 和 她 都 是 学生。 | He and she are both students.`),
      checks: [
        { id: 'dou-1', kind: 'judge', q: 'Which sentence is correct?', en: 'My dad and mum are both teachers.', options: ['我爸爸和妈妈都是老师。', '都我爸爸和妈妈是老师。', '我爸爸和妈妈是都老师。'], why: '都 comes after the subject and before the verb.' },
        { id: 'he-1', kind: 'gap', q: '我有姐姐 ___ 弟弟。', en: 'I have an older sister and a younger brother.', options: ['和', '都', '也'], why: '和 joins two nouns.' },
      ],
    },
  ],
  sentences: sentences(`
这 是 我 妈妈。 | This is my mother. | 这 是 我 的 妈妈。
那 是 谁？ | Who is that?
他 是 我 朋友。 | He is my friend. | 他 是 我 的 朋友。
这 是 老师 的 狗。 | This is the teacher's dog.
我 有 一 个 哥哥。 | I have one older brother. | 我 有 个 哥哥。
你 有 几 个 姐姐？ | How many older sisters do you have?
我 没有 弟弟。 | I do not have a younger brother.
她 有 两 个 妹妹。 | She has two younger sisters.
你 有 猫 吗？ | Do you have a cat?
我 爸爸 是 医生。 | My father is a doctor. | 我 的 爸爸 是 医生。
我 爸爸 和 妈妈 都 是 医生。 | My father and mother are both doctors. | 我 爸爸 和 我 妈妈 都 是 医生。
我 家 有 三 个 人。 | There are three people in my family.
他 的 朋友 都 会 说 汉语。 | His friends can all speak Chinese. | 他 朋友 都 会 说 汉语。`),
  dialogue: {
    title: 'Looking at a photo',
    lines: [
      { who: 'Li Ming', t: '这 是 谁？', en: 'Who is this?' },
      { who: 'Anna', t: '这 是 我 姐姐。', en: 'This is my older sister.' },
      { who: 'Li Ming', t: '她 是 医生 吗？', en: 'Is she a doctor?' },
      { who: 'Anna', t: '不 是， 她 是 老师。 你 有 姐姐 吗？', en: 'No, she is a teacher. Do you have an older sister?' },
      { who: 'Li Ming', t: '没有， 我 有 两 个 弟弟。', en: 'No, I have two younger brothers.' },
    ],
    questions: [
      { q: 'What does Anna’s sister do?', options: ['She is a teacher', 'She is a doctor', 'She is a student'] },
      { q: 'Who does Li Ming have?', options: ['Two younger brothers', 'An older sister', 'Two younger sisters'] },
    ],
  },
}
