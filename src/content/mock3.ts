import { rows } from './mock'

/** Questions for the mock HSK 3 test. The kinds of questions follow the official sample paper, all texts are original. */

/** Two spoken lines | what is said, in English, and two wrong versions. */
export const exchanges = rows(`
你 的 脚 怎么 了？ | 昨天 踢 足球 以后 一直 很 疼。 | Someone hurt a foot playing football. | Someone bought new football boots. | Someone does not like football.
外面 雨 下 得 很 大， 你 带 伞 了 吗？ | 没 带， 我 穿 雨衣 去。 | Someone will wear a raincoat. | Someone has brought an umbrella. | Someone is staying at home.
这 双 鞋 有点儿 小。 | 那 您 试 一下 这 双 大 一点儿 的。 | Someone is trying on shoes. | Someone is cleaning shoes. | Someone is returning a shirt.
请 把 护照 和 机票 给 我。 | 给 您， 我 只有 一 个 箱子。 | Someone is at the airport. | Someone is at the bank. | Someone is moving house.
你 怎么 不 坐 电梯？ | 我 想 多 运动， 走 楼梯 更 健康。 | Someone prefers the stairs. | The lift is broken. | Someone is waiting for the lift.
您 好， 我们 要 两 碗 米饭。 | 好， 请 等 一下。 | Someone is ordering food. | Someone is washing the dishes. | Someone is paying the bill.
你 看， 大熊猫 正在 吃 东西！ | 真 可爱， 快 给 它 拍照。 | They are at the zoo. | They are in a supermarket. | They are in a library.
你 的 头发 怎么 变 短 了？ | 夏天 到 了， 短 头发 比较 凉快。 | Someone now has short hair. | Someone wants to grow long hair. | Someone is wearing a hat.
房间 里 怎么 这么 热？ | 空调 坏 了， 我 已经 打电话 了。 | The air conditioning is broken. | The window is open. | The lamp is broken.
妈妈， 蛋糕 做 好 了 吗？ | 还 没有， 你 先 去 洗 手。 | A child is waiting for cake. | A child is baking a cake. | A child does not want cake.
司机， 前面 路口 往 左 走。 | 好， 是 在 银行 旁边 吗？ | Someone is telling a driver the way. | Someone is learning to drive. | Someone is waiting for a bus.
你 每 天 都 骑 自行车 上班 吗？ | 天气 好 的 时候 骑， 下雨 就 坐 地铁。 | Someone cycles to work in good weather. | Someone never cycles. | Someone drives to work.
图书馆 里 不 能 打电话。 | 对不起， 我 马上 出去。 | Someone is on the phone in a library. | Someone is looking for a book. | Someone has lost a phone.
这 张 照片 是 在 哪儿 照 的？ | 去年 在 海 边， 那 是 我 和 妻子。 | They are looking at a photo. | They are swimming in the sea. | They are buying a camera.
你 怎么 哭 了？ | 这 个 电影 太 让 人 难过 了。 | A film made someone cry. | Someone is laughing at a film. | Someone has a cold.
我 忘 带 铅笔 了， 能 借 我 一下 吗？ | 给 你， 我 还 有 别的。 | Someone is borrowing a pencil. | Someone is buying a pencil. | Someone is borrowing a book.
沙发 放 在 哪儿？ | 放 在 电视 前面 吧， 谢谢 你们 帮 我 搬家。 | Someone is moving house. | Someone is selling a television. | Someone is asleep on the sofa.
你 看见 我 的 耳机 了 吗？ | 是 不 是 在 沙发 下面？ | Someone is looking for earphones. | Someone has bought earphones. | Someone is listening to music.
医生， 我 牙 疼。 | 你 是 不 是 常常 吃 糖？ | Someone has toothache. | Someone has a headache. | Someone is buying sweets.
欢迎 欢迎， 快 请 进。 | 谢谢， 这 是 给 你们 的 水果。 | A guest has arrived with fruit. | A guest is leaving. | Someone is selling fruit.`)

