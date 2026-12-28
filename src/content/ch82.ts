import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch82: Chapter = {
  id: 'c82',
  level: 4,
  title: 'Everyday routines',
  zh: '日常生活',
  goal: 'Talk about habits, frequency, dates and being late.',
  sounds: {
    title: 'Morning, noon and business',
    body: [
      '**shàngwǔ** falls first, **shāngwù** starts high.',
      'In **rìzi** and **zǎochen** the second syllable is light.',
    ],
    groups: soundGroups(`
上午 shàngwǔ, 商务 shāngwù
姓名 xìngmíng, 性命 xìngmìng`),
  },
  words: words(`
日常 | rìcháng | daily, everyday
日子 | rìzi | day; life, days
早晨 | zǎochen | (early) morning
晚安 | wǎn’ān | good night
困 | kùn | sleepy
正常 | zhèngcháng | normal
理发 | lǐfà | to have a haircut
往往 | wǎngwǎng | often, usually (in such cases)
偶尔 | ǒu’ěr | occasionally
老是 | lǎoshì | always (complaining)
平常 | píngcháng | ordinary; usually
来得及 | láidejí | there is still time
来不及 | láibují | there is not enough time
迟 | chí | late
错过 | cuòguò | to miss (a bus, a chance)
日期 | rìqī | date
月份 | yuèfèn | month
时间表 | shíjiānbiǎo | timetable, schedule
末 | mò | end (of a period)
前后 | qiánhòu | around (a time); front and back
仍 | réng | still (written)
仍然 | réngrán | still
暂时 | zànshí | for the time being, temporary
闻 | wén | to smell
嗯 | èn | mm-hm, yes`),
  grammar: [
    {
      title: 'Often, three ways: 经常, 往往, 老是',
      pattern: '往往 = as a rule in such cases · 老是 = far too often',
      body: [
        '**经常** just says “often” and also works for the future.',
        '**往往** describes what usually happens under certain conditions, and never the future: 周末他**往往**睡到十点.',
        '**老是** complains: 你**老是**迟到！ **偶尔** is “now and then”.',
      ],
      examples: sentences(`
下雨 的 时候， 路 上 往往 会 堵车。 | When it rains there is usually a traffic jam.
你 怎么 老是 忘 带 钥匙？ | Why do you always forget your key?`),
      checks: [
        { id: 'h82-1', kind: 'gap', q: '他 ___ 不听我说话，真讨厌！', en: 'He never listens to me, how annoying!', options: ['老是', '往往', '偶尔'], why: '老是 carries the complaint.' },
        { id: 'h82-2', kind: 'judge', q: 'Which sentence is correct?', en: 'I will come and see you often.', options: ['我以后会经常来看你。', '我以后会往往来看你。', '往往我以后来看你会。'], why: '往往 cannot speak about the future.' },
      ],
    },
    {
      title: 'In time or not: 来得及 and 来不及',
      pattern: '来得及 / 来不及 + verb · 还来得及 · 已经来不及了',
      body: [
        '**来得及** says that there is enough time to do something, **来不及** that there is not.',
        'A verb can follow: **来不及**吃早饭.',
        '**错过** is what happens next: 我**错过**了火车.',
      ],
      examples: sentences(`
别 着急， 现在 去 还 来得及。 | Do not worry, there is still time to go now.
我 起床 晚 了， 来不及 吃 早饭。 | I got up late and have no time for breakfast.`),
      checks: [
        { id: 'h82-3', kind: 'gap', q: '火车五分钟以后开，恐怕 ___ 了。', en: 'The train leaves in five minutes, I am afraid we will not make it.', options: ['来不及', '来得及', '等不到的'], why: '来不及 is “not enough time”.' },
        { id: 'h82-4', kind: 'judge', q: 'What does 还来得及 mean?', en: '还来得及', options: ['There is still time', 'It is too late', 'He is coming back'], why: '来得及 is “in time”.' },
      ],
    },
    {
      title: 'Still: 仍然, 仍 and 还是',
      pattern: 'subject + 仍然 / 仍 + verb',
      body: [
        '**仍然** says that something has not changed. It is more formal than 还是. **仍** is its short form.',
        '**暂时** says the opposite: only for now.',
      ],
      examples: sentences(`
二 十 年 以后， 他 仍然 记得 我 的 名字。 | Twenty years later he still remembered my name.
医生 来 过 了， 但 他 的 体温 仍 很 高。 | The doctor has been, but his temperature is still high.`),
      checks: [
        { id: 'h82-5', kind: 'judge', q: 'Which sentence is correct?', en: 'She is still working there.', options: ['她仍然在那里工作。', '仍然她在那里工作。', '她在那里工作仍然。'], why: '仍然 stands after the subject.' },
        { id: 'h82-6', kind: 'gap', q: '我 ___ 住在朋友家，下个月搬走。', en: 'For the time being I am living at a friend\'s, I am moving out next month.', options: ['暂时', '仍然是', '永远'], why: '暂时 is “for the time being”.' },
      ],
    },
  ],
  sentences: sentences(`
做 饭、 洗 衣服 是 日常 的 事情。 | Cooking and washing are everyday matters.
爷爷 奶奶 的 日子 过 得 很 轻松。 | My grandparents have an easy life.
早晨 的 空气 最 新鲜。 | The air is freshest in the early morning.
晚安， 明天 见！ | Good night, see you tomorrow!
我 困 了， 想 睡觉。 | I am sleepy and want to go to bed.
你 的 体温 很 正常。 | Your temperature is normal.
爸爸 每 个 月 理发 一 次。 | Dad has a haircut once a month.
我 偶尔 喝 一点儿 葡萄酒。 | I occasionally drink a little wine.
这 是 很 平常 的 一 天。 | This is a very ordinary day.
现在 去 太 迟 了。 | It is too late to go now.
我 暂时 住 在 朋友 家。 | For the time being I am staying at a friend's.
我 错过 了 最后 一 班 地铁。 | I missed the last underground.
请 写 上 今天 的 日期。 | Please write today's date.
你 的 生日 在 哪个 月份？ | In which month is your birthday?
火车 时间表 在 大厅 里。 | The train timetable is in the hall.
四 月 末 天气 就 暖和 了。 | At the end of April it gets warm.
新年 前后 飞机 票 很 贵。 | Plane tickets are expensive around New Year.
你 闻 一下， 这 花 真 香！ | Smell this, the flower is so fragrant!
嗯， 我 知道 了。 | Mm-hm, I see.`),
  dialogue: {
    title: 'Too late?',
    lines: [
      { who: 'Mum', t: '八 点 了， 你 怎么 还 在 睡？', en: 'It is eight, why are you still asleep?' },
      { who: 'Li Ming', t: '嗯…… 我 还 很 困。', en: 'Mm… I am still sleepy.' },
      { who: 'Mum', t: '你 老是 晚 睡， 早晨 起 不 来！', en: 'You always go to bed late and cannot get up in the morning!' },
      { who: 'Li Ming', t: '八 点？ 来不及 了！ 我 要 错过 公交车 了！', en: 'Eight? I am not going to make it! I will miss the bus!' },
      { who: 'Mum', t: '来得及。 今天 星期日。', en: 'You have time. Today is Sunday.' },
      { who: 'Li Ming', t: '妈妈！ 那 我 再 睡 一会儿。 晚安！', en: 'Mum! Then I will sleep a bit more. Good night!' },
    ],
    questions: [
      { q: 'What is Mum\'s complaint?', options: ['He goes to bed late', 'He eats too much', 'He forgets things'] },
      { q: 'Why is there no hurry?', options: ['It is Sunday', 'The bus is late', 'It is only six'] },
    ],
  },
}
