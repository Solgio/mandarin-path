import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch22: Chapter = {
  id: 'c22',
  level: 2,
  title: 'Back to school',
  zh: '开学了',
  goal: 'Talk about classes, exams and mistakes, and say what someone asks you to do.',
  sounds: {
    title: 'z and c',
    body: [
      'For both, the tongue touches the back of the teeth, like “ts”. The only difference is the air.',
      '**z** has almost no air: 做 zuò. **c** has a strong puff: 错 cuò.',
      'Hold a strip of paper in front of your mouth. It should move only for **c**.',
    ],
    groups: soundGroups(`
在 zài, 菜 cài
坐 zuò, 错 cuò
租 zū, 粗 cū
子 zǐ, 此 cǐ
赠 zèng, 蹭 cèng`),
  },
  words: words(`
开学 | kāixué | to start (the school term)
高中 | gāozhōng | high school
班 | bān | class (group of students)
教室 | jiàoshì | classroom
教 | jiāo | to teach
笔 | bǐ | pen
本子 | běnzi | notebook
词 | cí | word
题 | tí | exercise, exam question
考 | kǎo | to take (an exam), to test
错 | cuò | wrong
记得 | jìde | to remember
让 | ràng | to let, to ask (someone to do)
地 | de | (turns an adjective into “-ly”)
正 | zhèng | in the middle of (short form)
时 | shí | when (written)
但 | dàn | but
周 | zhōu | week`),
  grammar: [
    {
      title: 'Asking and letting: 让',
      pattern: 'A + 让 + B + verb',
      body: [
        '**让** covers “ask”, “tell” and “let”: 老师让我们写汉字.',
        'For “not let”, put 不 before 让: 妈妈不让我去.',
      ],
      examples: sentences(`
妈妈 不 让 我 喝 咖啡。 | Mum does not let me drink coffee.
老师 让 他 介绍 自己。 | The teacher asks him to introduce himself.`),
      checks: [
        { id: 'rang-1', kind: 'judge', q: 'Which sentence is correct?', en: 'The doctor told me to rest.', options: ['医生让我休息。', '医生我让休息。', '让医生休息我。'], why: 'The person who is asked stands between 让 and the action.' },
        { id: 'rang-2', kind: 'judge', q: 'Which sentence is correct?', en: 'Dad does not let me drive.', options: ['爸爸不让我开车。', '爸爸让不我开车。', '爸爸我不让开车。'], why: '不 goes directly before 让.' },
      ],
    },
    {
      title: 'Doing it wrong: verb + 错',
      pattern: 'verb + 错 + 了',
      body: [
        'You know 吃**完** and 听**懂**, where a second word gives the result. **错** works the same way: 写错了, “wrote it wrong”.',
        '错 can also stand alone: 这个字错了. And 不错 means “not bad”.',
      ],
      examples: sentences(`
对不起， 我 打 错 电话 了。 | Sorry, I dialled the wrong number.
这 个 题 你 做 错 了。 | You got this exercise wrong.`),
      checks: [
        { id: 'cuo-1', kind: 'gap', q: '这个字你写 ___ 了。', en: 'You wrote this character wrong.', options: ['错', '地', '让'], why: 'The result follows the verb.' },
        { id: 'cuo-2', kind: 'judge', q: 'Which sentence is correct?', en: 'I went to the wrong classroom.', options: ['我走错教室了。', '我错走教室了。', '我走教室错了。'], why: '错 comes right after the verb, before the object.' },
      ],
    },
    {
      title: 'How it is done: 地',
      pattern: 'adjective + 地 + verb',
      body: [
        '**地** makes an adverb, like “-ly”: 高兴**地**说, “say happily”.',
        'There are now three words pronounced **de**: 的 before a noun, 得 after a verb, 地 before a verb.',
      ],
      examples: sentences(`
孩子 们 高兴 地 跑 出去 了。 | The children ran out happily.`),
      checks: [
        { id: 'adv-1', kind: 'gap', q: '他高兴 ___ 说：“我有女朋友了！”', en: 'He said happily: “I have a girlfriend!”', options: ['地', '的', '得'], why: 'A verb follows, so the character is 地.' },
        { id: 'adv-2', kind: 'gap', q: '他跑 ___ 很快。', en: 'He runs fast.', options: ['得', '地', '的'], why: 'The description comes after the verb, so 得.' },
      ],
    },
    {
      title: 'Short forms for writing',
      pattern: '时 = 的时候 · 但 = 但是 · 周 = 星期',
      body: [
        'Messages and texts use shorter words. 上课**时** is 上课的时候, and **但** is 但是.',
        '**周** is 星期: 周一 is Monday and 周日 is Sunday.',
        '**上** and **下** point to last and next: 上周, 下周. With 星期 you add 个: 下个星期.',
      ],
      examples: sentences(`
周 三 我 有 课， 但 周 四 没有。 | I have class on Wednesday, but not on Thursday.`),
      checks: [
        { id: 'zhou-1', kind: 'judge', q: 'Which sentence is correct?', en: 'I have an exam next week.', options: ['我下周考试。', '我下个周考试。', '我考试下周。'], why: '周 needs no 个, and time goes before the verb.' },
        { id: 'zhou-2', kind: 'gap', q: '吃饭 ___ 别看电视。', en: 'Do not watch television while eating.', options: ['时', '点', '周'], why: '时 is the short form of 的时候.' },
      ],
    },
  ],
  sentences: sentences(`
我们 九 月 开学。 | We start school in September.
我 妹妹 在 高中 学习。 | My younger sister studies at a high school. | 妹妹 在 高中 学习。 | 我 妹妹 在 高中 读书。
我们 班 有 二 十 个 学生。 | There are twenty students in our class. | 我们 班 有 二 十 名 学生。
教室 里 没有 人。 | There is nobody in the classroom.
她 教 我们 中文。 | She teaches us Chinese. | 她 教 我们 汉语。
这 是 谁 的 笔？ | Whose pen is this?
我 忘 拿 本子 了。 | I forgot to take my notebook. | 我 忘 了 拿 本子。
这 个 词 怎么 读？ | How do you read this word?
对不起， 我 写 错 了。 | Sorry, I wrote it wrong.
我 不 会 做 这 个 题。 | I cannot do this exercise. | 这 个 题 我 不 会 做。
你 记得 他 的 名字 吗？ | Do you remember his name?
老师 让 我们 写 汉字。 | The teacher asks us to write characters.
他 高兴 地 回 家 了。 | He went home happily.
我 下 周 考试。 | I have an exam next week. | 下 周 我 考试。 | 我 下 个 星期 考试。 | 下 个 星期 我 考试。 | 我 下 周 有 考试。
吃 饭 时 别 看 手机。 | Do not look at your phone while eating. | 吃 饭 的 时候 别 看 手机。 | 吃 饭 时 不要 看 手机。 | 吃 饭 的 时候 不要 看 手机。
我 正 等 你 呢。 | I am just waiting for you. | 我 正在 等 你 呢。 | 我 正在 等 你。
你 考 得 怎么样？ | How did your exam go?`),
  dialogue: {
    title: 'After the exam',
    lines: [
      { who: 'Li Ming', t: '安娜， 你 考 得 怎么样？', en: 'Anna, how did your exam go?' },
      { who: 'Anna', t: '不 太 好。 我 写 错 了 三 个 字。', en: 'Not too well. I got three characters wrong.' },
      { who: 'Li Ming', t: '没关系。 题 多 吗？', en: 'Never mind. Were there many questions?' },
      { who: 'Anna', t: '很 多！ 有些 词 我 不 记得 了。', en: 'A lot! There were some words I no longer remembered.' },
      { who: 'Li Ming', t: '下 周 我 教 你， 好 吗？', en: 'Next week I will teach you, all right?' },
      { who: 'Anna', t: '太 好 了！ 老师 让 我们 周 五 再 考 一 次。', en: 'Great! The teacher is having us take it again on Friday.' },
    ],
    questions: [
      { q: 'What went wrong in the exam?', options: ['She got some characters wrong', 'She arrived late', 'She forgot her pen'] },
      { q: 'What happens on Friday?', options: ['There is another exam', 'Li Ming teaches Anna', 'The term starts'] },
    ],
  },
}
