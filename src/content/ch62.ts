import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch62: Chapter = {
  id: 'c62',
  level: 4,
  title: 'Match day',
  zh: '精彩的比赛',
  goal: 'Follow a match, cheer, and talk about winning and losing.',
  sounds: {
    title: 'In the end it is the tone',
    body: [
      '**jiūjìng** “after all” and **jiǔjīng** “alcohol” show how much the tones matter.',
      'A third tone in the middle of speech stays low and does not rise.',
    ],
    groups: soundGroups(`
究竟 jiūjìng, 酒精 jiǔjīng
胜利 shènglì, 生理 shēnglǐ
防守 fángshǒu, 放手 fàngshǒu`),
  },
  words: words(`
乒乓球 | pīngpāngqiú | table tennis
排球 | páiqiú | volleyball
球队 | qiúduì | (ball) team
球迷 | qiúmí | (sports) fan
队 | duì | team; line
队员 | duìyuán | team member
队长 | duìzhǎng | team captain
输 | shū | to lose (a match)
赢 | yíng | to win
赢得 | yíngdé | to win, to gain
打败 | dǎbài | to defeat
加油 | jiāyóu | to cheer on; come on!; to refuel
对方 | duìfāng | the other side
受伤 | shòushāng | to be injured
紧张 | jǐnzhāng | nervous, tense
兴奋 | xīngfèn | excited
精彩 | jīngcǎi | splendid, exciting to watch
观众 | guānzhòng | audience, spectators
厉害 | lìhai | awesome; severe
棒 | bàng | great, excellent
强 | qiáng | strong
参赛 | cānsài | to take part in a competition
大赛 | dàsài | big competition
究竟 | jiūjìng | after all, exactly (in questions)
到底 | dàodǐ | after all, exactly (in questions)
操场 | cāochǎng | sports ground, playground
*睡不着 | shuìbuzháo | cannot fall asleep
场 | chǎng | (measure word for matches, shows)`),
  grammar: [
    {
      title: 'So what is it?: 到底 and 究竟',
      pattern: '到底 / 究竟 + question',
      body: [
        'They press for an answer: 你**到底**去不去？ “Are you going or not?”',
        'They go with question words, A不A and 还是, never with 吗.',
        '**究竟** is the more formal of the two.',
      ],
      examples: sentences(`
你们 到底 谁 赢 了？ | So which of you won?
他 究竟 为什么 不 来？ | Why exactly is he not coming?`),
      checks: [
        { id: 'h62-1', kind: 'judge', q: 'Which sentence is correct?', en: 'Do you like it or not?', options: ['你到底喜欢不喜欢？', '你到底喜欢吗？', '你喜欢到底不喜欢？'], why: '到底 does not go with 吗.' },
        { id: 'h62-2', kind: 'gap', q: '这 ___ 是怎么回事？', en: 'What on earth is going on?', options: ['到底', '到处', '到了'], why: '到底 presses for an answer.' },
      ],
    },
    {
      title: 'Win, lose, and by how much: 赢, 输, 比',
      pattern: 'A 赢了 B · A 输给了 B · 3 比 1',
      body: [
        '**赢** takes the loser as its object: 我们**赢**了他们. For losing, the winner follows **给**: 我们**输给**了他们.',
        '**打败** is a stronger word for beating somebody.',
        'Scores are read with **比**: 三**比**一.',
      ],
      examples: sentences(`
我们 三 比 一 赢 了 对方。 | We beat them three to one.
我们 队 输 给 了 二 班。 | Our team lost to class two.`),
      checks: [
        { id: 'h62-3', kind: 'judge', q: '我们输给了他们。 Who won?', en: '我们输给了他们。', options: ['They did', 'We did', 'Nobody'], why: '输给 names the winner.' },
        { id: 'h62-4', kind: 'gap', q: '昨天我们二 ___ 一赢了。', en: 'Yesterday we won two to one.', options: ['比', '和', '跟'], why: 'Scores use 比.' },
      ],
    },
    {
      title: 'Praise: 厉害, 棒, 精彩',
      pattern: 'person + 真厉害 / 真棒 · match, show + 很精彩',
      body: [
        '**厉害** and **棒** praise a person or a result: 你真**棒**！',
        '**精彩** is for something you watch, listen to or read: a match, a show, a story.',
        'After a verb with 得, 厉害 means “badly, a lot”: 咳嗽得很**厉害**.',
      ],
      examples: sentences(`
你 的 汉语 真 棒！ | Your Chinese is great!
这 场 比赛 真 精彩！ | What an exciting match!`),
      checks: [
        { id: 'h62-5', kind: 'gap', q: '昨天的比赛非常 ___ 。', en: 'Yesterday\'s match was exciting.', options: ['精彩', '紧急', '着急'], why: 'A match is 精彩.' },
        { id: 'h62-6', kind: 'judge', q: 'What does 他病得很厉害 mean?', en: '他病得很厉害', options: ['He is very ill', 'He is a great doctor', 'He is better now'], why: 'After 得, 厉害 is “badly”.' },
      ],
    },
  ],
  sentences: sentences(`
很 多 中国 人 会 打 乒乓球。 | Many Chinese people can play table tennis.
女孩儿 们 在 操场 上 打 排球。 | The girls are playing volleyball on the sports ground.
这个 球队 今年 很 强。 | This team is strong this year.
你 真 厉害， 每 次 都 赢！ | You are awesome, you win every time!
爸爸 是 一 个 球迷。 | Dad is a sports fan.
我们 队 有 十 一 个 队员。 | Our team has eleven players.
队长 比赛 的 时候 受伤 了。 | The captain got injured during the match.
她 的 努力 赢得 了 大家 的 尊重。 | Her hard work won everybody's respect.
他 打败 了 世界 第 一。 | He beat the number one in the world.
大家 一起 说： “加油！” | Everybody said together: “Come on!”
考试 以前 我 很 紧张。 | I am nervous before exams.
孩子 们 兴奋 得 睡不着。 | The children are too excited to sleep.
有 五 万 个 观众 看 了 比赛。 | Fifty thousand spectators watched the match.
这 次 一共 有 二 十 个 队 参赛。 | Twenty teams are taking part this time.
下 个 月 有 一 个 汉语 大赛。 | There is a big Chinese competition next month.
输 了 也 没关系， 下 次 再 来。 | It does not matter if we lose, we will try again next time.`),
  dialogue: {
    title: 'Who won?',
    lines: [
      { who: 'Anna', t: '昨天 的 排球 比赛 你 看 了 吗？ 到底 谁 赢 了？', en: 'Did you see the volleyball match yesterday? So who won?' },
      { who: 'Li Ming', t: '我们 队！ 三 比 二， 精彩 极 了！', en: 'Our team! Three to two, it was great!' },
      { who: 'Anna', t: '对方 不 是 很 强 吗？', en: 'Aren\'t the others strong?' },
      { who: 'Li Ming', t: '是 啊， 我们 差点儿 输 了， 队长 还 受伤 了。', en: 'Yes, we nearly lost, and our captain was injured.' },
      { who: 'Anna', t: '啊？ 严重 吗？', en: 'Oh? Is it serious?' },
      { who: 'Li Ming', t: '不 严重。 观众 一直 给 她 加油， 她 坚持 到 了 最后， 真 棒！', en: 'No. The crowd kept cheering her on and she played to the end, fantastic!' },
    ],
    questions: [
      { q: 'Who won the match?', options: ['Li Ming\'s team', 'The other team', 'Nobody'] },
      { q: 'What happened to the captain?', options: ['She got injured but went on playing', 'She left early', 'She came late'] },
    ],
  },
}
