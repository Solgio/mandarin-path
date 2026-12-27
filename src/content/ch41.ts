import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch41: Chapter = {
  id: 'c41',
  level: 3,
  title: 'A day at the zoo',
  zh: '去动物园',
  goal: 'Talk about animals, take photos and say what frightens you.',
  sounds: {
    title: 'iong and ong',
    body: [
      '**iong** starts with a smile that turns round: 胸 xiōng.',
      '**ong** is round from the start: 松 sōng.',
      '用 yòng is “i” plus “ong” said quickly.',
    ],
    groups: soundGroups(`
胸 xiōng, 松 sōng
穷 qióng, 虫 chóng
用 yòng, 弄 nòng
熊 xióng, 宏 hóng`),
  },
  words: words(`
动物 | dòngwù | animal
动物园 | dòngwùyuán | zoo
大熊猫 | dàxióngmāo | giant panda
马 | mǎ | horse
牛 | niú | cow, ox
羊 | yáng | sheep, goat
照 | zhào | to take (a photo); to shine
照相 | zhàoxiàng | to have a photo taken
照片 | zhàopiàn | photo
相机 | xiàngjī | camera
拍照 | pāizhào | to take pictures
公园 | gōngyuán | park
花园 | huāyuán | garden
园 | yuán | garden, place for … (in compounds)
害怕 | hàipà | to be afraid
怕 | pà | to fear
养 | yǎng | to keep (animals), to raise
种 | zhǒng | kind, type (measure word)
特别 | tèbié | special; especially
只有 | zhǐyǒu | only if; there is only
子 | zi | (noun ending)`),
  grammar: [
    {
      title: 'Only if: 只有 … 才',
      pattern: '只有 + condition，才 + result',
      body: [
        '**只有** names the one condition that works, and **才** follows: **只有**努力，**才**能提高.',
        'Compare 只要 … 就: there the condition is enough, but others may work too.',
        'Alone, 只有 is “there is only”: 我只有十块钱.',
      ],
      examples: sentences(`
只有 在 中国， 才 能 看见 这 种 动物。 | Only in China can you see this kind of animal.
我 只有 一 张 照片。 | I have only one photo.`),
      checks: [
        { id: 'z41-1', kind: 'gap', q: '只有有票，___ 能进去。', en: 'You can go in only if you have a ticket.', options: ['才', '就', '也'], why: '只有 goes with 才.' },
        { id: 'z41-2', kind: 'gap', q: '只要有票，___ 能进去。', en: 'As long as you have a ticket you can go in.', options: ['就', '才', '还'], why: '只要 goes with 就.' },
      ],
    },
    {
      title: 'Especially: 特别',
      pattern: '特别 + adjective / verb · 特别的 + noun',
      body: [
        'Before an adjective or 喜欢, **特别** is a strong “very”: **特别**可爱.',
        'As an adjective it is “special”: 一个**特别的**地方.',
      ],
      examples: sentences(`
大熊猫 特别 可爱。 | Pandas are especially cute.
我 特别 喜欢 马。 | I especially like horses.`),
      checks: [
        { id: 'z41-3', kind: 'judge', q: 'Which sentence is correct?', en: 'This park is especially big.', options: ['这个公园特别大。', '这个公园大特别。', '这个公园很特别大。'], why: '特别 stands before the adjective and replaces 很.' },
        { id: 'z41-4', kind: 'judge', q: 'What is 一个特别的人?', en: '一个特别的人', options: ['a special person', 'a very big person', 'another person'], why: 'Before a noun with 的 it is “special”.' },
      ],
    },
    {
      title: 'The ending 子',
      pattern: 'noun + 子 (zi)',
      body: [
        'Many nouns end in **子**: 桌子, 椅子, 裤子, 筷子, 房子, 瓶子. It has no meaning of its own and no tone.',
        'It cannot be left out: a chair is always 椅子.',
        'As a word with a tone, 子 zǐ means “child, son”.',
      ],
      examples: sentences(`
“杯子” 的 “子” 是 什么 意思？ | What does the 子 in 杯子 mean?`),
      checks: [
        { id: 'z41-5', kind: 'gap', q: '我想买一条新裤 ___ 。', en: 'I would like to buy new trousers.', options: ['子', '儿', '们'], why: 'Trousers are 裤子.' },
        { id: 'z41-6', kind: 'judge', q: 'What does 子 do in 杯子?', en: '杯子', options: ['It only makes a noun.', 'It means “small”.', 'It means “many”.'], why: '子 is an ending without its own meaning.' },
      ],
    },
  ],
  sentences: sentences(`
星期天 我们 去 动物园 吧。 | Let's go to the zoo on Sunday.
大熊猫 正在 吃 东西。 | The panda is eating.
草地 上 有 牛 和 羊。 | There are cows and sheep on the meadow.
你 会 骑 马 吗？ | Can you ride a horse?
太阳 照 在 草地 上。 | The sun shines on the meadow.
我 忘 了 带 相机。 | I forgot to bring my camera.
这里 不 能 拍照。 | You cannot take pictures here.
她 喜欢 照相。 | She likes having her photo taken.
这 张 照片 真 漂亮。 | This photo is really beautiful.
我 每 天 早上 在 公园 跑步。 | I run in the park every morning.
我 奶奶 的 花园 里 有 很 多 花。 | There are many flowers in my grandma's garden.
我 怕 狗。 | I am afraid of dogs.
别 害怕， 它 很 小。 | Don't be afraid, it is small.
我 家 养 了 两 条 狗。 | We keep two dogs at home.
这 种 鸟 很 少 见。 | This kind of bird is rarely seen.
你 想 养 什么 动物？ | What animal would you like to keep?
“园” 这 个 字 怎么 写？ | How do you write the character 园?`),
  dialogue: {
    title: 'Pandas',
    lines: [
      { who: 'Anna', t: '你 看， 大熊猫！ 真 可爱！', en: 'Look, a panda! It is really cute!' },
      { who: 'Li Ming', t: '别 走 太 近， 小心 一点儿。', en: 'Do not go too near, be a bit careful.' },
      { who: 'Anna', t: '我 不 怕。 你 能 帮 我 拍照 吗？', en: 'I am not afraid. Can you take a picture of me?' },
      { who: 'Li Ming', t: '好， 但是 我 没 带 相机， 用 手机 照 吧。', en: 'Sure, but I have not brought a camera, I will use my phone.' },
      { who: 'Anna', t: '这 张 照片 特别 好！ 谢谢。', en: 'This photo is especially good! Thank you.' },
      { who: 'Li Ming', t: '那边 还 有 马 和 羊， 我们 过去 看 看。', en: 'There are also horses and sheep over there, let’s go and have a look.' },
    ],
    questions: [
      { q: 'What does Li Ming use for the photo?', options: ['His phone', 'A camera', 'Anna’s phone'] },
      { q: 'Which animals do they want to see next?', options: ['Horses and sheep', 'Cows', 'Birds'] },
    ],
  },
}
