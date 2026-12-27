import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch40: Chapter = {
  id: 'c40',
  level: 3,
  title: 'A long journey',
  zh: '坐高铁',
  goal: 'Travel by train and plane: tickets, luggage, delays.',
  sounds: {
    title: 'üan and ian',
    body: [
      '**üan** starts with round lips, **ian** with spread lips. The end is the same.',
      'After j, q, x and y the letter u is really ü: 泉 quán.',
      'Whistle first for 选, smile first for 显.',
    ],
    groups: soundGroups(`
选 xuǎn, 显 xiǎn
远 yuǎn, 眼 yǎn
卷 juǎn, 减 jiǎn
院 yuàn, 燕 yàn
劝 quàn, 欠 qiàn`),
  },
  words: words(`
高铁 | gāotiě | high-speed train
检票 | jiǎnpiào | to check tickets
晚点 | wǎndiǎn | to be delayed (trains, planes)
起飞 | qǐfēi | to take off (planes)
护照 | hùzhào | passport
行李 | xíngli | luggage
宾馆 | bīnguǎn | guesthouse, hotel
游客 | yóukè | tourist
出发 | chūfā | to set off
离开 | líkāi | to leave
到处 | dàochù | everywhere
接 | jiē | to pick up (a person), to answer (a phone)
带 | dài | to take along, to bring
前天 | qiántiān | the day before yesterday
后天 | hòutiān | the day after tomorrow
终于 | zhōngyú | finally
只能 | zhǐ néng | can only
几乎 | jīhū | almost, nearly
差 | chà | to lack, to be short of; poor
刻 | kè | quarter of an hour`),
  grammar: [
    {
      title: 'Telling the details: 是 … 的',
      pattern: '是 + when / how / where + verb + 的',
      body: [
        'When you both know that something happened, **是 … 的** asks or tells **when, how or where**.',
        '你**是**怎么来**的**？ “How did you get here?” 我**是**坐高铁来**的**.',
        '是 can be left out, but 的 cannot. In the negative you need 不是.',
      ],
      examples: sentences(`
我 是 坐 高铁 来 的。 | I came by high-speed train.
你 是 什么 时候 到 的？ | When did you arrive?`),
      checks: [
        { id: 'j40-1', kind: 'judge', q: 'You see a friend who has just arrived. How do you ask about the journey?', en: 'How did you get here?', options: ['你是怎么来的？', '你怎么来了？', '你怎么来吗？'], why: 'You know that he came, and you ask how, so 是 … 的.' },
        { id: 'j40-2', kind: 'gap', q: '我是昨天到 ___ 。', en: 'It was yesterday that I arrived.', options: ['的', '了', '过'], why: '是 … 的 needs 的 at the end.' },
      ],
    },
    {
      title: 'A quarter to: 刻 and 差',
      pattern: '三点一刻 · 差五分三点',
      body: [
        '**一刻** is a quarter of an hour: 三点**一刻** is 3:15, 三点**三刻** is 3:45.',
        '**差** says how much is missing: **差**五分三点, “five to three”.',
      ],
      examples: sentences(`
现在 三 点 一 刻。 | It is a quarter past three.
飞机 差 五 分 八 点 起飞。 | The plane takes off at five to eight.`),
      checks: [
        { id: 'j40-3', kind: 'judge', q: 'What time is 七点三刻?', en: '七点三刻', options: ['7:45', '7:03', '7:15'], why: 'Three quarters past seven.' },
        { id: 'j40-4', kind: 'judge', q: 'What time is 差十分九点?', en: '差十分九点', options: ['8:50', '9:10', '9:50'], why: 'Ten minutes are missing until nine.' },
      ],
    },
    {
      title: 'Taking along or picking up: 带, 拿, 接',
      pattern: '带 = with you · 拿 = in your hand · 接 = go and meet',
      body: [
        '**带** is to have something or someone with you: **带**护照, **带**孩子去玩.',
        '**拿** is about the hand: **拿**着伞. **接** is to meet a person who arrives, or to answer a call.',
      ],
      examples: sentences(`
你 带 护照 了 吗？ | Have you brought your passport?
我 去 机场 接 妈妈。 | I am going to the airport to pick up my mother.`),
      checks: [
        { id: 'j40-5', kind: 'gap', q: '下雨了，你 ___ 伞了吗？', en: 'It is raining, have you got an umbrella with you?', options: ['带', '接', '搬'], why: '带 is to have with you.' },
        { id: 'j40-6', kind: 'gap', q: '他去车站 ___ 朋友。', en: 'He goes to the station to meet a friend.', options: ['接', '带', '放'], why: '接 is to meet someone who arrives.' },
      ],
    },
  ],
  sentences: sentences(`
我们 后天 出发。 | We set off the day after tomorrow.
他 前天 离开 了 中国。 | He left China the day before yesterday.
这 是 去 南方 的 高铁。 | This is the high-speed train to the south.
请 大家 准备 检票。 | Please get ready for the ticket check, everyone.
我 的 行李 太 多 了。 | I have too much luggage.
我们 住 在 车站 旁边 的 宾馆。 | We are staying at a hotel next to the station.
夏天 这里 到处 都 是 游客。 | There are tourists everywhere here in summer.
我们 终于 到 了！ | We have finally arrived!
没有 票 了， 只能 明天 走。 | There are no tickets left, we can only leave tomorrow.
我 几乎 忘 了 带 护照。 | I nearly forgot to bring my passport.
飞机 几 点 起飞？ | What time does the plane take off?
还 差 一 个 人。 | One person is still missing.
请 接 一下 电话。 | Please answer the phone.
高铁 又 快 又 舒服。 | High-speed trains are fast and comfortable.
飞机 晚点 了， 我们 只能 等。 | The plane is delayed, we can only wait.`),
  dialogue: {
    title: 'At the station',
    lines: [
      { who: 'Li Ming', t: '安娜！ 你 终于 到 了！', en: 'Anna! You are finally here!' },
      { who: 'Anna', t: '对不起， 高铁 晚点 了。', en: 'Sorry, the train was delayed.' },
      { who: 'Li Ming', t: '没关系， 我 是 四 点 一 刻 到 的。', en: 'Never mind, I got here at a quarter past four.' },
      { who: 'Anna', t: '你 是 怎么 来 的？', en: 'How did you get here?' },
      { who: 'Li Ming', t: '开车 来 的。 你 的 行李 呢？', en: 'By car. And your luggage?' },
      { who: 'Anna', t: '我 只 带 了 一 个 箱子。 我们 先 去 宾馆 吧。', en: 'I only brought one suitcase. Let’s go to the hotel first.' },
    ],
    questions: [
      { q: 'Why is Anna late?', options: ['The train was delayed', 'She lost her luggage', 'She forgot her passport'] },
      { q: 'How did Li Ming get to the station?', options: ['By car', 'By train', 'By taxi'] },
    ],
  },
}
