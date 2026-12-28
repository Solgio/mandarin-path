import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch70: Chapter = {
  id: 'c70',
  level: 4,
  title: 'Learning a language',
  zh: '普通话',
  goal: 'Talk about learning Chinese: grammar, words, mistakes and progress.',
  sounds: {
    title: 'yǔ, the language syllable',
    body: [
      '**yǔ** starts with rounded lips. If you hear “you”, the lips opened too early.',
      '**yǔyán** falls low, then rises. **yùyán** starts high and falls first.',
    ],
    groups: soundGroups(`
语言 yǔyán, 预言 yùyán
语气 yǔqì, 预期 yùqī, 与其 yǔqí`),
  },
  words: words(`
语法 | yǔfǎ | grammar
词语 | cíyǔ | words and phrases
口语 | kǒuyǔ | spoken language
普通话 | pǔtōnghuà | standard Mandarin
普通 | pǔtōng | ordinary, common
流利 | liúlì | fluent
听力 | tīnglì | listening (skill)
预习 | yùxí | to prepare a lesson
功课 | gōngkè | schoolwork, homework
翻译 | fānyì | to translate; translator
阅读 | yuèdú | to read; reading
基础 | jīchǔ | basis, foundation
积累 | jīlěi | to accumulate, to build up
错误 | cuòwù | mistake; wrong
正确 | zhèngquè | correct
准确 | zhǔnquè | accurate, exact
重点 | zhòngdiǎn | main point, focus
知识 | zhīshi | knowledge
举例 | jǔlì | to give an example
例如 | lìrú | for example (written)
例子 | lìzi | example
猜 | cāi | to guess
不断 | búduàn | constantly, without stopping
通过 | tōngguò | by means of; to pass (an exam)
解释 | jiěshì | to explain; explanation
*英语 | Yīngyǔ | English (language)
*成 | chéng | into (after a verb)`),
  grammar: [
    {
      title: 'Through, and passing: 通过',
      pattern: '通过 + means，subject + verb · 通过 + 考试',
      body: [
        '**通过** + noun or verb names the means: **通过**看电影学习汉语.',
        'With 考试 as its object it means “to pass”: 他**通过**了考试.',
      ],
      examples: sentences(`
我 通过 看 电影 学习 口语。 | I learn spoken Chinese by watching films.
她 通过 了 这 次 考试。 | She passed this exam.`),
      checks: [
        { id: 'h70-1', kind: 'gap', q: '___ 这次活动，我认识了很多朋友。', en: 'Through this activity I got to know many friends.', options: ['通过', '经过了', '超过'], why: '通过 names the means.' },
        { id: 'h70-2', kind: 'judge', q: 'What does 我没通过考试 mean?', en: '我没通过考试', options: ['I did not pass the exam', 'I did not take the exam', 'I have finished the exam'], why: '通过考试 is “to pass an exam”.' },
      ],
    },
    {
      title: 'Without stopping: 不断',
      pattern: '不断 + (地) + verb',
      body: [
        '**不断** describes something that keeps going or keeps happening: **不断**练习.',
        '一直 says that something stays the same. 不断 often suggests a change: 水平**不断**提高.',
      ],
      examples: sentences(`
他 的 汉语 水平 在 不断 提高。 | His level of Chinese keeps rising.`),
      checks: [
        { id: 'h70-3', kind: 'gap', q: '学习语言要 ___ 地练习。', en: 'To learn a language you have to practise constantly.', options: ['不断', '不够', '不同'], why: '不断 is “constantly”.' },
        { id: 'h70-4', kind: 'judge', q: 'Which sentence is correct?', en: 'She keeps building up new words.', options: ['她不断积累新词语。', '她积累不断新词语。', '不断她积累新词语。'], why: '不断 stands before the verb.' },
      ],
    },
    {
      title: 'For example: 例如, 比如, 举例',
      pattern: 'general statement，例如 + examples',
      body: [
        '**例如** is the written twin of 比如. After it come the examples, separated by the small comma 、.',
        '**例子** is the noun. “To give an example” is **举**一个**例子** or simply **举例**.',
      ],
      examples: sentences(`
有些 词语 很 难 翻译， 例如 “热闹”。 | Some words are hard to translate, for example “rènao”.
你 能 举例 解释 一下 吗？ | Can you explain it with an example?`),
      checks: [
        { id: 'h70-5', kind: 'gap', q: '我喜欢吃水果，___ 苹果、西瓜和葡萄。', en: 'I like fruit, for example apples, watermelon and grapes.', options: ['例如', '例子', '如果'], why: '例如 introduces the examples.' },
        { id: 'h70-6', kind: 'gap', q: '老师给我们举了一个 ___ 。', en: 'The teacher gave us an example.', options: ['例子', '例如', '故事书'], why: 'You need the noun: 例子.' },
      ],
    },
  ],
  sentences: sentences(`
这个 语法 点 很 重要。 | This grammar point is important.
我 每 天 学 十 个 新 词语。 | I learn ten new words every day.
很 多 老人 不 会 说 普通话。 | Many old people cannot speak standard Mandarin.
我 只是 一 个 普通 的 学生。 | I am just an ordinary student.
她 的 汉语 说 得 很 流利。 | She speaks Chinese fluently.
我 的 听力 不 太 好， 要 多 练习。 | My listening is not that good, I need more practice.
上课 以前 要 预习 课文。 | You should prepare the text before class.
弟弟 的 功课 还 没 做 完。 | My little brother has not finished his schoolwork yet.
请 把 这个 句子 翻译 成 中文。 | Please translate this sentence into Chinese.
阅读 考试 有 四 十 分钟。 | The reading test takes forty minutes.
他 的 数学 基础 很 好。 | He has a good foundation in maths.
写 汉字 的 时候 我 常常 有 错误。 | I often make mistakes when I write characters.
这 三 个 回答， 哪个 正确？ | Which of these three answers is correct?
他 的 翻译 十分 准确。 | His translation is extremely accurate.
今天 的 重点 是 听力。 | Today's focus is listening.
多 读 书 可以 积累 知识。 | You can build up knowledge by reading a lot.
这个 例子 很 清楚。 | This example is clear.
你 猜 他 是 哪 国 人？ | Guess what country he is from.
老师 解释 了 三 遍， 我 才 明白。 | The teacher explained it three times before I understood.`),
  dialogue: {
    title: 'How did you do it?',
    lines: [
      { who: 'Li Ming', t: '你 的 普通话 真 流利！ 有 什么 好 方法？', en: 'Your Mandarin is so fluent! What is your method?' },
      { who: 'Anna', t: '每 天 积累 几 个 词语， 不断 练习。', en: 'I collect a few words every day and practise all the time.' },
      { who: 'Li Ming', t: '语法 呢？ 我 觉得 英语 的 语法 太 难 了。', en: 'And grammar? I find English grammar too hard.' },
      { who: 'Anna', t: '不要 怕 错误。 我 是 通过 跟 朋友 聊天儿 学 的。', en: 'Do not be afraid of mistakes. I learned it by chatting with friends.' },
      { who: 'Li Ming', t: '遇到 不 认识 的 词 怎么办？', en: 'What do you do when you meet a word you do not know?' },
      { who: 'Anna', t: '先 猜 一 猜， 再 查 词典。', en: 'First guess, then look it up.' },
    ],
    questions: [
      { q: 'How did Anna learn grammar?', options: ['By chatting with friends', 'From a big book', 'In an exam'] },
      { q: 'What does she do with unknown words?', options: ['She guesses first', 'She skips them', 'She asks the teacher'] },
    ],
  },
}
