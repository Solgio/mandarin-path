import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch45: Chapter = {
  id: 'c45',
  level: 3,
  title: 'Feelings and family',
  zh: '关心家人',
  goal: 'Say how you feel about people and comfort someone.',
  sounds: {
    title: 'Third or fourth tone?',
    body: [
      'The third tone stays low and deep. The fourth starts high and drops.',
      'Before another syllable the third does not rise again, it just stays low.',
      'Compare the start: low is the third, high is the fourth.',
    ],
    groups: soundGroups(`
响 xiǎng, 象 xiàng
左 zuǒ, 座 zuò
理 lǐ, 力 lì
死 sǐ, 寺 sì
往 wǎng, 旺 wàng`),
  },
  words: words(`
阿姨 | āyí | auntie (a woman of your mother's age)
叔叔 | shūshu | uncle (a man of your father's age)
姐妹 | jiěmèi | sisters
关心 | guānxīn | to care about
照顾 | zhàogù | to look after
担心 | dānxīn | to worry
放心 | fàngxīn | to be at ease, not to worry
难过 | nánguò | sad
哭 | kū | to cry
生气 | shēngqì | angry; to get angry
愿意 | yuànyì | to be willing
相信 | xiāngxìn | to believe (someone)
心里 | xīnlǐ | in one's heart, inside
身边 | shēnbiān | at one's side
突然 | tūrán | sudden; suddenly
当然 | dāngrán | of course
喜爱 | xǐ'ài | to be fond of
为 | wèi | for (someone's benefit)
关系 | guānxì | relationship, connection`),
  grammar: [
    {
      title: 'For someone: 为 and 给',
      pattern: '为 + person or reason + verb',
      body: [
        '**为** (wèi) introduces the person or thing you act or feel for: **为**你高兴, “happy for you”.',
        '给 is for handing over or doing something practical: 给你做饭. 为 is more about care and reasons.',
      ],
      examples: sentences(`
我 真 为 你 高兴！ | I am really happy for you!
别 为 我 担心。 | Do not worry about me.`),
      checks: [
        { id: 'e45-1', kind: 'gap', q: '妈妈总是 ___ 我担心。', en: 'Mum always worries about me.', options: ['为', '把', '跟'], why: '为 gives the person you worry for.' },
        { id: 'e45-2', kind: 'judge', q: 'Which sentence is correct?', en: 'We are all happy for him.', options: ['我们都为他高兴。', '我们都高兴为他。', '为他都我们高兴。'], why: '为 and the person come before the feeling.' },
      ],
    },
    {
      title: 'Being angry with: 生 … 的气',
      pattern: '生 + person + 的 + 气',
      body: [
        '**生气** comes apart, and the person goes inside: 他生**我的**气, “he is angry with me”.',
        '跟 also works: 别**跟**他生气.',
      ],
      examples: sentences(`
别 生气 了， 我 不 是 这个 意思。 | Don't be angry, I did not mean it like that.`),
      checks: [
        { id: 'e45-3', kind: 'judge', q: 'Which sentence is correct?', en: 'She is angry with me.', options: ['她生我的气。', '她生气我。', '她气生我的。'], why: 'The person goes between 生 and 气.' },
        { id: 'e45-4', kind: 'judge', q: 'How do you say “Don’t be angry with him”?', en: 'Don’t be angry with him.', options: ['别跟他生气。', '别生气他。', '他别生气跟。'], why: '跟 + person + 生气 is also correct.' },
      ],
    },
    {
      title: 'Suddenly: 突然',
      pattern: '突然 + verb · 很突然',
      body: [
        '**突然** stands before the verb, or at the start with a comma: 他**突然**哭了.',
        'It is also an adjective: 这件事很**突然**, “this was very sudden”.',
      ],
      examples: sentences(`
天 突然 变 冷 了。 | It suddenly turned cold.
他 离开 得 很 突然。 | He left suddenly.`),
      checks: [
        { id: 'e45-5', kind: 'gap', q: '孩子 ___ 哭了。', en: 'The child suddenly cried.', options: ['突然', '当然', '虽然'], why: '当然 is “of course” and 虽然 “although”.' },
        { id: 'e45-6', kind: 'gap', q: '你愿意帮我吗？—— ___ 愿意！', en: 'Are you willing to help me? — Of course!', options: ['当然', '突然', '然后'], why: '当然 is “of course”.' },
      ],
    },
  ],
  sentences: sentences(`
阿姨， 您 好！ | Hello, auntie!
她们 姐妹 两 个 关系 很 好。 | The two sisters get on very well.
谢谢 你 关心 我。 | Thank you for caring about me.
奶奶 照顾 我 弟弟。 | Grandma looks after my younger brother.
妈妈 担心 我 的 身体。 | Mum worries about my health.
你 放心， 我 会 小心 的。 | Don't worry, I will be careful.
他 很 难过， 但是 没 哭。 | He was sad, but he did not cry.
老师 为什么 生气 了？ | Why did the teacher get angry?
你 愿意 跟 我 结婚 吗？ | Are you willing to marry me?
我 相信 你。 | I believe you.
他 心里 很 不 舒服。 | He feels bad inside.
我 身边 没有 家人。 | I have no family at my side.
大家 都 喜爱 这 个 孩子。 | Everybody is fond of this child.
叔叔 在 楼 下 等 我们。 | Uncle is waiting for us downstairs.
我 当然 知道！ | Of course I know!`),
  dialogue: {
    title: 'What is the matter?',
    lines: [
      { who: 'Li Ming', t: '安娜， 你 怎么 哭 了？', en: 'Anna, why are you crying?' },
      { who: 'Anna', t: '我 奶奶 突然 生病 了， 我 很 担心。', en: 'My grandma has suddenly fallen ill, I am worried.' },
      { who: 'Li Ming', t: '别 难过。 她 身边 有 人 照顾 吗？', en: 'Don’t be sad. Is there someone at her side to look after her?' },
      { who: 'Anna', t: '有， 我 阿姨 住 在 她 家。', en: 'Yes, my aunt lives at her home.' },
      { who: 'Li Ming', t: '那 你 放心 吧。 晚上 给 她 打电话。', en: 'Then don’t worry. Call her in the evening.' },
      { who: 'Anna', t: '好。 谢谢 你 关心 我。', en: 'All right. Thank you for caring about me.' },
    ],
    questions: [
      { q: 'Why is Anna worried?', options: ['Her grandma is ill', 'She is ill', 'Her aunt is angry'] },
      { q: 'Who looks after her grandma?', options: ['Her aunt', 'Nobody', 'Li Ming'] },
    ],
  },
}
