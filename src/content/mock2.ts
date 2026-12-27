import { rows } from './mock'

/** Questions for the mock HSK 2 test, in the same form as those for HSK 1. */

/** Two spoken lines | what is said, in English, and two wrong versions. */
export const exchanges = rows(`
你 怎么 了？ | 我 头 疼， 眼睛 也 不 舒服。 | Someone has a headache. | Someone has hurt a hand. | Someone is looking for a pharmacy.
你 正在 找 什么？ | 我 的 手表， 你 看见 了 吗？ | Someone is looking for a watch. | Someone is looking for a school bag. | Someone is buying a watch.
外面 天气 怎么样？ | 阴 天， 可能 会 下雨。 | It is overcast. | It is sunny. | It is snowing.
你 喝 咖啡 还是 茶？ | 红茶 吧， 谢谢。 | Someone would like black tea. | Someone would like coffee. | Someone would like green tea.
你 每 天 怎么 上班？ | 坐 地铁， 比 公交车 快。 | Someone takes the metro to work. | Someone takes the bus to work. | Someone walks to work.
这 条 裤子 怎么样？ | 颜色 很 好看， 但是 太 长 了。 | The trousers are too long. | The trousers are too expensive. | The colour is not nice.
你 会 游泳 吗？ | 会， 但 游 得 很 慢。 | Someone swims slowly. | Someone cannot swim. | Someone swims fast.
你 准备 送 妈妈 什么？ | 她 的 生日 快要 到 了， 我 想 送 花。 | Someone plans to give flowers. | Someone plans to give a watch. | Someone has been given flowers.
电影 开始 了 吗？ | 还 没有， 我们 快 进去 吧！ | The film has not started yet. | The film is over. | They have no tickets.
你 为什么 不 吃？ | 我 已经 吃 过 了。 | Someone has already eaten. | Someone does not like the food. | Someone is still cooking.
请问， 洗手间 在 哪儿？ | 往 前 走， 在 左边。 | The toilet is on the left. | The toilet is on the right. | The toilet is upstairs.
你 星期 六 做 什么？ | 我 跟 朋友 一起 去 踢 足球。 | Someone is going to play football. | Someone is going to play basketball. | Someone is going to the cinema.
你 的 手机 怎么 了？ | 坏 了， 不 能 打电话 了。 | The phone is broken. | The phone is lost. | The phone is new.
你 爷爷 身体 好 吗？ | 很 好， 他 每 天 早上 都 去 跑步。 | Grandpa goes running every morning. | Grandpa is ill. | Grandpa swims every morning.
这 个 题 你 会 做 吗？ | 不 会， 我们 去 问 老师 吧。 | They want to ask the teacher. | They have finished the exercise. | The teacher made a mistake.
机票 买 了 吗？ | 买 了， 在 网上 买 的。 | The ticket was bought online. | The ticket was bought at the airport. | Nobody has bought a ticket yet.
你 坐 过 飞机 吗？ | 没 坐 过， 我 都 是 坐 火车。 | Someone has never flown. | Someone often flies. | Someone has never taken a train.
那 位 女士 是 谁？ | 她 是 我们 的 中文 老师。 | The woman teaches Chinese. | The woman is a doctor. | The woman studies Chinese.
你 怎么 来 得 这么 晚？ | 不好意思， 路上 车 太 多 了。 | Someone is late because of the traffic. | Someone is late after sleeping too long. | Someone has arrived too early.
房间 里 有 人 吗？ | 没有， 他们 都 出去 了。 | The room is empty. | Everyone in the room is asleep. | One person is in the room.`)

