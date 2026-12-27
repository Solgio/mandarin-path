import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch30: Chapter = {
  id: 'c30',
  level: 3,
  title: 'Staying healthy',
  zh: '身体健康',
  goal: 'Describe how you feel, give advice and ask for a day off.',
  sounds: {
    title: 's and sh',
    body: [
      '**s** is a sharp hiss with the tongue behind the teeth.',
      '**sh** is darker, with the tongue curled back.',
      'Say 四是 sì shì slowly and feel the tongue move back.',
    ],
    groups: soundGroups(`
私 sī, 师 shī
赛 sài, 晒 shài
苏 sū, 输 shū
散 sàn, 善 shàn
岁 suì, 税 shuì`),
  },
  words: words(`
感冒 | gǎnmào | to have a cold
发烧 | fāshāo | to have a fever
脚 | jiǎo | foot
腿 | tuǐ | leg
耳朵 | ěrduo | ear
脸 | liǎn | face
嘴 | zuǐ | mouth
牙 | yá | tooth
牙刷 | yáshuā | toothbrush
刷 | shuā | to brush
头发 | tóufa | hair (on the head)
病人 | bìngrén | patient
住院 | zhùyuàn | to be in hospital
出院 | chūyuàn | to leave hospital
健康 | jiànkāng | healthy; health
锻炼 | duànliàn | to work out, to exercise
应该 | yīnggāi | should
该 | gāi | should; to be someone's turn
注意 | zhùyì | to pay attention to
影响 | yǐngxiǎng | to influence; influence
请假 | qǐngjià | to ask for leave`),
  grammar: [
    {
      title: 'Giving advice: 应该',
      pattern: '应该 + verb · 不应该 + verb',
      body: [
        '**应该** is “should, ought to”. 不应该 is “should not”.',
        'The short form **该** sounds spoken and often means “it is time to”: 我**该**走了.',
      ],
      examples: sentences(`
你 应该 多 喝 水。 | You should drink more water.
我 该 睡觉 了。 | It is time for me to sleep.`),
      checks: [
        { id: 'h30-1', kind: 'judge', q: 'Which sentence is correct?', en: 'You should rest.', options: ['你应该休息。', '你休息应该。', '应该你休息吗。'], why: '应该 stands before the verb.' },
        { id: 'h30-2', kind: 'gap', q: '九点了，我 ___ 走了。', en: 'It is nine, I should be going.', options: ['该', '让', '往'], why: '该 … 了 is “it is time to …”.' },
      ],
    },
    {
      title: 'Another “must”: 得 read děi',
      pattern: '得 (děi) + verb',
      body: [
        'You know 得 as the small word after a verb: 跑得快. Read **děi**, the same character is a spoken “have to”: 我**得**走了.',
        'It stands before a verb, never after one. That is how you tell them apart.',
        'For “do not have to”, do not use 不得. Say 不用.',
      ],
      examples: sentences(`
你 感冒 了， 应该 休息。 | You have a cold, you should rest.`),
      checks: [
        { id: 'h30-3', kind: 'judge', q: 'In which sentence is 得 read děi?', en: '得 = have to', options: ['我得去医院。', '他跑得很快。', '你说得很好。'], why: 'Here 得 comes before the verb 去 and means “have to”.' },
        { id: 'h30-4', kind: 'judge', q: 'What does 我得回家了 mean?', en: '我得回家了', options: ['I have to go home.', 'I got home.', 'I go home well.'], why: 'Before a verb, 得 is děi, “have to”.' },
      ],
    },
    {
      title: 'More and less: 多 and 少 before a verb',
      pattern: '多 / 少 + verb',
      body: [
        'To advise someone to do more or less of something, put **多** or **少** **before** the verb: **多**喝水, **少**喝咖啡.',
        'English does the opposite and puts “more” after the verb.',
      ],
      examples: sentences(`
感冒 了 要 多 休息。 | When you have a cold you should rest more.
你 应该 少 喝 咖啡。 | You should drink less coffee.`),
      checks: [
        { id: 'h30-5', kind: 'judge', q: 'Which sentence is correct?', en: 'Exercise more!', options: ['多锻炼！', '锻炼多！', '多了锻炼！'], why: '多 comes before the verb.' },
        { id: 'h30-6', kind: 'gap', q: '你发烧了，要 ___ 喝水。', en: 'You have a fever, you should drink more water.', options: ['多', '很', '真'], why: '多 + verb is “do more of it”.' },
      ],
    },
  ],
  sentences: sentences(`
我 感冒 了， 头 很 疼。 | I have a cold, and my head hurts.
孩子 发烧 了， 要 去 医院。 | The child has a fever and needs to go to hospital.
我 的 脚 和 腿 都 很 疼。 | My feet and legs hurt.
她 的 脸 很 热， 可能 发烧 了。 | Her face is hot, she may have a fever.
请 把 嘴 打开。 | Please open your mouth.
睡觉 前 要 刷 牙。 | Brush your teeth before you sleep.
我 想 买 一 个 新 牙刷。 | I would like to buy a new toothbrush.
她 的 头发 很 长。 | Her hair is long.
爷爷 住院 了， 下 周 出院。 | Grandpa is in hospital, he will leave next week.
医生 正在 看 病人。 | The doctor is seeing a patient.
你 应该 多 锻炼 身体。 | You should exercise more.
睡 得 晚 影响 健康。 | Going to bed late affects your health.
我 今天 不 舒服， 想 请假。 | I do not feel well today, I would like to take the day off.
出门 的 时候 请 注意 天气。 | Please pay attention to the weather when you go out.
我 的 左 耳朵 听 不 见。 | I cannot hear with my left ear.`),
  dialogue: {
    title: 'Calling in sick',
    lines: [
      { who: 'Anna', t: '喂， 经理， 我 今天 想 请假。', en: 'Hello, I would like to take the day off today.' },
      { who: 'Manager', t: '怎么 了？ 不 舒服 吗？', en: 'What is the matter? Are you not well?' },
      { who: 'Anna', t: '我 感冒 了， 昨天 晚上 发烧。', en: 'I have a cold, and I had a fever last night.' },
      { who: 'Manager', t: '你 应该 去 看 医生， 多 喝 水， 多 休息。', en: 'You should see a doctor, drink a lot of water and rest a lot.' },
      { who: 'Anna', t: '好 的。 今天 的 会议 怎么办？', en: 'All right. What about today’s meeting?' },
      { who: 'Manager', t: '没关系， 身体 更 重要。', en: 'It does not matter, your health is more important.' },
    ],
    questions: [
      { q: 'Why does Anna call?', options: ['She wants a day off', 'She is late', 'She wants to change the meeting'] },
      { q: 'What does the manager find more important?', options: ['Her health', 'The meeting', 'The email'] },
    ],
  },
}
