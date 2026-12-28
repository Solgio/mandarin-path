import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch69: Chapter = {
  id: 'c69',
  level: 4,
  title: 'University life',
  zh: '大学生活',
  goal: 'Apply to a university, talk about courses, degrees and plans.',
  sounds: {
    title: 'yuàn, yuán, yuǎn',
    body: [
      'In the first row only the tones change. **xuéyuàn** is the place, **xuéyuán** the person who studies there.',
      'ü is hidden in all of them: say “i” and round your lips.',
    ],
    groups: soundGroups(`
学院 xuéyuàn, 学员 xuéyuán, 血缘 xuèyuán
教师 jiàoshī, 教室 jiàoshì
导师 dǎoshī, 倒是 dàoshi`),
  },
  words: words(`
入学 | rùxué | to start school, to enrol
学院 | xuéyuàn | college, institute
院长 | yuànzhǎng | dean, head of an institute
教授 | jiàoshòu | professor
教师 | jiàoshī | teacher (formal)
师生 | shīshēng | teachers and students
家长 | jiāzhǎng | parent, guardian
本科 | běnkē | undergraduate course
专业 | zhuānyè | subject, major; professional
硕士 | shuòshì | master’s degree
博士 | bóshì | doctor (PhD)
研究生 | yánjiūshēng | postgraduate student
研究 | yánjiū | to research; research
毕业 | bìyè | to graduate
毕业生 | bìyèshēng | graduate
奖学金 | jiǎngxuéjīn | scholarship
学费 | xuéfèi | tuition fees
课程 | kèchéng | course
课堂 | kètáng | classroom, class
寒假 | hánjià | winter holidays
自学 | zìxué | to teach oneself
自习 | zìxí | to study on one’s own
报名 | bàomíng | to sign up
申请 | shēnqǐng | to apply (for); application
作为 | zuòwéi | as, in the role of
点名 | diǎnmíng | to call the roll
答 | dá | to answer`),
  grammar: [
    {
      title: 'Graduating from: 从 … 毕业',
      pattern: '从 + school + 毕业 · 毕业于 + school',
      body: [
        '毕业 takes **no object**: not 毕业大学. Say **大学毕业** or **从**北京大学**毕业**.',
        'The time since then: 毕业**三年了**.',
      ],
      examples: sentences(`
他 是 从 这个 大学 毕业 的。 | He graduated from this university.
我 姐姐 大学 毕业 两 年 了。 | My sister graduated from university two years ago.`),
      checks: [
        { id: 'h69-1', kind: 'judge', q: 'Which sentence is correct?', en: 'She graduated from this university last year.', options: ['她去年从这个大学毕业了。', '她去年毕业了这个大学。', '她去年毕业从这个大学。'], why: '从 + school comes before 毕业.' },
        { id: 'h69-2', kind: 'gap', q: '我是 ___ 数学学院毕业的。', en: 'I graduated from the maths department.', options: ['从', '对', '向'], why: '从 … 毕业.' },
      ],
    },
    {
      title: 'As a …: 作为',
      pattern: '作为 + role，subject + 应该 …',
      body: [
        '**作为** opens a sentence with someone\'s role: **作为**老师，我应该帮助学生.',
        'The role and the subject must be the same person.',
      ],
      examples: sentences(`
作为 学生， 你 应该 按时 上课。 | As a student you should come to class on time.`),
      checks: [
        { id: 'h69-3', kind: 'gap', q: '___ 家长，我很关心孩子的学习。', en: 'As a parent I care about my child\'s studies.', options: ['作为', '认为', '因为'], why: '作为 names the role.' },
        { id: 'h69-4', kind: 'judge', q: 'Which sentence is correct?', en: 'As a doctor I have to remind you.', options: ['作为大夫，我要提醒你。', '我作为要大夫提醒你。', '认为大夫，我要提醒你。'], why: '作为 + role comes first.' },
      ],
    },
    {
      title: 'Applying and signing up: 申请 and 报名',
      pattern: '申请 + thing · 报名 + 参加 + activity',
      body: [
        '**申请** takes an object: **申请**奖学金, **申请**签证.',
        '**报名** already contains its object. Add 参加: **报名参加**比赛.',
      ],
      examples: sentences(`
我 想 申请 奖学金。 | I want to apply for a scholarship.
她 报名 参加 了 汉语 课程。 | She signed up for a Chinese course.`),
      checks: [
        { id: 'h69-5', kind: 'judge', q: 'Which sentence is correct?', en: 'I signed up for the competition.', options: ['我报名参加比赛了。', '我报名比赛了参加。', '我申请名比赛了。'], why: '报名 + 参加 + activity.' },
        { id: 'h69-6', kind: 'gap', q: '他在 ___ 去英国的签证。', en: 'He is applying for a visa for Britain.', options: ['申请', '报名', '点名'], why: 'Visas are 申请.' },
      ],
    },
  ],
  sentences: sentences(`
新 学生 九 月 入学。 | The new students start in September.
这个 学院 有 三 千 个 学生。 | This college has three thousand students.
院长 是 一 位 有名 的 教授。 | The dean is a famous professor.
今天 下午 老师 要 见 家长。 | This afternoon the teacher is meeting the parents.
她 的 父母 都 是 教师。 | Her parents are both teachers.
师生 一起 参加 了 活动。 | Teachers and students took part in the activity together.
你 的 专业 是 什么？ | What is your subject?
我 本科 学 的 是 历史。 | I did history as an undergraduate.
他 硕士 毕业 以后 还 想 读 博士。 | After his master's he wants to do a doctorate.
我 姐姐 是 研究生， 她 研究 海洋 动物。 | My sister is a postgraduate, she researches sea animals.
毕业生 们 在 操场 上 拍照。 | The graduates are taking photos on the sports ground.
这个 大学 的 学费 很 高。 | The tuition fees of this university are high.
这个 学期 的 课程 很 难。 | This term's courses are hard.
课堂 上 不 能 用 手机。 | You cannot use your phone in class.
寒假 你 打算 去 哪儿？ | Where do you plan to go in the winter holidays?
他 的 汉语 是 自学 的。 | He taught himself Chinese.
晚上 我 去 教室 自习。 | In the evening I go to the classroom to study.
老师 上课 的 时候 先 点名。 | The teacher calls the roll at the start of class.
老师 问， 学生 答。 | The teacher asks, the students answer.`),
  dialogue: {
    title: 'After graduation',
    lines: [
      { who: 'Professor', t: '安娜， 你 明年 毕业， 有 什么 打算？', en: 'Anna, you graduate next year, what are your plans?' },
      { who: 'Anna', t: '教授， 我 想 读 研究生。', en: 'Professor, I would like to do a postgraduate degree.' },
      { who: 'Professor', t: '很 好！ 还 是 学 历史 专业 吗？', en: 'Very good! Still in history?' },
      { who: 'Anna', t: '对。 不过 学费 太 贵 了， 我 想 申请 奖学金。', en: 'Yes. But the fees are too high, I want to apply for a scholarship.' },
      { who: 'Professor', t: '月 底 以前 要 报名， 千万 别 忘 了。', en: 'You have to sign up by the end of the month, be sure not to forget.' },
      { who: 'Anna', t: '谢谢 教授 提醒 我！', en: 'Thank you for reminding me, professor!' },
    ],
    questions: [
      { q: 'What does Anna want to do?', options: ['A postgraduate degree', 'Find a job', 'Go home'] },
      { q: 'What does she need?', options: ['A scholarship', 'A new subject', 'A visa'] },
    ],
  },
}
