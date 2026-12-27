import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch14: Chapter = {
  id: 'c14',
  level: 1,
  title: 'At school',
  zh: '我们上课',
  goal: 'Talk about lessons, ask how to read a character and say what you do not know.',
  sounds: {
    title: 'First or fourth tone?',
    body: [
      'Both start high. The **first** tone stays there, the **fourth** drops to the bottom.',
      'If a first tone comes out short and falls at the end, listeners hear a fourth. Hold it a little longer than feels natural.',
    ],
    groups: soundGroups(`
书 shū, 树 shù
高 gāo, 告 gào
飞 fēi, 费 fèi
杯 bēi, 被 bèi
机 jī, 记 jì`),
  },
  words: words(`
我们 | wǒmen | we, us
你们 | nǐmen | you (more than one)
同学 | tóngxué | classmate
课 | kè | lesson, class
上课 | shàngkè | to have class, to start class
下课 | xiàkè | to finish class
小学 | xiǎoxué | primary school
中学 | zhōngxué | secondary school
大学 | dàxué | university
小学生 | xiǎoxuéshēng | primary school pupil
中学生 | zhōngxuéshēng | secondary school student
大学生 | dàxuéshēng | university student
中文 | Zhōngwén | the Chinese language
字 | zì | character, word
汉字 | hànzì | Chinese character
学 | xué | to study
写 | xiě | to write
读 | dú | to read aloud
读书 | dúshū | to study (at a school), to read books
本 | běn | (measure word for books)
问 | wèn | to ask
问题 | wèntí | question, problem
知道 | zhīdào | to know (a fact)`),
  grammar: [
    {
      title: 'Words built from parts',
      pattern: '大 / 中 / 小 + 学 + 生',
      body: [
        'Chinese builds long words from short ones. **学** is “study”. 小学, 中学 and 大学 are the “small, middle and big” schools.',
        'Add **生** for the person: 大学生 is a university student. In the same way 上课 is “class begins” and 下课 “class ends”, like 上班 and 下班.',
      ],
      examples: sentences(`
哥哥 是 大学生。 | My older brother is a university student.`),
      checks: [
        { id: 'sheng-1', kind: 'judge', q: 'Which word means “primary school pupil”?', en: 'primary school pupil', options: ['小学生', '小学', '大学生'], why: '小学 is the school. With 生 it becomes the person.' },
        { id: 'sheng-2', kind: 'gap', q: '我们八点上课，十点 ___ 。', en: 'We start class at eight and finish at ten.', options: ['下课', '上学', '读书'], why: '下 marks the end, as in 下班.' },
      ],
    },
    {
      title: 'A measure word for books: 本',
      pattern: 'number + 本 + 书',
      body: [
        'Different things take different measure words. Books and anything bound take **本**: 三本书.',
        'If you do not know the right one, 个 is usually understood.',
      ],
      examples: sentences(`
我 有 五 本 书。 | I have five books.
这 本 书 很 好。 | This book is good.`),
      checks: [
        { id: 'ben-1', kind: 'gap', q: '我买两 ___ 书。', en: 'I am buying two books.', options: ['本', '杯', '字'], why: '书 takes the measure word 本.' },
        { id: 'ben-2', kind: 'judge', q: 'Which sentence is correct?', en: 'This book is mine.', options: ['这本书是我的。', '这书本是我的。', '本这书是我的。'], why: 'The order is 这, measure word, noun.' },
      ],
    },
    {
      title: 'Knowing: 知道 and 认识',
      pattern: '知道 + fact · 认识 + person or character',
      body: [
        '**知道** is for facts, **认识** for people, places and characters you recognise.',
        'A question inside a sentence keeps its order: 我不知道他**是谁**, “I don’t know who he is”.',
      ],
      examples: sentences(`
我 不 认识 这 个 字。 | I do not know this character.
你 知道 他 在 哪儿 吗？ | Do you know where he is?`),
      checks: [
        { id: 'zhidao-1', kind: 'gap', q: '你 ___ 几点上课吗？', en: 'Do you know what time class starts?', options: ['知道', '认识', '叫'], why: 'A time is a fact, so use 知道.' },
        { id: 'zhidao-2', kind: 'judge', q: 'Which sentence is correct?', en: 'I do not know what this is.', options: ['我不知道这是什么。', '我不知道什么是这吗。', '我不认识这什么是。'], why: 'The question word stays where it would be in the simple question 这是什么？' },
      ],
    },
  ],
  sentences: sentences(`
我们 在 学校 上课。 | We have class at school.
你们 几 点 下课？ | What time do you finish class?
他 是 我 同学。 | He is my classmate. | 他 是 我 的 同学。
我 姐姐 是 大学生。 | My older sister is a university student. | 姐姐 是 大学生。
我 弟弟 是 小学生。 | My younger brother is a primary school pupil. | 弟弟 是 小学生。
我 不 会 写 这 个 汉字。 | I cannot write this Chinese character. | 我 不 会 写 这 个 字。
这 个 字 怎么 读？ | How do you read this character? | 这 个 汉字 怎么 读？
我 有 一 个 问题。 | I have a question. | 我 有 个 问题。
我 不 知道。 | I do not know.
你 知道 他 是 谁 吗？ | Do you know who he is?
我 想 买 两 本 书。 | I would like to buy two books.
我们 都 学 中文。 | We all study Chinese. | 我们 都 学习 中文。
我 哥哥 在 大学 读书。 | My older brother studies at university. | 哥哥 在 大学 读书。
你 今天 下午 有 课 吗？ | Do you have class this afternoon? | 今天 下午 你 有 课 吗？`),
  dialogue: {
    title: 'A question in class',
    lines: [
      { who: 'Anna', t: '老师， 我 有 一 个 问题。', en: 'Teacher, I have a question.' },
      { who: 'Teacher', t: '你 想 问 什么？', en: 'What would you like to ask?' },
      { who: 'Anna', t: '这 个 字 怎么 读？', en: 'How do you read this character?' },
      { who: 'Teacher', t: '我们 都 认识 这 个 字！ 李明， 你 知道 吗？', en: 'We all know this character! Li Ming, do you know?' },
      { who: 'Li Ming', t: '知道， 是 “写”。', en: 'I do, it is “xiě”.' },
      { who: 'Teacher', t: '很 好！ 现在 下课， 明天 我们 写 汉字。', en: 'Very good! Class is over now, tomorrow we will write characters.' },
    ],
    questions: [
      { q: 'What does Anna want to know?', options: ['How to read a character', 'How to write a character', 'When class ends'] },
      { q: 'What will they do tomorrow?', options: ['Write characters', 'Read a book', 'They have no class'] },
    ],
  },
}
