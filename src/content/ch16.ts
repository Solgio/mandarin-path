import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch16: Chapter = {
  id: 'c16',
  level: 1,
  title: 'My room',
  zh: '我的房间',
  goal: 'Say what is where at home, look for things and make a phone call.',
  sounds: {
    title: 'ai and ei',
    body: [
      '**ai** is open, like “eye”: 买 mǎi.',
      '**ei** is narrower, like “ay” in “day”: 杯 bēi.',
      '买 (buy) and 美 (beautiful) differ only in this vowel.',
    ],
    groups: soundGroups(`
来 lái, 雷 léi
买 mǎi, 美 měi
卖 mài, 妹 mèi
排 pái, 陪 péi
耐 nài, 内 nèi`),
  },
  words: words(`
房间 | fángjiān | room
桌子 | zhuōzi | table
椅子 | yǐzi | chair
电脑 | diànnǎo | computer
电视 | diànshì | television
手机 | shǒujī | mobile phone
电话 | diànhuà | telephone, phone call
打电话 | dǎdiànhuà | to make a phone call
喂 | wéi | hello (on the phone)
杯子 | bēizi | cup, glass
东西 | dōngxi | thing
上 | shàng | on, above; to go up
下 | xià | under, below; to go down
前 | qián | front, before
后 | hòu | back, after
外 | wài | outer, foreign
边 | biān | side
外边 | wàibian | outside
些 | xiē | (measure word for several)
这个 | zhège | this one
那个 | nàge | that one
哪个 | nǎge | which one
这些 | zhèxiē | these
那些 | nàxiē | those
哪些 | nǎxiē | which ones
找 | zhǎo | to look for`),
  grammar: [
    {
      title: 'On, under, in front, behind',
      pattern: 'noun + 上 / 下 / 里 / 前边 / 后边',
      body: [
        'Position words follow the noun: 桌子**上**, “on the table”; 椅子**下**边, “under the chair”.',
        'You can add **边** (side): 前边, 后边, 外边. After a noun, 上 and 里 usually stand alone.',
      ],
      examples: sentences(`
手机 在 桌子 上。 | The phone is on the table.
狗 在 外边。 | The dog is outside.`),
      checks: [
        { id: 'shang-1', kind: 'judge', q: 'Which sentence is correct?', en: 'The cup is on the table.', options: ['杯子在桌子上。', '杯子在上桌子。', '杯子上在桌子。'], why: '上 follows the noun it belongs to.' },
        { id: 'shang-2', kind: 'gap', q: '猫在椅子 ___ 边。', en: 'The cat is under the chair.', options: ['下', '些', '哪'], why: '下边 means “underneath”.' },
      ],
    },
    {
      title: 'There is something somewhere',
      pattern: 'place + 有 + thing',
      body: [
        'To say what can be found in a place, start with the **place**: 桌子上**有**一本书, “there is a book on the table”.',
        'To say where a known thing is, start with the **thing** and use 在: 书**在**桌子上.',
      ],
      examples: sentences(`
房间 里 有 一 个 电视。 | There is a television in the room.`),
      checks: [
        { id: 'exist-1', kind: 'judge', q: 'Which sentence is correct?', en: 'There is a computer on the table.', options: ['桌子上有一个电脑。', '桌子上在一个电脑。', '一个电脑有桌子上。'], why: 'Place first, then 有, then the new thing.' },
        { id: 'exist-2', kind: 'gap', q: '我的手机 ___ 房间里。', en: 'My phone is in the room.', options: ['在', '有', '是'], why: 'The phone is known and you say where it is, so use 在.' },
      ],
    },
    {
      title: 'These and those: 些',
      pattern: '这 / 那 / 哪 + 些 + noun',
      body: [
        '**些** replaces the measure word for several things: 这些书, “these books”.',
        'So there is no 个 or 本 after it, and no number.',
        'For a single thing you can use **这个**, **那个** and **哪个** alone: 这个是我的, “this one is mine”.',
      ],
      examples: sentences(`
那些 椅子 很 贵。 | Those chairs are expensive.`),
      checks: [
        { id: 'xie-1', kind: 'judge', q: 'Which sentence is correct?', en: 'These books are mine.', options: ['这些书是我的。', '这些本书是我的。', '这书些是我的。'], why: '些 takes the place of the measure word.' },
        { id: 'xie-2', kind: 'gap', q: '___ 东西是你的？', en: 'Which things are yours?', options: ['哪些', '喂', '外边'], why: '哪些 asks “which ones?”' },
        { id: 'xie-3', kind: 'gap', q: '我不要这个，我要 ___ 。', en: 'I don’t want this one, I want that one.', options: ['那个', '哪个', '那些书'], why: '那个 points to one thing further away. 哪个 is a question.' },
      ],
    },
  ],
  sentences: sentences(`
桌子 上 有 一 本 书。 | There is a book on the table. | 桌子 上 有 本 书。
我 的 房间 里 有 电脑。 | There is a computer in my room. | 我 房间 里 有 电脑。
手机 在 桌子 上。 | The phone is on the table.
猫 在 椅子 下 边。 | The cat is under the chair. | 猫 在 椅子 下。
狗 在 外边。 | The dog is outside.
学校 前 边 有 一 个 商店。 | There is a shop in front of the school. | 学校 前 边 有 商店。
你 找 什么？ | What are you looking for?
我 找 我 的 手机。 | I am looking for my phone. | 我 找 手机。
这些 东西 是 谁 的？ | Whose things are these?
那些 书 都 是 我 的。 | Those books are all mine.
哪些 杯子 是 你 的？ | Which cups are yours?
哪个 房间 是 你 的？ | Which room is yours? | 你 的 房间 是 哪个？
这个 是 我 的， 那个 是 他 的。 | This one is mine, that one is his.
你 的 电话 是 多少？ | What is your phone number? | 你 电话 是 多少？
他们 在 家 看 电视。 | They are watching television at home. | 他们 在 家 里 看 电视。
喂， 你 在 家 吗？ | Hello, are you at home?`),
  dialogue: {
    title: 'Where is my phone?',
    lines: [
      { who: 'Li Ming', t: '喂， 妈妈， 你 在 家 吗？', en: 'Hello, Mum, are you at home?' },
      { who: 'Mum', t: '在。 你 找 什么？', en: 'I am. What are you looking for?' },
      { who: 'Li Ming', t: '我 找 我 的 电脑。 我 的 房间 里 有 吗？', en: 'I am looking for my computer. Is it in my room?' },
      { who: 'Mum', t: '桌子 上 有 两 本 书， 椅子 上 有 杯子。', en: 'There are two books on the table and a cup on the chair.' },
      { who: 'Li Ming', t: '椅子 后 边 呢？', en: 'And behind the chair?' },
      { who: 'Mum', t: '你 的 电脑 在 椅子 后 边！', en: 'Your computer is behind the chair!' },
    ],
    questions: [
      { q: 'What is Li Ming looking for?', options: ['His computer', 'His phone', 'A book'] },
      { q: 'Where is it?', options: ['Behind the chair', 'On the table', 'Under the table'] },
    ],
  },
}
