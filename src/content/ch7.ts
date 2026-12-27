import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch7: Chapter = {
  id: 'c7',
  level: 2,
  title: 'What did you do yesterday?',
  zh: '你去哪儿了',
  goal: 'Talk about what you did, what you did not do, and when.',
  sounds: {
    title: 'e and uo',
    body: [
      '**e** as in 喝 hē is said far back in the mouth with the lips spread, a little like “uh”.',
      '**uo** starts with rounded lips and then opens: 做 zuò, 多 duō.',
      'Watch your lips in a mirror: spread for **e**, round for **uo**.',
    ],
    groups: soundGroups(`
歌 gē, 锅 guō
特 tè, 拓 tuò
和 hé, 活 huó
德 dé, 夺 duó
课 kè, 阔 kuò`),
  },
  words: words(`
*没 | méi | did not, have not
已经 | yǐjīng | already
完 | wán | to finish (after a verb)
一起 | yīqǐ | together
出去 | chūqù | to go out
回来 | huílai | to come back
咖啡 | kāfēi | coffee
商场 | shāngchǎng | shopping centre
忘 | wàng | to forget
进 | jìn | to enter
出门 | chūmén | to leave the house
回去 | huíqu | to go back
饭馆 | fànguǎn | small restaurant
奶茶 | nǎichá | milk tea
洗 | xǐ | to wash
拿 | ná | to take, to hold
书包 | shūbāo | school bag
事情 | shìqing | matter, affair`),
  grammar: [
    {
      title: 'Completed actions with 了',
      pattern: 'verb + 了 + number + object · sentence + 了',
      body: [
        'Chinese verbs have no past tense. **了** shows that an action is completed.',
        'When the object has a number, put 了 right after the verb: 我买**了**两件衣服.',
        'With a simple object or a place, 了 usually goes at the end: 他去学校**了**.',
        'To ask, add 吗: 你吃饭了吗？ This is also a friendly greeting.',
      ],
      examples: sentences(`
我 买 了 三 个 苹果。 | I bought three apples.
他 去 公司 了。 | He went to the office.`),
      checks: [
        { id: 'le-1', kind: 'gap', q: '我买 ___ 两件衣服。', en: 'I bought two pieces of clothing.', options: ['了', '的', '在'], why: 'The action is completed and the object has a number, so 了 follows the verb.' },
        { id: 'le-2', kind: 'judge', q: 'Which sentence is correct?', en: 'She went to the shopping centre.', options: ['她去商场了。', '她了去商场。', '她去了吗商场。'], why: 'With a simple place, 了 goes at the end of the sentence.' },
      ],
    },
    {
      title: 'Saying it did not happen',
      pattern: 'subject + 没 + verb (no 了)',
      body: [
        'Use **没**, not 不, for something that did not happen: 我没去.',
        '没 and 了 do not go together here. 我没去了 is wrong.',
        'Compare: 我**不**去 means “I am not going”. 我**没**去 means “I did not go”.',
      ],
      examples: sentences(`
老师 没 来。 | The teacher did not come.
我 昨天 没 出去。 | I did not go out yesterday.`),
      checks: [
        { id: 'mei-1', kind: 'gap', q: '昨天我 ___ 上班。', en: 'I did not work yesterday.', options: ['没', '不', '了'], why: 'It is about something that did not happen in the past, so use 没.' },
        { id: 'mei-2', kind: 'judge', q: 'Which sentence is correct?', en: 'He did not come back.', options: ['他没回来。', '他没回来了。', '他不回来了吗。'], why: 'After 没 there is no 了.' },
      ],
    },
    {
      title: 'Finished: verb + 完',
      pattern: 'verb + 完 (+ object) + 了',
      body: [
        '**完** after a verb says that the action is finished: 看**完**, 吃**完**, 做**完**.',
        'Compare 我看书了, “I read”, with 我看完书了, “I have finished the book”. The negative takes 没: 我没做完.',
      ],
      examples: sentences(`
我 吃 完 了。 | I have finished eating.
他 没 做 完。 | He has not finished doing it.`),
      checks: [
        { id: 'wan-1', kind: 'gap', q: '我洗 ___ 衣服了。', en: 'I have finished washing the clothes.', options: ['完', '拿', '进'], why: '完 after the verb marks the action as finished.' },
        { id: 'wan-2', kind: 'judge', q: 'Which sentence is correct?', en: 'I have not finished reading.', options: ['我没看完。', '我不看完了。', '我看没完书了。'], why: '没 goes before the verb, and 完 stays after it.' },
      ],
    },
  ],
  sentences: sentences(`
我 昨天 买 了 一 件 衣服。 | I bought a piece of clothing yesterday. | 昨天 我 买 了 一 件 衣服。
我们 去 商场 了。 | We went to the shopping centre.
你 吃 饭 了 吗？ | Have you eaten?
我 昨天 没 去 上班。 | I did not go to work yesterday. | 昨天 我 没 去 上班。
他 已经 回来 了。 | He has already come back.
她 给 我 一 杯 咖啡。 | She gives me a cup of coffee.
我们 一起 做 饭。 | We cook together.
你 昨天 晚上 出去 了 吗？ | Did you go out last night? | 昨天 晚上 你 出去 了 吗？
我 忘 了。 | I forgot.
老师 没 来。 | The teacher did not come.
我 看 完 书 了。 | I have finished reading the book.
他 下午 三 点 到。 | He arrives at three in the afternoon. | 下午 三 点 他 到。
我 出门 的 时候 忘 拿 手机 了。 | I forgot to take my phone when I left the house. | 出门 的 时候 我 忘 拿 手机 了。
我们 在 饭馆 喝 奶茶。 | We drink milk tea at the restaurant.
你 什么 时候 回去？ | When are you going back?`),
  dialogue: {
    title: 'Last night',
    lines: [
      { who: 'Li Ming', t: '昨天 晚上 你 去 哪儿 了？', en: 'Where did you go last night?' },
      { who: 'Anna', t: '我 和 朋友 去 商场 了。', en: 'I went to the shopping centre with a friend.' },
      { who: 'Li Ming', t: '你 买 了 什么？', en: 'What did you buy?' },
      { who: 'Anna', t: '我 买 了 两 件 衣服。 你 呢？', en: 'I bought two pieces of clothing. And you?' },
      { who: 'Li Ming', t: '我 没 出去， 我 在 家 做 饭。', en: 'I did not go out, I cooked at home.' },
    ],
    questions: [
      { q: 'What did Anna buy?', options: ['Clothes', 'Coffee', 'Food'] },
      { q: 'What did Li Ming do?', options: ['He cooked at home', 'He went out with a friend', 'He went to work'] },
    ],
  },
}
