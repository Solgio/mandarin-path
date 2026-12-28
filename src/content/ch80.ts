import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch80: Chapter = {
  id: 'c80',
  level: 4,
  title: 'Worries and surprises',
  zh: '别烦恼',
  goal: 'Say what bothers you, refuse, promise and explain reasons.',
  sounds: {
    title: 'Stay calm: qíng and qǐng',
    body: [
      '**qīng** stays high, **qíng** rises, **qìng** falls: the first row has all three.',
      'First listen to whether the voice goes up or down at the start.',
    ],
    groups: soundGroups(`
清醒 qīngxǐng, 情形 qíngxing, 庆幸 qìngxìng
不幸 bùxìng, 不行 bùxíng`),
  },
  words: words(`
烦 | fán | annoyed, fed up; to bother
烦恼 | fánnǎo | worry; worried
讨厌 | tǎoyàn | to dislike, annoying
吃惊 | chījīng | startled, amazed
怀疑 | huáiyí | to doubt, to suspect
敢 | gǎn | to dare
喊 | hǎn | to shout, to call
抬头 | táitóu | to raise one’s head
抬 | tái | to lift, to raise
点头 | diǎntóu | to nod
拒绝 | jùjué | to refuse
答应 | dāying | to agree, to promise; to answer
原因 | yuányīn | reason, cause
引起 | yǐnqǐ | to cause, to give rise to
情况 | qíngkuàng | situation
仅 | jǐn | only (written)
仅仅 | jǐnjǐn | only, merely
远离 | yuǎnlí | to keep away from
失去 | shīqù | to lose (somebody, a chance)
多么 | duōme | how (in exclamations)
打扰 | dǎrǎo | to disturb
尽管 | jǐnguǎn | although; feel free to
完全 | wánquán | completely
眼前 | yǎnqián | before one’s eyes; at present
心 | xīn | heart, mind`),
  grammar: [
    {
      title: 'Although: 尽管',
      pattern: '尽管 + fact，但是 / 还是 + main point',
      body: [
        '**尽管** is a stronger 虽然 and stands before a **fact**: **尽管**很累，他**还是**来了.',
        '不管, which you will meet soon, stands before a question, not a fact.',
        'Before a verb **尽管** can also mean “feel free to”: 有问题**尽管**问.',
      ],
      examples: sentences(`
尽管 他 道歉 了， 我 还是 很 生气。 | Although he apologised, I am still angry.
有 什么 困难， 你 尽管 告诉 我。 | If there is any difficulty, feel free to tell me.`),
      checks: [
        { id: 'h80-1', kind: 'gap', q: '___ 下着大雨，他还是去跑步了。', en: 'Although it was raining hard, he still went running.', options: ['尽管', '如果', '既然'], why: '尽管 … 还是 is “although … still”.' },
        { id: 'h80-2', kind: 'judge', q: 'What does 你尽管吃 mean?', en: '你尽管吃', options: ['Eat as much as you like', 'You may only eat a little', 'Although you eat'], why: 'Before a verb, 尽管 invites you to go ahead.' },
      ],
    },
    {
      title: 'How beautiful!: 多么',
      pattern: '多么 + adjective / verb of feeling + 啊！',
      body: [
        '**多么** is the fuller form of 多 in exclamations: **多么**漂亮**啊**！',
        'Do not add 很 or 非常.',
      ],
      examples: sentences(`
这里 的 风景 多么 美 啊！ | How beautiful the landscape is here!
你 知道 我 多么 想 你 吗？ | Do you know how much I miss you?`),
      checks: [
        { id: 'h80-3', kind: 'judge', q: 'Which sentence is correct?', en: 'What an interesting story!', options: ['多么有趣的故事啊！', '多么很有趣的故事！', '有趣多么的故事啊！'], why: '多么 replaces 很.' },
        { id: 'h80-4', kind: 'gap', q: '他 ___ 希望能见到父母啊！', en: 'How much he hopes to see his parents!', options: ['多么', '多少', '那样'], why: '多么 also goes with verbs of feeling.' },
      ],
    },
    {
      title: 'Only: 仅 and 仅仅',
      pattern: '仅 / 仅仅 + number or noun',
      body: [
        '**仅** is 只 in writing: **仅**三天. **仅仅** is stronger and stresses how little it is.',
        '**不仅** is the same 仅: “not only”.',
      ],
      examples: sentences(`
他 仅仅 用 了 十 分钟 就 做 完 了。 | He finished it in just ten minutes.
今天 仅 来 了 三 个 学生。 | Only three students came today.`),
      checks: [
        { id: 'h80-5', kind: 'judge', q: 'Which one stresses that it was very little?', en: 'It took only two days.', options: ['仅仅用了两天。', '至少用了两天。', '用了两天左右。'], why: '仅仅 stresses the small amount.' },
        { id: 'h80-6', kind: 'gap', q: '这件毛衣 ___ 五十块，真便宜。', en: 'This sweater is only fifty yuan, really cheap.', options: ['仅', '够', '超过'], why: '仅 is “only”.' },
      ],
    },
  ],
  sentences: sentences(`
我 最近 很 烦， 不 想 说话。 | I am fed up these days and do not feel like talking.
每 个 人 都 有 自己 的 烦恼。 | Everybody has worries of their own.
我 最 讨厌 迟到 的 人。 | I dislike people who are late most of all.
这个 消息 让 大家 很 吃惊。 | The news amazed everybody.
我 怀疑 这个 消息 不 准确。 | I doubt that this news is accurate.
妹妹 不 敢 一 个 人 睡觉。 | My sister does not dare to sleep alone.
有 人 在 外面 喊 你 的 名字。 | Somebody is calling your name outside.
他 抬头 看 了 看 天 上 的 云。 | He looked up at the clouds in the sky.
请 帮 我 抬 一下 桌子。 | Please help me lift the table.
老师 点头 说： “很 好。” | The teacher nodded and said: “Very good.”
他 拒绝 了 我 的 邀请。 | He refused my invitation.
爸爸 答应 周末 带 我们 去 动物园。 | Dad has promised to take us to the zoo at the weekend.
你 知道 他 生气 的 原因 吗？ | Do you know why he is angry?
抽 烟 会 引起 很 多 健康 问题。 | Smoking causes many health problems.
现在 的 情况 怎么样？ | What is the situation now?
请 远离 危险 的 地方。 | Please keep away from dangerous places.
我 不 想 失去 这个 机会。 | I do not want to lose this opportunity.
对不起， 打扰 您 一下。 | Sorry to disturb you.
我 完全 同意 你 的 看法。 | I completely agree with you.
先 解决 眼前 的 问题 吧。 | Let's solve the problem before us first.
他 的 心 很 好。 | He has a good heart.`),
  dialogue: {
    title: 'What is wrong?',
    lines: [
      { who: 'Li Ming', t: '你 怎么 了？ 看 起来 很 烦恼。', en: 'What is the matter? You look worried.' },
      { who: 'Anna', t: '经理 让 我 周末 加班， 我 不 敢 拒绝。', en: 'The manager wants me to work at the weekend, and I do not dare to refuse.' },
      { who: 'Li Ming', t: '可是 你 答应 过 陪 父母 去 旅行。', en: 'But you promised to go travelling with your parents.' },
      { who: 'Anna', t: '是 啊， 所以 我 很 烦。', en: 'Yes, that is why I am fed up.' },
      { who: 'Li Ming', t: '你 尽管 告诉 他 原因， 他 会 理解 的。', en: 'Just tell him the reason, he will understand.' },
      { who: 'Anna', t: '你 说 得 对。 我 现在 就 去。', en: 'You are right. I will go right now.' },
    ],
    questions: [
      { q: 'What is Anna\'s problem?', options: ['She has to work at the weekend', 'Her parents are ill', 'She lost her job'] },
      { q: 'What does Li Ming advise?', options: ['To explain the reason', 'To refuse without a word', 'To work'] },
    ],
  },
}
