import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch23: Chapter = {
  id: 'c23',
  level: 2,
  title: 'In and out, up and down',
  zh: '请进来',
  goal: 'Tell people where to go, and say where things are inside, on top and below.',
  sounds: {
    title: 'zh and ch',
    body: [
      'The tongue is curled back for both. As with z and c, only the air differs.',
      '**zh** is close to “j” in “jerk”, without air: 住 zhù. **ch** has a clear puff: 穿 chuān.',
    ],
    groups: soundGroups(`
住 zhù, 触 chù
中 zhōng, 冲 chōng
直 zhí, 迟 chí
专 zhuān, 穿 chuān
周 zhōu, 抽 chōu`),
  },
  words: words(`
出 | chū | to exit, to leave (a room, a building)
出来 | chūlái | to come out
进来 | jìnlái | to come in
进去 | jìnqù | to go in
上来 | shànglái | to come up
上去 | shàngqù | to go up
下来 | xiàlai | to come down
下去 | xiàqù | to go down
过来 | guòlái | to come over
过去 | guòqù | to go over
起来 | qǐlai | to get up
门 | mén | door
打开 | dǎkāi | to open up (a door, a book, a file)
楼 | lóu | building; floor
面 | miàn | side (ending of place words)
里面 | lǐmiàn | the inside
上面 | shàngmiàn | the top, the place above
下面 | xiàmiàn | the place underneath`),
  grammar: [
    {
      title: 'Towards me or away from me: 来 and 去',
      pattern: '上 / 下 / 进 / 出 / 回 / 过 + 来 / 去',
      body: [
        'Add **来** when the movement comes towards the speaker, **去** when it goes away.',
        'You are in the room: 请进**来**！ You are both outside: 我们进**去**吧.',
        'The same pair works for up, down, out, back and over: 上来 / 上去, 下来 / 下去, 出来 / 出去, 回来 / 回去, 过来 / 过去.',
      ],
      examples: sentences(`
我 在 楼 上， 你 上来 吧。 | I am upstairs, come up.
外面 冷， 快 进来！ | It is cold outside, come in quickly!`),
      checks: [
        { id: 'laiqu-1', kind: 'judge', q: 'You are in your room and someone knocks. What do you say?', en: 'Come in!', options: ['请进来！', '请进去！', '请出去！'], why: 'The visitor moves towards you, so 来.' },
        { id: 'laiqu-2', kind: 'judge', q: 'You are upstairs. Your friend is down in the street. What do you say on the phone?', en: 'Wait for me, I am coming down.', options: ['你等我，我下去。', '你等我，我上去。', '你等我，我上来。'], why: 'You move down and away from where you are now, so 下去.' },
      ],
    },
    {
      title: 'How someone moves: 跑出来',
      pattern: '走 / 跑 / 拿 + 进来, 出去, 过来 …',
      body: [
        'Put the way of moving first and the direction after it: 跑出来, “come running out”; 走过去, “walk over”.',
        'With 拿 you move a thing: 拿出来, “take out”.',
      ],
      examples: sentences(`
他 从 商店 里 走 出来 了。 | He walked out of the shop.
她 从 书包 里 拿 出来 一 本 书。 | She took a book out of her school bag.`),
      checks: [
        { id: 'dir-1', kind: 'judge', q: 'Which sentence is correct?', en: 'The dog came running over.', options: ['狗跑过来了。', '狗过来跑了。', '狗过跑来了。'], why: 'First how it moves (跑), then the direction (过来).' },
        { id: 'dir-2', kind: 'gap', q: '他从房间里走 ___ 了。', en: 'He came walking out of the room.', options: ['出来', '进去', '起来'], why: '从 … 里 is “from inside”, so the direction is out.' },
      ],
    },
    {
      title: 'Place words with 面',
      pattern: '上 / 下 / 里 / 外 / 前 / 后 + 面',
      body: [
        '**面** means “side” and turns a direction into a place: 里面 is “the inside”.',
        'After a noun you can use the long or the short form: 书包里 and 书包里面 mean the same.',
        'On its own, without a noun, use the long form: 他在里面, “he is inside”.',
      ],
      examples: sentences(`
里面 有 人 吗？ | Is there anyone inside?
下面 是 超市。 | There is a supermarket below.`),
      checks: [
        { id: 'mian-1', kind: 'judge', q: 'Which sentence is correct?', en: 'The cat is under the table.', options: ['猫在桌子下面。', '猫在下面桌子。', '下面猫在桌子。'], why: 'The place word follows the noun.' },
        { id: 'mian-2', kind: 'gap', q: '他不在外面，在 ___ 。', en: 'He is not outside, he is inside.', options: ['里面', '里', '进去'], why: 'Without a noun before it you need the long form.' },
      ],
    },
    {
      title: 'Floors: 楼',
      pattern: 'number + 楼 · 楼上 / 楼下',
      body: [
        '**楼** is a building of several floors, and also a floor: 五楼. China counts the ground floor as 一楼, so 二楼 is the British first floor.',
        '**楼上** is “upstairs” and **楼下** “downstairs”.',
      ],
      examples: sentences(`
教室 在 三 楼。 | The classroom is on the third floor.`),
      checks: [
        { id: 'lou-1', kind: 'judge', q: 'You enter a building from the street. Which floor are you on?', en: 'the ground floor', options: ['一楼', '二楼', '零楼'], why: 'Counting starts with 一楼 at street level.' },
      ],
    },
  ],
  sentences: sentences(`
请 进来！ | Please come in!
我们 进去 吧。 | Let us go in.
快 过来！ | Come over here quickly! | 你 快 过来！
我 在 楼 下 等 你。 | I will wait for you downstairs. | 我 在 楼 下 等 你 吧。
他 住 在 五 楼。 | He lives on the fifth floor. | 他 住 五 楼。
请 打开 门。 | Please open the door. | 请 开 门。
手机 在 书包 里面。 | The phone is inside the school bag. | 手机 在 书包 里。
猫 在 椅子 下面。 | The cat is under the chair. | 猫 在 椅子 下。
我 的 笔 在 本子 上面。 | My pen is on top of the notebook. | 我 的 笔 在 本子 上。
他 从 教室 里 跑 出来 了。 | He came running out of the classroom.
你 上来 还是 我 下去？ | Are you coming up, or shall I go down?
快 起来， 已经 八 点 了！ | Get up quickly, it is already eight o'clock!
他 走 过去 问 路。 | He walks over to ask the way.
奶奶 下来 了 吗？ | Has grandma come down?
我们 上去 看 一下 吧。 | Let us go up and have a look.
他 还 没 出 教室。 | He has not left the classroom yet.`),
  dialogue: {
    title: 'Where are you?',
    lines: [
      { who: 'Anna', t: '喂， 李明， 我 到 了， 在 楼 下。', en: 'Hello, Li Ming, I have arrived, I am downstairs.' },
      { who: 'Li Ming', t: '你 上来 吧， 我 家 在 六 楼。', en: 'Come up, my home is on the sixth floor.' },
      { who: 'Anna', t: '楼 下 的 门 没 开。', en: 'The door downstairs is not open.' },
      { who: 'Li Ming', t: '你 等 一下， 我 下去。', en: 'Wait a moment, I will come down.' },
      { who: 'Anna', t: '好。 外面 有点儿 冷， 你 快 一点儿！', en: 'All right. It is a bit cold outside, be quick!' },
      { who: 'Li Ming', t: '我 出来 了！ 快 进来 吧。', en: 'I am out! Come in quickly.' },
    ],
    questions: [
      { q: 'Why does Li Ming come down?', options: ['The door downstairs is not open', 'Anna does not know the floor', 'He wants to go out'] },
      { q: 'Where does Li Ming live?', options: ['On the sixth floor', 'On the ground floor', 'On the fifth floor'] },
    ],
  },
}
