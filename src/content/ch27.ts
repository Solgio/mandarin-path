import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch27: Chapter = {
  id: 'c27',
  level: 3,
  title: 'Tidying up',
  zh: '打扫房间',
  goal: 'Say what you do with things at home: clean, put away, switch off.',
  sounds: {
    title: 'd and t',
    body: [
      'As with b and p, the difference is only the **puff of air**: t has it, d does not.',
      'The tongue touches just behind the upper teeth, a little further forward than in English.',
      'A sheet of paper before your mouth moves for 踢 tī and stays still for 低 dī.',
    ],
    groups: soundGroups(`
刀 dāo, 掏 tāo
低 dī, 踢 tī
弟 dì, 替 tì
单 dān, 摊 tān
东 dōng, 通 tōng`),
  },
  words: words(`
把 | bǎ | (takes the object before the verb)
打扫 | dǎsǎo | to clean (a room)
扫 | sǎo | to sweep
干净 | gānjìng | clean
脏 | zāng | dirty
放 | fàng | to put
冰箱 | bīngxiāng | fridge
洗衣机 | xǐyījī | washing machine
空调 | kōngtiáo | air conditioning
电 | diàn | electricity
关 | guān | to close, to switch off
箱子 | xiāngzi | box, suitcase
瓶子 | píngzi | bottle
盘子 | pánzi | plate
碗 | wǎn | bowl
筷子 | kuàizi | chopsticks
勺子 | sháozi | spoon
面前 | miànqián | in front of (someone)
先 | xiān | first
然后 | ránhòu | then, after that`),
  grammar: [
    {
      title: 'Doing something to a thing: 把',
      pattern: 'A + 把 + thing + verb + result',
      body: [
        '**把** moves the object in front of the verb. The sentence then says what happens to that thing.',
        'The verb can never stand alone. Something has to follow it: a result, a place or 了.',
        '我**把**衣服洗干净了 means the clothes ended up clean.',
      ],
      examples: sentences(`
我 把 房间 打扫 干净 了。 | I have cleaned the room.
请 把 门 关 上。 | Please close the door.`),
      checks: [
        { id: 'b27-1', kind: 'judge', q: 'Which sentence is correct?', en: 'I washed the bowls clean.', options: ['我把碗洗干净了。', '我洗把碗干净了。', '我把碗洗。'], why: '把 and the object come first, and the verb needs a result after it.' },
        { id: 'b27-2', kind: 'gap', q: '请 ___ 灯关上。', en: 'Please switch off the light.', options: ['把', '对', '给'], why: '把 takes the thing you act on.' },
      ],
    },
    {
      title: 'Putting things somewhere: 把 … 放在',
      pattern: '把 + thing + 放在 + place',
      body: [
        'When a thing ends up in a place, Chinese **needs** 把: 我**把**书**放在**桌子上.',
        '放到 means nearly the same. In both, the place comes last.',
      ],
      examples: sentences(`
把 牛奶 放 在 冰箱 里。 | Put the milk in the fridge.
她 把 筷子 放 在 我 面前。 | She puts the chopsticks in front of me.`),
      checks: [
        { id: 'b27-3', kind: 'judge', q: 'Which sentence is correct?', en: 'Put the plates on the table.', options: ['把盘子放在桌子上。', '放盘子把桌子上。', '把桌子上放在盘子。'], why: 'Thing first, then 放在, then the place.' },
        { id: 'b27-4', kind: 'gap', q: '他把箱子 ___ 门口。', en: 'He puts the suitcase at the door.', options: ['放在', '打扫', '关上'], why: '放在 is followed by a place.' },
      ],
    },
    {
      title: 'Not with 把',
      pattern: '没 / 不要 / 别 + 把',
      body: [
        '不, 没 and 别 stand **before** 把, not before the verb: 我**没把**门关上.',
        'Verbs without an effect on the thing, like 是, 有, 喜欢 and 知道, never take 把.',
      ],
      examples: sentences(`
他 没 把 空调 关 上。 | He did not switch off the air conditioning.`),
      checks: [
        { id: 'b27-5', kind: 'judge', q: 'Which sentence is correct?', en: 'Don’t put the bottle here.', options: ['别把瓶子放在这儿。', '把瓶子别放在这儿。', '把瓶子放在别这儿。'], why: '别 comes before 把.' },
        { id: 'b27-6', kind: 'judge', q: 'Which sentence can NOT use 把?', en: 'One of these verbs has no effect on the thing.', options: ['I like this bowl.', 'I washed this bowl.', 'I put this bowl away.'], why: 'Liking a bowl changes nothing about it, so 喜欢 does not take 把.' },
      ],
    },
    {
      title: 'First this, then that',
      pattern: '先 … 然后 …',
      body: [
        '**先** and **然后** put two actions in order. Both stand after the person and before the verb.',
      ],
      examples: sentences(`
我 先 洗 碗， 然后 扫 房间。 | First I wash the dishes, then I sweep the room.`),
      checks: [
        { id: 'b27-7', kind: 'gap', q: '我先吃饭，___ 打扫房间。', en: 'First I eat, then I clean the room.', options: ['然后', '虽然', '因为'], why: '先 … 然后 is “first … then”.' },
      ],
    },
  ],
  sentences: sentences(`
这 件 衣服 很 脏。 | This piece of clothing is dirty. | 这 件 衣服 脏 了。
我 把 衣服 放 在 洗衣机 里 了。 | I have put the clothes in the washing machine.
他 把 房间 打扫 得 很 干净。 | He cleaned the room thoroughly.
出门 的 时候 把 电 关 了。 | Switch off the electricity when you leave the house.
冰箱 里 有 两 个 瓶子。 | There are two bottles in the fridge.
请 给 我 一 个 勺子。 | Please give me a spoon.
她 把 筷子 放 在 碗 旁边。 | She puts the chopsticks next to the bowl.
把 盘子 和 碗 拿 过来。 | Bring the plates and bowls over.
太 热 了， 打开 空调 吧。 | It is too hot, switch on the air conditioning.
箱子 里面 是 什么？ | What is inside the box?
先 洗 手， 然后 吃 饭。 | Wash your hands first, then eat.
我 每 个 星期天 打扫 房间。 | I clean the room every Sunday.
他 把 我 的 书 放 在 哪儿 了？ | Where did he put my book?
别 把 脏 衣服 放 在 床 上。 | Do not put dirty clothes on the bed.`),
  dialogue: {
    title: 'Before mum comes home',
    lines: [
      { who: 'Li Ming', t: '妈妈 快要 回来 了， 房间 太 脏 了！', en: 'Mum is about to come home, and the room is so dirty!' },
      { who: 'Sister', t: '我 打扫 房间， 你 洗 碗。', en: 'I will clean the room, you wash the dishes.' },
      { who: 'Li Ming', t: '好。 这些 瓶子 放 在 哪儿？', en: 'All right. Where do these bottles go?' },
      { who: 'Sister', t: '先 把 瓶子 放 在 箱子 里， 然后 拿 出去。', en: 'First put them in the box, then take it out.' },
      { who: 'Li Ming', t: '你 把 空调 关 上 了 吗？', en: 'Have you switched off the air conditioning?' },
      { who: 'Sister', t: '关 了。 你 听， 妈妈 回来 了！', en: 'Yes. Listen, mum is back!' },
    ],
    questions: [
      { q: 'What does Li Ming have to do?', options: ['Wash the dishes', 'Clean the room', 'Cook dinner'] },
      { q: 'Where do the bottles go first?', options: ['Into a box', 'Into the fridge', 'Onto the table'] },
    ],
  },
}