/** Spoken lines, split by "/" | spoken question | three answers | English. */
export const statements = rows(`
我们 在 哪儿 见？ / 车站 前面 的 咖啡 店 吧。 | 他们 在 哪儿 见？ | 咖啡 店 | 机场 | 教室 | Where shall we meet? — At the coffee shop in front of the station.
你 的 书包 是 什么 颜色 的？ / 黑色 的， 里面 有 一 个 本子。 | 书包 是 什么 颜色 的？ | 黑色 | 红色 | 白色 | What colour is your bag? — Black, there is a notebook inside.
你 昨天 怎么 没 来 上课？ / 我 生病 了， 去 了 医院。 | 他 昨天 怎么 了？ | 生病 了 | 忘 了 上课 | 去 旅游 了 | Why did you not come to class yesterday? — I was ill, I went to the hospital.
今天 真 冷 啊！ / 是 啊， 比 昨天 冷。 | 昨天 天气 怎么样？ | 没有 今天 冷 | 比 今天 冷 | 下 雪 了 | It is so cold today! — Yes, colder than yesterday.
我们 打车 去 吧。 / 不 远， 走路 五 分钟 就 到。 | 他们 可能 怎么 去？ | 走路 | 打车 | 坐 地铁 | Let us take a taxi. — It is not far, only five minutes on foot.
你 儿子 多 大 了？ / 八 岁， 个子 已经 很 高 了。 | 儿子 几 岁？ | 八 岁 | 六 岁 | 十 岁 | How old is your son? — Eight, he is already tall.
这 件 衣服 有 红色 的 吗？ / 对不起， 只 有 白色 和 绿色 的。 | 没有 什么 颜色 的 衣服？ | 红色 | 白色 | 绿色 | Do you have this in red? — Sorry, only in white and green.
你 最 喜欢 什么 运动？ / 篮球， 我 从小 就 打。 | 他 最 喜欢 什么 运动？ | 打 篮球 | 踢 足球 | 游泳 | What sport do you like most? — Basketball, I have played since childhood.
考试 几 点 开始？ / 九 点， 我们 八 点 半 到 教室 吧。 | 考试 几 点 开始？ | 九 点 | 八 点 半 | 八 点 | What time does the exam start? — At nine, let us be in the classroom at half past eight.
你 妻子 做 什么 工作？ / 她 是 高中 老师。 | 他 的 妻子 在 哪儿 工作？ | 学校 | 医院 | 饭馆 | What does your wife do? — She is a high school teacher.
喂， 你 到 家 了 吗？ / 还 没有， 我 还 在 路上。 | 他 现在 在 哪儿？ | 路上 | 家 里 | 公司 | Hello, are you home yet? — Not yet, I am still on the way.
你 怎么 不 喝 咖啡？ / 晚上 喝 了 咖啡， 我 不 能 睡觉。 | 他 为什么 不 喝 咖啡？ | 不 能 睡觉 | 不 好 喝 | 太 贵 了 | Why are you not having coffee? — When I drink coffee in the evening I cannot sleep.
你 跟 谁 一起 去 旅游？ / 跟 我 爷爷 奶奶。 | 他 跟 谁 去 旅游？ | 爷爷 和 奶奶 | 爸爸 和 妈妈 | 哥哥 和 姐姐 | Who are you travelling with? — With my grandparents.
这 个 酒店 怎么样？ / 房间 很 大， 但是 离 地铁 站 太 远 了。 | 这 个 酒店 哪里 不 好？ | 离 地铁 站 远 | 房间 小 | 太 贵 了 | How is this hotel? — The rooms are big, but it is too far from the metro.
你 想 吃 鱼 还是 吃 肉？ / 我 都 不 想 吃， 吃 面条儿 吧。 | 他 想 吃 什么？ | 面条儿 | 鱼 | 肉 | Do you want fish or meat? — Neither, let us have noodles.
这 个 药 怎么 吃？ / 一 天 三 次， 早上、 中午 和 晚上。 | 这 个 药 一 天 吃 几 次？ | 三 次 | 一 次 | 两 次 | How do I take this medicine? — Three times a day, morning, noon and evening.
你 汉语 说 得 真 好！ / 谢谢， 我 学 了 两 年 了。 | 他 学 了 几 年 汉语？ | 两 年 | 一 年 | 三 年 | Your Chinese is really good! — Thank you, I have been learning for two years.
你 的 新 手机 多少 钱？ / 三 千 块， 在 网上 买 的。 | 手机 是 在 哪儿 买 的？ | 网上 | 商场 | 超市 | How much was your new phone? — 3,000 yuan, I bought it online.
妈妈 呢？ / 她 在 楼 下 跟 朋友 说话 呢。 | 妈妈 正在 做 什么？ | 说话 | 做饭 | 跑步 | Where is mum? — She is downstairs talking to a friend.
快 起来， 七 点 半 了！ / 今天 是 星期天， 我 不 上学。 | 今天 星期 几？ | 星期天 | 星期 一 | 星期 五 | Get up quickly, it is half past seven! — Today is Sunday, I have no school.`)

