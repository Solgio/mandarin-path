import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch79: Chapter = {
  id: 'c79',
  level: 4,
  title: 'Dreams for the future',
  zh: '我的将来',
  goal: 'Talk about plans, changes, experiences and life as a whole.',
  sounds: {
    title: 'jīng: experience, manager, salute',
    body: [
      '**jīnglì** is what you live through, **jīnglǐ** is your boss.',
      'The second syllable decides. Let the fourth tone drop fast.',
    ],
    groups: soundGroups(`
经历 jīnglì, 经理 jīnglǐ, 敬礼 jìnglǐ
世纪 shìjì, 实际 shíjì, 时机 shíjī`),
  },
  words: words(`
将来 | jiānglái | the future; in the future
将要 | jiāngyào | will, to be going to
将 | jiāng | will (written); also marks the object, like bǎ
今后 | jīnhòu | from now on
梦想 | mèngxiǎng | dream, ambition
放弃 | fàngqì | to give up
实际 | shíjì | reality; realistic, actual
实际上 | shíjìshàng | in fact, actually
取得 | qǔdé | to achieve, to obtain
达到 | dádào | to reach (a level, a goal)
加入 | jiārù | to join
改变 | gǎibiàn | to change; change
改 | gǎi | to correct, to alter
困难 | kùnnan | difficulty; difficult
面对 | miànduì | to face
人生 | rénshēng | life (as a whole)
一生 | yìshēng | all one’s life
生 | shēng | to give birth, to be born; raw
经历 | jīnglì | to go through; experience
感受 | gǎnshòu | feeling, impression; to feel
感觉 | gǎnjué | to feel; feeling
感 | gǎn | to feel; sense (in compounds)
既然 | jìrán | since, now that
自 | zì | self; from (written)`),
  grammar: [
    {
      title: 'Since that is so: 既然 … 就',
      pattern: '既然 + known fact，(subject) + 就 + conclusion',
      body: [
        '**既然** starts from something both of you know and draws a conclusion: **既然**你不想去，**就**别去了.',
        '因为 gives a reason the listener may not know. 既然 argues.',
      ],
      examples: sentences(`
既然 来 了， 就 多 坐 一会儿 吧。 | Now that you are here, stay a little longer.
既然 你 喜欢 音乐， 就 不要 放弃。 | Since you love music, do not give it up.`),
      checks: [
        { id: 'h79-1', kind: 'gap', q: '___ 大家都同意，我们就开始吧。', en: 'Since everybody agrees, let\'s begin.', options: ['既然', '虽然', '即使'], why: '既然 … 就 draws a conclusion from a known fact.' },
        { id: 'h79-2', kind: 'judge', q: 'Which sentence is correct?', en: 'Since you are ill, go home.', options: ['既然你病了，就回家吧。', '既然你病了，但是回家吧。', '就你病了，既然回家吧。'], why: '既然 pairs with 就.' },
      ],
    },
    {
      title: 'The written future: 将 and 将要',
      pattern: 'subject + 将 / 将要 + verb',
      body: [
        '**将** and **将要** are 会 and 要 in news and reports: 比赛**将**在北京举行.',
        '**将来** is a time word: **将来**我想当老师.',
        'In formal texts **将** can also replace 把.',
      ],
      examples: sentences(`
会议 将 在 九 点 开始。 | The meeting will begin at nine.
他们 将要 离开 这个 城市。 | They are about to leave this city.`),
      checks: [
        { id: 'h79-3', kind: 'gap', q: '我 ___ 想住在海边。', en: 'In the future I would like to live by the sea.', options: ['将来', '将', '将要'], why: 'You need the time word: 将来.' },
        { id: 'h79-4', kind: 'judge', q: 'Where would you read 明天将下大雪?', en: '明天将下大雪', options: ['in a weather report', 'in a message to a friend', 'on a menu'], why: '将 belongs to formal language.' },
      ],
    },
    {
      title: 'What it feels like: 感觉, 感受, 经历, 经验',
      pattern: '感觉 + sentence · 感受 = deeper · 经历 = events · 经验 = know-how',
      body: [
        '**感觉** is any feeling: 我**感觉**有点儿冷. **感受** goes deeper and lasts.',
        '**经历** is what happened to you. **经验** is what you can do because of it: 工作**经验**.',
      ],
      examples: sentences(`
我 感觉 今天 比 昨天 暖和。 | It feels warmer today than yesterday.
他 给 我们 讲 了 自己 的 经历。 | He told us what he had been through.`),
      checks: [
        { id: 'h79-5', kind: 'gap', q: '她教书二十年了，很有 ___ 。', en: 'She has been teaching for twenty years and has a lot of experience.', options: ['经验', '经历', '感受'], why: 'Know-how is 经验.' },
        { id: 'h79-6', kind: 'judge', q: 'Which one can you 改变?', en: '改变 …', options: ['自己的生活', '一杯茶', '昨天的天气'], why: '改变 changes habits, plans or a life.' },
      ],
    },
  ],
  sentences: sentences(`
我 的 梦想 是 去 世界 各地 旅行。 | My dream is to travel all over the world.
今后 我 要 更 努力。 | From now on I will work harder.
不要 放弃 你 的 梦想！ | Do not give up your dream!
你 的 计划 不 太 实际。 | Your plan is not very realistic.
他 看 起来 很 年轻， 实际上 已经 五 十 岁 了。 | He looks young, but he is actually fifty already.
她 在 比赛 中 取得 了 很 好 的 成绩。 | She achieved a good result in the competition.
他 的 汉语 达到 了 很 高 的 水平。 | His Chinese has reached a high level.
欢迎 你 加入 我们 队！ | Welcome to our team!
我 想 改变 自己 的 习惯。 | I want to change my habits.
老师 正在 改 作业。 | The teacher is correcting homework.
每 个 人 都 会 遇到 困难。 | Everybody meets with difficulties.
面对 问题， 他 总是 很 冷静。 | He is always calm in the face of problems.
人生 就 像 一 次 旅行。 | Life is like a journey.
爷爷 一生 都 住 在 这个 村 里。 | Grandpa has lived in this village all his life.
她 生 了 一 个 女儿。 | She gave birth to a daughter.
看 完 电影， 你 有 什么 感受？ | How do you feel after watching the film?
她 很 有 幽默 感。 | She has a good sense of humour.
自 今天 起， 图书馆 晚上 九 点 关 门。 | From today the library closes at nine in the evening.`),
  dialogue: {
    title: 'In ten years',
    lines: [
      { who: 'Teacher', t: '十 年 以后， 你 将来 的 生活 是 什么 样子？', en: 'In ten years, what will your life look like?' },
      { who: 'Anna', t: '我 的 梦想 是 当 翻译， 去 很 多 国家。', en: 'My dream is to be a translator and go to many countries.' },
      { who: 'Teacher', t: '很 好。 可是 这 条 路 有 很 多 困难。', en: 'Very good. But there are many difficulties on this road.' },
      { who: 'Anna', t: '我 知道。 既然 选择 了， 我 就 不 会 放弃。', en: 'I know. Now that I have chosen it I will not give up.' },
      { who: 'Teacher', t: '李明， 你 呢？', en: 'And you, Li Ming?' },
      { who: 'Li Ming', t: '我 想 加入 安娜 的 公司。 她 翻译， 我 做 饭！', en: 'I want to join Anna\'s company. She translates and I cook!' },
    ],
    questions: [
      { q: 'What does Anna want to be?', options: ['A translator', 'A teacher', 'A cook'] },
      { q: 'What does Li Ming want?', options: ['To work with Anna', 'To travel alone', 'To open a school'] },
    ],
  },
}