/** Two spoken lines, split by "/" | spoken question | three answers | English. */
export const short = rows(`
你 昨天 怎么 没 来 参加 晚会？ / 我 发烧 了， 在 家 睡 了 一 天。 | 他 昨天 怎么 了？ | 发烧 了 | 去 上班 了 | 忘记 时间 了 | Why did you not come to the party yesterday? — I had a fever and slept at home all day.
这 件 衬衫 黄色 的 好看 还是 白色 的 好看？ / 白色 的 吧， 你 已经 有 很 多 黄色 的 衬衫 了。 | 他 可能 买 什么 颜色 的 衬衫？ | 白色 | 黄色 | 黑色 | Which shirt looks better, the yellow or the white? — The white one, you already have many yellow ones.
会议 不 是 三 点 开始 吗？ 怎么 没有 人？ / 你 没 看 邮件 吗？ 换 到 明天 上午 了。 | 会议 什么 时候 开？ | 明天 上午 | 今天 下午 | 后天 上午 | Is the meeting not at three? Why is nobody here? — Did you not read the email? It has been moved to tomorrow morning.
你 坐 高铁 去 还是 坐 飞机 去？ / 飞机 票 太 贵， 高铁 也 只 要 四 个 小时。 | 他 可能 怎么 去？ | 坐 高铁 | 坐 飞机 | 自己 开车 | Are you taking the high-speed train or the plane? — The flight is too expensive, and the train takes only four hours.
你 为什么 想 搬家？ / 现在 住 的 地方 离 公司 太 远 了， 每 天 路上 要 两 个 小时。 | 他 为什么 想 搬家？ | 离 公司 远 | 房子 太 旧 | 邻居 不 安静 | Why do you want to move? — I live too far from work, I spend two hours on the way every day.
你 弟弟 比 你 高 吧？ / 以前 我 高， 现在 他 跟 我 一样 高 了。 | 关于 弟弟， 可以 知道 什么？ | 跟 她 一样 高 | 比 她 矮 | 比 她 高 很 多 | Is your younger brother taller than you? — I used to be taller, now he is as tall as I am.
冰箱 里 没有 牛奶 了。 / 我 下班 以后 去 超市 买， 还 要 别的 吗？ | 她 下班 以后 要 做 什么？ | 去 超市 | 去 喝 咖啡 | 去 看 病人 | There is no milk left in the fridge. — I will buy some after work, do you need anything else?
你 新 来 的 同事 怎么样？ / 很 热情， 工作 也 认真， 但是 有时 会 迟到。 | 新 同事 有 什么 问题？ | 有时 迟到 | 不 热情 | 工作 不 认真 | How is your new colleague? — Very friendly and serious about work, but sometimes late.
你 会 说 几 种 语言？ / 三 种， 除了 汉语 以外， 我 还 会 两 种 外语。 | 他 会 说 几 种 语言？ | 三 种 | 两 种 | 四 种 | How many languages do you speak? — Three. Besides Chinese I know two foreign languages.
作业 写 完 了 吗？ / 数学 的 写 完 了， 历史 的 还 没 开始 呢。 | 什么 作业 已经 写 完 了？ | 数学 | 历史 | 中文 | Have you finished your homework? — Maths is done, I have not started history yet.
您 好， 我 想 住 两 天， 还 有 房间 吗？ / 有， 请 给 我 看 一下 您 的 护照。 | 他们 最 可能 在 哪儿？ | 宾馆 | 图书馆 | 动物园 | Hello, I would like to stay two days, do you have a room? — Yes, please show me your passport.
周末 我们 去 爬 山， 怎么样？ / 听说 周末 会 刮 大 风， 我们 还是 去 看 电影 吧。 | 他们 周末 可能 做 什么？ | 看 电影 | 爬 山 | 在 家 休息 | How about climbing a mountain at the weekend? — I heard it will be very windy, let us see a film instead.`)

