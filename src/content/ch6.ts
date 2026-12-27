import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch6: Chapter = {
  id: 'c6',
  level: 1,
  title: 'Where are you going?',
  zh: '去哪儿',
  goal: 'Say where you are, where you are going and how you get there.',
  sounds: {
    title: 'Endings -n and -ng',
    body: [
      'For **-n**, the tip of the tongue touches the ridge behind your upper teeth, as in “sin”.',
      'For **-ng**, the back of the tongue rises and the tip stays down, as in “sing”. Do not pronounce a separate “g”.',
      'The vowel shifts as well: the **a** in fàn is further forward, and in fàng it is deeper.',
    ],
    groups: soundGroups(`
饭 fàn, 放 fàng
山 shān, 商 shāng
心 xīn, 星 xīng
看 kàn, 抗 kàng
金 jīn, 京 jīng`),
  },
  words: words(`
在 | zài | to be at; at, in
去 | qù | to go
来 | lái | to come
回 | huí | to go back, to return
哪儿 | nǎr | where
这儿 | zhèr | here
那儿 | nàr | there
学校 | xuéxiào | school
医院 | yīyuàn | hospital
商店 | shāngdiàn | shop
公司 | gōngsī | company, office
里 | lǐ | in, inside (after the noun)
工作 | gōngzuò | to work; job
学习 | xuéxí | to study
看 | kàn | to look at, to watch, to read
书 | shū | book
电影 | diànyǐng | film
坐 | zuò | to sit; to travel by
出租车 | chūzūchē | taxi
飞机 | fēijī | plane
怎么 | zěnme | how`),
  grammar: [
    {
      title: 'Being somewhere: 在',
      pattern: 'subject + 在 + place',
      body: [
        '**在** means “to be at”. Do not add 是: 我在家, “I am at home”.',
        'For “in” something, put **里** after the noun: 在学校里, “in the school”.',
        '**哪儿** asks where, **这儿** is here and **那儿** is there.',
      ],
      examples: sentences(`
你 在 哪儿？ | Where are you?
狗 在 家 里。 | The dog is in the house.`),
      checks: [
        { id: 'zai-1', kind: 'judge', q: 'Which sentence is correct?', en: 'I am at home.', options: ['我在家。', '我是在家里人。', '我是家。'], why: '在 already means “to be at”, so 是 is not needed.' },
        { id: 'zai-2', kind: 'judge', q: 'Which sentence is correct?', en: 'The book is in the shop.', options: ['书在商店里。', '书在里商店。', '书里在商店。'], why: '里 follows the noun: 商店里.' },
      ],
    },
    {
      title: 'Doing something somewhere',
      pattern: 'subject + 在 + place + verb',
      body: [
        'The place goes **before** the verb, the opposite of English: 我在医院工作, “I work at a hospital”.',
        'Together with chapter 4, this gives the basic word order: **who, when, where, what**. 我今天在家学习.',
      ],
      examples: sentences(`
她 在 医院 工作。 | She works at a hospital.
我 今天 在 家 学习。 | I am studying at home today.`),
      checks: [
        { id: 'place-1', kind: 'judge', q: 'Which sentence is correct?', en: 'He studies at school.', options: ['他在学校学习。', '他学习在学校。', '在学校学习他。'], why: 'The place, introduced by 在, comes before the verb.' },
        { id: 'place-2', kind: 'judge', q: 'Which sentence is correct?', en: 'I am reading at home tomorrow.', options: ['我明天在家看书。', '我在家看书明天。', '我看书明天在家。'], why: 'Who, when, where, what.' },
        { id: 'place-3', kind: 'gap', q: '我妈妈 ___ 公司工作。', en: 'My mother works at a company.', options: ['在', '去', '是'], why: '在 + place tells you where the action happens.' },
      ],
    },
    {
      title: 'Going to do something, and how',
      pattern: 'subject + (坐 + transport) + 去 + place + (verb)',
      body: [
        '**去** is followed directly by the place, with no word for “to”: 我去学校.',
        'Add a verb phrase to give the purpose: 我去商店买水, “I’m going to the shop to buy water”.',
        'The means of transport comes first, with **坐**: 他坐飞机去中国.',
        'Ask how with **怎么** before the verb: 你怎么去？',
      ],
      examples: sentences(`
我 去 商店 买 苹果。 | I am going to the shop to buy apples.
你 怎么 去 学校？ | How do you get to school?`),
      checks: [
        { id: 'qu-1', kind: 'judge', q: 'Which sentence is correct?', en: 'She goes to China by plane.', options: ['她坐飞机去中国。', '她去中国坐飞机。', '她飞机去坐中国。'], why: 'The means of transport comes before 去. The second option would mean going to China in order to take a plane.' },
        { id: 'qu-2', kind: 'gap', q: '你 ___ 去医院？', en: 'How are you getting to the hospital?', options: ['怎么', '什么', '哪儿'], why: '怎么 before a verb asks how something is done.' },
      ],
    },
  ],
  sentences: sentences(`
你 在 哪儿？ | Where are you?
我 在 家。 | I am at home. | 我 在 家 里。
老师 不 在 学校。 | The teacher is not at school.
你 去 哪儿？ | Where are you going?
我 去 商店 买 水。 | I am going to the shop to buy water.
她 在 医院 工作。 | She works at a hospital.
我 在 学校 学习 汉语。 | I study Chinese at school.
你 怎么 去 公司？ | How do you get to the office?
我 坐 出租车 去。 | I go by taxi.
他 坐 飞机 去 中国。 | He is going to China by plane.
狗 在 家 里。 | The dog is in the house. | 狗 在 家。
你 明天 来 吗？ | Are you coming tomorrow? | 明天 你 来 吗？
我 十 点 回 家。 | I go home at ten o'clock.
我 想 去 看 电影。 | I would like to go and watch a film.
他 在 家 看 书。 | He is reading at home. | 他 在 家 里 看 书。`),
  dialogue: {
    title: 'On the phone',
    lines: [
      { who: 'Li Ming', t: '你 现在 在 哪儿？', en: 'Where are you now?' },
      { who: 'Anna', t: '我 在 公司。', en: 'I am at the office.' },
      { who: 'Li Ming', t: '你 几 点 回 家？', en: 'What time are you going home?' },
      { who: 'Anna', t: '六 点。 你 呢？', en: 'At six. And you?' },
      { who: 'Li Ming', t: '我 在 家 看 书。 你 想 去 看 电影 吗？', en: 'I am reading at home. Would you like to go and watch a film?' },
      { who: 'Anna', t: '好！ 我 坐 出租车 去。', en: 'Yes! I will go by taxi.' },
    ],
    questions: [
      { q: 'Where is Li Ming?', options: ['At home', 'At the office', 'In a taxi'] },
      { q: 'What do they decide to do?', options: ['Watch a film', 'Read a book', 'Go to a shop'] },
    ],
  },
}