/** Question | three replies | English. */
export const replies = rows(`
你 为什么 学习 中文？ | 因为 我 想 去 中国 工作。 | 我 学 了 两 年。 | 在 大学 学习。 | Why do you study Chinese? — Because I want to work in China.
你 的 生日 是 几 月 几 号？ | 八 月 九 号。 | 八 点 九 分。 | 八 十 九 岁。 | When is your birthday? — On 9 August.
你 去 过 几 次 中国？ | 去 过 两 次。 | 去 了 两 天。 | 两 点 去。 | How many times have you been to China? — Twice.
我 可以 进来 吗？ | 请 进！ | 我 进来 了。 | 在 里面。 | May I come in? — Please do!
你 怎么 没 给 我 打电话？ | 不好意思， 我 忘 了。 | 好 啊， 我 等 你。 | 我 的 电话 是 新 的。 | Why did you not call me? — Sorry, I forgot.
哪 个 是 你 的 书包？ | 红色 的 那 个。 | 在 书包 里面。 | 我 有 书包。 | Which one is your school bag? — The red one.
你 跑步 跑 得 快 吗？ | 不 快， 我 跑 得 很 慢。 | 我 每 天 都 跑步。 | 我 跟 朋友 一起 跑。 | Do you run fast? — No, I run slowly.
生日 快乐！ 这 是 送 你 的 花。 | 谢谢， 真 漂亮！ | 不客气， 再见！ | 对不起， 我 忘 了。 | Happy birthday! These flowers are for you. — Thank you, how beautiful!
机场 离 这儿 远 吗？ | 很 远， 打车 去 吧。 | 飞机 很 大。 | 我 在 机场 工作。 | Is the airport far from here? — Very far, take a taxi.
你 身体 怎么样 了？ | 好 多 了， 谢谢。 | 我 个子 很 高。 | 他 是 医生。 | How are you feeling now? — Much better, thank you.
你 懂 这 个 词 的 意思 吗？ | 不 懂， 你 教 我 吧。 | 这 个 电影 很 有意思。 | 我 写 错 了 一 个 字。 | Do you understand what this word means? — No, teach me.
你 要 大 的 还是 小 的？ | 大 的 吧。 | 是 我 的。 | 昨天 买 的。 | Do you want the big one or the small one? — The big one.
教室 里 还 有 人 吗？ | 没有， 都 回 家 了。 | 教室 在 三 楼。 | 教室 很 大。 | Is anyone still in the classroom? — No, they have all gone home.
你 觉得 这 个 电影 怎么样？ | 很 有意思。 | 七 点 开始。 | 在 电影院 看。 | What do you think of this film? — It is interesting.
你 画 得 真 好， 谁 教 你 的？ | 我 爷爷 教 我 的。 | 我 教 小学生。 | 画 了 两 个 小时。 | You draw really well, who taught you? — My grandpa did.
外面 下雨 了 吗？ | 没有， 是 晴 天。 | 外面 有 一 个 人。 | 我 不 喜欢 下雨。 | Has it started raining outside? — No, it is sunny.
我们 什么 时候 考试？ | 下 周 三。 | 在 二 楼 的 教室。 | 我 考 得 不错。 | When do we have the exam? — Next Wednesday.
你 能 帮 我 拿 一下 吗？ | 可以， 给 我 吧。 | 你 拿 错 了。 | 我 忘 拿 书 了。 | Can you hold this for me? — Yes, give it to me.
你 从 哪儿 来？ | 从 英国 来。 | 往 左 走。 | 我 去 商店。 | Where do you come from? — From Britain.
门票 贵 不 贵？ | 不 贵， 只 要 十 块 钱。 | 门票 在 包 里。 | 我 买 了 两 个 包。 | Is the entrance ticket expensive? — No, only ten yuan.`)

/** Sentence with ___ | three words | English. */
export const gaps = rows(`
我 哥哥 ___ 我 高。 | 比 | 从 | 往 | My older brother is taller than me.
___ 我 家 到 公司 要 半 个 小时。 | 从 | 离 | 比 | It takes half an hour from my home to the office.
你 说 ___ 太 快 了。 | 得 | 地 | 着 | You speak too fast.
___ 下雨 了， 所以 我们 没 出去。 | 因为 | 虽然 | 但是 | Because it was raining, we did not go out.
我 没 看 ___ 这 个 电影。 | 过 | 着 | 地 | I have never seen this film.
老师 ___ 我们 写 汉字。 | 让 | 离 | 往 | The teacher asks us to write characters.
门 开 ___ 呢， 进来 吧。 | 着 | 得 | 地 | The door is open, come in.
电影 快要 开始 ___ ！ | 了 | 过 | 得 | The film is about to start!
这 ___ 裤子 多少 钱？ | 条 | 位 | 间 | How much are these trousers?
你 想 喝 红茶 ___ 绿茶？ | 还是 | 虽然 | 所以 | Would you like black tea or green tea?
她 高兴 ___ 说： “谢谢！” | 地 | 得 | 过 | She says happily: “Thank you!”
___ 动！ 鸟 会 飞 走 的。 | 别 | 每 | 最 | Do not move! The bird will fly away.`)