/** Four spoken lines | spoken question | three answers | English. */
export const long = rows(`
你 在 找 什么？ / 我 的 信用卡， 刚才 还 在 这儿。 / 是 不 是 放 在 大衣 里 了？ / 啊， 真 的 在 这儿， 谢谢 你！ | 信用卡 在 哪儿？ | 大衣 里 | 桌子 上 | 书包 里 | What are you looking for? — My credit card, it was here just now. — Is it in your coat? — Oh, it really is here, thank you!
你 会 做 中国 菜 吗？ / 会 一点儿， 是 跟 我 的 邻居 学 的。 / 你 最 会 做 什么？ / 鸡蛋 面条儿， 以后 请 你 来 吃。 | 他 是 跟 谁 学 的 做 菜？ | 邻居 | 妈妈 | 老师 | Can you cook Chinese food? — A little, I learned it from my neighbour. — What do you make best? — Egg noodles, I will invite you some time.
请问， 去 体育馆 怎么 走？ / 一直 往 前 走， 到 第 二 个 路口 向 右 走。 / 远 不 远？ / 不 远， 走路 大概 十 分钟。 | 去 体育馆 要 多 长 时间？ | 十 分钟 | 二 十 分钟 | 半 个 小时 | How do I get to the sports hall? — Straight on, then right at the second crossing. — Is it far? — No, about ten minutes on foot.
你 的 汉语 水平 提高 得 真 快！ / 因为 我 每 天 都 跟 中国 朋友 聊天儿。 / 你们 是 怎么 认识 的？ / 我们 在 一 个 公司 工作。 | 他 跟 中国 朋友 是 什么 关系？ | 同事 | 同学 | 邻居 | Your Chinese is improving so fast! — I talk with a Chinese friend every day. — How did you meet? — We work at the same company.
这 个 蛋糕 是 你 自己 做 的 吗？ / 是 啊， 今天 是 我 女儿 的 生日。 / 她 几 岁 了？ / 刚 六 岁， 今年 秋天 就 上 小学 了。 | 关于 女儿， 可以 知道 什么？ | 今天 过生日 | 已经 上 小学 了 | 不 喜欢 蛋糕 | Did you make this cake yourself? — Yes, it is my daughter's birthday. — How old is she? — Just six, she starts school this autumn.
你 怎么 这么 着急？ / 我 的 火车 七 点 出发， 现在 已经 六 点 半 了。 / 别 担心， 我 开车 送 你 去。 / 太 好 了， 谢谢 你！ | 他 为什么 着急？ | 怕 坐 不 上 火车 | 找 不 到 火车 票 | 车 坏 了 | Why are you in such a hurry? — My train leaves at seven and it is half past six. — Do not worry, I will drive you. — Great, thank you!
周末 的 比赛 你 看 了 吗？ / 看 了， 我们 学校 踢 得 真 好。 / 可是 最后 还是 没有 得到 第 一。 / 没关系， 明年 还 有 机会。 | 他们 在 说 什么？ | 足球 比赛 | 考试 成绩 | 学校 的 晚会 | Did you see the match at the weekend? — Yes, our school played really well. — But in the end they did not come first. — Never mind, there is next year.
这 家 店 的 外卖 怎么 还 没 到？ / 可能 是 因为 下 大 雪， 路上 不 好 走。 / 我 都 快 饿 坏 了。 / 冰箱 里 有 面包， 你 先 吃 一点儿。 | 外卖 为什么 还 没 到？ | 雪 太 大 | 店 关 门 了 | 车 坏 了 | Why is the delivery not here yet? — Perhaps because of the heavy snow. — I am starving. — There is bread in the fridge, have some first.
你 以前 学 过 画 画 吗？ / 没有， 是 六 十 岁 以后 才 开始 学 的。 / 画 得 这么 好， 真 不 简单！ / 只要 有 兴趣， 什么 时候 学 都 不 晚。 | 关于 这 位 老人， 可以 知道 什么？ | 对 画 画 感兴趣 | 从小 学 画 画 | 是 有名 的 画家 | Did you learn painting before? — No, I only started after I turned sixty. — So good, impressive! — If you are interested, it is never too late to learn.
房子 找 到 了 吗？ / 看 了 几 个， 都 不 太 满意。 / 你 有 什么 要求？ / 要 安静 一点儿， 离 地铁 站 近 一点儿。 | 他 对 房子 有 什么 要求？ | 安静 | 便宜 | 大 | Have you found a flat? — I saw a few and liked none. — What do you need? — It should be quiet and near the metro.
经理， 您 要 的 笔记本 电脑 我 拿 来 了。 / 谢谢， 放 在 桌子 上 吧。 / 下午 的 会 还 开 吗？ / 开， 你 告诉 大家 两 点 半 到 会议 室。 | 他们 下午 要 做 什么？ | 开会 | 买 电脑 | 见 客人 | Manager, I brought the laptop you wanted. — Thanks, put it on the table. — Is the meeting still on this afternoon? — Yes, tell everyone to be in the meeting room at half past two.
你 儿子 最近 学习 怎么样？ / 比 以前 努力 多 了， 可是 数学 成绩 还 不 太 好。 / 我 女儿 数学 不错， 可以 让 她 帮 他。 / 那 太 好 了！ | 女儿 要 帮 他 儿子 学 什么？ | 数学 | 汉语 | 历史 | How is your son doing at school? — He works much harder, but his maths marks are still not great. — My daughter is good at maths, she can help him. — That would be great!`)

