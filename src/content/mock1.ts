import { rows } from './mock'

/**
 * Questions for the mock HSK 1 test that are not in any chapter. They only use words taught by then, separated by spaces.
 * In every row the first answer is the correct one.
 */

/** Two spoken lines | what is said, in English, and two wrong versions. */
export const exchanges = rows(`
你 想 喝 什么？ | 我 想 喝 茶， 谢谢。 | Someone wants tea. | Someone wants milk. | Someone is buying fruit.
现在 几 点 了？ | 八 点 半， 我们 去 上课 吧。 | It is half past eight. | It is eight o’clock. | Class has just finished.
你 怎么 去 公司？ | 我 坐 出租车 去。 | The second person goes to work by taxi. | The second person drives to work. | The second person goes to work by train.
你 爸爸 是 医生 吗？ | 不 是， 他 是 老师。 | The father is a teacher. | The father is a doctor. | The father is ill.
这 件 衣服 多少 钱？ | 两 百 块。 | It costs 200 yuan. | It costs 100 yuan. | It costs 1,000 yuan.
你 今天 不 上班 吗？ | 我 生病 了， 要 去 医院。 | The second person is ill. | The second person works at a hospital. | The second person is on the way to work.
你 的 猫 在 哪儿？ | 在 椅子 下。 | The cat is under the chair. | The cat is on the chair. | The cat is outside.
喂， 你 正在 做 什么？ | 我 正在 做饭 呢。 | The second person is cooking. | The second person is sleeping. | The second person is studying.
明天 天气 怎么样？ | 明天 会 下雨。 | It will rain tomorrow. | It will snow tomorrow. | It will be hot tomorrow.
你 家 有 几 口 人？ | 四 口， 爸爸、 妈妈、 姐姐 和 我。 | There are four people in the family. | There are five people in the family. | The second person has a younger brother.
你 会 写 汉字 吗？ | 会 一点儿。 | The second person can write a few characters. | The second person cannot write characters at all. | The second person teaches people to write.
我们 晚上 去 看 电影 吧。 | 对不起， 晚上 我 有 事。 | The second person has no time this evening. | The second person wants to see the film. | The second person did not like the film.`)

/** Spoken text | spoken question | three answers | English. */
export const statements = rows(`
我 下午 去 商店 买 水果。 | 他 下午 去 哪儿？ | 商店 | 医院 | 学校 | I am going to the shop this afternoon to buy fruit.
我 妹妹 今年 十 二 岁。 | 妹妹 今年 多 大？ | 十 二 岁 | 十 岁 | 二 十 岁 | My younger sister is twelve this year.
我 早上 六 点 半 起床。 | 他 几 点 起床？ | 六 点 半 | 六 点 | 七 点 半 | I get up at half past six in the morning.
今天 是 星期 三， 明天 我 休息。 | 他 星期 几 休息？ | 星期 四 | 星期 三 | 星期 五 | Today is Wednesday, I am off tomorrow.
我 妈妈 是 医生， 在 医院 工作。 | 妈妈 在 哪儿 工作？ | 医院 | 学校 | 公司 | My mum is a doctor, she works at a hospital.
这 个 手机 太 贵 了， 我 不 买。 | 他 觉得 手机 怎么样？ | 太 贵 | 很 便宜 | 不 好看 | This phone is too expensive, I am not buying it.
我 不 喜欢 喝 牛奶， 我 喜欢 喝 茶。 | 他 喜欢 喝 什么？ | 茶 | 牛奶 | 水 | I do not like milk, I like tea.
我 坐 火车 去 朋友 家。 | 他 怎么 去？ | 坐 火车 | 坐 飞机 | 坐 出租车 | I am going to my friend's home by train.
我 的 书 在 桌子 上， 不 在 椅子 上。 | 书 在 哪儿？ | 桌子 上 | 椅子 上 | 椅子 下 | My book is on the table, not on the chair.
去年 我 在 英国 学习， 今年 我 在 中国。 | 他 现在 在 哪儿？ | 中国 | 英国 | 意大利 | Last year I studied in Britain, this year I am in China.
我 和 哥哥 都 是 大学生， 弟弟 是 中学生。 | 谁 是 中学生？ | 弟弟 | 哥哥 | 姐姐 | My older brother and I are university students, my younger brother is at secondary school.
我们 八 点 上课， 十 点 下课。 | 他们 几 点 下课？ | 十 点 | 八 点 | 九 点 | We start class at eight and finish at ten.`)

