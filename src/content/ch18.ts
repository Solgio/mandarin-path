import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch18: Chapter = {
  id: 'c18',
  level: 1,
  title: 'Clothes and prices',
  zh: '买东西',
  goal: 'Shop for clothes, understand prices in the hundreds and ask what you may do.',
  sounds: {
    title: 'h and f',
    body: [
      '**f** is as in English, with the teeth on the lower lip.',
      '**h** is made at the back of the mouth, with a light scraping sound, stronger than in English “hat”.',
    ],
    groups: soundGroups(`
花 huā, 发 fā
黄 huáng, 房 fáng
灰 huī, 非 fēi
湖 hú, 服 fú
红 hóng, 逢 féng`),
  },
  words: words(`
超市 | chāoshì | supermarket
书店 | shūdiàn | bookshop
卖 | mài | to sell
衣服 | yīfu | clothes
件 | jiàn | (measure word for clothes)
穿 | chuān | to wear, to put on
新 | xīn | new
好看 | hǎokàn | good-looking
便宜 | piányi | cheap
少 | shǎo | few, little
一半 | yībàn | half
百 | bǎi | hundred
千 | qiān | thousand
零 | líng | zero
元 | yuán | yuan (written)
对 | duì | right, correct
可以 | kěyǐ | may, can
一下 | yīxià | a moment, briefly (after a verb)
能 | néng | to be able to
第 | dì | (makes “first, second …”)
这里 | zhèlǐ | here
那里 | nàli | there
哪里 | nǎlǐ | where`),
  grammar: [
    {
      title: 'Hundreds and thousands',
      pattern: 'number + 千 + number + 百 + …',
      body: [
        'Just as 二十 is two tens, 三**百** is three hundreds and 五**千** five thousands. 100 is 一百, never only 百.',
        'A gap in the middle is filled with **零**: 105 is 一百**零**五.',
        'Before 百 and 千 you will hear both 两 and 二 for “two”. 两 is more common before 千.',
      ],
      examples: sentences(`
一 百 二 十 | one hundred and twenty
三 百 零 六 | three hundred and six
五 千 | five thousand`),
      checks: [
        { id: 'bai-1', kind: 'judge', q: 'Which one is 250?', en: 'two hundred and fifty', options: ['两百五十', '两千五十', '二十五百'], why: 'Two hundreds and five tens.' },
        { id: 'bai-2', kind: 'judge', q: 'Which one is 408?', en: 'four hundred and eight', options: ['四百零八', '四百八', '四十八百'], why: 'The missing tens are filled with 零. 四百八 would be 480.' },
      ],
    },
    {
      title: 'Three words for “can”',
      pattern: '会 / 能 / 可以 + verb',
      body: [
        '**会**: you learned how. 我会说汉语.',
        '**能**: circumstances make it possible. 你今天能来吗？',
        '**可以**: it is allowed. 我可以看吗？ “May I have a look?”',
      ],
      examples: sentences(`
这里 可以 坐 吗？ | May I sit here?
我 今天 不 能 去。 | I cannot go today.`),
      checks: [
        { id: 'neng-1', kind: 'gap', q: '我 ___ 看这件衣服吗？', en: 'May I look at these clothes?', options: ['可以', '会', '对'], why: 'You are asking for permission, so use 可以.' },
        { id: 'neng-2', kind: 'gap', q: '我很忙，今天不 ___ 来。', en: 'I am busy, I cannot come today.', options: ['能', '会说', '对'], why: 'It is the circumstances that prevent it, so use 能.' },
        { id: 'neng-3', kind: 'gap', q: '你 ___ 写汉字吗？', en: 'Can you write Chinese characters? (Did you learn it?)', options: ['会', '可以吧', '第'], why: 'A learned skill takes 会.' },
      ],
    },
    {
      title: 'First, second, third: 第',
      pattern: '第 + number (+ measure word)',
      body: [
        'Put **第** before a number to make it an ordinal: 第一, 第二, 第三. Use 二 here, not 两.',
        'The measure word follows as usual: 第一**个**, 第二**本**书.',
      ],
      examples: sentences(`
第 一 个 问题 | the first question
这 是 我 的 第 二 本 书。 | This is my second book.`),
      checks: [
        { id: 'di-1', kind: 'judge', q: 'Which sentence is correct?', en: 'the second question', options: ['第二个问题', '第两个问题', '二第个问题'], why: '第 comes first and is followed by 二, not 两.' },
      ],
    },
    {
      title: 'Softening a request: 一下',
      pattern: 'verb + 一下',
      body: [
        '**一下** after a verb means “for a moment” or “just quickly”. It makes a request sound lighter and more polite: 我看**一下**, “I’ll have a quick look”.',
        'An object comes after it: 我可以看一下**那件衣服**吗？',
      ],
      examples: sentences(`
请 来 一下。 | Please come here a moment.
我 问 一下 老师。 | I will just ask the teacher.`),
      checks: [
        { id: 'yixia-1', kind: 'judge', q: 'Which sentence is correct?', en: 'May I have a quick look?', options: ['我可以看一下吗？', '我可以一下看吗？', '一下我可以看吗？'], why: '一下 comes right after the verb.' },
        { id: 'yixia-2', kind: 'gap', q: '请你读 ___ 这个字。', en: 'Please read this character for a moment.', options: ['一下', '一半', '第一'], why: '一下 softens the request.' },
      ],
    },
  ],
  sentences: sentences(`
我 可以 看 一下 吗？ | May I have a quick look?
我 想 买 一 件 新 衣服。 | I would like to buy a new piece of clothing.
这 件 衣服 多少 钱？ | How much is this piece of clothing?
这 件 两 百 块。 | This one is two hundred yuan. | 这 件 二 百 块。 | 这 件 两 百 块 钱。
那 个 超市 卖 水果 吗？ | Does that supermarket sell fruit?
超市 的 东西 很 便宜。 | The things in the supermarket are cheap.
这 件 衣服 真 好看！ | This piece of clothing is really good-looking!
我 可以 看 那 件 吗？ | May I look at that one? (clothing)
你 今天 能 来 吗？ | Can you come today? | 今天 你 能 来 吗？
这里 有 书店 吗？ | Is there a bookshop here?
这 个 电脑 三 千 元。 | This computer is three thousand yuan.
这里 人 很 少。 | There are few people here. | 这里 的 人 很 少。
今天 是 我 第 一 天 上班。 | Today is my first day at work.
我 只 要 一半。 | I only want half.
你 家 在 哪里？ | Where is your home? | 你 的 家 在 哪里？`),
  dialogue: {
    title: 'A new coat',
    lines: [
      { who: 'Anna', t: '请 给 我 看 那 件 衣服， 可以 吗？', en: 'Please show me that piece of clothing, may I?' },
      { who: 'Seller', t: '可以。 这 件 是 新 的， 很 好看。', en: 'Of course. This one is new, it looks good.' },
      { who: 'Anna', t: '对， 我 很 喜欢。 多少 钱？', en: 'Yes, I like it. How much is it?' },
      { who: 'Seller', t: '四 百 块。', en: 'Four hundred yuan.' },
      { who: 'Anna', t: '太 贵 了！ 能 便宜 一点儿 吗？', en: 'Too expensive! Can it be a little cheaper?' },
      { who: 'Seller', t: '三 百 五 十， 可以 吗？', en: 'Three hundred and fifty, all right?' },
      { who: 'Anna', t: '可以， 谢谢！', en: 'All right, thank you!' },
    ],
    questions: [
      { q: 'How much does Anna pay?', options: ['350 yuan', '400 yuan', '450 yuan', '300 yuan'] },
      { q: 'What does she think at first?', options: ['It is too expensive', 'It is not new', 'She does not like it'] },
    ],
  },
}