/** What one person says | spoken question | three answers | English. */
export const talks = rows(`
请 大家 注意， 飞机 马上 要 起飞 了， 请 把 手机 关 了。 | 说话 的 人 在 哪儿？ | 飞机 上 | 火车 上 | 图书馆 里 | Attention please, the plane is about to take off, please turn off your phones.
我 每 天 早上 先 去 公园 跑步， 然后 回 家 洗澡、 吃 早饭， 八 点 去 上班。 | 他 早上 先 做 什么？ | 跑步 | 洗澡 | 吃 早饭 | Every morning I first run in the park, then go home to shower and have breakfast, and leave for work at eight.
我 家 附近 新 开 了 一 家 超市， 那里 的 水果 又 新鲜 又 便宜， 只是 人 太 多 了。 | 那 家 超市 怎么样？ | 水果 便宜 | 人 很 少 | 离 他 家 远 | A new supermarket opened near my home. The fruit is fresh and cheap, but it is too crowded.
李 老师 病 了， 住院 了， 下 个 星期 的 历史 课， 张 老师 给 你们 上。 | 李 老师 怎么 了？ | 住院 了 | 出国 了 | 结婚 了 | Teacher Li is ill and in hospital. Teacher Zhang will give you next week's history lessons.
小时候， 我 最 喜欢 冬天， 因为 一 下 雪， 就 能 跟 哥哥 一起 出去 玩。 | 他 小时候 为什么 喜欢 冬天？ | 能 出去 玩 | 能 放假 | 能 过生日 | As a child I liked winter most, because whenever it snowed I could go out to play with my brother.
如果 你 想 提高 汉语 水平， 除了 上课 以外， 还 应该 多 听、 多 说。 别 怕 说 错。 | 他 觉得 应该 怎么 学 汉语？ | 多 听 多 说 | 多 买 词典 | 多 看 电视 | If you want to improve your Chinese, besides going to class you should listen and speak a lot. Do not be afraid of mistakes.
我 妻子 是 医生， 工作 很 忙， 周末 也 常常 要 上班， 所以 孩子 主要 是 我 照顾。 | 谁 照顾 孩子？ | 爸爸 | 妈妈 | 爷爷 | My wife is a doctor and very busy, often working weekends too, so it is mainly me who looks after the children.
今天 我 坐 地铁 的 时候 把 伞 忘 在 车 上 了。 那 把 伞 是 朋友 送 的， 我 特别 难过。 | 他 为什么 难过？ | 伞 丢 了 | 朋友 走 了 | 下雨 了 | Today I left my umbrella on the metro. It was a present from a friend, so I am very sad.
这 个 城市 的 春天 很 短， 常常 刮 大 风。 最好 秋天 来 旅游， 那 时候 不 冷 也 不 热。 | 什么 季节 去 那儿 旅游 最好？ | 秋天 | 春天 | 冬天 | Spring in this city is short and often windy. It is best to visit in autumn, when it is neither cold nor hot.
我 想 买 那 条 黄色 的 裙子， 可是 试 了 以后 觉得 太 长， 最后 买 了 一 件 上衣。 | 她 买 了 什么？ | 上衣 | 裙子 | 裤子 | I wanted to buy the yellow skirt, but when I tried it, it was too long, and in the end I bought a top.
我们 学校 的 图书馆 一共 有 五 层， 第 一 层 可以 上网， 第 二 层 到 第 四 层 是 书， 第 五 层 能 喝 咖啡。 | 在 哪儿 可以 上网？ | 第 一 层 | 第 三 层 | 第 五 层 | Our school library has five floors. You can go online on the first, floors two to four have books, and on the fifth you can drink coffee.
女儿 总是 一边 听 音乐 一边 写 作业。 我 开始 很 担心， 后来 发现 她 的 成绩 没有 受 影响， 也 就 放心 了。 | 他 现在 觉得 怎么样？ | 放心 | 担心 | 生气 | My daughter always does her homework with music on. I was worried at first, but her marks have not suffered, so now I am at ease.
大家 好， 我 叫 安娜， 来自 意大利。 我 对 中国 文化 很 感兴趣， 所以 来 这儿 留学。 | 安娜 为什么 来 中国？ | 喜欢 中国 文化 | 来 看 朋友 | 来 旅游 | Hello everyone, I am Anna from Italy. I am very interested in Chinese culture, so I came here to study.
我 的 手机 用 了 五 年 了， 又 旧 又 慢， 打算 这 个 周末 去 商场 换 一 个 新 的。 | 他 这 个 周末 要 做 什么？ | 买 手机 | 借 手机 | 卖 手机 | I have used my phone for five years. It is old and slow, and I plan to get a new one at the shopping centre this weekend.
我 爷爷 今年 八 十 岁 了， 身体 还 很 健康。 他 说 是 因为 他 每 天 都 走路， 而且 很 少 生气。 | 爷爷 每 天 做 什么？ | 走路 | 游泳 | 打 球 | My grandpa is eighty and still healthy. He says it is because he walks every day and seldom gets angry.
从 我 家 到 机场， 坐 地铁 要 一 个 小时， 打车 只 要 半 个 小时， 但是 坐 地铁 便宜 多 了。 | 打车 去 机场 要 多 长 时间？ | 半 个 小时 | 一 个 小时 | 两 个 小时 | From my home to the airport it takes an hour by metro and only half an hour by taxi, but the metro is much cheaper.`)