/** Short text | question | three answers | English. */
export const texts = rows(`
我 住 在 五 楼， 我 同学 李明 住 在 我 下面， 四 楼。 | 李明 住 在 几 楼？ | 四 楼 | 五 楼 | 三 楼 | I live on the fifth floor. My classmate Li Ming lives below me, on the fourth.
虽然 这 个 饭馆 很 小， 也 不 漂亮， 但是 菜 很 好吃， 每 天 都 有 很 多 人。 | 这 个 饭馆 怎么样？ | 菜 很 好吃 | 房间 很 大 | 人 很 少 | Although this restaurant is small and not pretty, the food is good and there are many people every day.
昨天 我 没 坐 公交车， 因为 天气 很 好， 我 走路 去 了 公司。 | 他 昨天 怎么 去 公司？ | 走路 | 坐 公交车 | 开车 | I did not take the bus yesterday. The weather was good, so I walked to the office.
我 妹妹 从小 喜欢 画 画， 现在 在 大学 学 画 画。 她 也 喜欢 唱 歌， 但 唱 得 不 好。 | 妹妹 在 大学 学 什么？ | 画 画 | 唱 歌 | 跳舞 | My younger sister has liked painting since childhood and now studies it at university. She also likes singing, but does not sing well.
这 个 药 一 天 吃 两 次， 早上 一 次， 晚上 一 次。 吃 了 药 要 多 喝 水， 别 喝 茶。 | 吃 了 药， 不要 做 什么？ | 喝 茶 | 喝 水 | 睡觉 | Take this medicine twice a day, morning and evening. Drink a lot of water after it, not tea.
李明， 我 在 楼 下 等 你。 外面 很 冷， 我 穿 得 很 少， 你 快 一点儿！ | 他 希望 李明 做 什么？ | 快 下来 | 快 上去 | 买 衣服 | Li Ming, I am waiting for you downstairs. It is cold and I am not wearing much, be quick!
去年 过年 我 没 回 家， 机票 太 贵 了。 今年 我 已经 买 了 火车 票， 下 周 就 回去。 | 他 今年 怎么 回 家？ | 坐 火车 | 坐 飞机 | 开车 | I did not go home for New Year last year, the flight was too expensive. This year I already have a train ticket and go next week.
我们 班 有 三 十 个 学生， 十 四 个 男 学生， 女 学生 比 男 学生 多。 | 他们 班 有 多少 女 学生？ | 十 六 个 | 十 四 个 | 三 十 个 | There are thirty students in our class, fourteen of them boys. There are more girls than boys.
我 丈夫 做 的 鱼 很 好吃， 我 只 会 做 鸡蛋， 所以 我们 家 都 是 他 做饭。 | 他们 家 谁 做饭？ | 丈夫 | 妻子 | 孩子 | My husband makes good fish. I can only cook eggs, so at home he does the cooking.
这 本 书 我 看 了 三 次。 第 一 次 没 看 懂， 第 二 次 懂 了 一点儿， 第 三 次 我 觉得 非常 有意思。 | 他 现在 觉得 这 本 书 怎么样？ | 有意思 | 没意思 | 太 长 了 | I read this book three times. The first time I did not understand it, the second time a little, and the third time I found it very interesting.`)

/**
 * Word | the character with a missing part | that part | its strokes, counted from 0 | English.
 * The strokes refer to the data of Hanzi Writer.
 */
export const parts = rows(`
你好 | 好 | 子 | 3-5 | hello
明天 | 明 | 月 | 4-7 | tomorrow
休息 | 休 | 木 | 2-5 | to rest
喝 | 喝 | 口 | 0-2 | to drink
汉语 | 汉 | 又 | 3-4 | the Chinese language
妈妈 | 妈 | 马 | 3-5 | mother, mum
他们 | 们 | 门 | 2-4 | they
说话 | 话 | 舌 | 2-7 | to talk
认识 | 认 | 人 | 2-3 | to know (a person)
星期 | 星 | 生 | 4-8 | week
男朋友 | 男 | 力 | 5-6 | boyfriend
想 | 想 | 心 | 9-12 | to want to
洗 | 洗 | 氵 | 0-2 | to wash
米饭 | 饭 | 饣 | 0-2 | (cooked) rice
花 | 花 | 艹 | 0-2 | flower
远 | 远 | 元 | 0-3 | far`)

/** Sentence | the character to write, which occurs once in it | English. */
export const missing = rows(`
我 没 去 过 中国。 | 国 | I have never been to China.
她 在 医院 工作。 | 工 | She works at a hospital.
今天 天气 很 好。 | 气 | The weather is good today.
我们 明天 上午 见。 | 午 | See you tomorrow morning.
你 叫 什么 名字？ | 名 | What is your name?
他 每 天 都 看 书。 | 书 | He reads every day.
我 想 买 一 个 新 手机。 | 手 | I would like to buy a new phone.
桌子 上 有 三 本 书。 | 本 | There are three books on the table.
你 的 生日 是 几 月？ | 月 | Which month is your birthday in?
外面 下雨 了， 别 出去。 | 雨 | It is raining outside, do not go out.
请 在 这儿 等 我 一会儿。 | 会 | Please wait here for me a little while.
教室 里面 没有 人。 | 里 | There is nobody in the classroom.`)
