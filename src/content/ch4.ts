import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch4: Chapter = {
  id: 'c4',
  level: 1,
  title: 'Numbers, dates and time',
  zh: '几点',
  goal: 'Count to 99, tell the time and date, and say how old you are.',
  sounds: {
    title: 'z, c, s and zh, ch, sh',
    body: [
      'For **z, c, s**, the tongue stays flat behind the teeth. **z** is like “ds” in “kids”, **c** like “ts” in “cats” with a puff of air, **s** as in “sun”.',
      'For **zh, ch, sh**, curl the tongue back, as you learned in chapter 2.',
      'This matters for numbers: 四 **sì** (four) and 十 **shí** (ten) differ in both the consonant and the tone.',
    ],
    groups: soundGroups(`
四 sì, 是 shì
字 zì, 志 zhì
草 cǎo, 炒 chǎo
三 sān, 山 shān
早 zǎo, 找 zhǎo`),
  },
  words: words(`
二 | èr | two (the number)
四 | sì | four
五 | wǔ | five
六 | liù | six
七 | qī | seven
八 | bā | eight
九 | jiǔ | nine
十 | shí | ten
岁 | suì | years old
多 | duō | many; how (+ adjective)
大 | dà | big; old (age)
今天 | jīntiān | today
明天 | míngtiān | tomorrow
昨天 | zuótiān | yesterday
现在 | xiànzài | now
点 | diǎn | o'clock
半 | bàn | half
分 | fēn | minute
月 | yuè | month
号 | hào | day of the month
星期 | xīngqī | week
星期天 | xīngqītiān | Sunday
时候 | shíhou | time, moment
上班 | shàngbān | to go to work, to start work`),
  grammar: [
    {
      title: 'Building numbers',
      pattern: 'tens + 十 + units',
      body: [
        'Numbers up to 99 are built from one to ten. 十一 is 10+1 = 11, 二十 is 2×10 = 20, 二十五 is 25.',
        'Use **二** when counting and inside numbers such as 二十. Use **两** before a measure word, and for two o’clock.',
      ],
      examples: sentences(`
十 二 | twelve
三 十 六 | thirty-six
九 十 九 | ninety-nine`),
      checks: [
        { id: 'num-1', kind: 'judge', q: 'Which one is 42?', en: 'forty-two', options: ['四十二', '二十四', '四二十'], why: 'Four tens (四十) and then two (二).' },
        { id: 'num-2', kind: 'judge', q: 'Which one is 15?', en: 'fifteen', options: ['十五', '五十', '一五'], why: 'Ten and then five. 五十 is 50.' },
        { id: 'num-3', kind: 'gap', q: '现在 ___ 点。', en: 'It is two o’clock now.', options: ['两', '二'], why: 'Two o’clock is always 两点.' },
      ],
    },
    {
      title: 'Time, dates and age without 是',
      pattern: 'subject + number expression',
      body: [
        'With clock times, dates and ages you usually leave out 是: 现在三点, 今天星期五, 我二十岁.',
        'The negative does need it: 今天**不是**星期五.',
        'Dates go from large to small, month before day: 八月九号 is 9 August. Weekdays are numbered from Monday: 星期一. Sunday is 星期天.',
        'Ask a person’s age with **多大**: 你多大？',
      ],
      examples: sentences(`
现在 三 点 半。 | It is half past three.
今天 八 月 九 号。 | Today is 9 August.
我 二 十 岁。 | I am twenty years old.`),
      checks: [
        { id: 'time-1', kind: 'judge', q: 'Which sentence is correct?', en: 'Today is not Friday.', options: ['今天不是星期五。', '今天不星期五。', '不今天星期五。'], why: '是 can be left out in the positive sentence, but the negative needs 不是.' },
        { id: 'time-2', kind: 'judge', q: 'Which one is 6 October?', en: '6 October', options: ['十月六号', '六号十月', '六月十号'], why: 'Chinese goes from the larger unit to the smaller one: month, then day.' },
        { id: 'time-3', kind: 'gap', q: '你多 ___ ？', en: 'How old are you?', options: ['大', '岁', '好'], why: '多大 literally asks “how big?” and is used for age.' },
      ],
    },
    {
      title: 'Time comes before the verb',
      pattern: 'subject + time + verb',
      body: [
        'A time expression goes **before** the verb, never at the end as in English: 他两点上班, “he starts work at two”.',
        'It can stand before or after the subject: 明天我不上班 and 我明天不上班 are both fine.',
        '“When” is **什么时候**, and it takes the same position as the answer.',
      ],
      examples: sentences(`
我 九 点 上班。 | I start work at nine.
你 什么 时候 上班？ | When do you start work?`),
      checks: [
        { id: 'order-1', kind: 'judge', q: 'Which sentence is correct?', en: 'I start work at eight.', options: ['我八点上班。', '我上班八点。', '上班我八点。'], why: 'The time goes before the verb.' },
        { id: 'order-2', kind: 'judge', q: 'Which sentence is correct?', en: 'When do you start work tomorrow?', options: ['你明天什么时候上班？', '你上班明天什么时候？', '什么时候上班你明天？'], why: 'Time expressions stay between the subject and the verb, larger before smaller.' },
      ],
    },
  ],
  sentences: sentences(`
现在 几 点？ | What time is it now?
现在 三 点 半。 | It is half past three now.
现在 十 点 十 分。 | It is ten past ten now.
今天 星期 几？ | What day of the week is it today?
今天 星期 五。 | Today is Friday. | 今天 是 星期 五。
明天 星期天。 | Tomorrow is Sunday. | 明天 是 星期天。
今天 几 月 几 号？ | What is the date today? | 今天 几 号？
今天 八 月 九 号。 | Today is 9 August. | 今天 是 八 月 九 号。
昨天 不 是 星期 四。 | Yesterday was not Thursday.
你 多 大？ | How old are you?
我 二 十 岁。 | I am twenty years old.
他 两 点 上班。 | He starts work at two o'clock.
你 什么 时候 上班？ | When do you start work?
我 星期 六 不 上班。 | I do not work on Saturday. | 星期 六 我 不 上班。`),
  dialogue: {
    title: 'Saturday morning',
    lines: [
      { who: 'Anna', t: '现在 几 点？', en: 'What time is it now?' },
      { who: 'Li Ming', t: '现在 八 点 半。', en: 'It is half past eight.' },
      { who: 'Anna', t: '你 今天 上班 吗？', en: 'Are you working today?' },
      { who: 'Li Ming', t: '今天 星期 六， 我 不 上班。', en: 'Today is Saturday, I am not working.' },
      { who: 'Anna', t: '你 什么 时候 上班？', en: 'When do you work?' },
      { who: 'Li Ming', t: '星期 一 九 点。', en: 'Monday at nine.' },
    ],
    questions: [
      { q: 'What time is it?', options: ['8:30', '8:00', '9:00', '9:30'] },
      { q: 'When does Li Ming work next?', options: ['Monday', 'Saturday', 'Sunday'] },
    ],
  },
}