/** Question or remark | the line that goes with it, and two that do not | English. */
export const replies = rows(`
你 怎么 又 迟到 了？ | 对不起， 我 起床 起 晚 了。 | 我 明天 不 上班。 | 会议 已经 结束 了。 | Why are you late again? — Sorry, I got up late.
洗衣机 里 的 衣服 洗 好 了 吗？ | 还 没有， 要 再 洗 十 分钟。 | 这 件 衣服 很 合适。 | 洗衣机 是 新 买 的。 | Are the clothes in the washing machine done? — Not yet, another ten minutes.
这 个 句子 我 不 明白。 | 你 再 看 一 遍， 其实 很 简单。 | 我 已经 写 完 了。 | 词典 在 桌子 上 呢。 | I do not understand this sentence. — Read it once more, it is actually simple.
你 跟 丈夫 是 怎么 认识 的？ | 是 朋友 介绍 的。 | 我们 是 去年 结婚 的。 | 他 在 银行 工作。 | How did you meet your husband? — A friend introduced us.
你 把 邮件 发 给 经理 了 吗？ | 刚刚 发 了。 | 经理 在 办公室。 | 我 没有 他 的 照片。 | Have you sent the email to the manager? — Just now.
啤酒 还是 饮料， 你 喝 什么？ | 我 要 开车， 喝 饮料 吧。 | 我 吃 饱 了。 | 这 家 店 的 菜 不错。 | Beer or a soft drink? — I have to drive, a soft drink please.
这么 大 的 箱子， 你 一 个 人 能 拿 吗？ | 没 问题， 里面 只有 几 件 衣服。 | 箱子 是 黑色 的。 | 我 把 护照 忘 了。 | Can you carry such a big suitcase alone? — No problem, there are only a few clothes in it.
你 觉得 一 个 人 旅游 安全 吗？ | 只要 多 注意， 就 没 问题。 | 我 是 坐 高铁 去 的。 | 那里 的 山 很 有名。 | Do you think travelling alone is safe? — As long as you are careful, it is fine.
我们 什么 时候 出发？ | 吃 完 早饭 就 走。 | 我们 坐 船 去。 | 路上 用 了 三 个 小时。 | When do we set off? — Right after breakfast.
孩子 怎么 一直 哭？ | 可能 是 饿 了 吧。 | 他 今年 三 岁。 | 他 笑 起来 很 可爱。 | Why does the child keep crying? — Perhaps it is hungry.
你 对 什么 运动 感兴趣？ | 羽毛球， 我 每 周 都 打。 | 体育馆 八 点 开 门。 | 他 参加 了 比赛。 | What sport are you interested in? — Badminton, I play every week.
附近 有 银行 吗？ | 有， 就 在 红绿灯 旁边。 | 银行卡 丢 了。 | 我 在 银行 工作。 | Is there a bank nearby? — Yes, right next to the traffic lights.
新年 快乐！ | 谢谢， 你 也 新年 快乐！ | 没关系， 别 担心。 | 不用 了， 我 自己 来。 | Happy New Year! — Thank you, the same to you!
这 个 问题 你 解决 了 吗？ | 解决 了， 是 同事 帮 我 想 的 办法。 | 我 没有 问 过 他。 | 这 个 问题 是 他 问 的。 | Have you solved this problem? — Yes, a colleague helped me find a way.
你 怎么 瘦 了 这么 多？ | 最近 每 天 都 去 锻炼。 | 我 比 你 矮 一点儿。 | 我 觉得 很 好吃。 | How did you lose so much weight? — I have been exercising every day.
你 还 记得 我 吗？ | 当然， 你 是 我 的 小学 同学。 | 我 记 在 本子 上 了。 | 我 忘 带 作业 了。 | Do you still remember me? — Of course, we were at primary school together.
菜 点 得 太 多 了， 我们 吃 不 完。 | 没关系， 可以 带 回 家。 | 菜单 在 这儿。 | 我 还 没 点 菜 呢。 | We ordered too much, we cannot finish it. — Never mind, we can take it home.
今天 的 新闻 你 看 了 吗？ | 没有， 发生 什么 事 了？ | 我 常常 看 比赛。 | 电视 是 新 买 的。 | Have you seen today's news? — No, what happened?
你 能 帮 我 照顾 几 天 小 狗 吗？ | 可以， 我 最 喜欢 动物 了。 | 动物园 星期 一 休息。 | 我 家 没有 猫。 | Can you look after my dog for a few days? — Sure, I love animals.
我 做 的 蛋糕 好吃 吗？ | 好吃， 但是 有点儿 甜。 | 鸡蛋 放 在 冰箱 里。 | 我 不 会 做 蛋糕。 | Is the cake I made good? — Yes, but a little sweet.`)

