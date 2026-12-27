import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch31: Chapter = {
  id: 'c31',
  level: 3,
  title: 'The big match',
  zh: '运动会',
  goal: 'Talk about matches, training and doing your best.',
  sounds: {
    title: 'an and ang',
    body: [
      '**an** ends with the tongue tip behind the teeth, and the mouth nearly closes.',
      '**ang** ends at the back, and the mouth stays open.',
      'If you can hold the last sound with an open mouth, it is **ang**.',
    ],
    groups: soundGroups(`
谈 tán, 堂 táng
南 nán, 囊 náng
半 bàn, 棒 bàng
餐 cān, 仓 cāng
铲 chǎn, 厂 chǎng`),
  },
  words: words(`
比赛 | bǐsài | match, competition; to compete
参加 | cānjiā | to take part in
运动会 | yùndònghuì | sports day, games
运动员 | yùndòngyuán | athlete
球场 | qiúchǎng | pitch, court
网球 | wǎngqiú | tennis
羽毛球 | yǔmáoqiú | badminton
体育 | tǐyù | sport, PE (school subject)
体育馆 | tǐyùguǎn | sports hall
跳 | tiào | to jump
得分 | défēn | to score; score
努力 | nǔlì | to work hard; hard-working
坚持 | jiānchí | to keep at it
提高 | tígāo | to improve, to raise
水平 | shuǐpíng | level, standard
极 | jí | extremely, to the highest degree
米 | mǐ | metre
身高 | shēngāo | body height
一样 | yíyàng | the same
声 | shēng | sound; (measure word for sounds)
一定 | yídìng | definitely
只要 | zhǐyào | as long as`),
  grammar: [
    {
      title: 'As … as: 跟 … 一样',
      pattern: 'A + 跟 + B + 一样 (+ adjective)',
      body: [
        '**一样** is “the same”. With an adjective after it, it means “just as …”: 我跟他**一样**高.',
        'The negative is 不一样: 我们的水平**不一样**.',
      ],
      examples: sentences(`
我 跟 哥哥 一样 高。 | I am as tall as my older brother.
我们 的 爱好 不 一样。 | Our hobbies are different.`),
      checks: [
        { id: 'r31-1', kind: 'judge', q: 'Which sentence is correct?', en: 'She runs as fast as I do. (She is as fast as me.)', options: ['她跟我一样快。', '她一样快跟我。', '她跟我快一样。'], why: '跟 and the other person first, then 一样, then the adjective.' },
        { id: 'r31-2', kind: 'gap', q: '他的手机跟我的 ___ 。', en: 'His phone is the same as mine.', options: ['一样', '一起', '一直'], why: '跟 … 一样 is “the same as”.' },
      ],
    },
    {
      title: 'As long as: 只要 … 就',
      pattern: '只要 + condition，就 + result',
      body: [
        '**只要** names a condition that is enough: 只要努力，就能提高, “as long as you work hard you can improve”.',
        '**就** opens the second half and stands after its subject: 只要你去，我**就**去.',
      ],
      examples: sentences(`
只要 坚持， 就 能 提高。 | As long as you keep at it, you can improve.
只要 不 下雨， 我们 就 去 球场。 | As long as it does not rain, we will go to the pitch.`),
      checks: [
        { id: 'r31-3', kind: 'gap', q: '只要你来，我 ___ 高兴。', en: 'As long as you come, I am happy.', options: ['就', '还', '也'], why: '只要 is followed by 就.' },
        { id: 'r31-4', kind: 'judge', q: 'Where does 就 go?', en: 'As long as he comes, we start.', options: ['只要他来，我们就开始。', '只要他来，就我们开始。', '只要就他来，我们开始。'], why: '就 follows the subject of the second half.' },
      ],
    },
    {
      title: 'Extremely: adjective + 极了',
      pattern: 'adjective + 极了',
      body: [
        '**极了** after an adjective is a strong “extremely”: 好**极了**, “excellent”.',
        'It already says “very”, so 很 and 非常 are left out.',
      ],
      examples: sentences(`
今天 的 比赛 好看 极 了！ | Today's match was great to watch!
我 累 极 了。 | I am extremely tired.`),
      checks: [
        { id: 'r31-5', kind: 'judge', q: 'Which sentence is correct?', en: 'I am extremely happy.', options: ['我高兴极了。', '我很高兴极了。', '我极了高兴。'], why: '极了 follows the adjective, without 很.' },
        { id: 'r31-6', kind: 'judge', q: 'What does 贵极了 mean?', en: '贵极了', options: ['extremely expensive', 'not very expensive', 'more expensive'], why: '极了 is “extremely”.' },
      ],
    },
  ],
  sentences: sentences(`
我 想 参加 学校 的 运动会。 | I would like to take part in the school sports day.
他 是 一 名 网球 运动员。 | He is a tennis player.
比赛 几 点 开始？ | What time does the match start?
我们 去 体育馆 打 羽毛球 吧。 | Let's go to the sports hall and play badminton.
我 的 身高 是 一 米 七。 | My height is one metre seventy.
他 跳 得 很 高。 | He jumps high.
球场 上 有 很 多 人。 | There are many people on the pitch.
他 得分 了！ | He has scored!
她 的 汉语 水平 很 高。 | Her level of Chinese is high.
你 一定 能 完成。 | You can definitely complete it.
努力 学习 能 提高 水平。 | Studying hard can improve your level.
我 每 天 坚持 跑步。 | I keep running every day.
下午 有 体育 课。 | There is a PE lesson in the afternoon.
我 听见 了 一 声 “你好”。 | I heard a “hello”.
这 两 条 裤子 一样 长。 | These two pairs of trousers are the same length.`),
  dialogue: {
    title: 'Tomorrow’s match',
    lines: [
      { who: 'Anna', t: '你 知道 吗？ 明天 有 羽毛球 比赛。', en: 'Did you know? There is a badminton match tomorrow.' },
      { who: 'Li Ming', t: '知道， 我 要 参加。', en: 'Yes, I am taking part.' },
      { who: 'Anna', t: '真 的 吗？ 你 的 水平 怎么样？', en: 'Really? How good are you?' },
      { who: 'Li Ming', t: '跟 我 的 同学 一样， 不 太 高。', en: 'The same as my classmates, not very good.' },
      { who: 'Anna', t: '没关系， 只要 努力， 就 能 得分。', en: 'Never mind, as long as you try hard you can score.' },
      { who: 'Li Ming', t: '谢谢！ 你 一定 要 来 体育馆 看 啊！', en: 'Thank you! You definitely have to come to the sports hall and watch!' },
    ],
    questions: [
      { q: 'What is Li Ming doing tomorrow?', options: ['Playing badminton', 'Watching a tennis match', 'Running'] },
      { q: 'What does he ask Anna to do?', options: ['Come and watch', 'Play with him', 'Help him train'] },
    ],
  },
}
