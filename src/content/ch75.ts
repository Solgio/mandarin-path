import { sentences, soundGroups, words } from './parse'
import type { Chapter } from './types'

export const ch75: Chapter = {
  id: 'c75',
  level: 4,
  title: 'Online',
  zh: '互联网',
  goal: 'Use websites, passwords, messages and videos in Chinese.',
  sounds: {
    title: 'Reply, restore, look for',
    body: [
      '**huífù** “to reply” rises, **huīfù** “to recover” stays high.',
      'Computer words are often two falling tones or two high ones. Listen for the exception.',
    ],
    groups: soundGroups(`
回复 huífù, 恢复 huīfù
食品 shípǐn, 视频 shìpín
使用 shǐyòng, 适用 shìyòng, 实用 shíyòng`),
  },
  words: words(`
互联网 | hùliánwǎng | internet
网页 | wǎngyè | web page
网友 | wǎngyǒu | internet user, online friend
网址 | wǎngzhǐ | web address
密码 | mìmǎ | password
视频 | shìpín | video
短信 | duǎnxìn | text message
发送 | fāsòng | to send (electronically)
转发 | zhuǎnfā | to forward
消息 | xiāoxi | news, message
信号 | xìnhào | signal
回复 | huífù | to reply (to a message)
回信 | huíxìn | to write back; letter in reply
查找 | cházhǎo | to search for, to look up
查看 | chákàn | to look at, to check
联系 | liánxì | to contact; connection
图 | tú | picture, drawing
图片 | túpiàn | picture, image
科技 | kējì | science and technology
科学 | kēxué | science; scientific
暂停 | zàntíng | to pause
使用 | shǐyòng | to use
说明书 | shuōmíngshū | manual, instructions
说明 | shuōmíng | to explain, to show; explanation
此 | cǐ | this (written)`),
  grammar: [
    {
      title: 'Written “this”: 此',
      pattern: '此 + noun',
      body: [
        '**此** is 这 or 这个 in writing and needs no measure word: **此**消息, **此**人.',
        'You know it already from 从**此**. Later you will meet it in 此外 and 因此.',
      ],
      examples: sentences(`
此 网页 不 能 打开。 | This web page cannot be opened.
请 不要 转发 此 短信。 | Please do not forward this text message.`),
      checks: [
        { id: 'h75-1', kind: 'judge', q: 'Which sentence fits a sign?', en: 'This door is closed.', options: ['此门不开', '此个门不开', '这此门不开'], why: '此 stands directly before the noun.' },
        { id: 'h75-2', kind: 'judge', q: 'You talk to a friend.', en: 'Who is this person?', options: ['这个人是谁？', '此人是谁？', '此个人是谁？'], why: 'In conversation use 这个.' },
      ],
    },
    {
      title: 'Which “send”? 发, 发送, 转发, 寄',
      pattern: '给 + person + 发 + message · 把 + message + 转发给 + person',
      body: [
        '**发** is the everyday word for messages, photos and mail: 我**给**你**发**短信. **发送** is the word on the button.',
        '**转发** passes on what you got from somebody else.',
        'Things you can touch are **寄**: **寄**快递.',
      ],
      examples: sentences(`
你 能 把 那 张 图片 转发 给 我 吗？ | Can you forward that picture to me?
我 给 你 发 了 一 个 视频。 | I sent you a video.`),
      checks: [
        { id: 'h75-3', kind: 'gap', q: '请把她的短信 ___ 给我。', en: 'Please forward her text message to me.', options: ['转发', '寄', '打'], why: 'Passing on a message is 转发.' },
        { id: 'h75-4', kind: 'judge', q: 'Which sentence is correct?', en: 'I will send you the photo.', options: ['我给你发照片。', '我发给照片你。', '我把你发照片。'], why: '给 + person comes before 发.' },
      ],
    },
    {
      title: 'Getting in touch: 联系',
      pattern: '跟 / 和 + person + 联系 · 联系 + person',
      body: [
        'Both are right: 我**跟**他**联系**, 我**联系**他.',
        '**保持联系** is “to stay in touch”. 没有**联系** also means “not connected”.',
      ],
      examples: sentences(`
有 问题 请 跟 我 联系。 | If there is a problem please contact me.
毕业 以后， 我们 没有 联系 了。 | After graduating we lost touch.`),
      checks: [
        { id: 'h75-5', kind: 'judge', q: 'Which sentence is correct?', en: 'I often keep in contact with my old classmates.', options: ['我经常跟老同学联系。', '我经常联系跟老同学。', '我跟经常老同学联系。'], why: '跟 + person comes before 联系.' },
        { id: 'h75-6', kind: 'gap', q: '这是我的手机号，以后多 ___ 。', en: 'This is my number, let\'s keep in touch.', options: ['联系', '练习', '关系'], why: '联系 liánxì is contact, 练习 liànxí practice.' },
      ],
    },
  ],
  sentences: sentences(`
现在 很 多 人 离 不 开 互联网。 | Many people cannot live without the internet now.
很 多 网友 喜欢 这个 视频。 | Many internet users like this video.
请 告诉 我 你们 学校 的 网址。 | Please tell me the web address of your school.
我 又 忘 了 密码！ | I forgot my password again!
短信 发送 以后 不 能 取消。 | You cannot cancel a text message after sending it.
我 有 一 个 好 消息 告诉 你。 | I have good news for you.
山 里 手机 没有 信号。 | There is no phone signal in the mountains.
经理 还 没 回复 我 的 邮件。 | The manager has not replied to my email yet.
奶奶 给 我 写 了 一 封 回信。 | Grandma wrote me a letter in reply.
你 可以 在 网上 查找 资料。 | You can look for material online.
我 每 天 早上 查看 邮箱。 | I check my mailbox every morning.
这 张 图 是 女儿 画 的。 | My daughter drew this picture.
科技 让 生活 更 方便 了。 | Technology has made life more convenient.
弟弟 对 科学 很 感兴趣。 | My little brother is interested in science.
请 暂停 一下， 我 去 开 门。 | Please pause it for a moment, I am going to open the door.
教室 里 不 能 使用 手机。 | Phones may not be used in the classroom.
使用 以前 请 看 说明书。 | Please read the instructions before use.
这个 例子 能 说明 问题。 | This example shows what the problem is.`),
  dialogue: {
    title: 'No signal',
    lines: [
      { who: 'Mum', t: '我 给 你 发 了 三 条 短信， 你 怎么 不 回复？', en: 'I sent you three messages, why do you not reply?' },
      { who: 'Li Ming', t: '对不起， 刚才 在 地铁 里， 没有 信号。', en: 'Sorry, I was on the underground, there was no signal.' },
      { who: 'Mum', t: '我 想 看 视频， 可是 网页 打 不 开。', en: 'I want to watch a video but the page does not open.' },
      { who: 'Li Ming', t: '您 把 网址 发 给 我， 我 看 看。', en: 'Send me the address and I will have a look.' },
      { who: 'Mum', t: '它 还 要 密码， 我 不 知道 是 什么。', en: 'And it wants a password, I do not know what it is.' },
      { who: 'Li Ming', t: '妈妈， 密码 是 您 自己 的 生日！', en: 'Mum, the password is your own birthday!' },
    ],
    questions: [
      { q: 'Why did Li Ming not reply?', options: ['He had no signal', 'He forgot', 'His phone was lost'] },
      { q: 'What is the password?', options: ['Mum\'s birthday', 'Li Ming\'s name', 'A phone number'] },
    ],
  },
}