/** Sentence with ___ | three words | English. */
export const gaps = rows(`
请 你 把 房间 打扫 ___。 | 干净 | 安静 | 健康 | Please clean the room.
这 个 地方 的 ___ 很 好， 到处 都 是 花 和 树。 | 环境 | 成绩 | 习惯 | The surroundings here are lovely, with flowers and trees everywhere.
他 每 天 ___ 学习 两 个 小时， 没有 休息 过 一 天。 | 坚持 | 忘记 | 害怕 | He keeps studying two hours every day and has never taken a day off.
___ 你 努力， 就 一定 能 学 好。 | 只要 | 为了 | 除了 | As long as you work hard, you will surely learn it well.
我 的 自行车 ___ 弟弟 骑 走 了。 | 被 | 把 | 向 | My bike was taken by my younger brother.
电影 七 点 半 就 开始 了， 你 ___ 八 点 才 到？ | 怎么 | 那么 | 这么 | The film started at half past seven, so why did you only arrive at eight?
桌子 上 放 着 三 ___ 筷子。 | 双 | 辆 | 张 | There are three pairs of chopsticks on the table.
他 不但 会 唱 歌， ___ 会 跳舞。 | 而且 | 或者 | 如果 | He can not only sing but also dance.
天气 ___ 来 越 冷 了， 多 穿 一点儿 衣服。 | 越 | 更 | 最 | It is getting colder and colder, put on more clothes.
这 次 考试 对 我 很 ___， 我 一定 要 认真 准备。 | 重要 | 奇怪 | 年轻 | This exam is important to me, I must prepare well.
经理 ___ 我 的 办法， 说 就 这么 做。 | 同意 | 参加 | 结束 | The manager agrees with my solution and says that is what we will do.
飞机 ___ 了 三 个 小时， 我们 晚上 十 点 才 到。 | 晚点 | 见面 | 同意 | The plane was three hours late, we only arrived at ten in the evening.`)

/** Two lines with ___, split by "/" | three words | English. */
export const gapTalks = rows(`
这 个 周末 你 有 什么 ___？ / 我 想 去 看 看 爷爷。 | 打算 | 办法 | 影响 | What are your plans for the weekend? — I want to visit grandpa.
我 能 ___ 你 的 词典 用 一下 吗？ / 可以， 在 桌子 上， 你 自己 拿 吧。 | 借 | 教 | 丢 | May I borrow your dictionary? — Sure, it is on the table, take it.
你 跑 得 真 快， 是 不 是 经常 ___？ / 是 啊， 我 每 天 都 去 体育馆。 | 锻炼 | 复习 | 迟到 | You run so fast, do you exercise often? — Yes, I go to the sports hall every day.
这 条 裤子 不 ___， 太 短 了。 / 那 我们 去 换 一 条 长 的 吧。 | 合适 | 热情 | 清楚 | These trousers do not fit, they are too short. — Then let us exchange them for a longer pair.
请 把 空调 关 了 吧， 我 有点儿 ___ 了。 / 好， 你 要 不 要 去 看 医生？ | 感冒 | 感兴趣 | 有名 | Please turn off the air conditioning, I have a bit of a cold. — All right. Do you want to see a doctor?
你 怎么 知道 我 在 这儿？ / 我 ___ 你 的 声音 了。 | 听见 | 看见 | 遇见 | How did you know I was here? — I heard your voice.
李明 去 哪儿 了？ / 他 ___ 还 在 办公室， 现在 可能 回 家 了。 | 刚才 | 以后 | 马上 | Where did Li Ming go? — He was in the office just now, he may have gone home.
你 ___ 哪个 国家？ / 我 是 英国 人， 在 这儿 留学。 | 来自 | 得到 | 离开 | Which country are you from? — I am British, I am studying here.
冰激凌 你 ___ 一 口 吧， 很 好吃。 / 谢谢， 可是 我 牙 疼。 | 尝 | 查 | 刮 | Try a bite of the ice cream, it is delicious. — Thanks, but I have toothache.
这么 晚 了， 你 一 个 人 回 家 我 不 ___。 / 没事， 我 到 了 就 给 你 打电话。 | 放心 | 小心 | 热情 | It is so late, I worry about you going home alone. — It is fine, I will call you when I arrive.
你们 的 房子 在 几 ___？ / 在 六 楼， 坐 电梯 上来 吧。 | 层 | 辆 | 双 | Which floor is your flat on? — On the sixth, take the lift up.
这 本 书 是 ___ 什么 的？ / 是 介绍 中国 历史 的。 | 关于 | 除了 | 只要 | What is this book about? — It is about Chinese history.`)