/** Question | three replies | English. */
export const replies = rows(`
你 叫 什么 名字？ | 我 叫 安娜。 | 我 是 学生。 | 他 是 李明。 | What is your name? — My name is Anna.
你 是 哪 国 人？ | 我 是 意大利 人。 | 我 在 中国。 | 我 会 说 汉语。 | What is your nationality? — I am Italian.
他 是 谁？ | 他 是 我 同学。 | 他 在 学校。 | 他 很 高兴。 | Who is he? — He is my classmate.
苹果 多少 钱？ | 十 块 钱。 | 十 个。 | 十 点。 | How much are the apples? — Ten yuan.
你 几 点 睡觉？ | 晚上 十 一 点。 | 十 一 个 小时。 | 在 房间 里。 | What time do you go to bed? — Eleven at night.
对不起！ | 没关系。 | 不客气。 | 谢谢。 | Sorry! — It's all right.
谢谢 你！ | 不客气。 | 对不起。 | 你好。 | Thank you! — You're welcome.
你 怎么 去 学校？ | 开车 去。 | 八 点 去。 | 去 学习。 | How do you get to school? — By car.
商店 在 哪儿？ | 在 那边。 | 在 看 书。 | 在 下雨。 | Where is the shop? — Over there.
你 一 天 学习 几 个 小时？ | 两 个 小时。 | 下午 两 点。 | 星期 二。 | How many hours a day do you study? — Two hours.
这 本 书 是 谁 的？ | 是 老师 的。 | 是 新 的。 | 是 中文 书。 | Whose book is this? — It is the teacher's.
饺子 好吃 吗？ | 非常 好吃！ | 非常 好听！ | 我 会 做 饺子。 | Are the dumplings tasty? — Very tasty!
今天 星期 几？ | 星期 二。 | 二 月。 | 两 个。 | What day is it today? — Tuesday.
你 家 有 几 口 人？ | 四 口 人。 | 四 个 月。 | 四 点。 | How many people are in your family? — Four.
这 是 谁 的 手机？ | 是 我 妹妹 的。 | 是 新 手机。 | 在 桌子 上。 | Whose phone is this? — My younger sister's.
你 在 哪儿 工作？ | 在 医院。 | 八 个 小时。 | 工作 很 忙。 | Where do you work? — At a hospital.
明天 天气 怎么样？ | 有点儿 冷。 | 很 好吃。 | 星期 五。 | What will the weather be like tomorrow? — A bit cold.
你 喜欢 吃 什么？ | 我 喜欢 吃 饺子。 | 我 不 喝 茶。 | 我 在 饭店。 | What do you like to eat? — I like dumplings.
你 会 写 汉字 吗？ | 会 写 一些。 | 这 是 汉字。 | 他 在 写 字。 | Can you write Chinese characters? — I can write some.
现在 几 点？ | 三 点 半。 | 三 月 三 号。 | 三 个 小时。 | What time is it now? — Half past three.`)

/** Sentence with ___ | three words | English. */
export const gaps = rows(`
我 ___ 一 个 问题。 | 有 | 是 | 在 | I have a question.
请 ___ 我 一 杯 水。 | 给 | 去 | 会 | Please give me a glass of water.
我 姐姐 在 医院 ___ 。 | 工作 | 杯子 | 漂亮 | My older sister works at a hospital.
今天 天气 很 ___ 。 | 冷 | 雨 | 雪 | It is cold today.
我 想 买 三 ___ 书。 | 本 | 件 | 口 | I would like to buy three books.
这 个 字 ___ 读？ | 怎么 | 什么 | 哪儿 | How do you read this character?
这些 苹果 ___ 钱？ | 多少 | 几 | 怎么 | How much are these apples?
我 不 ___ 他 是 谁。 | 知道 | 觉得 | 喜欢 | I do not know who he is.
你 ___ 开车 吗？ | 会 | 很 | 的 | Can you drive?
我 ___ 七 点 起床。 | 早上 | 小时 | 分钟 | I get up at seven in the morning.
外边 ___ 下雨， 我们 不 去 了。 | 正在 | 请问 | 再见 | It is raining outside, we are not going any more.
她 的 衣服 非常 ___ 。 | 漂亮 | 休息 | 知道 | Her clothes are very beautiful.`)

/** Short text | question | three answers | English. */
export const texts = rows(`
我 叫 安娜， 是 意大利 人。 我 在 中国 学习 汉语。 | 安娜 在 哪儿 学习？ | 中国 | 意大利 | 英国 | My name is Anna, I am Italian. I study Chinese in China.
我 妹妹 喜欢 狗， 我 喜欢 猫。 我们 家 现在 没有 狗。 | 妹妹 喜欢 什么？ | 狗 | 猫 | 茶 | My younger sister likes dogs, I like cats. We do not have a dog at home now.
今天 我 不 上课， 上午 在 家 看 书， 下午 去 超市 买 东西。 | 他 下午 做 什么？ | 买 东西 | 看 书 | 上课 | I have no class today. In the morning I read at home, in the afternoon I go to the supermarket.
这 件 衣服 两 百 块， 那 件 一 百 块。 我 买 一 百 块 的。 | 他 买 的 衣服 多少 钱？ | 一 百 块 | 两 百 块 | 三 百 块 | This one costs 200 yuan, that one 100. I am buying the one for 100.
我 爸爸 是 老师， 妈妈 是 医生。 他们 都 很 忙。 | 妈妈 做 什么 工作？ | 医生 | 老师 | 学生 | My dad is a teacher, my mum is a doctor. They are both busy.
明天 上午 会 下雨， 下午 天气 好， 我们 下午 去 玩 吧。 | 明天 上午 天气 怎么样？ | 下雨 | 下 雪 | 很 好 | It will rain tomorrow morning and be nice in the afternoon, let us go out in the afternoon.
那个 饭店 的 饺子 很 好吃， 面条儿 不 太 好吃。 | 那个 饭店 什么 好吃？ | 饺子 | 面条儿 | 包子 | The dumplings at that restaurant are tasty, the noodles less so.
我 昨天 晚上 十 二 点 睡觉， 今天 早上 六 点 起床， 现在 很 想 睡觉。 | 他 今天 几 点 起床？ | 六 点 | 十 二 点 | 七 点 | I went to bed at midnight and got up at six, now I really want to sleep.
喂， 我 在 火车 上， 八 点 到。 你 能 开车 来 吗？ | 他 现在 在 哪儿？ | 火车 上 | 飞机 上 | 出租车 里 | Hello, I am on the train and arrive at eight. Can you come by car?
我 儿子 今年 七 岁， 上 小学。 女儿 三 岁， 还 小。 | 女儿 几 岁？ | 三 岁 | 七 岁 | 十 岁 | My son is seven and goes to primary school. My daughter is three, she is still small.`)
