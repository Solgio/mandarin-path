import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch1: Chapter = {
  id: 'c1',
  level: 1,
  title: 'Hello, and the four tones',
  zh: '你好',
  goal: 'Greet someone, ask how they are, thank them and say goodbye.',
  sounds: {
    title: 'The four tones',
    body: [
      'Chinese is written in characters and spelled out in **pinyin**, which uses the Latin alphabet. Each syllable has a **tone**: a melody that is part of the word. Change the tone and you change the word.',
      '**First tone (mā)** is high and flat, like holding a sung note. **Second tone (má)** rises, like asking “what?”. **Third tone (mǎ)** goes low, then lifts slightly. **Fourth tone (mà)** falls sharply, like a firm “no!”.',
      'Some syllables have a **neutral tone** with no mark. They are short and light: the second half of 谢谢 xièxie.',
      'When you type pinyin here you can write the tone as a number after the syllable. **ni3 hao3** is the same as nǐ hǎo.',
    ],
    groups: soundGroups(`
妈 mā, 麻 má, 马 mǎ, 骂 mà
八 bā, 拔 bá, 把 bǎ, 爸 bà
衣 yī, 姨 yí, 椅 yǐ, 意 yì
汤 tāng, 糖 táng, 躺 tǎng, 烫 tàng`),
  },
  words: words(`
你 | nǐ | you
我 | wǒ | I, me
您 | nín | you (polite)
大家 | dàjiā | everyone
老师 | lǎoshī | teacher
好 | hǎo | good, well
*你好 | nǐhǎo | hello
很 | hěn | very
忙 | máng | busy
不 | bù | not, no
吗 | ma | (makes a yes/no question)
谢谢 | xièxie | thank you
不客气 | bùkèqi | you're welcome
对不起 | duìbuqǐ | sorry
没关系 | méiguānxi | it's all right (answer to “sorry”)
再见 | zàijiàn | goodbye`),
  grammar: [
    {
      title: 'Describing with 很',
      pattern: 'subject + 很 + adjective',
      body: [
        'Chinese has no “am/is/are” before an adjective. You join the two with **很** instead: 我很忙, literally “I very busy”.',
        '很 means “very”, but here it is mostly a connector. 我很忙 is a normal way to say “I am busy”.',
        'Verbs and adjectives never change form. There is nothing to conjugate, for any person or any time.',
      ],
      examples: sentences(`
我 很 忙。 | I am busy.
老师 很 好。 | The teacher is good.`),
      checks: [
        { id: 'hen-1', kind: 'gap', q: '我 ___ 忙。', en: 'I am busy.', options: ['很', '吗', '再见'], why: 'An adjective needs 很 in front of it, where English uses “am”.' },
        { id: 'hen-2', kind: 'judge', q: 'Which sentence is correct?', en: 'The teacher is busy.', options: ['老师很忙。', '老师忙很。', '很老师忙。'], why: '很 goes between the subject and the adjective.' },
      ],
    },
    {
      title: 'Yes/no questions with 吗',
      pattern: 'statement + 吗？',
      body: [
        'To ask a yes/no question, add **吗** to the end of a statement. The word order does not change.',
        'There is no single word for “yes”. You repeat the adjective or the verb: 你忙吗？ — 很忙。',
        'In questions you usually drop 很: 你忙吗？ rather than 你很忙吗？',
      ],
      examples: sentences(`
你 忙 吗？ | Are you busy?
你 好 吗？ | How are you?`),
      checks: [
        { id: 'ma-1', kind: 'gap', q: '老师忙 ___ ？', en: 'Is the teacher busy?', options: ['吗', '很', '不'], why: '吗 at the end turns the statement into a yes/no question.' },
        { id: 'ma-2', kind: 'judge', q: 'Which sentence is correct?', en: 'Are you busy?', options: ['你忙吗？', '吗你忙？', '忙你吗？'], why: 'Keep the normal word order and add 吗 at the very end.' },
      ],
    },
    {
      title: 'Saying “not” with 不',
      pattern: 'subject + 不 + adjective or verb',
      body: [
        '**不** goes directly before the word it negates. It replaces the connecting 很: 我不忙.',
        'Before a fourth-tone syllable, 不 is pronounced with a **second** tone: 不客气 sounds like **bú** kèqi. This course writes bù, and accepts both when you type.',
        'Two third tones in a row also change: the first is pronounced as a second tone. 你好 is written nǐhǎo but sounds like **ní** hǎo.',
      ],
      examples: sentences(`
我 不 忙。 | I am not busy.
老师 不 忙。 | The teacher is not busy.`),
      checks: [
        { id: 'bu-1', kind: 'gap', q: '我 ___ 忙。', en: 'I am not busy.', options: ['不', '吗', '很'], why: '不 before the adjective makes it negative.' },
        { id: 'bu-2', kind: 'judge', q: 'How is 不 pronounced in 不客气 (bù kèqi)?', en: 'You’re welcome.', options: ['second tone: bú', 'first tone: bū', 'third tone: bǔ'], why: '客 has a fourth tone, so 不 before it changes to a second tone.' },
        { id: 'bu-3', kind: 'judge', q: 'How does 你好 (nǐhǎo) sound in natural speech?', en: 'Hello.', options: ['ní hǎo', 'nǐ háo', 'nì hǎo'], why: 'With two third tones in a row, the first one rises like a second tone.' },
      ],
    },
  ],
  sentences: sentences(`
大家 好！ | Hello, everyone!
老师 好！ | Hello, teacher!
你 好 吗？ | How are you?
我 很 好。 | I am well.
你 忙 吗？ | Are you busy?
您 忙 吗？ | Are you busy? (polite)
我 很 忙。 | I am busy. | 我 忙。
我 不 忙。 | I am not busy.
老师 很 忙。 | The teacher is busy. | 老师 忙。
老师 忙 吗？ | Is the teacher busy?
老师 再见！ | Goodbye, teacher! | 再见 老师！`),
  dialogue: {
    title: 'After class',
    lines: [
      { who: 'Student', t: '老师 好！', en: 'Hello, teacher!' },
      { who: 'Teacher', t: '你好！ 你 忙 吗？', en: 'Hello! Are you busy?' },
      { who: 'Student', t: '我 不 忙。 您 忙 吗？', en: 'I am not busy. Are you?' },
      { who: 'Teacher', t: '我 很 忙。 再见！', en: 'I am busy. Goodbye!' },
      { who: 'Student', t: '老师 再见！', en: 'Goodbye, teacher!' },
    ],
    questions: [
      { q: 'Who is busy?', options: ['The teacher', 'The student', 'Both of them', 'Neither of them'] },
      { q: 'How does the conversation end?', options: ['They say goodbye', 'The student apologises', 'The teacher says thank you'] },
    ],
  },
}