/** Short text | question | three answers | English. */
export const texts = rows(`
同学 们， 明天 去 动物园， 请 大家 早上 八 点 在 学校 门口 见面。 别 忘 了 带 水 和 雨衣， 午饭 学校 会 准备。 | 同学 们 需要 带 什么？ | 水 | 午饭 | 相机 | Students, we go to the zoo tomorrow. Meet at the school gate at eight. Do not forget water and a raincoat, the school provides lunch.
我 刚 来 中国 的 时候 不 习惯 用 筷子， 吃 饭 吃 得 很 慢。 现在 已经 三 年 了， 我 用 得 跟 中国 人 一样 好。 | 他 现在 怎么样？ | 会 用 筷子 了 | 吃 饭 很 慢 | 不 习惯 中国 菜 | When I first came to China I was not used to chopsticks and ate slowly. After three years I use them as well as a Chinese person.
这 家 宾馆 离 地铁 站 很 近， 房间 也 很 干净， 可是 旁边 有 一 条 大 马路， 晚上 不 太 安静。 | 这 家 宾馆 哪里 不 好？ | 不 安静 | 不 干净 | 不 方便 | This hotel is close to the metro and the rooms are clean, but there is a big road next to it, so it is not very quiet at night.
很 多 人 觉得 不 吃 晚饭 就 能 变 瘦， 其实 这样 对 身体 不 好。 要 想 变 瘦， 应该 少 吃 甜 的 东西， 多 运动。 | 他 觉得 怎样 才 能 变 瘦？ | 多 运动 | 不 吃 晚饭 | 少 喝 水 | Many people think skipping dinner makes you slim, but it is bad for you. To lose weight, eat fewer sweet things and exercise more.
昨天 我 在 路上 遇到 了 以前 的 中学 老师， 她 还 记得 我 的 名字。 我 特别 高兴， 跟 她 聊 了 很 久。 | 昨天 他 为什么 高兴？ | 老师 还 记得 他 | 考试 成绩 很 好 | 认识 了 新 朋友 | Yesterday I met my old school teacher in the street. She still remembered my name. I was very happy and we talked for a long time.
我 妈妈 以前 不 会 上网， 买 东西 都 要 去 商场。 现在 她 每 天 都 用 手机 买 菜， 还 教 邻居 怎么 用。 | 关于 妈妈， 可以 知道 什么？ | 会 上网 了 | 常常 去 商场 | 开 了 一 家 店 | My mother could not use the internet and had to go shopping in person. Now she buys groceries on her phone and even teaches the neighbours.
李明， 你 要 的 那 本 词典 我 找 到 了， 放 在 你 办公室 的 桌子 上 了。 你 用 完 以后 不用 给 我， 给 图书馆 的 老师 就 行。 | 词典 是 从 哪儿 借 的？ | 图书馆 | 办公室 | 书店 | Li Ming, I found the dictionary you wanted and put it on your office desk. When you have finished, give it to the library teacher, not to me.
弟弟 对 历史 特别 感兴趣， 他 看 过 很 多 历史 书， 还 常常 给 我们 讲 历史 故事。 他 希望 以后 能 做 历史 老师。 | 弟弟 以后 想 做 什么 工作？ | 老师 | 医生 | 画家 | My younger brother loves history. He has read many history books and often tells us stories from it. He hopes to become a history teacher.
这 个 季节 去 北方 旅游， 一定 要 多 带 衣服。 白天 有 太阳 的 时候 还 比较 舒服， 但是 晚上 非常 冷。 | 那里 晚上 天气 怎么样？ | 很 冷 | 很 舒服 | 很 热 | If you travel to the north in this season, take plenty of clothes. It is pleasant in the sun by day but very cold at night.
新 买 的 沙发 太 大 了， 电梯 里 放 不 下， 我们 只能 走 楼梯， 四 个 人 用 了 半 个 小时 才 把 它 搬 上去。 | 他们 为什么 走 楼梯？ | 沙发 太 大 | 电梯 坏 了 | 想 锻炼 身体 | The new sofa was too big for the lift, so we had to take the stairs. It took four of us half an hour to carry it up.
小 猫 不见 了， 女儿 着急 得 哭 了。 我们 找 遍 了 小区， 都 没 找 到。 最后 发现 它 在 洗衣机 里 睡觉 呢。 | 小 猫 在 哪儿？ | 洗衣机 里 | 花园 里 | 邻居 家 里 | The kitten was gone and my daughter cried. We searched the whole estate. In the end we found it asleep in the washing machine.
下 周 三 公司 要 开 一 个 重要 的 会， 请 大家 把 自己 的 问题 写 下来， 星期 一 以前 发 到 我 的 邮箱。 | 他 让 大家 星期 一 以前 做 什么？ | 发 邮件 | 开会 | 打电话 | There is an important company meeting next Wednesday. Please write down your questions and send them to my mailbox before Monday.`)

