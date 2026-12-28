import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch52: Chapter = {
  id: 'c52',
  level: 4,
  title: 'Family gatherings',
  zh: '家庭聚会',
  goal: 'Talk about relatives, childhood and getting together.',
  sounds: {
    title: 'Same sounds, different first tone',
    body: [
      'In the first and last rows only the tones change: **bízi** rises, **bēizi** stays high, **bèizi** falls. In the middle row the tones are the same, but **t** has a puff of air and **d** has none.',
      'The ending **zi** is light and takes no tone of its own.',
    ],
    groups: soundGroups(`
被子 bèizi, 鼻子 bízi, 杯子 bēizi
肚子 dùzi, 兔子 tùzi
主人 zhǔrén, 主任 zhǔrèn`),
  },
  words: words(`
父母 | fùmǔ | parents
父亲 | fùqīn | father (formal)
母亲 | mǔqīn | mother (formal)
父子 | fùzǐ | father and son
父女 | fùnǚ | father and daughter
母子 | mǔzǐ | mother and son, mother and child
母女 | mǔnǚ | mother and daughter
孙子 | sūnzi | grandson
孙女 | sūnnǚ | granddaughter
亲戚 | qīnqi | relative (family)
家庭 | jiātíng | family, household
感情 | gǎnqíng | feeling, affection
兄弟 | xiōngdì | brothers
姑娘 | gūniang | girl, young woman
小伙子 | xiǎohuǒzi | young man, lad
童年 | tóngnián | childhood
儿童 | értóng | children (formal)
少年 | shàonián | youth, teenager
回忆 | huíyì | to recall; memory
年底 | niándǐ | end of the year
聚 | jù | to get together
聚会 | jùhuì | party, gathering
聚餐 | jùcān | to have a meal together
热闹 | rènao | lively, full of people
连 | lián | even; to link`),
  grammar: [
    {
      title: 'Even: 连 … 都 / 也',
      pattern: '连 + the extreme case + 都 / 也 + verb',
      body: [
        '**连** names the most surprising example, and **都** or **也** follows: **连**孩子**都**知道.',
        'An object moves to the front as well: 他**连**饭**都**没吃.',
      ],
      examples: sentences(`
连 爷爷 都 来 跳舞 了。 | Even Grandpa came to dance.
我 忙 得 连 饭 都 没 吃。 | I was so busy that I did not even eat.`),
      checks: [
        { id: 'h52-1', kind: 'gap', q: '这个字很难，___ 老师都不认识。', en: 'This character is hard, even the teacher does not know it.', options: ['连', '把', '让'], why: '连 … 都 means “even”.' },
        { id: 'h52-2', kind: 'judge', q: 'Which sentence is correct?', en: 'He does not even know my name.', options: ['他连我的名字都不知道。', '他都不知道连我的名字。', '连他我的名字不知道。'], why: 'The object follows 连 and stands before 都.' },
      ],
    },
    {
      title: 'Formal and everyday family words',
      pattern: '父亲 = 爸爸 · 母亲 = 妈妈 · 父母 = both',
      body: [
        'Use 爸爸 and 妈妈 when you speak to them. **父亲** and **母亲** fit writing and formal talk.',
        'Two short words make a pair: **父子**, **父女**, **母子**, **母女**. The older person always comes first.',
      ],
      examples: sentences(`
我 的 父亲 是 医生， 母亲 是 老师。 | My father is a doctor and my mother is a teacher.
他们 父子 俩 很 像。 | Father and son look very much alike.`),
      checks: [
        { id: 'h52-3', kind: 'judge', q: 'Who are 母女?', en: '母女', options: ['mother and daughter', 'two sisters', 'grandmother and mother'], why: '母 is the mother, 女 the daughter.' },
        { id: 'h52-4', kind: 'judge', q: 'What do you call out when you come home?', en: 'You call your mother.', options: ['妈，我回来了！', '母亲，我回来了！', '父母，我回来了！'], why: '母亲 is too formal for everyday talk.' },
      ],
    },
    {
      title: 'Affection between people: 感情',
      pattern: 'A 跟 B 的感情 + 很好 / 很深',
      body: [
        '**感情** is the bond between people: 他们姐妹俩的**感情**很好.',
        '对 … 有**感情** is said of people and also of places: 我**对**这个地方**有感情**.',
      ],
      examples: sentences(`
我们 兄弟 俩 的 感情 很 好。 | We two brothers are close to each other.`),
      checks: [
        { id: 'h52-5', kind: 'gap', q: '他们夫妻的 ___ 一直很好。', en: 'The couple have always been fond of each other.', options: ['感情', '热情', '事情'], why: '热情 is “warm-hearted”, 事情 “matter”.' },
      ],
    },
  ],
  sentences: sentences(`
你 多 久 回去 看 一 次 父母？ | How often do you go back to see your parents?
奶奶 有 三 个 孙子、 两 个 孙女。 | Grandma has three grandsons and two granddaughters.
过年 的 时候， 我们 去 亲戚 家。 | At New Year we go to our relatives.
她 来自 一 个 大 家庭。 | She comes from a big family.
那个 姑娘 是 你 妹妹 吗？ | Is that girl your little sister?
这个 小伙子 工作 很 努力。 | This young man works hard.
我 的 童年 是 在 北方 过 的。 | I spent my childhood in the north.
六 月 一 号 是 儿童 节。 | The first of June is Children's Day.
他 十 五 岁， 是 一 个 快乐 的 少年。 | He is fifteen, a happy teenager.
照片 让 我 回忆 起 小时候 的 事。 | The photo reminds me of when I was small.
公司 年底 有 晚会。 | The company has a party at the end of the year.
我们 好久 没 聚 了。 | We have not got together for a long time.
周末 同学 聚会， 你 来 吗？ | There is a class party at the weekend, are you coming?
今天 晚上 同事 一起 聚餐。 | Tonight the colleagues are eating together.
亲戚 来 的 时候 家 里 很 热闹。 | When relatives come, the house is full of life.
母女 俩 一边 走 一边 聊天儿。 | Mother and daughter chat as they walk.
母子 俩 正在 看 电视。 | Mother and son are watching television.
父女 俩 都 喜欢 爬 山。 | Father and daughter both like climbing mountains.`),
  dialogue: {
    title: 'The whole family',
    lines: [
      { who: 'Anna', t: '你们 家 年底 聚会 吗？', en: 'Does your family get together at the end of the year?' },
      { who: 'Li Ming', t: '当然， 亲戚 都 来， 非常 热闹。', en: 'Of course, all the relatives come, it is very lively.' },
      { who: 'Anna', t: '有 多少 人？', en: 'How many people?' },
      { who: 'Li Ming', t: '二 十 多 个。 连 住 在 外国 的 叔叔 都 回来。', en: 'More than twenty. Even my uncle who lives abroad comes back.' },
      { who: 'Anna', t: '谁 做 饭？', en: 'Who cooks?' },
      { who: 'Li Ming', t: '我 父亲 和 他 的 两 个 兄弟。 他们 感情 很 好， 一边 做 饭 一边 开玩笑。', en: 'My father and his two brothers. They are close, they joke while they cook.' },
    ],
    questions: [
      { q: 'Who comes from abroad?', options: ['An uncle', 'A grandson', 'A friend'] },
      { q: 'Who cooks?', options: ['Three brothers', 'Grandma', 'Anna'] },
    ],
  },
}
