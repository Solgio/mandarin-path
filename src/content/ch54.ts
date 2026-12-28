import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch54: Chapter = {
  id: 'c54',
  level: 4,
  title: 'Renting a flat',
  zh: '租房子',
  goal: 'Rent a flat, describe its rooms and move in.',
  sounds: {
    title: 'ch and c, zh and z',
    body: [
      'Curl the tongue back for **ch** and **zh**. Put it behind the teeth for **c** and **z**.',
      'In long words the difference is easy to lose. Slow down at first.',
    ],
    groups: soundGroups(`
厨房 chúfáng, 出访 chūfǎng
出租 chūzū, 粗俗 cūsú
自愿 zìyuàn, 支援 zhīyuán, 志愿 zhìyuàn`),
  },
  words: words(`
租 | zū | to rent
出租 | chūzū | to rent out
房东 | fángdōng | landlord
房租 | fángzū | rent (money)
客厅 | kètīng | living room
厨房 | chúfáng | kitchen
厕所 | cèsuǒ | toilet
窗 | chuāng | window (in compounds)
窗户 | chuānghu | window
院子 | yuànzi | courtyard, yard
家具 | jiājù | furniture
镜子 | jìngzi | mirror
钥匙 | yàoshi | key
地址 | dìzhǐ | address
对面 | duìmiàn | opposite side
周围 | zhōuwéi | surroundings, around
挂 | guà | to hang
台 | tái | (measure word for machines)
满 | mǎn | full
空 | kōng | empty
正好 | zhènghǎo | just right, just in time
条件 | tiáojiàn | condition, requirement
不过 | búguò | but, however
入住 | rùzhù | to move in, to check in
最终 | zuìzhōng | in the end, finally
交 | jiāo | to hand in, to pay (a bill)`),
  grammar: [
    {
      title: 'Things that hang, stand and lie there',
      pattern: 'place + verb + 着 + thing',
      body: [
        'To describe a room, start with the **place**: 门口, 客厅里.',
        'The verb with **着** says how the thing is there: 客厅里**挂着**一张画.',
        'Without a definite thing: say 一张, 很多, not 这张.',
      ],
      examples: sentences(`
客厅 里 挂 着 一 张 画。 | A picture is hanging in the living room.
门口 放 着 很 多 鞋。 | There are a lot of shoes at the door.`),
      checks: [
        { id: 'h54-1', kind: 'judge', q: 'Which sentence is correct?', en: 'There is a mirror hanging in the bedroom.', options: ['房间里挂着一面镜子。', '一面镜子房间里挂着。', '房间里着挂一面镜子。'], why: 'Place first, then verb + 着, then the thing.' },
        { id: 'h54-2', kind: 'gap', q: '桌子上放 ___ 两把钥匙。', en: 'There are two keys on the table.', options: ['着', '过', '到'], why: '着 describes how things are.' },
      ],
    },
    {
      title: 'Another “but”: 不过',
      pattern: 'A，不过 B',
      body: [
        '**不过** is lighter than 但是 and common in speech: 房子不大，**不过**很干净.',
        'It stands at the beginning of the second half, before the subject.',
      ],
      examples: sentences(`
这个 房子 有点儿 旧， 不过 很 方便。 | This flat is a bit old but convenient.`),
      checks: [
        { id: 'h54-3', kind: 'gap', q: '我想租那个房子，___ 房租太贵了。', en: 'I would like to rent that flat, but the rent is too high.', options: ['不过', '不但', '不用'], why: '不过 is a light “but”.' },
        { id: 'h54-4', kind: 'judge', q: 'Which sentence is correct?', en: 'The kitchen is small, but it is bright and clean.', options: ['厨房很小，不过很干净。', '不过厨房很小，很干净。', '厨房很小，很干净不过。'], why: '不过 opens the second half.' },
      ],
    },
    {
      title: 'Full of: 满',
      pattern: 'verb + 满 + 了 + things · 满 + noun',
      body: [
        'After a verb, **满** says that no space is left: 房间里**放满了**家具.',
        'Its opposite is **空**: 房子是**空**的.',
      ],
      examples: sentences(`
院子 里 放 满 了 花。 | The yard is full of flowers.
这个 箱子 是 空 的。 | This box is empty.`),
      checks: [
        { id: 'h54-5', kind: 'gap', q: '桌子上放 ___ 了书。', en: 'The table is covered with books.', options: ['满', '空', '饱'], why: '饱 is only for people who have eaten enough.' },
        { id: 'h54-6', kind: 'judge', q: 'What does 房间是空的 mean?', en: '房间是空的', options: ['There is nothing in the room', 'The room is clean', 'The room is large'], why: '空 is “empty”.' },
      ],
    },
  ],
  sentences: sentences(`
我 想 租 一 个 离 公司 近 的 房子。 | I would like to rent a flat close to the office.
这个 房子 出租 吗？ | Is this flat for rent?
房东 是 一 位 很 客气 的 老人。 | The landlord is a polite old person.
每 个 月 一 号 交 房租。 | The rent is paid on the first of every month.
厨房 里 有 一 台 新 冰箱。 | There is a new fridge in the kitchen.
请问， 厕所 在 哪儿？ | Excuse me, where is the toilet?
请 把 窗户 打开。 | Please open the window.
窗 外 有 很 多 大 树。 | There are many big trees outside the window.
我们 买 了 新 家具。 | We bought new furniture.
她 每 天 早上 照 镜子。 | She looks in the mirror every morning.
我 忘 了 带 钥匙， 进 不 去。 | I forgot my key and cannot get in.
请 写 下 您 的 地址 和 电话 号码。 | Please write down your address and phone number.
超市 在 银行 对面。 | The supermarket is opposite the bank.
学校 周围 有 很 多 饭馆。 | There are many restaurants around the school.
你 来 得 正好， 我们 刚 要 吃 饭。 | You come just in time, we are about to eat.
这里 的 条件 不错。 | The conditions here are good.
我们 下 个 月 可以 入住。 | We can move in next month.
我们 看 了 十 个 房子， 最终 选 了 这个。 | We looked at ten flats and in the end chose this one.`),
  dialogue: {
    title: 'Looking at the flat',
    lines: [
      { who: 'Landlord', t: '这 是 客厅， 那边 是 厨房。', en: 'This is the living room, the kitchen is over there.' },
      { who: 'Anna', t: '客厅 很 大， 不过 没有 家具。', en: 'The living room is large, but there is no furniture.' },
      { who: 'Landlord', t: '对， 房子 是 空 的， 所以 房租 很 便宜。', en: 'Right, the flat is empty, so the rent is low.' },
      { who: 'Anna', t: '周围 安静 吗？', en: 'Is it quiet around here?' },
      { who: 'Landlord', t: '很 安静， 窗户 对面 是 公园。', en: 'Very quiet, opposite the window is a park.' },
      { who: 'Anna', t: '太 好 了， 我 租！ 什么 时候 能 入住？', en: 'Great, I will take it! When can I move in?' },
    ],
    questions: [
      { q: 'Why is the rent low?', options: ['The flat has no furniture', 'The flat is noisy', 'The kitchen is broken'] },
      { q: 'What can you see from the window?', options: ['A park', 'A supermarket', 'A school'] },
    ],
  },
}