/** Text | question | three answers | second question | three answers | English. */
export const longTexts = rows(`
我 和 丈夫 都 喜欢 旅游， 但是 习惯 很 不 一样。 他 喜欢 去 有名 的 大 城市， 我 更 喜欢 安静 的 小 地方。 所以 我们 决定， 今年 听 他 的， 明年 听 我 的。 今年 夏天 我们 去 了 一 个 大 城市， 虽然 人 很 多， 但是 也 很 有意思。 | 她 喜欢 去 什么 地方？ | 安静 的 地方 | 大 城市 | 人 多 的 地方 | 明年 他们 可能 去 哪儿？ | 小 地方 | 大 城市 | 外国 | My husband and I both like travelling, but differently. He likes famous big cities, I prefer quiet small places. So we decided: this year his choice, next year mine. This summer we visited a big city. It was crowded, but interesting.
学 一 种 新 的 语言 不 容易。 很 多 人 开始 的 时候 很 努力， 但是 几 个 月 以后 就 不 学 了。 我 的 办法 是 每 天 只 学 二 十 分钟， 但是 一 天 都 不 休息。 时间 短， 就 不 会 觉得 累， 也 更 容易 坚持。 | 他 每 天 学 多 长 时间？ | 二 十 分钟 | 半 个 小时 | 两 个 小时 | 他 的 办法 有 什么 好 的 地方？ | 容易 坚持 | 不用 写 字 | 能 认识 朋友 | Learning a new language is not easy. Many people start eagerly and stop after a few months. My way is to study only twenty minutes a day but never skip a day. It is short, so it is not tiring and easier to keep up.
我 家 楼 下 有 一 个 小 饭馆， 是 一 对 夫妻 开 的。 菜单 上 只有 十 几 个 菜， 可是 每 个 都 做 得 很 好。 他们 每 天 早上 自己 去 买 新鲜 的 菜， 卖 完 了 就 关 门。 所以 想 吃 的话， 最好 早 一点儿 去。 | 这 个 饭馆 的 菜 怎么样？ | 很 新鲜 | 有 很 多 种 | 非常 贵 | 为什么 要 早 一点儿 去？ | 晚 了 就 卖 完 了 | 早上 更 便宜 | 晚上 人 太 多 | Below my flat is a small restaurant run by a couple. The menu has only a dozen dishes, all very good. They buy fresh produce every morning and close when it is sold out. So if you want to eat there, go early.
爷爷 七 十 岁 的 时候 才 开始 学 照相。 奶奶 觉得 相机 太 贵， 不 同意 他 买， 他 就 先 用 手机 拍照。 后来 他 的 一 张 照片 参加 比赛， 得到 了 第 一 名， 奶奶 特别 高兴， 马上 去 给 他 买 了 一 个 相机。 | 奶奶 开始 为什么 不 同意 买 相机？ | 太 贵 了 | 太 大 了 | 手机 更 好 | 奶奶 后来 为什么 给 爷爷 买 相机？ | 照片 得到 了 第 一 | 手机 坏 了 | 爷爷 过生日 | Grandpa only took up photography at seventy. Grandma found a camera too expensive, so he used his phone. Later one of his photos won first place in a competition. Grandma was delighted and bought him a camera at once.
上 个 月 我 搬 到 了 新 的 小区。 这里 环境 很 好， 有 一 个 很 大 的 花园， 晚饭 以后 很 多 人 都 去 那儿 走 走。 我 在 花园 里 认识 了 几 个 新 朋友， 现在 我们 每 个 周末 都 一起 打 羽毛球。 | 晚饭 以后， 很 多 人 去 哪儿？ | 花园 | 体育馆 | 超市 | 他 周末 常常 做 什么？ | 打 羽毛球 | 搬家 | 打扫 房子 | Last month I moved to a new estate. It has a big garden where many people walk after dinner. I met some new friends there, and now we play badminton every weekend.
女儿 上 小学 以前， 我 每 天 晚上 都 给 她 讲 故事。 上 小学 以后， 她 认识 的 字 越 来 越 多， 就 开始 自己 看 书 了。 现在 每 天 睡觉 以前， 是 她 给 我 讲 故事。 | 女儿 为什么 开始 自己 看 书？ | 认识 的 字 多 了 | 妈妈 太 忙 了 | 老师 要求 的 | 现在 谁 讲 故事？ | 女儿 | 妈妈 | 老师 | Before my daughter started school I told her a story every evening. At school she learned more and more characters and began to read by herself. Now, before bed, she tells me the story.`)

/** Sentence | the character to write, which occurs once in it | English. */
export const missing = rows(`
外面 风 很 大， 你 多 穿 一点儿。 | 风 | It is very windy outside, put on more clothes.
这 两 个 词 的 意思 不同。 | 同 | These two words have different meanings.
请 在 这儿 写 您 的 姓名。 | 姓 | Please write your name here.
我 家 附近 有 一 个 公园。 | 公 | There is a park near my home.
他 明天 要 参加 一 个 重要 的 会议。 | 重 | He is attending an important meeting tomorrow.
夏天 的 时候 我 喜欢 去 海 边。 | 夏 | In summer I like going to the seaside.
我 忘 了 带 护照。 | 忘 | I forgot to bring my passport.
从 这儿 向 东 走 五 分钟 就 到。 | 东 | Walk east from here for five minutes and you are there.
这 个 问题 很 容易 回答。 | 答 | This question is easy to answer.
她 的 头发 比 我 的 长。 | 比 | Her hair is longer than mine.
你 把 灯 关 了 吧。 | 把 | Turn off the lamp, please.
办公室 里 只有 他 一 个 人。 | 办 | He is the only one in the office.
我 相信 你 一定 能 做 好。 | 信 | I believe you can surely do it well.
冬天 这里 常常 下 雪。 | 冬 | It often snows here in winter.`)
