import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch46: Chapter = {
  id: 'c46',
  level: 3,
  title: 'Lost and found',
  zh: '手机丢了',
  goal: 'Say what was lost, found or done to something.',
  sounds: {
    title: 'First or third tone?',
    body: [
      'The first tone is high and flat, the third low and creaky.',
      'They are the easiest pair to hear: one is at the top of your voice, the other at the bottom.',
      '温 stays up, 稳 stays down.',
    ],
    groups: soundGroups(`
温 wēn, 稳 wěn
千 qiān, 浅 qiǎn
央 yāng, 养 yǎng
精 jīng, 井 jǐng
摸 mō, 抹 mǒ`),
  },
  words: words(`
被 | bèi | by (someone; passive)
丢 | diū | to lose (a thing)
忘记 | wàngjì | to forget (written and spoken)
不见 | bújiàn | to be gone, to be missing
发现 | fāxiàn | to discover, to notice
发生 | fāshēng | to happen
遇到 | yùdào | to come across, to run into
遇见 | yùjiàn | to meet by chance
别人 | biérén | other people
帮助 | bāngzhù | to help; help
奇怪 | qíguài | strange
声音 | shēngyīn | sound, voice
难听 | nántīng | unpleasant to listen to
认得 | rènde | to recognise
记 | jì | to remember, to note down
马上 | mǎshàng | right away
听说 | tīngshuō | to hear that
同意 | tóngyì | to agree
要求 | yāoqiú | to demand; demand
看来 | kànlái | it looks as if`),
  grammar: [
    {
      title: 'Something was done to it: 被',
      pattern: 'thing + 被 + (person) + verb + result',
      body: [
        '**被** turns the sentence around: the thing comes first, and 被 names who did it: 蛋糕**被**他吃完了.',
        'The person can be left out: 手机**被**拿走了.',
        'As with 把, something must follow the verb. 被 is mostly used for unwelcome events.',
      ],
      examples: sentences(`
我 的 手机 被 拿 走 了。 | My phone has been taken.
蛋糕 被 弟弟 吃 完 了。 | The cake has been eaten up by my little brother.`),
      checks: [
        { id: 'd46-1', kind: 'judge', q: 'Which sentence is correct?', en: 'The book was borrowed by a classmate.', options: ['书被同学借走了。', '被书同学借走了。', '书借走了被同学。'], why: 'Thing first, then 被 and the person, then the verb with its result.' },
        { id: 'd46-2', kind: 'judge', q: 'Who ate the fish? 鱼被猫吃了。', en: '鱼被猫吃了', options: ['the cat', 'the fish', 'nobody'], why: 'The one after 被 does the action.' },
      ],
    },
    {
      title: '把 or 被?',
      pattern: 'A 把 B … = A acts on B · B 被 A … = B is acted on by A',
      body: [
        'The same event from two sides: 他**把**灯关了, and 灯**被**他关了.',
        'With 把 the doer is the topic, with 被 the thing is.',
        '没 and 别 stand before both of them.',
      ],
      examples: sentences(`
他 把 我 的 笔 拿 走 了。 | He took my pen away.
我 的 笔 被 他 拿 走 了。 | My pen was taken away by him.`),
      checks: [
        { id: 'd46-3', kind: 'gap', q: '我 ___ 作业忘在家里了。', en: 'I left my homework at home.', options: ['把', '被', '让'], why: '“I” is the one who acts.' },
        { id: 'd46-4', kind: 'gap', q: '我的自行车 ___ 别人骑走了。', en: 'My bike was ridden away by somebody else.', options: ['被', '把', '对'], why: 'The bike is acted on, and the person follows 被.' },
      ],
    },
    {
      title: 'Hearing, seeing, meeting: 听说, 看来, 遇到',
      pattern: '听说 + news · 看来 + conclusion',
      body: [
        '**听说** passes on something you were told: **听说**他结婚了, “I hear he got married”.',
        '**看来** draws a conclusion from what you see: **看来**要下雨了.',
        '**遇到** is for people and problems you did not plan to meet.',
      ],
      examples: sentences(`
听说 他 要 离开 公司。 | I hear he is going to leave the company.
看来 你 不 同意。 | It looks as if you do not agree.`),
      checks: [
        { id: 'd46-5', kind: 'gap', q: '___ 你要去中国学习，是真的吗？', en: 'I hear you are going to China to study, is that true?', options: ['听说', '看见', '认得'], why: '听说 passes on news.' },
        { id: 'd46-6', kind: 'gap', q: '我在路上 ___ 了一个老朋友。', en: 'I ran into an old friend on the way.', options: ['遇到', '发生', '收到'], why: '遇到 is to meet without planning it.' },
      ],
    },
  ],
  sentences: sentences(`
我 的 护照 丢 了， 怎么办？ | I have lost my passport, what should I do?
我 在 路上 遇到 了 一 个 问题。 | I ran into a problem on the way.
我 忘记 带 笔记本 了。 | I forgot to bring my notebook.
我 的 猫 不见 了。 | My cat is missing.
我 发现 门 是 开 着 的。 | I noticed that the door was open.
刚才 发生 了 什么 事？ | What happened just now?
我 在 超市 遇见 了 老师。 | I met my teacher by chance in the supermarket.
别人 的 东西 不 能 拿。 | You must not take other people's things.
谢谢 你 的 帮助。 | Thank you for your help.
真 奇怪， 灯 又 坏 了。 | How strange, the lamp is broken again.
这 是 什么 声音？ 真 难听！ | What is this sound? It is really unpleasant!
你 还 认得 我 吗？ | Do you still recognise me?
请 记 一下 我 的 号码。 | Please note down my number.
我 马上 来！ | I am coming right away!
妈妈 不 同意 我 养 狗。 | Mum does not agree to me keeping a dog.
老师 要求 我们 十 点 到。 | The teacher requires us to arrive at ten.`),
  dialogue: {
    title: 'The missing bag',
    lines: [
      { who: 'Anna', t: '我 的 包 不见 了！ 护照 还 在 里面。', en: 'My bag is missing! And my passport is in it.' },
      { who: 'Man', t: '别 着急。 你 是 什么 时候 发现 的？', en: 'Don’t worry. When did you notice?' },
      { who: 'Anna', t: '刚才。 可能 被 别人 拿 走 了。', en: 'Just now. Perhaps it was taken by someone.' },
      { who: 'Man', t: '是 什么 颜色 的？ 里面 有 什么？', en: 'What colour is it? What is in it?' },
      { who: 'Anna', t: '黑色 的， 有 护照 和 一 本 词典。', en: 'Black, with a passport and a dictionary.' },
      { who: 'Man', t: '你 看， 是 这 个 吗？ 你 把 它 忘 在 车 上 了。', en: 'Look, is it this one? You left it in the car.' },
    ],
    questions: [
      { q: 'What had happened to the bag?', options: ['Anna left it in the car', 'Someone took it', 'She left it at home'] },
      { q: 'What was in it?', options: ['A passport and a dictionary', 'A phone and money', 'A camera'] },
    ],
  },
}
