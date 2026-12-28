import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch71: Chapter = {
  id: 'c71',
  level: 4,
  title: 'Big exams',
  zh: '高考',
  goal: 'Talk about exams, marks, success and encouragement.',
  sounds: {
    title: 'When the tone turns proud',
    body: [
      '**déyì** “pleased with oneself” and **déyǐ** “to be able to” differ only at the end.',
      'Keep the third tone low; do not let it sound like a fourth.',
    ],
    groups: soundGroups(`
得意 déyì, 得以 déyǐ
即使 jíshǐ, 及时 jíshí, 计时 jìshí`),
  },
  words: words(`
高考 | gāokǎo | university entrance exam
报考 | bàokǎo | to enter for an exam
考生 | kǎoshēng | exam candidate
笔试 | bǐshì | written exam
试题 | shìtí | exam question
答案 | dá’àn | answer, solution
分数 | fēnshù | mark, score
期末 | qīmò | end of term
期中 | qīzhōng | mid-term
期 | qī | period, stage; issue
合格 | hégé | to pass, to be up to standard
成功 | chénggōng | to succeed; success
失败 | shībài | to fail; failure
仔细 | zǐxì | careful, thorough
填写 | tiánxiě | to fill in
数字 | shùzì | number, figure
得意 | déyì | pleased with oneself
失望 | shīwàng | disappointed
信心 | xìnxīn | confidence, faith
鼓励 | gǔlì | to encourage; encouragement
即使 | jíshǐ | even if
难道 | nándào | (in questions) can it be that …?
优秀 | yōuxiù | outstanding, excellent
表扬 | biǎoyáng | to praise
批评 | pīpíng | to criticise, to tell off`),
  grammar: [
    {
      title: 'Even if: 即使 … 也',
      pattern: '即使 + condition，subject + 也 + verb',
      body: [
        '**即使** imagines a case and says that the result stays the same: **即使**下雨，我**也**去.',
        '虽然 is about facts, 即使 about something that may or may not happen.',
      ],
      examples: sentences(`
即使 失败 了， 也 不要 难过。 | Even if you fail, do not be sad.
即使 你 不 帮 我， 我 也 能 做 完。 | Even if you do not help me, I can finish it.`),
      checks: [
        { id: 'h71-1', kind: 'gap', q: '___ 很忙，他每天也去跑步。', en: 'However busy he may be, he goes running every day.', options: ['即使', '因为', '如果'], why: '即使 … 也 is “even if”.' },
        { id: 'h71-2', kind: 'judge', q: 'Which sentence is correct?', en: 'Even if it rains tomorrow I will go.', options: ['即使明天下雨，我也去。', '即使明天下雨，也我去。', '我也去，明天即使下雨都。'], why: '也 comes after the subject.' },
      ],
    },
    {
      title: 'Surely not?: 难道',
      pattern: '难道 + statement + 吗？',
      body: [
        '**难道** turns a statement into a question that expects “no”: **难道**你不知道吗？ “Surely you know?”',
        'It can stand before or after the subject and usually ends with 吗.',
      ],
      examples: sentences(`
难道 你 忘 了 今天 有 考试 吗？ | Have you really forgotten that there is an exam today?
这么 简单 的 题， 你 难道 不 会 吗？ | Surely you can do such an easy question?`),
      checks: [
        { id: 'h71-3', kind: 'judge', q: '难道你不认识我了吗？ What does the speaker think?', en: '难道你不认识我了吗？', options: ['You should know me', 'I do not know you', 'You must not know me'], why: 'The speaker expects you to know them.' },
        { id: 'h71-4', kind: 'gap', q: '他每天都学习，___ 这次考试还会失败吗？', en: 'He studies every day, he will hardly fail this exam, will he?', options: ['难道', '即使', '难过'], why: '难道 … 吗 asks what you do not believe.' },
      ],
    },
    {
      title: 'Good at exams, bad at exams',
      pattern: '考得好 / 考得不好 · 合格 / 不合格 · 及时 is something else',
      body: [
        'After an exam people ask 考得怎么样？ The mark is **分数**, one point is **分**: 九十**分**.',
        '**成功** and **失败** can be verbs or nouns: 他**成功**了, **失败**是**成功**之母, “failure is the mother of success”.',
      ],
      examples: sentences(`
我 考 了 九 十 五 分。 | I got ninety-five points.
六 十 分 以上 就 合格 了。 | Sixty points or more is a pass.`),
      checks: [
        { id: 'h71-5', kind: 'judge', q: '他没考好。 What happened?', en: '他没考好。', options: ['The exam went badly', 'He did not take the exam', 'He is going to take the exam'], why: '考 + 好 is the result, 没 denies it.' },
        { id: 'h71-6', kind: 'gap', q: '五十九分不 ___ 。', en: 'Fifty-nine points is not a pass.', options: ['合格', '合适', '成功了'], why: '合格 is “to reach the standard”.' },
      ],
    },
  ],
  sentences: sentences(`
每 年 六 月 有 高考。 | The university entrance exam is held every June.
他 想 报考 北京 的 大学。 | He wants to enter for a university in Beijing.
考生 请 带 身份证 和 铅笔。 | Candidates, please bring your ID card and a pencil.
笔试 以后 还 有 口语 考试。 | After the written exam there is an oral exam.
这 次 的 试题 不 太 难。 | The questions were not too hard this time.
请 答 第 三 题。 | Please answer question three.
你 知道 正确 的 答案 吗？ | Do you know the correct answer?
你 的 分数 比 我 高。 | Your mark is higher than mine.
期中 考试 在 十 一 月， 期末 考试 在 一 月。 | The mid-term exam is in November, the final exam in January.
这个 学 期 我 学 到 了 很 多。 | I have learned a lot this term.
祝 你 成功！ | I wish you success!
交 作业 以前 要 仔细 检查。 | Check your homework carefully before you hand it in.
请 在 这里 填写 姓名 和 国籍。 | Please fill in your name and nationality here.
请 把 这些 数字 加 起来。 | Please add up these numbers.
他 考 了 第 一， 很 得意。 | He came first and is pleased with himself.
分数 太 低， 我 有点儿 失望。 | My mark is too low, I am a bit disappointed.
我 对 你 有 信心。 | I have faith in you.
老师 总是 鼓励 我们 多 说 汉语。 | The teacher always encourages us to speak more Chinese.
她 是 班 里 最 优秀 的 学生。 | She is the best student in the class.
老师 表扬 了 我， 批评 了 弟弟。 | The teacher praised me and told my brother off.`),
  dialogue: {
    title: 'The marks are out',
    lines: [
      { who: 'Mum', t: '期末 考试 的 分数 出来 了 吗？', en: 'Are the final exam marks out?' },
      { who: 'Li Ming', t: '出来 了…… 数学 只有 五 十 八 分。', en: 'They are… Only fifty-eight in maths.' },
      { who: 'Mum', t: '啊？ 不 合格？ 难道 你 没 复习 吗？', en: 'What? Not a pass? Did you not revise?' },
      { who: 'Li Ming', t: '复习 了。 是 我 太 粗心， 看 错 了 一 个 数字。', en: 'I did. I was careless and misread a number.' },
      { who: 'Mum', t: '下 次 要 仔细 一点儿。', en: 'Be more careful next time.' },
      { who: 'Li Ming', t: '您 不 批评 我？', en: 'You are not telling me off?' },
      { who: 'Mum', t: '即使 失败 了 一 次， 也 没关系。 我 对 你 有 信心！', en: 'Even if you fail once, it does not matter. I have faith in you!' },
    ],
    questions: [
      { q: 'Why was the mark low?', options: ['He misread a number', 'He did not revise', 'He was ill'] },
      { q: 'How does his mother react?', options: ['She encourages him', 'She is angry', 'She laughs'] },
    ],
  },
}
