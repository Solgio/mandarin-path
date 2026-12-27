import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch13: Chapter = {
  id: 'c13',
  level: 1,
  title: 'A day in my life',
  zh: '我的一天',
  goal: 'Describe your day from getting up to going to bed.',
  sounds: {
    title: 'Second or third tone?',
    body: [
      'These two are the easiest to mix up. The **second** tone starts in the middle and goes straight up.',
      'The **third** tone starts low and stays low for most of the syllable. Listen for how low it begins, not only for the rise at the end.',
    ],
    groups: soundGroups(`
国 guó, 果 guǒ
十 shí, 使 shǐ
白 bái, 百 bǎi
图 tú, 土 tǔ
油 yóu, 有 yǒu`),
  },
  words: words(`
起床 | qǐchuáng | to get up
早上 | zǎoshang | early morning
上午 | shàngwǔ | morning (until noon)
中午 | zhōngwǔ | noon, midday
下午 | xiàwǔ | afternoon
晚上 | wǎnshang | evening, night
白天 | báitiān | daytime
早 | zǎo | early; good morning
晚 | wǎn | late
饭 | fàn | meal, cooked rice
早饭 | zǎofàn | breakfast
午饭 | wǔfàn | lunch
晚饭 | wǎnfàn | dinner
做 | zuò | to do, to make
做饭 | zuòfàn | to cook
睡 | shuì | to sleep
睡觉 | shuìjiào | to sleep
上学 | shàngxué | to go to school
下班 | xiàbān | to finish work
天 | tiān | day
小时 | xiǎoshí | hour
分钟 | fēnzhōng | minute (duration)`),
  grammar: [
    {
      title: 'From the large to the small',
      pattern: 'subject + part of the day + clock time + verb',
      body: [
        'When you give several time words, the larger one comes first: 早上七点, “morning, seven o’clock”.',
        'Together they stand before the verb, as you learned in chapter 4: 我早上七点起床.',
      ],
      examples: sentences(`
我 晚上 十 点 睡觉。 | I go to bed at ten in the evening.`),
      checks: [
        { id: 'day-1', kind: 'judge', q: 'Which sentence is correct?', en: 'I get up at six in the morning.', options: ['我早上六点起床。', '我六点早上起床。', '我起床早上六点。'], why: 'The larger unit (早上) comes before the smaller one (六点), and both come before the verb.' },
        { id: 'day-2', kind: 'gap', q: '妈妈 ___ 五点下班。', en: 'Mum finishes work at five in the afternoon.', options: ['下午', '五分钟', '白天小时'], why: 'The part of the day goes right before the clock time.' },
      ],
    },
    {
      title: 'How long: duration after the verb',
      pattern: 'verb + number + 个小时 / 分钟',
      body: [
        '**When** something happens goes before the verb, but **how long** it lasts goes after it: 我睡八个小时.',
        '小时 takes 个: 两**个**小时. 分钟 does not: 十分钟.',
        '“Per day” is 一天: 我一天学习两个小时.',
      ],
      examples: sentences(`
他 睡 八 个 小时。 | He sleeps for eight hours.
我 看 十 分钟 书。 | I read for ten minutes.`),
      checks: [
        { id: 'dur-1', kind: 'judge', q: 'Which sentence is correct?', en: 'I work for eight hours a day.', options: ['我一天工作八个小时。', '我八个小时工作一天。', '我工作一天八小时个。'], why: 'The length of time comes after the verb.' },
        { id: 'dur-2', kind: 'gap', q: '我学习两 ___ 小时。', en: 'I study for two hours.', options: ['个', '点', '分'], why: '小时 needs the measure word 个.' },
      ],
    },
    {
      title: 'While and when: … 的时候',
      pattern: 'action + 的时候， + main sentence',
      body: [
        '**… 的时候** means “when” or “while”. It comes at the end of its part of the sentence, where English puts “when” at the beginning.',
        '吃饭**的时候**他看书, “he reads while eating”.',
      ],
      examples: sentences(`
上班 的 时候 我 很 忙。 | I am busy when I am at work.`),
      checks: [
        { id: 'shihou-1', kind: 'judge', q: 'Which sentence is correct?', en: 'I read while eating.', options: ['吃饭的时候我看书。', '的时候吃饭我看书。', '我看书的吃饭时候。'], why: '的时候 follows the action it describes.' },
        { id: 'shihou-2', kind: 'gap', q: '工作的 ___ 我不喝茶。', en: 'I do not drink tea while working.', options: ['时候', '小时', '点'], why: '的时候 is the fixed way to say “when”.' },
      ],
    },
  ],
  sentences: sentences(`
我 早上 七 点 起床。 | I get up at seven in the morning. | 早上 我 七 点 起床。 | 早上 七 点 我 起床。
你 几 点 睡觉？ | What time do you go to bed?
我 晚上 十 一 点 睡觉。 | I go to bed at eleven at night. | 晚上 十 一 点 我 睡觉。
你 早饭 吃 什么？ | What do you have for breakfast? | 早饭 你 吃 什么？
我 中午 在 公司 吃 午饭。 | I have lunch at the office at noon. | 中午 我 在 公司 吃 午饭。
妈妈 下午 五 点 下班。 | Mum finishes work at five in the afternoon. | 我 妈妈 下午 五 点 下班。
爸爸 晚上 做饭。 | Dad cooks in the evening. | 晚上 爸爸 做饭。
妹妹 八 点 上学。 | My younger sister goes to school at eight. | 我 妹妹 八 点 上学。
我 上午 学习， 下午 工作。 | I study in the morning and work in the afternoon.
我 一 天 学习 两 个 小时。 | I study for two hours a day.
他 白天 睡觉， 晚上 工作。 | He sleeps during the day and works at night.
现在 太 晚 了！ | It is too late now!
吃 饭 的 时候 他 看 书。 | He reads while eating. | 他 吃 饭 的 时候 看 书。
你 晚饭 想 吃 什么？ | What would you like for dinner? | 晚饭 你 想 吃 什么？`),
  dialogue: {
    title: 'Early and late',
    lines: [
      { who: 'Anna', t: '你 早上 几 点 起床？', en: 'What time do you get up in the morning?' },
      { who: 'Li Ming', t: '六 点。 我 七 点 上班。', en: 'At six. I start work at seven.' },
      { who: 'Anna', t: '太 早 了！ 你 几 点 睡觉？', en: 'So early! What time do you go to bed?' },
      { who: 'Li Ming', t: '晚上 十 点。 我 睡 八 个 小时。 你 呢？', en: 'At ten at night. I sleep for eight hours. And you?' },
      { who: 'Anna', t: '我 晚上 工作， 白天 睡觉。', en: 'I work at night and sleep during the day.' },
    ],
    questions: [
      { q: 'What time does Li Ming get up?', options: ['6:00', '7:00', '8:00', '10:00'] },
      { q: 'When does Anna sleep?', options: ['During the day', 'At night', 'At noon'] },
    ],
  },
}
