import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch50: Chapter = {
  id: 'c50',
  level: 4,
  title: 'What are they like?',
  zh: '他的性格',
  goal: 'Describe somebody’s character, with strong and weak points.',
  sounds: {
    title: 'Whole words, not syllables',
    body: [
      'From now on you compare **whole words**. Many Chinese words differ only in the tones.',
      'Say both syllables in one breath, and keep the tone of each.',
      'Listen for the second syllable: it is often the one that decides.',
    ],
    groups: soundGroups(`
同意 tóngyì, 统一 tǒngyī, 同一 tóngyī
练习 liànxí, 联系 liánxì
眼睛 yǎnjing, 眼镜 yǎnjìng`),
  },
  words: words(`
性格 | xìnggé | character, personality
活泼 | huópō | lively
幽默 | yōumò | humorous
诚实 | chéngshí | honest
耐心 | nàixīn | patient; patience
骄傲 | jiāo’ào | proud, arrogant
害羞 | hàixiū | shy
粗心 | cūxīn | careless
细心 | xìxīn | careful, attentive to detail
优点 | yōudiǎn | strong point
缺点 | quēdiǎn | weak point
年龄 | niánlíng | age
性别 | xìngbié | sex, gender
男性 | nánxìng | man, male
女性 | nǚxìng | woman, female
脾气 | píqi | temper
冷静 | lěngjìng | calm
勇敢 | yǒnggǎn | brave
懒 | lǎn | lazy
笨 | bèn | stupid, clumsy
帅 | shuài | handsome
自信 | zìxìn | confident; self-confidence
既 | jì | both (… and …)
却 | què | but, yet
印象 | yìnxiàng | impression`),
  grammar: [
    {
      title: 'Two qualities at once: 既 … 又',
      pattern: '既 + A + 又 + B',
      body: [
        '**既 … 又** joins two qualities of the same person or thing: 她**既**聪明**又**活泼.',
        'The two usually point the same way, both good or both bad. Mixed feelings are possible too: 既高兴又难过, “both happy and sad”.',
        'With two negatives, use 也 for the second one: **既**不懒，**也**不笨.',
      ],
      examples: sentences(`
她 既 聪明 又 活泼。 | She is both clever and lively.
他 既 不 懒， 也 不 笨。 | He is neither lazy nor stupid.`),
      checks: [
        { id: 'h50-1', kind: 'judge', q: 'Which sentence is correct?', en: 'He is honest and brave.', options: ['他既诚实又勇敢。', '他又诚实既勇敢。', '既他诚实又勇敢。'], why: '既 comes first, after the subject.' },
        { id: 'h50-2', kind: 'gap', q: '我的老师 ___ 有耐心又幽默。', en: 'My teacher is both patient and funny.', options: ['既', '却', '才'], why: '既 … 又 joins two qualities.' },
      ],
    },
    {
      title: 'A quiet “but”: 却',
      pattern: 'subject + 却 + verb',
      body: [
        '**却** shows a contrast, like 但是, but it stands **after the subject**: 他很聪明，**却**很懒.',
        '但是 and 却 can appear together: 但是他**却**没来.',
      ],
      examples: sentences(`
弟弟 很 聪明， 却 很 粗心。 | My little brother is clever but careless.
大家 都 很 着急， 她 却 很 冷静。 | Everybody was worried, but she was calm.`),
      checks: [
        { id: 'h50-3', kind: 'judge', q: 'Which sentence is correct?', en: 'I like him, but he does not like me.', options: ['我喜欢他，他却不喜欢我。', '我喜欢他，却他不喜欢我。', '我却喜欢他，他不喜欢我。'], why: '却 comes after the subject, never before it.' },
        { id: 'h50-4', kind: 'gap', q: '他长得很帅，___ 没有自信。', en: 'He is handsome but has no confidence.', options: ['却', '既', '又'], why: '却 marks the contrast.' },
      ],
    },
    {
      title: 'Leaving an impression: 印象',
      pattern: '对 + person + 的印象 · 给 + person + 的印象',
      body: [
        'What you think of someone is your 印象 **对** them: 我**对**他的**印象**很好.',
        'What someone leaves with you is the 印象 they **给** you: 他**给**我的**印象**是很诚实.',
      ],
      examples: sentences(`
我 对 她 的 印象 非常 好。 | I have a good impression of her.
他 给 我 的 印象 是 有点儿 骄傲。 | The impression he gave me is that he is a bit arrogant.`),
      checks: [
        { id: 'h50-5', kind: 'gap', q: '你 ___ 新经理的印象怎么样？', en: 'What is your impression of the new manager?', options: ['对', '给', '跟'], why: 'Your view of somebody takes 对.' },
        { id: 'h50-6', kind: 'judge', q: '他给我的印象很好。', en: '他给我的印象很好', options: ['I think well of him.', 'He thinks well of me.', 'He gave me something good.'], why: 'He leaves the impression, I receive it.' },
      ],
    },
  ],
  sentences: sentences(`
妹妹 的 性格 很 活泼。 | My little sister has a lively character.
每 个 人 都 有 优点 和 缺点。 | Everybody has strong and weak points.
你 哥哥 真 帅！ | Your brother is so handsome!
我 的 缺点 是 太 粗心。 | My weak point is that I am too careless.
他 说话 很 幽默， 大家 都 喜欢 他。 | He talks in a funny way, everybody likes him.
那个 女孩儿 有点儿 害羞。 | That girl is a bit shy.
护照 上 有 姓名、 年龄 和 性别。 | The passport shows name, age and sex.
爸爸 的 脾气 不 太 好。 | Dad has a bit of a temper.
你 是 一 个 勇敢 的 孩子。 | You are a brave child.
他 是 一 个 诚实 的 人。 | He is an honest person.
做 这个 工作 要 非常 细心。 | This work needs great care.
这个 店 只 卖 男性 的 衣服。 | This shop only sells clothes for men.
我们 班 女性 比 男性 多。 | There are more women than men in our class.
有 问题 的 时候 要 冷静。 | When there is a problem you should stay calm.
说 汉语 要 有 自信。 | You need confidence to speak Chinese.`),
  dialogue: {
    title: 'The new colleague',
    lines: [
      { who: 'Li Ming', t: '你 对 新 同事 的 印象 怎么样？', en: 'What do you think of the new colleague?' },
      { who: 'Anna', t: '很 好。 他 既 热情 又 幽默。', en: 'A good impression. He is both warm and funny.' },
      { who: 'Li Ming', t: '可是 今天 开会 他 迟到 了。', en: 'But he was late for the meeting today.' },
      { who: 'Anna', t: '他 的 缺点 是 有点儿 粗心， 忘 了 时间。', en: 'His weak point is that he is a bit careless, he forgot the time.' },
      { who: 'Li Ming', t: '经理 生气 了 吗？', en: 'Was the manager angry?' },
      { who: 'Anna', t: '没有。 经理 很 有 耐心， 脾气 也 好。', en: 'No. The manager is patient and good-tempered.' },
    ],
    questions: [
      { q: 'What is the new colleague like?', options: ['Warm and funny', 'Calm and shy', 'Lazy and proud'] },
      { q: 'Why was he late?', options: ['He forgot the time', 'He was ill', 'The bus did not come'] },
    ],
  },
}
