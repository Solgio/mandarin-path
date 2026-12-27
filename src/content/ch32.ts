import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch32: Chapter = {
  id: 'c32',
  level: 3,
  title: 'How to study',
  zh: '学习方法',
  goal: 'Talk about homework, practice and what you find hard.',
  sounds: {
    title: 'in and ing',
    body: [
      '**in** ends with the tongue tip behind the teeth.',
      '**ing** ends at the back of the mouth, a little longer and through the nose.',
      '音 yīn is short and light, 英 yīng rings on.',
    ],
    groups: soundGroups(`
音 yīn, 英 yīng
新 xīn, 兴 xīng
进 jìn, 静 jìng
民 mín, 明 míng
亲 qīn, 轻 qīng`),
  },
  words: words(`
方法 | fāngfǎ | method
练习 | liànxí | to practise; exercise
练 | liàn | to practise, to train
复习 | fùxí | to revise
作业 | zuòyè | homework
课文 | kèwén | lesson text
课本 | kèběn | textbook
句子 | jùzi | sentence
句 | jù | (measure word for sentences)
词典 | cídiǎn | dictionary (of words)
字典 | zìdiǎn | dictionary (of characters)
笔记 | bǐjì | notes
笔记本 | bǐjìběn | notebook; laptop
铅笔 | qiānbǐ | pencil
难 | nán | difficult
容易 | róngyì | easy
简单 | jiǎndān | simple
清楚 | qīngchu | clear
明白 | míngbai | to understand, to see
回答 | huídá | to answer
遍 | biàn | time through (from start to end)
段 | duàn | paragraph, stretch (measure word)
查 | chá | to look up`),
  grammar: [
    {
      title: 'Results you can hear and see',
      pattern: 'verb + 清楚 / 明白 / 懂 / 会',
      body: [
        'A second word after the verb gives the result: 看**清楚** “see clearly”, 听**明白** “listen and understand”, 学**会** “learn, so that you can”.',
        'Not achieved: 没 + verb + result, 我**没**听明白.',
        'Not possible: 不 goes in the middle, 听**不**清楚.',
      ],
      examples: sentences(`
我 听 明白 了。 | I have understood (what I heard).
对不起， 我 没 听 清楚。 | Sorry, I did not hear clearly.`),
      checks: [
        { id: 'x32-1', kind: 'gap', q: '老师说得太快，我没听 ___ 。', en: 'The teacher spoke too fast, I did not understand.', options: ['明白', '容易', '简单'], why: '听明白 is “listen and understand”.' },
        { id: 'x32-2', kind: 'judge', q: 'Which sentence is correct?', en: 'I cannot see clearly.', options: ['我看不清楚。', '我不看清楚。', '我看清楚不。'], why: '“Cannot” puts 不 between the verb and its result.' },
      ],
    },
    {
      title: 'How many times: 遍 and 次',
      pattern: 'verb + number + 遍 / 次',
      body: [
        '**遍** is one time through, from beginning to end: 看一**遍** a text. **次** only counts how often.',
        'The count stands after the verb and before the object: 读三**遍**课文.',
      ],
      examples: sentences(`
请 再 说 一 遍。 | Please say it once more.
我 把 课文 读 了 三 遍。 | I have read the text aloud three times.`),
      checks: [
        { id: 'x32-3', kind: 'gap', q: '这个电影很长，我看了两 ___ 。', en: 'This film is long, I have watched it twice (to the end).', options: ['遍', '句', '段'], why: '遍 is for doing the whole thing. 句 and 段 count sentences and paragraphs.' },
        { id: 'x32-4', kind: 'judge', q: 'Which sentence is correct?', en: 'I have read the text twice.', options: ['我看了两遍课文。', '我两遍看了课文。', '我看课文了两遍了吗。'], why: 'The number and 遍 come right after the verb.' },
      ],
    },
    {
      title: 'Easy to say, hard to write: 容易 and 难',
      pattern: '难 / 容易 + verb',
      body: [
        '**难** and **容易** can stand directly before a verb: 汉字很**难**写, “characters are hard to write”.',
        'This works like 好吃 and 好看, which you already know.',
      ],
      examples: sentences(`
汉字 难 写， 但是 不 难 读。 | Characters are hard to write, but not hard to read.
这 个 问题 很 容易 回答。 | This question is easy to answer.`),
      checks: [
        { id: 'x32-5', kind: 'judge', q: 'What does 这个字很难写 mean?', en: '这个字很难写', options: ['This character is hard to write.', 'This character is badly written.', 'This character is not used.'], why: '难 + verb is “hard to …”.' },
        { id: 'x32-6', kind: 'judge', q: 'Which sentence is correct?', en: 'This dictionary is easy to use. (Looking up is easy.)', options: ['这本词典很容易查。', '这本词典查很容易吗。', '这本词典容易很查。'], why: '容易 comes before the verb.' },
      ],
    },
  ],
  sentences: sentences(`
你 有 什么 好 方法？ | Do you have a good method?
我 每 天 练习 写 汉字。 | I practise writing characters every day.
作业 做 完 了 吗？ | Have you finished your homework?
考试 前 要 复习。 | You need to revise before the exam.
今天 的 课文 比较 难。 | Today's text is fairly difficult.
请 打开 课本。 | Please open your textbooks.
这 个 句子 很 简单。 | This sentence is simple.
你 可以 查 词典。 | You can look it up in the dictionary.
我 在 字典 里 查 不 到 这 个 字。 | I cannot find this character in the dictionary.
他 把 笔记 写 在 笔记本 上。 | He writes his notes in the notebook.
我 的 铅笔 在 哪儿？ | Where is my pencil?
老师 的 问题 我 不 会 回答。 | I cannot answer the teacher's question.
我们 把 这 一 段 再 练 一 遍 吧。 | Let's practise this paragraph once more.
她 说 了 两 句 汉语。 | She said two sentences in Chinese.
我 明白 你 的 意思。 | I see what you mean.
他 写 得 很 清楚。 | He writes clearly.`),
  dialogue: {
    title: 'The secret',
    lines: [
      { who: 'Anna', t: '今天 的 作业 太 难 了。', en: 'Today’s homework is too difficult.' },
      { who: 'Li Ming', t: '哪 个 句子 不 明白？', en: 'Which sentence do you not understand?' },
      { who: 'Anna', t: '这 一 段。 有 五 个 词 我 不 认识。', en: 'This paragraph. There are five words I do not know.' },
      { who: 'Li Ming', t: '先 把 课文 读 三 遍， 然后 再 查 词典。', en: 'First read the text three times, then look things up in the dictionary.' },
      { who: 'Anna', t: '这 个 方法 好 吗？', en: 'Is that a good method?' },
      { who: 'Li Ming', t: '很 好， 也 很 简单。 我 每 天 这样 练习。', en: 'Very good, and simple too. I practise like this every day.' },
    ],
    questions: [
      { q: 'What does Anna find difficult?', options: ['The homework', 'Writing characters', 'Listening'] },
      { q: 'What should she do first?', options: ['Read the text three times', 'Use the dictionary', 'Ask the teacher'] },
    ],
  },
}
