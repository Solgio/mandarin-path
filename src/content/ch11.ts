import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch11: Chapter = {
  id: 'c11',
  level: 2,
  title: 'Hobbies and sport',
  zh: '你的爱好',
  goal: 'Talk about your hobbies, how well you do them and how often.',
  sounds: {
    title: 'n and l',
    body: [
      'Both have the tip of the tongue behind the upper teeth. For **n** the air comes out through the nose, for **l** past the sides of the tongue.',
      'Pinch your nose to check: **l** still works, **n** does not.',
    ],
    groups: soundGroups(`
你 nǐ, 里 lǐ
您 nín, 林 lín
那 nà, 辣 là
牛 niú, 留 liú
脑 nǎo, 老 lǎo`),
  },
  words: words(`
爱好 | àihào | hobby
运动 | yùndòng | sport; to exercise
跑 | pǎo | to run
跑步 | pǎobù | to go running
游泳 | yóuyǒng | to swim
踢 | tī | to kick, to play (football)
足球 | zúqiú | football
打 | dǎ | to hit, to play (ball games)
篮球 | lánqiú | basketball
跳舞 | tiàowǔ | to dance
唱 | chàng | to sing
歌 | gē | song
听 | tīng | to listen
得 | de | (links a verb to how it is done)
正在 | zhèngzài | in the middle of (doing)
时间 | shíjiān | time
每 | měi | every
天 | tiān | day
经常 | jīngcháng | often
有时 | yǒushí | sometimes
旅游 | lǚyóu | to travel
有意思 | yǒuyìsi | interesting, fun`),
  grammar: [
    {
      title: 'How well you do it: 得',
      pattern: 'verb + 得 + 很 + adjective',
      body: [
        'To say how an action is done, put **得** after the verb and then describe it: 他跑**得**很快, “he runs fast”.',
        'If the verb has an object, say the verb twice: 她**唱**歌**唱**得很好.',
        'The negative goes in the description: 我跑得**不**快.',
        '得 and 的 sound the same but are different words.',
      ],
      examples: sentences(`
你 说 汉语 说 得 很 好。 | You speak Chinese well.
我 跑 得 不 快。 | I do not run fast.`),
      checks: [
        { id: 'de2-1', kind: 'gap', q: '弟弟跑 ___ 很快。', en: 'My younger brother runs fast.', options: ['得', '的', '了'], why: 'After a verb, 得 introduces how the action is done.' },
        { id: 'de2-2', kind: 'judge', q: 'Which sentence is correct?', en: 'She sings well.', options: ['她唱歌唱得很好。', '她唱歌得很好。', '她很好唱得歌。'], why: 'With an object, the verb is repeated before 得.' },
        { id: 'de2-3', kind: 'judge', q: 'Which sentence is correct?', en: 'I do not run fast.', options: ['我跑得不快。', '我不跑得快。', '我跑不得快。'], why: '不 goes with the description after 得.' },
      ],
    },
    {
      title: 'Happening right now: 正在',
      pattern: 'subject + 正在 + verb (+ 呢)',
      body: [
        '**正在** before the verb means the action is going on at this moment: 他正在听歌.',
        'You will often hear **呢** at the end as well. It adds nothing you need to translate.',
      ],
      examples: sentences(`
我们 正在 吃 饭 呢。 | We are eating.
老师 正在 打电话。 | The teacher is on the phone.`),
      checks: [
        { id: 'zhengzai-1', kind: 'judge', q: 'Which sentence is correct?', en: 'I am listening to a song right now.', options: ['我正在听歌。', '我听正在歌。', '我听歌正在。'], why: '正在 comes directly before the verb.' },
      ],
    },
    {
      title: 'Every day: 每 … 都',
      pattern: '每 + (measure word) + noun + 都 + verb',
      body: [
        '**每** is usually supported by **都** before the verb: 我每天都跑步.',
        '天 needs no measure word, but 星期 and most nouns do: 每**个**星期天.',
        '经常 (often) and 有时 (sometimes) also go before the verb.',
      ],
      examples: sentences(`
他 每 天 都 看 书。 | He reads every day.
我 有时 走 路 上班。 | I sometimes walk to work.`),
      checks: [
        { id: 'mei2-1', kind: 'gap', q: '我每天 ___ 喝咖啡。', en: 'I drink coffee every day.', options: ['都', '也', '得'], why: '每 … 都 … go together.' },
        { id: 'mei2-2', kind: 'judge', q: 'Which sentence is correct?', en: 'I often go swimming.', options: ['我经常去游泳。', '我去游泳经常。', '经常去我游泳。'], why: '经常 stands before the verb.' },
      ],
    },
  ],
  sentences: sentences(`
你 的 爱好 是 什么？ | What is your hobby?
我 喜欢 踢 足球。 | I like playing football.
他 跑 得 很 快。 | He runs fast.
她 唱 歌 唱 得 很 好。 | She sings well. | 她 唱 得 很 好。
你 说 汉语 说 得 很 好！ | You speak Chinese well! | 你 汉语 说 得 很 好！
我 每 天 都 跑步。 | I go running every day. | 我 每 天 跑步。
他 正在 听 歌。 | He is listening to a song right now. | 他 正在 听 歌 呢。
弟弟 经常 打 篮球。 | My younger brother often plays basketball. | 我 弟弟 经常 打 篮球。
你 明天 有 时间 吗？ | Do you have time tomorrow? | 明天 你 有 时间 吗？
我 没有 时间 运动。 | I have no time to exercise.
游泳 很 有意思。 | Swimming is fun.
我 想 去 中国 旅游。 | I would like to travel to China.
我 有时 在 家 看 电影。 | I sometimes watch films at home. | 有时 我 在 家 看 电影。`),
  dialogue: {
    title: 'Watching football',
    lines: [
      { who: 'Anna', t: '你 正在 做 什么 呢？', en: 'What are you doing?' },
      { who: 'Li Ming', t: '我 正在 看 足球。 你 喜欢 足球 吗？', en: 'I am watching football. Do you like football?' },
      { who: 'Anna', t: '喜欢！ 我 每 个 星期天 都 踢 足球。', en: 'I do! I play football every Sunday.' },
      { who: 'Li Ming', t: '你 踢 得 怎么样？', en: 'How well do you play?' },
      { who: 'Anna', t: '踢 得 不 好， 我 跑 得 太 慢 了。', en: 'Not well, I run too slowly.' },
      { who: 'Li Ming', t: '明天 我们 一起 踢！', en: 'Let us play together tomorrow!' },
    ],
    questions: [
      { q: 'How often does Anna play football?', options: ['Every Sunday', 'Every day', 'Sometimes'] },
      { q: 'What does she say about herself?', options: ['She runs too slowly', 'She plays very well', 'She has no time'] },
    ],
  },
}
