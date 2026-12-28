import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch61: Chapter = {
  id: 'c61',
  level: 4,
  title: 'Getting fit',
  zh: '我要健身',
  goal: 'Talk about exercise, weight and habits, and say what happens otherwise.',
  sounds: {
    title: 'Rising or falling at the end',
    body: [
      'A second tone at the end lifts the word, a fourth tone closes it.',
      '**zhuyi** has several meanings. The tones decide.',
    ],
    groups: soundGroups(`
注意 zhùyì, 主义 zhǔyì, 主意 zhǔyi
商场 shāngchǎng, 上场 shàngchǎng`),
  },
  words: words(`
健身 | jiànshēn | to work out, to keep fit
健身房 | jiànshēnfáng | gym
减 | jiǎn | to reduce, to subtract
减少 | jiǎnshǎo | to reduce, to decrease
减轻 | jiǎnqīng | to lighten, to ease
体重 | tǐzhòng | body weight
汗 | hàn | sweat
气 | qì | air, breath; anger
力气 | lìqi | (physical) strength
教练 | jiàoliàn | coach
散步 | sànbù | to go for a walk
超过 | chāoguò | to exceed, more than
效果 | xiàoguǒ | effect, result
养成 | yǎngchéng | to form (a habit)
坏处 | huàichù | harm, disadvantage
好处 | hǎochù | benefit, advantage
放松 | fàngsōng | to relax
轻松 | qīngsōng | relaxed, easy
轻 | qīng | light (in weight)
重 | zhòng | heavy
重新 | chóngxīn | again, from the beginning
左右 | zuǒyòu | about, more or less
否则 | fǒuzé | otherwise
活动 | huódòng | activity; to move about
好好 | hǎohǎo | properly, well`),
  grammar: [
    {
      title: 'Otherwise: 否则',
      pattern: 'order or advice，否则 + bad result',
      body: [
        '**否则** is “if not, then”: 快走，**否则**会迟到.',
        'It opens the second half and comes before the subject.',
      ],
      examples: sentences(`
你 要 多 运动， 否则 会 生病。 | You should exercise more, otherwise you will get ill.
快 起床， 否则 就 晚 了。 | Get up quickly, otherwise it will be too late.`),
      checks: [
        { id: 'h61-1', kind: 'gap', q: '多穿点衣服，___ 会感冒。', en: 'Put on more clothes, otherwise you will catch a cold.', options: ['否则', '所以', '而且'], why: '否则 names the bad result.' },
        { id: 'h61-2', kind: 'judge', q: 'Which sentence is correct?', en: 'Take an umbrella, otherwise you will catch a cold.', options: ['带上伞，否则会感冒。', '否则带上伞，会感冒。', '带上伞，会感冒否则。'], why: '否则 opens the second half.' },
      ],
    },
    {
      title: 'Good for, bad for',
      pattern: 'A 对 B 有好处 / 有坏处',
      body: [
        '**对 … 有好处** “to be good for”: 散步**对**身体**有好处**. **没有坏处** “it does no harm”.',
        '对 … 好 and 对 … 不好 say the same more simply.',
      ],
      examples: sentences(`
散步 对 身体 有 好处。 | Going for walks is good for your health.
抽 烟 对 健康 只有 坏处。 | Smoking does nothing but harm to your health.`),
      checks: [
        { id: 'h61-3', kind: 'judge', q: 'Which sentence is correct?', en: 'Exercise is good for your health.', options: ['运动对健康有好处。', '运动有好处对健康。', '对运动健康有好处。'], why: '对 + what profits comes before 有好处.' },
        { id: 'h61-4', kind: 'gap', q: '吃太多糖对牙有 ___ 。', en: 'Too much sugar harms your teeth.', options: ['坏处', '好处', '用处'], why: '坏处 is “harm”.' },
      ],
    },
    {
      title: 'About, over, under: 左右 and 超过',
      pattern: 'number + unit + 左右 · 超过 + number',
      body: [
        '**左右** follows the unit: 三十岁**左右**, 一个小时**左右**.',
        '**超过** goes before the number: **超过**一百人.',
      ],
      examples: sentences(`
他 四 十 岁 左右。 | He is about forty.
你 的 体重 超过 八 十 公斤 了。 | Your weight is over eighty kilos.`),
      checks: [
        { id: 'h61-5', kind: 'judge', q: 'Which sentence is correct?', en: 'We walked for about an hour.', options: ['我们走了一个小时左右。', '我们走了左右一个小时。', '我们左右走了一个小时。'], why: '左右 comes at the very end of the amount.' },
        { id: 'h61-6', kind: 'gap', q: '参加的人 ___ 五百个。', en: 'More than five hundred people took part.', options: ['超过', '左右', '经过'], why: '超过 stands before the number.' },
      ],
    },
  ],
  sentences: sentences(`
我 每 个 星期 去 三 次 健身房。 | I go to the gym three times a week.
健身 需要 坚持。 | You have to stick at working out.
十 减 三 是 七。 | Ten minus three is seven.
我们 应该 减少 塑料 垃圾。 | We should reduce plastic waste.
吃 了 药 以后， 头痛 减轻 了 很 多。 | After taking the medicine the headache eased a lot.
跑 了 半 个 小时， 他 全身 是 汗。 | After half an hour of running he was covered in sweat.
窗户 关 着， 房间 里 没有 新鲜 的 气。 | The window is shut, there is no fresh air in the room.
我 没有 力气 了， 休息 一下 吧。 | I have no strength left, let's have a rest.
教练 教 我们 打 网球。 | The coach teaches us tennis.
晚饭 以后 我们 去 公园 散步。 | After dinner we go for a walk in the park.
这 种 药 的 效果 很 好。 | This medicine works well.
要 养成 早 睡 早 起 的 习惯。 | You should get into the habit of going to bed and getting up early.
听 音乐 可以 让 人 放松。 | Listening to music helps you relax.
这个 工作 很 轻松。 | This job is easy.
这 台 电脑 很 轻， 那 台 很 重。 | This computer is light, that one is heavy.
作业 写 错 了， 要 重新 写。 | The homework is wrong, it has to be written again.
学校 周末 有 很 多 活动。 | The school has a lot of activities at the weekend.
你 太 累 了， 回 家 好好 休息 吧。 | You are too tired, go home and have a proper rest.`),
  dialogue: {
    title: 'The first training',
    lines: [
      { who: 'Coach', t: '你 为什么 想 健身？', en: 'Why do you want to work out?' },
      { who: 'Li Ming', t: '大夫 说 我 的 体重 要 减 五 公斤， 否则 会 生病。', en: 'The doctor says I should lose five kilos, otherwise I will get ill.' },
      { who: 'Coach', t: '你 平时 运动 吗？', en: 'Do you usually exercise?' },
      { who: 'Li Ming', t: '只 在 晚饭 以后 散步， 十 分钟 左右。', en: 'I just go for a walk after dinner, about ten minutes.' },
      { who: 'Coach', t: '太 少 了， 至少 要 走 半 个 小时。 我们 先 跑步 吧。', en: 'That is too little, you need at least half an hour. Let\'s start with running.' },
      { who: 'Li Ming', t: '啊？ 我 已经 出 汗 了， 能 不 能 先 休息 一下？', en: 'What? I am sweating already, can I rest first?' },
    ],
    questions: [
      { q: 'What did the doctor say?', options: ['He should lose weight', 'He should sleep more', 'He should not run'] },
      { q: 'How long does he usually walk?', options: ['About ten minutes', 'Half an hour', 'An hour'] },
    ],
  },
}
