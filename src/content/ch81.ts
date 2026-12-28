import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch81: Chapter = {
  id: 'c81',
  level: 4,
  title: 'Society and rules',
  zh: '社会和法律',
  goal: 'Talk about rules, responsibility, population and the news.',
  sounds: {
    title: 'zhì and zhí',
    body: [
      '**zhízé** and **zhǐzé** are formal words with a very different message: a duty and an accusation.',
      'Say **zé** with a clean z.',
    ],
    groups: soundGroups(`
职责 zhízé, 指责 zhǐzé
知识 zhīshi, 只是 zhǐshì, 致使 zhìshǐ`),
  },
  words: words(`
社会 | shèhuì | society
法律 | fǎlǜ | law
法 | fǎ | law; method (in compounds)
规定 | guīdìng | rule, regulation; to stipulate
允许 | yǔnxǔ | to allow
严格 | yángé | strict
责任 | zérèn | responsibility
目的 | mùdì | purpose, aim
人数 | rénshù | number of people
人员 | rényuán | staff, personnel
多数 | duōshù | majority, most
少数 | shǎoshù | minority, few
少量 | shǎoliàng | a small amount
调查 | diàochá | to investigate; survey
记者 | jìzhě | journalist
普遍 | pǔbiàn | widespread, general
民族 | mínzú | ethnic group, nation
教育 | jiàoyù | education; to educate
缺 | quē | to lack; to be missing
缺少 | quēshǎo | to lack, to be short of
全部 | quánbù | all, whole
全都 | quándōu | all, without exception
所有 | suǒyǒu | all
一切 | yíqiè | everything, all
不管 | bùguǎn | no matter
无论 | wúlùn | no matter (formal)
不论 | búlùn | no matter (formal)`),
  grammar: [
    {
      title: 'No matter: 不管, 无论, 不论 … 都',
      pattern: '不管 / 无论 / 不论 + question，subject + 都 / 也 + verb',
      body: [
        'What follows is always an **open question**: a question word, A不A, or A还是B.',
        '**不管**天气**怎么样**，我**都**去. Not 不管天气很冷.',
        '不管 is spoken, **无论** and **不论** are more formal.',
      ],
      examples: sentences(`
不管 天气 怎么样， 他 都 去 跑步。 | No matter what the weather is like, he goes running.
无论 是 谁， 都 要 按时 到。 | No matter who it is, everybody has to be on time.
不论 做 什么 工作， 都 要 认真。 | Whatever work you do, you must do it with care.`),
      checks: [
        { id: 'h81-1', kind: 'judge', q: 'Which sentence is correct?', en: 'No matter how busy he is, he calls his mother.', options: ['不管多忙，他都给妈妈打电话。', '不管很忙，他都给妈妈打电话。', '不管多忙，他给妈妈打电话虽然。'], why: 'After 不管 comes a question word such as 多, never 很.' },
        { id: 'h81-2', kind: 'gap', q: '___ 你去不去，我都去。', en: 'Whether you go or not, I am going.', options: ['无论', '尽管', '虽然'], why: 'A不A is a question, so 无论 or 不管.' },
      ],
    },
    {
      title: 'All of it: 所有, 全部, 一切, 全都',
      pattern: '所有 + 的 + noun + 都 · 一切 + 都 · 全都 + verb',
      body: [
        '**所有** always needs a noun: **所有**的人**都**来了.',
        '**一切** can stand alone: **一切**都好. **全部** stands before a noun or before the verb, **全都** only before the verb.',
      ],
      examples: sentences(`
所有 的 学生 都 通过 了 考试。 | All the students passed the exam.
一切 都 会 好 起来 的。 | Everything will be all right.`),
      checks: [
        { id: 'h81-3', kind: 'gap', q: '祝你 ___ 顺心！', en: 'I wish you all the best in everything!', options: ['一切', '所有', '全部的人'], why: '一切 can stand without a noun.' },
        { id: 'h81-4', kind: 'judge', q: 'Which sentence is correct?', en: 'All the shops are closed.', options: ['所有的商店都关门了。', '所有的商店关门了都。', '一切的都商店关门了。'], why: '所有的 + noun + 都 + verb.' },
      ],
    },
    {
      title: 'Allowed or not: 允许 and 规定',
      pattern: '(不)允许 + person + verb · 按规定 …',
      body: [
        '**允许** is “to allow”: 妈妈不**允许**我晚回家. **不允许** is a clear “no”.',
        '**规定** is a rule and also the verb: 法律**规定** … “the law says that …”.',
      ],
      examples: sentences(`
这里 不 允许 停车。 | Parking is not allowed here.
学校 规定， 上课 不 能 用 手机。 | The school rules say that you cannot use phones in class.`),
      checks: [
        { id: 'h81-5', kind: 'gap', q: '图书馆不 ___ 吃东西。', en: 'You are not allowed to eat in the library.', options: ['允许', '规定', '答应过'], why: '允许 is “to allow”.' },
        { id: 'h81-6', kind: 'judge', q: 'Which sentence is correct?', en: 'My parents do not let me go.', options: ['父母不允许我去。', '父母允许不我去。', '我父母不去允许。'], why: '不 + 允许 + person + verb.' },
      ],
    },
  ],
  sentences: sentences(`
社会 需要 每 个 人 的 努力。 | Society needs everybody's effort.
她 在 大学 学习 法律。 | She studies law at university.
交通 法 规定， 喝 酒 以后 不 能 开 车。 | The traffic law says that you cannot drive after drinking.
我们 老师 很 严格。 | Our teacher is strict.
教育 孩子 是 父母 的 责任。 | Educating children is the parents' responsibility.
你 学习 汉语 的 目的 是 什么？ | What is your aim in learning Chinese?
参加 活动 的 人数 超过 了 一 千。 | More than a thousand people took part in the activity.
工作 人员 从 这个 门 进去。 | Staff go in through this door.
多数 人 支持 这个 计划， 少数 人 反对。 | The majority is for the plan, a few are against it.
每 天 喝 少量 的 酒 也 对 身体 不 好。 | Even a small amount of alcohol every day is bad for you.
警察 正在 调查 这 件 事。 | The police are investigating the matter.
记者 问 了 他 很 多 问题。 | The journalist asked him a lot of questions.
用 手机 支付 已经 很 普遍 了。 | Paying by phone is already widespread.
中国 有 五 十 六 个 民族。 | China has fifty-six ethnic groups.
这个 菜 缺 一点儿 盐。 | This dish lacks a little salt.
农村 的 学校 缺少 老师。 | Schools in the countryside are short of teachers.
钱 已经 全部 花 完 了。 | The money is all spent.
同学 们 全都 来 了。 | The classmates have all come.`),
  dialogue: {
    title: 'A survey',
    lines: [
      { who: 'Reporter', t: '您 好， 我 是 记者， 能 打扰 您 几 分钟 吗？', en: 'Hello, I am a journalist, may I disturb you for a few minutes?' },
      { who: 'Li Ming', t: '可以。 你 在 调查 什么？', en: 'Yes. What are you researching?' },
      { who: 'Reporter', t: '学生 上课 用 手机 的 情况。 您 觉得 学校 应该 允许 吗？', en: 'The use of phones in class. Do you think schools should allow it?' },
      { who: 'Li Ming', t: '我 反对。 无论 是 谁， 上课 都 应该 认真 听。', en: 'I am against it. No matter who it is, everybody should listen carefully in class.' },
      { who: 'Reporter', t: '您 的 学校 有 规定 吗？', en: 'Does your school have a rule?' },
      { who: 'Li Ming', t: '有， 而且 很 严格。 不过 少数 学生 还是 会 用。', en: 'Yes, a strict one. But a few students still do it.' },
    ],
    questions: [
      { q: 'What is the survey about?', options: ['Phones in class', 'School food', 'Homework'] },
      { q: 'What does Li Ming think?', options: ['He is against phones in class', 'He is for them', 'He does not care'] },
    ],
  },
}
