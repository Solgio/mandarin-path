import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch88: Chapter = {
  id: 'c88',
  level: 4,
  title: 'A kind heart',
  zh: '爱心和责任',
  goal: 'Explain causes, express thanks and finish HSK 4.',
  sounds: {
    title: 'The last pair of the level',
    body: [
      '**yóuyú** “because of” and **yóuyù** “to hesitate” are a good test: hear the end of the word.',
      'If you can tell all these apart, your ear is ready for normal speech.',
    ],
    groups: soundGroups(`
由于 yóuyú, 犹豫 yóuyù, 忧郁 yōuyù
接受 jiēshòu, 接收 jiēshōu, 接手 jiēshǒu`),
  },
  words: words(`
爱心 | àixīn | love for others, kindness
保证 | bǎozhèng | to guarantee, to promise
指 | zhǐ | to point at; to mean; finger (in compounds)
指出 | zhǐchū | to point out
直接 | zhíjiē | direct, directly
专门 | zhuānmén | specially; specialised
因此 | yīncǐ | therefore
由于 | yóuyú | because of, due to
按 | àn | to press; according to
按照 | ànzhào | according to
并 | bìng | and (written); (before “not”) actually
表示 | biǎoshì | to express, to show
表现 | biǎoxiàn | to behave, to perform; performance
接受 | jiēshòu | to accept
律师 | lǜshī | lawyer
不满 | bùmǎn | dissatisfied
叫作 | jiàozuò | to be called
此次 | cǐ cì | this time (written)
光 | guāng | light; only; used up
积极 | jījí | active, positive
甚至 | shènzhì | even
再说 | zàishuō | besides; to talk about it later
之中 | zhīzhōng | in, among
性 | xìng | nature, character (in compounds)`),
  grammar: [
    {
      title: 'Cause and effect in writing: 由于 … 因此',
      pattern: '由于 + cause，(因此 / 所以) + result',
      body: [
        '**由于** is a formal 因为, and **因此** a formal 所以. 因此 can also begin a new sentence.',
        '因为 can come second in a sentence: 我没去，**因为**很忙. 由于 normally comes first.',
      ],
      examples: sentences(`
由于 天气 的 原因， 航班 取消 了。 | The flight was cancelled due to the weather.
他 帮助 了 很 多 人， 因此 大家 都 尊重 他。 | He has helped many people, therefore everybody respects him.`),
      checks: [
        { id: 'h88-1', kind: 'judge', q: 'Which sentence is correct?', en: 'I did not go because I was ill.', options: ['我没去，因为我病了。', '我没去，由于我病了。', '我没去，因此我病了。'], why: 'In second place only 因为 is natural.' },
        { id: 'h88-2', kind: 'gap', q: '她努力学习，___ 取得了好成绩。', en: 'She studied hard and therefore got good results.', options: ['因此', '由于', '因为'], why: '因此 gives the result.' },
      ],
    },
    {
      title: 'Even: 甚至',
      pattern: 'A，B，甚至 C + 都 / 也',
      body: [
        '**甚至** adds the strongest case to a list: 他会说英语、汉语，**甚至**会说日语.',
        'It often works together with 连: **甚至连**名字**都**忘了.',
      ],
      examples: sentences(`
他 忙 得 甚至 没有 时间 睡觉。 | He is so busy that he does not even have time to sleep.
这个 字， 甚至 老师 也 不 认识。 | Even the teacher does not know this character.`),
      checks: [
        { id: 'h88-3', kind: 'gap', q: '他很有爱心，___ 把自己的床给了客人。', en: 'He is so kind that he even gave the guest his own bed.', options: ['甚至', '至少', '因此'], why: '甚至 adds the strongest case.' },
        { id: 'h88-4', kind: 'judge', q: 'Which sentence is correct?', en: 'He even forgot his own birthday.', options: ['他甚至忘了自己的生日。', '他忘了甚至自己的生日了吗。', '甚至忘了他自己生日的。'], why: '甚至 stands before the verb.' },
      ],
    },
    {
      title: 'Not at all: 并 + 不 / 没',
      pattern: '并 + 不 / 没 + verb · verb + 并 + verb',
      body: [
        '**并** before 不 or 没 corrects an expectation: 汉语**并不**难, “Chinese is not actually hard”.',
        'Between two verbs it is a written “and”: 讨论**并**决定.',
      ],
      examples: sentences(`
其实 汉语 并 不 难。 | Chinese is actually not hard.
我们 讨论 并 解决 了 这个 问题。 | We discussed and solved the problem.`),
      checks: [
        { id: 'h88-5', kind: 'judge', q: 'Why say 并不贵 and not just 不贵?', en: '这件衣服并不贵。', options: ['Somebody thought it was expensive', 'It is very expensive', 'It has become cheaper'], why: '并不 corrects what was expected.' },
        { id: 'h88-6', kind: 'gap', q: '大家以为他病了，其实他 ___ 没病。', en: 'Everybody thought he was ill, but he was not at all.', options: ['并', '又', '再'], why: '并 + 没 corrects a wrong idea.' },
      ],
    },
    {
      title: 'According to: 按 and 按照',
      pattern: '按 / 按照 + rule, plan, order + verb',
      body: [
        '**按照** needs something to follow: **按照**规定, **按照**计划, **按照**顺序.',
        '**按** is the short form and also “to press”: **按**一下这里. Words such as **按时** contain it.',
      ],
      examples: sentences(`
按照 规定， 这里 不 能 停车。 | According to the rules you cannot park here.`),
      checks: [
        { id: 'h88-7', kind: 'gap', q: '我们 ___ 计划八点出发。', en: 'We leave at eight according to plan.', options: ['按照', '因此', '由于'], why: '按照 + plan.' },
        { id: 'h88-8', kind: 'judge', q: 'What does 请按这里 mean?', en: '请按这里', options: ['Please press here', 'Please wait here', 'Please pay here'], why: 'On its own 按 is “to press”.' },
      ],
    },
  ],
  sentences: sentences(`
她 是 一 个 很 有 爱心 的 护士。 | She is a kind-hearted nurse.
我 保证 不 再 迟到。 | I promise not to be late again.
他 指 着 地图 说： “我们 在 这儿。” | He pointed at the map and said: “We are here.”
老师 指出 了 我 作文 里 的 错误。 | The teacher pointed out the mistakes in my essay.
下 班 以后 我 直接 回 家。 | After work I go straight home.
这 是 专门 为 孩子 写 的 书。 | This book was written specially for children.
请 按 一下 这里。 | Please press here.
大家 都 表示 同意。 | Everybody expressed their agreement.
他 今天 在 课堂 上 的 表现 很 好。 | His performance in class was good today.
请 接受 我 的 道歉。 | Please accept my apology.
李 律师 帮 了 我们 很 多。 | Lawyer Li has helped us a lot.
顾客 对 服务 不满。 | The customer is dissatisfied with the service.
在 我 老家， 这 种 面包 叫作 馒头。 | Where I come from this kind of bread is called mantou.
此次 活动 十分 成功。 | This event was extremely successful.
别 光 说 不 做。 | Do not just talk, do something.
房间 里 没有 光， 什么 都 看 不 见。 | There is no light in the room, you cannot see a thing.
她 上课 很 积极， 总是 举 手。 | She is active in class and always puts up her hand.
太 晚 了， 这 件 事 明天 再说 吧。 | It is too late, let's talk about it tomorrow.
这些 学生 之中， 她 最 努力。 | Among these students she works hardest.
学习 的 重要 性 大家 都 知道。 | Everybody knows how important learning is.`),
  dialogue: {
    title: 'The last lesson of the level',
    lines: [
      { who: 'Teacher', t: '各位 同学， 今天 我们 学 完 了 全部 的 内容！', en: 'Dear students, today we have finished the whole course book!' },
      { who: 'Anna', t: '真 的 吗？ 我 本来 以为 很 难， 其实 并 不 难。', en: 'Really? I had thought it would be hard, but it is not hard at all.' },
      { who: 'Teacher', t: '那 是 因为 你们 很 积极， 表现 非常 好。', en: 'That is because you were active and did so well.' },
      { who: 'Li Ming', t: '老师， 我们 要 表示 感谢！ 这 是 专门 为 您 准备 的 礼物。', en: 'Teacher, we want to say thank you! This is a present specially for you.' },
      { who: 'Teacher', t: '谢谢 大家！ 请 保证 今后 继续 努力。', en: 'Thank you all! Please promise to keep working hard.' },
      { who: 'Anna', t: '我们 保证！ 不过 今天 晚上 先 庆祝 一下， 作业 明天 再说！', en: 'We promise! But tonight we celebrate first, homework can wait until tomorrow!' },
    ],
    questions: [
      { q: 'What does the teacher praise?', options: ['The students\' active work', 'Their homework', 'The present'] },
      { q: 'What are the plans for tonight?', options: ['To celebrate', 'To study', 'To go home early'] },
    ],
  },
}
