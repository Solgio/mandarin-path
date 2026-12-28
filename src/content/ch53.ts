import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch53: Chapter = {
  id: 'c53',
  level: 4,
  title: 'Love and happiness',
  zh: '幸福的感觉',
  goal: 'Talk about love, dreams and moving moments.',
  sounds: {
    title: 'x and s, x and sh',
    body: [
      '**x** is made with a flat tongue and a smile. **sh** curls the tongue back.',
      'After **x** the letter u is always **ü**.',
    ],
    groups: soundGroups(`
幸福 xìngfú, 信服 xìnfú, 征服 zhēngfú
小说 xiǎoshuō, 少数 shǎoshù
想象 xiǎngxiàng, 相像 xiāngxiàng`),
  },
  words: words(`
爱情 | àiqíng | love (romantic)
幸福 | xìngfú | happy; happiness
浪漫 | làngmàn | romantic
约 | yuē | to arrange to meet, to invite
约会 | yuēhuì | date, appointment
鲜花 | xiānhuā | fresh flowers
抱 | bào | to hold in one’s arms, to hug
梦 | mèng | dream
做梦 | zuòmèng | to dream
醒 | xǐng | to wake up
永远 | yǒngyuǎn | forever, always
感动 | gǎndòng | to move; moved
感人 | gǎnrén | touching
尊重 | zūnzhòng | to respect
羡慕 | xiànmù | to envy, to admire
心情 | xīnqíng | mood
激动 | jīdòng | excited, stirred
后悔 | hòuhuǐ | to regret
伤心 | shāngxīn | sad, heartbroken
值得 | zhídé | to be worth, to deserve
值 | zhí | to be worth (money); worthwhile
难忘 | nánwàng | unforgettable
美好 | měihǎo | wonderful, fine
从来 | cónglái | always; never (in negative sentences)
不光 | bùguāng | not only (spoken)`),
  grammar: [
    {
      title: 'Never: 从来不 and 从来没',
      pattern: '从来 + 不 + verb · 从来 + 没 + verb + 过',
      body: [
        '**从来不** is a habit: 他**从来不**喝酒.',
        '**从来没 … 过** is experience up to now: 我**从来没**去**过**.',
        '从来 nearly always comes with a negative.',
      ],
      examples: sentences(`
他 从来 不 喝 酒。 | He never drinks alcohol.
我 从来 没 见 过 大 海。 | I have never seen the sea.`),
      checks: [
        { id: 'h53-1', kind: 'gap', q: '我 ___ 没吃过这种水果。', en: 'I have never eaten this kind of fruit.', options: ['从来', '永远', '经常'], why: '从来没 … 过 is “never so far”.' },
        { id: 'h53-2', kind: 'judge', q: 'Which sentence is correct?', en: 'She is never late.', options: ['她从来不迟到。', '她不从来迟到。', '她从来没迟到过吗不。'], why: '从来 stands before 不.' },
      ],
    },
    {
      title: 'Worth it: 值得 and 值',
      pattern: '值得 + verb · 值 + money',
      body: [
        '**值得** comes before a verb: 这本书**值得**看.',
        '**值** comes before a price: 这块手表**值**五千块. On its own, 很**值** means “good value”.',
      ],
      examples: sentences(`
这个 地方 值得 去。 | This place is worth a visit.
这 张 画 值 很 多 钱。 | This picture is worth a lot of money.`),
      checks: [
        { id: 'h53-3', kind: 'gap', q: '这个电影很 ___ 看。', en: 'This film is well worth watching.', options: ['值得', '值', '难忘'], why: 'A verb follows, so 值得.' },
        { id: 'h53-4', kind: 'judge', q: 'Which sentence is correct?', en: 'This car is worth a hundred thousand.', options: ['这辆车值十万块。', '这辆车值得十万块。', '这辆车十万块值得。'], why: '值 takes the price.' },
      ],
    },
    {
      title: 'Moved and moving: 感动 and 感人',
      pattern: 'person + 很感动 · thing + 很感人',
      body: [
        'A **person** is **感动**, a **story** is **感人**.',
        '感动 is also a verb with an object: 他的话**感动**了大家.',
      ],
      examples: sentences(`
这个 故事 很 感人， 我 很 感动。 | This story is touching, I was moved.
不光 女儿 感动 得 哭 了， 爸爸 也 哭 了。 | Not only the daughter was moved to tears, Dad cried too.`),
      checks: [
        { id: 'h53-5', kind: 'gap', q: '我听了他的话，非常 ___ 。', en: 'I was moved by his words.', options: ['感动', '感人', '浪漫'], why: 'The person feels 感动.' },
      ],
    },
  ],
  sentences: sentences(`
爱情 是 什么？ 没有 人 知道。 | What is love? Nobody knows.
爷爷 和 奶奶 过 得 很 幸福。 | Grandpa and Grandma live happily.
在 月亮 下面 跳舞 真 浪漫！ | Dancing under the moon is so romantic!
我 约 了 朋友 一起 吃 饭。 | I have arranged to eat with friends.
他 今天 晚上 有 一 个 约会。 | He has a date this evening.
他 送 给 女朋友 很 多 鲜花。 | He gave his girlfriend a lot of flowers.
妈妈 抱 着 孩子。 | Mum is holding the child in her arms.
昨天 我 做 了 一 个 奇怪 的 梦。 | Yesterday I had a strange dream.
弟弟 做梦 的 时候 说话。 | My little brother talks in his dreams.
我 今天 早上 五 点 就 醒 了。 | I woke up at five this morning.
我 永远 不 会 忘记 你。 | I will never forget you.
夫妻 应该 互相 尊重。 | Husband and wife should respect each other.
大家 都 羡慕 他们 的 爱情。 | Everybody envies their love.
她 今天 心情 不 好。 | She is in a bad mood today.
听 到 这个 新闻， 他 很 激动。 | He was excited to hear the news.
我 后悔 没有 早 一点儿 告诉 你。 | I regret not telling you earlier.
别 伤心 了， 以后 还 有 机会。 | Do not be sad, there will be another chance.
那 是 一 次 难忘 的 旅游。 | That was an unforgettable trip.
祝 你们 有 美好 的 生活！ | I wish you a wonderful life!`),
  dialogue: {
    title: 'The first date',
    lines: [
      { who: 'Wang Fang', t: '昨天 的 约会 怎么样？', en: 'How was the date yesterday?' },
      { who: 'Anna', t: '很 浪漫！ 他 送 了 我 鲜花。', en: 'Very romantic! He gave me flowers.' },
      { who: 'Wang Fang', t: '真 羡慕 你！ 我 男朋友 从来 不 送 花。', en: 'How I envy you! My boyfriend never gives flowers.' },
      { who: 'Anna', t: '可是 他 不光 迟到 了， 还 忘 了 带 钱。', en: 'But he was not only late, he also forgot his money.' },
      { who: 'Wang Fang', t: '那 你 后悔 去 吗？', en: 'So do you regret going?' },
      { who: 'Anna', t: '不 后悔。 他 很 幽默， 我 的 心情 一直 很 好。', en: 'No. He is funny, I was in a good mood all the time.' },
    ],
    questions: [
      { q: 'What did he give Anna?', options: ['Flowers', 'Money', 'A book'] },
      { q: 'Does she regret the date?', options: ['No, he is funny', 'Yes, he was late', 'Yes, he forgot the flowers'] },
    ],
  },
}
