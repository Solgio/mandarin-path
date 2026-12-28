import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch55: Chapter = {
  id: 'c55',
  level: 4,
  title: 'Housework and repairs',
  zh: '收拾房间',
  goal: 'Tidy up, clean, and get broken things repaired.',
  sounds: {
    title: 'Third tone before third tone',
    body: [
      'Two third tones in a row: the first is said as a **second** tone. 洗脸 is written xǐliǎn and said xíliǎn.',
      '打扫, 整理 and 赶紧 follow the same rule. The pinyin always keeps the third tone.',
    ],
    groups: soundGroups(`
打扫 dǎsǎo, 大嫂 dàsǎo
修理 xiūlǐ, 秀丽 xiùlì
整理 zhěnglǐ, 真理 zhēnlǐ`),
  },
  words: words(`
收拾 | shōushi | to tidy up, to pack
整理 | zhěnglǐ | to put in order, to sort
乱 | luàn | messy, in disorder
扔 | rēng | to throw, to throw away
垃圾 | lājī | rubbish
擦 | cā | to wipe
毛巾 | máojīn | towel
纸巾 | zhǐjīn | tissue, paper towel
塑料 | sùliào | plastic
袋子 | dàizi | bag, sack
桶 | tǒng | bucket, bin
盒子 | hézi | box (small)
弄 | nòng | to do, to make (spoken)
破 | pò | broken, torn
掉 | diào | to fall; away, off
修 | xiū | to repair
修理 | xiūlǐ | to repair (a machine)
倒 | dào | to pour, to tip out
牙膏 | yágāo | toothpaste
麻烦 | máfan | trouble; troublesome; to bother
推 | tuī | to push
拉 | lā | to pull
只好 | zhǐhǎo | to have no choice but to
赶紧 | gǎnjǐn | at once, hurriedly
赶快 | gǎnkuài | quickly, at once
*地上 | dìshang | on the ground, on the floor`),
  grammar: [
    {
      title: 'Gone: 掉 after a verb',
      pattern: 'verb + 掉',
      body: [
        '**掉** after a verb means that something is gone: 扔**掉** “throw away”, 吃**掉** “eat up”, 忘**掉** “forget”.',
        'With 把: **把**垃圾**扔掉**.',
        'By itself 掉 is “to fall”: 杯子**掉**了.',
      ],
      examples: sentences(`
请 把 这些 旧 报纸 扔 掉。 | Please throw away these old newspapers.
谁 把 我 的 蛋糕 吃 掉 了？ | Who has eaten my cake?`),
      checks: [
        { id: 'h55-1', kind: 'gap', q: '把旧衣服扔 ___ 吧。', en: 'Throw the old clothes away.', options: ['掉', '到', '好'], why: '扔掉 is “throw away”.' },
        { id: 'h55-2', kind: 'judge', q: 'What does 我的手机掉了 mean?', en: '我的手机掉了', options: ['My phone fell down', 'My phone is off', 'My phone is new'], why: '掉 alone is “to fall”.' },
      ],
    },
    {
      title: 'The all-purpose verb: 弄',
      pattern: '弄 + result',
      body: [
        '**弄** stands for “do something so that …” when the exact action does not matter: **弄**坏, **弄**脏, **弄**丢.',
        'It needs a result after it, and often 把 or 被: 他**把**电脑**弄坏**了.',
      ],
      examples: sentences(`
弟弟 把 我 的 电脑 弄 坏 了。 | My little brother broke my computer.
衣服 被 我 弄 脏 了。 | I got the clothes dirty.`),
      checks: [
        { id: 'h55-3', kind: 'gap', q: '对不起，我把你的书 ___ 破了。', en: 'Sorry, I tore your book.', options: ['弄', '办', '给'], why: '弄破 is “to tear, to break”.' },
        { id: 'h55-4', kind: 'judge', q: 'Which sentence is correct?', en: 'I lost the key.', options: ['我把钥匙弄丢了。', '我弄把钥匙丢了。', '我把钥匙丢弄了。'], why: '把 + thing + 弄 + result.' },
      ],
    },
    {
      title: 'No other choice: 只好',
      pattern: 'reason，subject + 只好 + verb',
      body: [
        '**只好** says that nothing else is possible: 没有车了，我**只好**走路回家.',
        'It is not “only good”, and it stands after the subject.',
      ],
      examples: sentences(`
洗衣机 坏 了， 我 只好 用 手 洗。 | The washing machine is broken, I have to wash by hand.`),
      checks: [
        { id: 'h55-5', kind: 'gap', q: '雨很大，我们 ___ 在家看电视。', en: 'It was raining hard, we had no choice but to stay in and watch television.', options: ['只好', '最好', '正好'], why: '最好 is “had better”, 正好 “just right”.' },
        { id: 'h55-6', kind: 'judge', q: 'Which sentence is correct?', en: 'There was no bus, so I had to walk.', options: ['没有公交车了，我只好走路。', '没有公交车了，只好我走路。', '我只好没有公交车了，走路。'], why: 'The subject comes before 只好.' },
      ],
    },
  ],
  sentences: sentences(`
你 的 房间 太 乱 了！ | Your room is too messy!
我 正在 收拾 行李。 | I am packing my bags.
她 把 照片 整理 得 很 好。 | She has sorted the photos well.
别 把 垃圾 扔 在 地上。 | Do not throw rubbish on the ground.
请 把 桌子 擦 干净。 | Please wipe the table clean.
洗手间 里 没有 毛巾 了。 | There are no towels left in the bathroom.
你 有 纸巾 吗？ 我 的 手 脏 了。 | Do you have a tissue? My hands are dirty.
塑料 袋子 对 环境 不 好。 | Plastic bags are bad for the environment.
这 桶 水 太 满 了， 我 拿 不 动。 | This bucket of water is too full, I cannot lift it.
盒子 里 有 什么？ | What is in the box?
你 的 裤子 破 了。 | Your trousers are torn.
爸爸 会 修 自行车。 | Dad can repair bikes.
空调 坏 了， 要 找 人 修理。 | The air conditioner is broken, we need somebody to repair it.
我 给 您 倒 一 杯 茶。 | Let me pour you a cup of tea.
牙膏 用 完 了， 要 买 新 的。 | The toothpaste is used up, we need a new one.
麻烦 您 帮 我 拿 一下。 | May I trouble you to hold this for me?
这 个 门 是 推 的， 不 是 拉 的。 | You push this door, you do not pull it.
要 迟到 了， 赶快 走 吧！ | We are going to be late, hurry up!
客人 快 到 了， 赶紧 收拾 一下！ | The guests are nearly here, tidy up quickly!`),
  dialogue: {
    title: 'Guests in an hour',
    lines: [
      { who: 'Mum', t: '客人 一 个 小时 以后 到， 房间 还 这么 乱！', en: 'The guests arrive in an hour, and the room is still so messy!' },
      { who: 'Li Ming', t: '别 着急， 我 赶紧 收拾。', en: 'Do not worry, I will tidy up at once.' },
      { who: 'Mum', t: '你 把 垃圾 扔 掉， 我 擦 桌子。', en: 'You take out the rubbish, I will wipe the table.' },
      { who: 'Li Ming', t: '妈妈， 这个 杯子 破 了， 也 扔 掉 吗？', en: 'Mum, this cup is broken, shall I throw it away too?' },
      { who: 'Mum', t: '扔 吧。 是 谁 弄 破 的？', en: 'Yes. Who broke it?' },
      { who: 'Li Ming', t: '对不起， 是 我。 我 再 买 一 个 吧。', en: 'Sorry, it was me. I will buy another one.' },
    ],
    questions: [
      { q: 'What does Mum do?', options: ['She wipes the table', 'She takes out the rubbish', 'She buys a cup'] },
      { q: 'Who broke the cup?', options: ['Li Ming', 'Mum', 'A guest'] },
    ],
  },
}
