import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch60: Chapter = {
  id: 'c60',
  level: 4,
  title: 'At the doctor’s',
  zh: '哪儿痛',
  goal: 'Name parts of the body, describe pain and understand the doctor.',
  sounds: {
    title: 'The nurse and the oversight',
    body: [
      '**hùshi** ends in a light syllable without a tone. Say it short and soft.',
      'Compare it with a word whose second syllable is fully pronounced.',
    ],
    groups: soundGroups(`
护士 hùshi, 忽视 hūshì
生命 shēngmìng, 声明 shēngmíng
按时 ànshí, 暗示 ànshì`),
  },
  words: words(`
大夫 | dàifu | doctor (spoken)
护士 | hùshi | nurse
鼻子 | bízi | nose
肚子 | dùzi | belly, stomach
胳膊 | gēbo | arm
皮肤 | pífū | skin
血 | xiě | blood
咳 | ké | to cough
咳嗽 | késou | to cough
打针 | dǎzhēn | to give or get an injection
体温 | tǐwēn | body temperature
头痛 | tóutòng | headache
痛 | tòng | to hurt; painful
难受 | nánshòu | to feel unwell; to feel bad
严重 | yánzhòng | serious
体检 | tǐjiǎn | medical check-up
全身 | quánshēn | the whole body
身 | shēn | body
卫生 | wèishēng | hygiene; hygienic
躺 | tǎng | to lie
死 | sǐ | to die; dead
至少 | zhìshǎo | at least
按时 | ànshí | on time, at the set time
恐怕 | kǒngpà | I am afraid that; probably
烟 | yān | cigarette; smoke
*抽 | chōu | to smoke; to draw out
*度 | dù | degree (temperature)`),
  grammar: [
    {
      title: 'I am afraid …: 恐怕',
      pattern: '恐怕 + 要 / 会 / 不 …',
      body: [
        '**恐怕** introduces a guess you do not like: **恐怕**要下雨了.',
        '怕 or 害怕 is real fear: 我**怕**狗. 恐怕 never is.',
      ],
      examples: sentences(`
他 今天 恐怕 不 能 来 上班。 | I am afraid he cannot come to work today.
这个 病 恐怕 要 住院。 | I am afraid this illness needs a hospital stay.`),
      checks: [
        { id: 'h60-1', kind: 'gap', q: '雨这么大，___ 不能去爬山了。', en: 'With this rain I am afraid we cannot go hiking.', options: ['恐怕', '害怕', '至少'], why: 'An unwelcome guess is 恐怕.' },
        { id: 'h60-2', kind: 'judge', q: 'Which sentence is correct?', en: 'My little sister is afraid of injections.', options: ['妹妹怕打针。', '妹妹恐怕打针。', '妹妹至少打针。'], why: 'Real fear is 怕 or 害怕.' },
      ],
    },
    {
      title: 'At least: 至少',
      pattern: '至少 + verb / number',
      body: [
        '**至少** gives the smallest amount: 每天**至少**喝八杯水.',
        'It stands before the verb or directly before the number.',
      ],
      examples: sentences(`
你 至少 要 休息 三 天。 | You need to rest for at least three days.`),
      checks: [
        { id: 'h60-3', kind: 'judge', q: 'Which sentence is correct?', en: 'He is at least sixty.', options: ['他至少六十岁。', '他六十岁至少。', '至少他岁六十。'], why: '至少 comes before the number.' },
        { id: 'h60-4', kind: 'gap', q: '我每天 ___ 睡七个小时。', en: 'I sleep at least seven hours a day.', options: ['至少', '恐怕', '差点儿'], why: '至少 is “at least”.' },
      ],
    },
    {
      title: 'Extremely, to death: 死了',
      pattern: 'adjective + 死了',
      body: [
        'In speech **死了** makes a feeling as strong as possible: 累**死了**, 饿**死了**, 高兴**死了**.',
        'It is informal. In writing use 非常 or 极了.',
      ],
      examples: sentences(`
我 今天 累 死 了。 | I am dead tired today.
外面 冷 死 了， 快 进来！ | It is freezing outside, come in quickly!`),
      checks: [
        { id: 'h60-5', kind: 'judge', q: 'Your friend says 我饿死了. What does it mean?', en: '我饿死了', options: ['I am starving', 'I am ill', 'I have eaten enough'], why: '死了 only makes the adjective stronger.' },
        { id: 'h60-6', kind: 'gap', q: '考试没考好，我难过 ___ 了。', en: 'The exam went badly, I am terribly sad.', options: ['死', '掉', '满'], why: 'adjective + 死了 is “extremely”.' },
      ],
    },
  ],
  sentences: sentences(`
大夫， 我 肚子 疼。 | Doctor, my stomach hurts.
护士 给 我 打针 了。 | The nurse gave me an injection.
他 感冒 了， 鼻子 很 难受。 | He has a cold, his nose feels bad.
打 完 网球， 我 的 胳膊 很 疼。 | After playing tennis my arm hurts a lot.
多 喝 水 对 皮肤 好。 | Drinking a lot of water is good for the skin.
你 的 手 上 有 血！ | There is blood on your hand!
他 咳 了 一 个 晚上， 没 睡 好。 | He coughed all night and did not sleep well.
你 咳嗽 几 天 了？ | How many days have you been coughing?
孩子 都 不 喜欢 打针。 | No child likes injections.
你 的 体温 有点儿 高。 | Your temperature is a bit high.
我 头痛， 想 早 一点儿 回 家。 | I have a headache and want to go home early.
你 哪儿 痛？ | Where does it hurt?
病 得 不 严重， 别 担心。 | It is not a serious illness, do not worry.
公司 每 年 有 免费 体检。 | The company offers a free check-up every year.
跑步 以后， 我 全身 都 疼。 | After running my whole body hurts.
他 身 高 一 米 八。 | He is one metre eighty tall.
饭 前 洗 手 才 卫生。 | Washing your hands before meals is hygienic.
别 躺 着 看 书， 对 眼睛 不 好。 | Do not read lying down, it is bad for your eyes.
我 的 小 鸟 死 了， 我 很 难过。 | My little bird died, I am sad.
药 要 按时 吃。 | You must take the medicine at the set times.
这里 不 能 抽 烟。 | Smoking is not allowed here.`),
  dialogue: {
    title: 'What the doctor says',
    lines: [
      { who: 'Doctor', t: '你 哪儿 难受？', en: 'What is the matter?' },
      { who: 'Anna', t: '我 头痛， 还 咳嗽， 全身 都 不 舒服。', en: 'I have a headache and a cough, and my whole body feels bad.' },
      { who: 'Doctor', t: '体温 三 十 八 度。 几 天 了？', en: 'Your temperature is thirty-eight. How many days has it been?' },
      { who: 'Anna', t: '两 天 了。 大夫， 严重 吗？', en: 'Two days. Is it serious, doctor?' },
      { who: 'Doctor', t: '不 严重， 不过 恐怕 要 打针。', en: 'No, but I am afraid you need an injection.' },
      { who: 'Anna', t: '啊？ 不 打针 行 不 行？ 我 会 按时 吃 药 的！', en: 'Oh? Can we do without? I will take my medicine on time!' },
    ],
    questions: [
      { q: 'What is Anna afraid of?', options: ['The injection', 'The hospital', 'The medicine'] },
      { q: 'How long has she been ill?', options: ['Two days', 'A week', 'Since this morning'] },
    ],
  },
}
