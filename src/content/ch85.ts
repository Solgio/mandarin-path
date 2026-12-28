import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch85: Chapter = {
  id: 'c85',
  level: 4,
  title: 'The old home town',
  zh: '我的老家',
  goal: 'Tell a longer story: how things were, what happened and how it ended.',
  sounds: {
    title: 'Back to the beginning',
    body: [
      '**yuánlái** rises twice. It means both “originally” and “so that is why”.',
      '**tóngnián** “childhood” rises twice as well. Compare it with a word that starts high.',
    ],
    groups: soundGroups(`
原理 yuánlǐ, 远离 yuǎnlí
岩石 yánshí, 掩饰 yǎnshì`),
  },
  words: words(`
老家 | lǎojiā | home town, place one’s family comes from
家乡 | jiāxiāng | home region
老年 | lǎonián | old age
中年 | zhōngnián | middle age
青年 | qīngnián | young person, youth
当时 | dāngshí | at that time, then
原来 | yuánlái | originally; so (that is why)
本来 | běnlái | originally, at first
火 | huǒ | fire; very popular
着火 | zháohuǒ | to catch fire
许多 | xǔduō | many
落 | luò | to fall, to drop
过程 | guòchéng | process, course
巧 | qiǎo | what a coincidence; skilful
发出 | fāchū | to give out, to send out (sound, light)
结果 | jiéguǒ | result; as a result
接着 | jiēzhe | then, right after that
然而 | rán’ér | however (written)
活 | huó | to live; alive
使 | shǐ | to make, to cause
细 | xì | thin, fine
粗 | cū | thick, coarse
流 | liú | to flow
留 | liú | to stay; to keep; to leave (something)
留下 | liúxia | to leave behind; to stay`),
  grammar: [
    {
      title: 'So that is it!: 原来 and 本来',
      pattern: '原来 + discovery · 本来 + plan，但是 …',
      body: [
        '**原来** has two meanings: “originally”, and “so that is how it is!” when you discover something.',
        '**本来** is how things were or should have been, and usually a change follows: 我**本来**想去，但是下雨了.',
      ],
      examples: sentences(`
原来 是 你 啊！ 我 以为 是 我 哥哥。 | So it is you! I thought it was my brother.
我 本来 想 坐 火车， 结果 坐 了 飞机。 | I had meant to take the train but ended up taking the plane.`),
      checks: [
        { id: 'h85-1', kind: 'gap', q: '灯开着，___ 你在家！', en: 'The light is on, so you are at home after all!', options: ['原来', '本来', '后来'], why: 'A discovery takes 原来.' },
        { id: 'h85-2', kind: 'judge', q: '我本来打算去北京。 Did I go?', en: '我本来打算去北京。', options: ['Probably not', 'Yes', 'I am there now'], why: '本来 hints that the plan changed.' },
      ],
    },
    {
      title: 'Telling what happened: 当时, 接着, 结果',
      pattern: '当时 … 接着 … 结果 …',
      body: [
        '**当时** sets the scene: “at that time”. **接着** brings the next event, **结果** the outcome, often a surprising one.',
        '**然而** is “however” in written stories.',
      ],
      examples: sentences(`
他 先 关 灯， 接着 关 了 窗户。 | First he turned off the light, then he closed the window.
我 等 了 他 一 个 小时， 结果 他 没 来。 | I waited an hour for him, and in the end he did not come.`),
      checks: [
        { id: 'h85-3', kind: 'gap', q: '他每天练习，___ 比赛得了第一。', en: 'He practised every day, and as a result he came first in the competition.', options: ['结果', '接着上', '当时'], why: '结果 gives the outcome.' },
        { id: 'h85-4', kind: 'judge', q: 'Which order fits a story?', en: 'a story', options: ['当时 … 接着 … 结果 …', '结果 … 接着 … 当时 …', '接着 … 当时 … 结果 …'], why: 'Scene, next event, outcome.' },
      ],
    },
    {
      title: 'To make somebody …: 使 and 让',
      pattern: 'A + 使 + B + feeling / change',
      body: [
        '**使** is a written 让 for effects: 这个消息**使**他很激动.',
        'For orders and permission only 让 works: 妈妈**让**我去买菜.',
      ],
      examples: sentences(`
这 件 事 使 他 改变 了 看法。 | This matter made him change his view.`),
      checks: [
        { id: 'h85-5', kind: 'judge', q: 'Which sentence is correct?', en: 'The teacher told us to write an essay.', options: ['老师让我们写作文。', '老师使我们写作文。', '老师使写我们作文。'], why: 'An order takes 让, not 使.' },
        { id: 'h85-6', kind: 'gap', q: '音乐能 ___ 人放松。', en: 'Music can make people relax.', options: ['使', '把', '被'], why: '使 names an effect.' },
      ],
    },
    {
      title: 'Same character, another reading',
      pattern: '干 · 种 · 着 · 为 · 重 · 空 · 等',
      body: [
        '**干** gàn “to do”, gān “dry”: **干**活儿, but 饼**干** and **干**杯. **种** zhǒng “kind”, zhòng “to plant”.',
        '**着** zhe after a verb, but zháo in **着**火 and 睡**着**. **为** wèi “for”, but wéi in 成**为**, 作**为**, 分**为**.',
        '**重** zhòng “heavy”, but chóng “again” in **重**新. **空** kōng “empty”, but kòng “free time”: 你有**空**吗？',
        'Some keep their reading and gain a meaning: **等** after a list is “and so on”, **两** is also a weight of 50 grams, **熟** is also said shóu, and **啊** at the start of a sentence (ā) shows surprise.',
      ],
      examples: sentences(`
我 去 过 北京、 上海 等 城市。 | I have been to Beijing, Shanghai and other cities.`),
      checks: [
        { id: 'h85-7', kind: 'judge', q: 'How is 干 read in 干杯?', en: '干杯', options: ['gān', 'gàn', 'gǎn'], why: '“To dry the glass” is gān.' },
        { id: 'h85-8', kind: 'judge', q: 'How is 着 read in 着火?', en: '着火', options: ['zháo', 'zhe', 'zhāi'], why: '着火 zháohuǒ is “to catch fire”.' },
        { id: 'h85-9', kind: 'judge', q: 'What does 等 mean in 苹果、葡萄等水果?', en: '苹果、葡萄等水果', options: ['and so on', 'to wait', 'equal'], why: 'After a list 等 is “and so on”.' },
      ],
    },
  ],
  sentences: sentences(`
过年 的 时候 他 要 回 老家。 | At New Year he goes back to his home town.
我 的 家乡 有 一 条 大 江。 | There is a big river where I come from.
老年 人 要 多 注意 身体。 | Old people should look after their health.
不管 是 青年 还是 中年 人， 都 喜欢 他 的 歌。 | Both young and middle-aged people like his songs.
当时 我 只 有 五 岁。 | I was only five at the time.
厨房 着火 了， 快 打 电话！ | The kitchen is on fire, call quickly!
火 很 大， 不过 没有 人 受伤。 | It was a big fire, but nobody was hurt.
他 有 许多 外国 朋友。 | He has many foreign friends.
秋天， 叶子 落 在 院子 里。 | In autumn the leaves fall in the yard.
学习 语言 是 一 个 很 长 的 过程。 | Learning a language is a long process.
真 巧！ 我 也 是 今天 的 生日！ | What a coincidence! It is my birthday today too!
洗衣机 发出 奇怪 的 声音。 | The washing machine is making a strange noise.
他 很 努力， 然而 没有 成功。 | He worked hard, however he did not succeed.
爷爷 活 到 了 九 十 五 岁。 | Grandpa lived to be ninety-five.
这 棵 树 很 粗， 那 棵 很 细。 | This tree is thick, that one is thin.
江 水 往 东 流。 | The river flows east.
今天 你 留 在 我 家 吃 饭 吧。 | Stay and eat at my place today.
他 走 的 时候 留下 了 一 封 信。 | He left a letter behind when he went away.`),
  dialogue: {
    title: 'Back home',
    lines: [
      { who: 'Li Ming', t: '我 上 个 星期 回 了 一 趟 老家。', en: 'I went back to my home town last week.' },
      { who: 'Anna', t: '变化 大 吗？', en: 'Has it changed much?' },
      { who: 'Li Ming', t: '很 大。 原来 那里 只有 农村， 现在 有 许多 工厂。', en: 'A lot. There used to be only countryside, now there are many factories.' },
      { who: 'Anna', t: '你 小时候 的 房子 还 在 吗？', en: 'Is the house of your childhood still there?' },
      { who: 'Li Ming', t: '还 在。 门口 的 那 棵 树 也 活 着， 比 当时 粗 了 一 倍。', en: 'It is. The tree at the door is alive too, twice as thick as then.' },
      { who: 'Anna', t: '你 遇到 老 朋友 了 吗？', en: 'Did you meet any old friends?' },
      { who: 'Li Ming', t: '真 巧， 坐 在 我 旁边 的 乘客 就 是 我 的 小学 同学！', en: 'What a coincidence, the passenger next to me was a classmate from primary school!' },
    ],
    questions: [
      { q: 'What is new in the home town?', options: ['Many factories', 'A river', 'An airport'] },
      { q: 'Whom did he meet on the way?', options: ['An old classmate', 'His teacher', 'His uncle'] },
    ],
  },
}
