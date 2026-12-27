import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch21: Chapter = {
  id: 'c21',
  level: 2,
  title: 'Meet the family',
  zh: '介绍家人',
  goal: 'Introduce people politely and talk about your family now and in the past.',
  sounds: {
    title: 'iu and iao',
    body: [
      '**iu** is written short, but it is really “i-ou”: 九 jiǔ rhymes with English “yo-yo”.',
      '**iao** opens wide in the middle, close to “yow”: 笑 xiào.',
      'If your jaw drops, you are saying **iao**.',
    ],
    groups: soundGroups(`
九 jiǔ, 脚 jiǎo
秀 xiù, 笑 xiào
流 liú, 聊 liáo
丢 diū, 雕 diāo
求 qiú, 桥 qiáo`),
  },
  words: words(`
爷爷 | yéye | grandpa (father's father)
奶奶 | nǎinai | grandma (father's mother)
丈夫 | zhàngfu | husband
妻子 | qīzi | wife
小孩儿 | xiǎoháir | kid (young child)
男孩儿 | nánháir | boy
女孩儿 | nǚháir | girl
个子 | gèzi | height, build (of a person)
小时候 | xiǎoshíhou | in one's childhood
从小 | cóngxiǎo | since childhood
介绍 | jièshào | to introduce
位 | wèi | (polite measure word for people)
名 | míng | (measure word for people in a role)
姓 | xìng | surname; to be surnamed
姓名 | xìngmíng | full name (on forms)
*李 | Lǐ | Li (a common surname)
跟 | gēn | with
自己 | zìjǐ | oneself`),
  grammar: [
    {
      title: 'Polite introductions: 位 and 姓',
      pattern: '这 / 那 + 位 + 是 … · 您贵姓？',
      body: [
        '**位** replaces 个 when you speak of people with respect: 这位是我的老师.',
        'To ask for a surname politely, say **您贵姓？** Answer with 我**姓** and the surname, never with 贵.',
        '**名** also counts people, but by their role: 五名老师. It sounds a little formal.',
      ],
      examples: sentences(`
那 位 女士 是 谁？ | Who is that lady?
我 姓 李， 叫 李明。 | My surname is Li, I am called Li Ming.`),
      checks: [
        { id: 'wei-1', kind: 'gap', q: '这 ___ 是李先生。', en: 'This is Mr Li. (politely)', options: ['位', '本', '件'], why: '位 is the polite measure word for people. 本 is for books and 件 for clothes.' },
        { id: 'wei-2', kind: 'judge', q: 'Someone asks 您贵姓？ What do you answer?', en: 'My surname is Li.', options: ['我姓李。', '我贵姓李。', '我是姓名。'], why: '贵 is a compliment to the other person, so you leave it out when you speak of yourself.' },
      ],
    },
    {
      title: 'Together with someone: 跟 … 一起',
      pattern: 'A + 跟 + B + 一起 + verb',
      body: [
        '**跟** means “with”. The person comes before the verb, not at the end as in English.',
        '**一起** is often added: 我跟朋友一起去. In this pattern 和 works too.',
      ],
      examples: sentences(`
我 跟 爷爷 一起 吃 晚饭。 | I have dinner with grandpa.`),
      checks: [
        { id: 'gen-1', kind: 'judge', q: 'Which sentence is correct?', en: 'I go to school with my friend.', options: ['我跟朋友一起上学。', '我上学跟朋友一起。', '我一起上学跟朋友。'], why: '“With my friend” stands before the verb.' },
        { id: 'gen-2', kind: 'gap', q: '他 ___ 妻子一起去旅游。', en: 'He is going travelling with his wife.', options: ['跟', '从', '往'], why: '从 is “from” and 往 is “towards”.' },
      ],
    },
    {
      title: 'Childhood: 小时候 and 从小',
      pattern: '小时候 = back then · 从小 = ever since',
      body: [
        '**小时候** is a time that is over: “when I was little”.',
        '**从小** starts in childhood and continues until now: “ever since I was little”.',
      ],
      examples: sentences(`
小时候 我 不 喜欢 吃 菜。 | When I was little I did not like eating vegetables.
他 从小 学 汉语。 | He has been learning Chinese since childhood.`),
      checks: [
        { id: 'xiaoshi-1', kind: 'gap', q: '我 ___ 个子不高，现在很高。', en: 'I was not tall as a child, now I am.', options: ['小时候', '从小', '小时'], why: 'It was true only in the past. 小时 without 候 is “hour”.' },
      ],
    },
    {
      title: 'By oneself: 自己',
      pattern: 'person + 自己 + verb',
      body: [
        '**自己** is “oneself” for every person: 我自己, 你自己, 他自己.',
        'Before the verb it means “without help” or “alone”: 我自己去.',
      ],
      examples: sentences(`
孩子 会 自己 穿 衣服 了。 | The child can get dressed alone now.`),
      checks: [
        { id: 'ziji-1', kind: 'judge', q: 'Which sentence is correct?', en: 'I cook for myself. / I do the cooking myself.', options: ['我自己做饭。', '我做饭自己。', '自己我做饭。'], why: '自己 follows the person and comes before the verb.' },
      ],
    },
  ],
  sentences: sentences(`
我 来 介绍 一下。 | Let me make the introductions.
这 位 是 我 的 老师。 | This is my teacher. (politely) | 这 位 是 我 老师。
请问， 您 贵 姓？ | May I ask your surname? | 您 贵 姓？
我 姓 李。 | My surname is Li.
请 在 这里 写 姓名。 | Please write your full name here. | 请 在 这儿 写 姓名。
我 爷爷 今年 八 十 岁。 | My grandpa is eighty this year. | 爷爷 今年 八 十 岁。 | 我 爷爷 今年 八 十 岁 了。
奶奶 的 身体 很 好。 | Grandma is in good health. | 奶奶 身体 很 好。 | 我 奶奶 身体 很 好。
她 丈夫 是 医生。 | Her husband is a doctor. | 她 的 丈夫 是 医生。
他 跟 妻子 一起 工作。 | He works together with his wife. | 他 和 妻子 一起 工作。
那 个 男孩儿 个子 很 高。 | That boy is tall. | 那 个 男孩儿 很 高。
这 个 女孩儿 从小 喜欢 跳舞。 | This girl has liked dancing since childhood.
我 小时候 很 喜欢 狗。 | I liked dogs a lot when I was little. | 小时候 我 很 喜欢 狗。
小孩儿 都 喜欢 玩。 | All kids like to play.
这 个 学校 有 五 十 名 老师。 | This school has fifty teachers. | 这 个 学校 有 五 十 位 老师。 | 这 个 学校 有 五 十 个 老师。
我 想 自己 做。 | I want to do it myself. | 我 要 自己 做。`),
  dialogue: {
    title: 'Anna visits Li Ming’s family',
    lines: [
      { who: 'Li Ming', t: '我 来 介绍 一下， 这 位 是 我 爷爷。', en: 'Let me introduce you, this is my grandpa.' },
      { who: 'Anna', t: '爷爷， 您 好！ 我 叫 安娜。', en: 'Hello, grandpa! My name is Anna.' },
      { who: 'Grandpa', t: '你 好！ 你 汉语 说 得 真 好。', en: 'Hello! You speak Chinese really well.' },
      { who: 'Anna', t: '谢谢！ 那 个 高 个子 男孩儿 是 谁？', en: 'Thank you! Who is that tall boy?' },
      { who: 'Li Ming', t: '他 是 我 弟弟。 他 从小 爱 打 篮球。', en: 'He is my younger brother. He has loved playing basketball since childhood.' },
      { who: 'Grandpa', t: '李明 小时候 也 喜欢 运动， 现在 只 喜欢 睡觉！', en: 'Li Ming also liked sport as a child, now he only likes sleeping!' },
    ],
    questions: [
      { q: 'Who is the tall boy?', options: ['Li Ming’s younger brother', 'Li Ming’s friend', 'Anna’s classmate'] },
      { q: 'What does grandpa say about Li Ming?', options: ['He used to like sport', 'He has played basketball since childhood', 'He speaks Chinese well'] },
    ],
  },
}
