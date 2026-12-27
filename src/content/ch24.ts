import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch24: Chapter = {
  id: 'c24',
  level: 2,
  title: 'A trip abroad',
  zh: '出国旅游',
  goal: 'Buy tickets, find the hotel and say what you spent.',
  sounds: {
    title: 'un and ong',
    body: [
      '**un** is really “u-en”: it ends with the tip of the tongue behind the teeth, 春 chūn.',
      '**ong** stays round and ends at the back, 冲 chōng.',
      'Finish the syllable and feel your tongue: touching the teeth means **un**.',
    ],
    groups: soundGroups(`
春 chūn, 充 chōng
村 cūn, 聪 cōng
顿 dùn, 洞 dòng
轮 lún, 隆 lóng
困 kùn, 控 kòng`),
  },
  words: words(`
出国 | chūguó | to go abroad
外国 | wàiguó | foreign country
酒店 | jiǔdiàn | hotel (for sleeping)
票 | piào | ticket
机票 | jīpiào | plane ticket
门票 | ménpiào | entrance ticket
网上 | wǎngshàng | online
站 | zhàn | stop (on a route); station
飞 | fēi | to fly
间 | jiān | (measure word for rooms)
万 | wàn | ten thousand
左边 | zuǒbian | left side
右边 | yòubian | right side
走路 | zǒulù | to walk, to go on foot
就 | jiù | as early as, then (soon or easily)
不好意思 | bù hǎoyìsi | sorry (for something small)`),
  grammar: [
    {
      title: 'Large numbers: 万',
      pattern: '一万 = 10,000 · 十万 = 100,000',
      body: [
        'Chinese has its own word for ten thousand, **万**, and counts in groups of four zeros.',
        '20,000 is 两万, not 二十千. 100,000 is “ten ten-thousands”, 十万.',
        'What is left over follows: 一万五千 is 15,000.',
      ],
      examples: sentences(`
这 个 大学 有 两 万 个 学生。 | This university has twenty thousand students.
机票 一 万 二 千 块。 | The plane ticket is 12,000 yuan.`),
      checks: [
        { id: 'tenk-1', kind: 'judge', q: 'How do you say 30,000?', en: '30,000', options: ['三万', '三十千', '三千万'], why: 'Three ten-thousands. 三十千 does not exist, and 三千万 is thirty million.' },
        { id: 'tenk-2', kind: 'judge', q: 'How much is 十万?', en: '十万', options: ['100,000', '10,000', '1,000,000'], why: 'Ten times ten thousand.' },
      ],
    },
    {
      title: 'Spending: another 花',
      pattern: '花 + 钱 / 时间',
      body: [
        'You know 花 as “flower”. As a verb the same character means **to spend**, both money and time.',
        '花了五十块 is “spent fifty yuan”, 花了两个小时 “took two hours”.',
      ],
      examples: sentences(`
我 不 想 花 太 多 钱。 | I do not want to spend too much money.
我 花 了 两 个 小时 找 酒店。 | I spent two hours looking for the hotel.`),
      checks: [
        { id: 'hua-1', kind: 'gap', q: '你买衣服 ___ 了多少钱？', en: 'How much did you spend on clothes?', options: ['花', '飞', '站'], why: '花 is the verb for spending.' },
        { id: 'hua-2', kind: 'judge', q: 'What does 花时间 mean?', en: '花时间', options: ['to take time', 'flower season', 'to have free time'], why: '花 is a verb here: to spend time.' },
      ],
    },
    {
      title: 'Sooner than you think: 就',
      pattern: 'time or amount + 就 + verb',
      body: [
        '**就** has many uses. The most common one says that something is soon, early or easy: 走五分钟**就**到, “only five minutes’ walk”.',
        'It also links a condition and what follows: 你累了**就**休息, “if you are tired, rest”.',
        'It always stands directly before the verb.',
      ],
      examples: sentences(`
他 五 点 就 起床 了。 | He got up as early as five.
我 明天 就 走。 | I am leaving as soon as tomorrow.`),
      checks: [
        { id: 'jiu-1', kind: 'judge', q: 'Which sentence is correct?', en: 'It is only ten minutes on foot.', options: ['走路十分钟就到。', '就走路到十分钟。', '走路就十分钟到。'], why: '就 comes after the time and right before the verb.' },
        { id: 'jiu-2', kind: 'gap', q: '她六点 ___ 到教室了。', en: 'She was in the classroom as early as six.', options: ['就', '还', '别'], why: '就 shows that six o’clock is early.' },
      ],
    },
    {
      title: 'Sorry: 不好意思 or 对不起',
      pattern: '不好意思 = small things · 对不起 = a real apology',
      body: [
        '**不好意思** is for small matters: being a little late, squeezing past, calling a waiter.',
        '**对不起** is stronger. Use it when you have done something wrong.',
      ],
      examples: sentences(`
不好意思， 请问 地铁 站 在 哪儿？ | Excuse me, where is the metro station?`),
      checks: [
        { id: 'buhao-1', kind: 'judge', q: 'You want to ask a stranger for directions. How do you begin?', en: 'Excuse me …', options: ['不好意思，请问 …', '没关系，请问 …', '不客气，请问 …'], why: '没关系 answers an apology and 不客气 answers 谢谢.' },
      ],
    },
  ],
  sentences: sentences(`
我 想 出国 旅游。 | I would like to travel abroad.
你 去 过 外国 吗？ | Have you ever been to a foreign country?
机票 太 贵 了！ | The plane ticket is too expensive!
我 在 网上 买 票。 | I buy tickets online.
这 个 电脑 一 万 块。 | This computer costs ten thousand yuan. | 这 个 电脑 一 万 块 钱。 | 这 个 电脑 一 万 元。
这 间 教室 很 大。 | This classroom is big. | 这 个 教室 很 大。
酒店 在 车站 右边。 | The hotel is to the right of the station. | 酒店 在 车站 的 右边。
洗手间 在 左边。 | The toilet is on the left.
走路 十 分钟 就 到。 | It is only ten minutes on foot. | 走路 十 分钟 就 到 了。
不好意思， 我 来 晚 了。 | Sorry, I am a bit late.
飞机 飞 得 很 高。 | The plane flies high.
下 一 站 是 哪儿？ | What is the next stop? | 下 一 站 是 哪里？
我 买 门票 花 了 五 十 块。 | I spent fifty yuan on the entrance ticket. | 我 买 门票 花 了 五 十 块 钱。
我 每 天 走路 上班。 | I walk to work every day. | 我 每 天 走路 去 上班。
你 花 了 多少 钱？ | How much did you spend?`),
  dialogue: {
    title: 'Finding the hotel',
    lines: [
      { who: 'Anna', t: '不好意思， 请问 这 个 酒店 怎么 走？', en: 'Excuse me, how do I get to this hotel?' },
      { who: 'Man', t: '不 远， 走路 十 分钟 就 到。', en: 'It is not far, only ten minutes on foot.' },
      { who: 'Anna', t: '往 左 走 还是 往 右 走？', en: 'Do I go left or right?' },
      { who: 'Man', t: '往 右。 酒店 在 电影院 左边。', en: 'Right. The hotel is to the left of the cinema.' },
      { who: 'Anna', t: '谢谢！ 可以 坐 地铁 去 吗？', en: 'Thank you! Can I go by metro?' },
      { who: 'Man', t: '不要 花 钱 坐 地铁， 走路 就 可以。', en: 'Do not spend money on the metro, walking is fine.' },
    ],
    questions: [
      { q: 'How does the man suggest going?', options: ['On foot', 'By metro', 'By taxi'] },
      { q: 'Where is the hotel?', options: ['To the left of the cinema', 'To the right of the cinema', 'Opposite the station'] },
    ],
  },
}
