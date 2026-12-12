// data/bank/zh.js —— 普通话题库：10 个阶段，每阶段 8 句练习 + 3 句考试
// tr 提供英文、日文译文，母语是哪种就显示哪种
module.exports = {
  code: 'zh',
  stages: [
    {
      id: 'L1',
      name: 'L1 问候',
      subtitle: '声调基础 · 打招呼 · 自我介绍',
      passLine: 76,
      practice: [
        { id: 'zh-L1-01', text: '你好，很高兴认识你。', tr: { en: 'Hello, nice to meet you.', ja: 'こんにちは、はじめまして。' } },
        { id: 'zh-L1-02', text: '请问您贵姓？', tr: { en: 'May I ask your family name?', ja: 'お名前を伺ってもよろしいですか。' } },
        { id: 'zh-L1-03', text: '我叫王小雨。', tr: { en: 'My name is Wang Xiaoyu.', ja: '王小雨と申します。' } },
        { id: 'zh-L1-04', text: '我来自湖南。', tr: { en: 'I am from Hunan.', ja: '湖南省の出身です。' } },
        { id: 'zh-L1-05', text: '我是计算机专业的学生。', tr: { en: 'I am a computer science student.', ja: '私は情報系の学生です。' } },
        { id: 'zh-L1-06', text: '请多关照。', tr: { en: 'Looking forward to working with you.', ja: 'よろしくお願いします。' } },
        { id: 'zh-L1-07', text: '今天天气很好。', tr: { en: 'The weather is nice today.', ja: '今日はいい天気ですね。' } },
        { id: 'zh-L1-08', text: '很高兴和你聊天。', tr: { en: 'Nice chatting with you.', ja: 'お話できて楽しかったです。' } }
      ],
      exam: [
        { id: 'zh-L1-EX-01', text: '早上好，你吃早饭了吗？', tr: { en: 'Good morning, have you had breakfast?', ja: 'おはようございます、朝ごはんは食べましたか。' } },
        { id: 'zh-L1-EX-02', text: '这是我的名片。', tr: { en: 'This is my business card.', ja: 'これが私の名刺です。' } },
        { id: 'zh-L1-EX-03', text: '我们明天见。', tr: { en: 'See you tomorrow.', ja: 'また明日会いましょう。' } }
      ]
    },
    {
      id: 'L2',
      name: 'L2 时间',
      subtitle: '数字 · 时间 · 日程',
      passLine: 76,
      practice: [
        { id: 'zh-L2-01', text: '请问现在几点？', tr: { en: 'Excuse me, what time is it now?', ja: '今何時ですか。' } },
        { id: 'zh-L2-02', text: '我们下午三点开会。', tr: { en: 'We have a meeting at three in the afternoon.', ja: '午後三時に会議があります。' } },
        { id: 'zh-L2-03', text: '我一般七点起床。', tr: { en: 'I usually get up at seven.', ja: 'たいてい七時に起きます。' } },
        { id: 'zh-L2-04', text: '会议已经开始了。', tr: { en: 'The meeting has already started.', ja: '会議はもう始まっています。' } },
        { id: 'zh-L2-05', text: '火车八点半出发。', tr: { en: 'The train leaves at half past eight.', ja: '電車は八時半に出ます。' } },
        { id: 'zh-L2-06', text: '我等了二十分钟。', tr: { en: 'I have waited for twenty minutes.', ja: '二十分待ちました。' } },
        { id: 'zh-L2-07', text: '这个月是十二月。', tr: { en: 'This month is December.', ja: '今月は十二月です。' } },
        { id: 'zh-L2-08', text: '他迟到了十分钟。', tr: { en: 'He was ten minutes late.', ja: '彼は十分遅れました。' } }
      ],
      exam: [
        { id: 'zh-L2-EX-01', text: '商店十点开门。', tr: { en: 'The shop opens at ten.', ja: '店は十時に開きます。' } },
        { id: 'zh-L2-EX-02', text: '我们班有三十个人。', tr: { en: 'There are thirty people in our class.', ja: 'クラスには三十人います。' } },
        { id: 'zh-L2-EX-03', text: '明天上午九点集合。', tr: { en: 'We meet at nine tomorrow morning.', ja: '明日の朝九時に集合です。' } }
      ]
    },
    {
      id: 'L3',
      name: 'L3 购物',
      subtitle: '点餐 · 购物 · 付款',
      passLine: 76,
      practice: [
        { id: 'zh-L3-01', text: '这个多少钱？', tr: { en: 'How much is this?', ja: 'これはいくらですか。' } },
        { id: 'zh-L3-02', text: '请给我一杯热咖啡。', tr: { en: 'Please give me a hot coffee.', ja: '温かいコーヒーを一杯ください。' } },
        { id: 'zh-L3-03', text: '可以便宜一点吗？', tr: { en: 'Can it be a little cheaper?', ja: '少し安くなりませんか。' } },
        { id: 'zh-L3-04', text: '我想订一张两人桌。', tr: { en: 'I would like to book a table for two.', ja: '二人用の席を予約したいです。' } },
        { id: 'zh-L3-05', text: '请给我看一下菜单。', tr: { en: 'Please show me the menu.', ja: 'メニューを見せてください。' } },
        { id: 'zh-L3-06', text: '这道菜有点辣。', tr: { en: 'This dish is a little spicy.', ja: 'この料理は少し辛いです。' } },
        { id: 'zh-L3-07', text: '这件衣服有大一号的吗？', tr: { en: 'Do you have this in a larger size?', ja: 'この服の大きいサイズはありますか。' } },
        { id: 'zh-L3-08', text: '可以刷卡吗？', tr: { en: 'Can I pay by card?', ja: 'カードで払えますか。' } }
      ],
      exam: [
        { id: 'zh-L3-EX-01', text: '请帮我打包。', tr: { en: 'Please pack it up for me.', ja: '持ち帰りでお願いします。' } },
        { id: 'zh-L3-EX-02', text: '这个价格有点贵。', tr: { en: 'This price is a bit high.', ja: 'この値段は少し高いですね。' } },
        { id: 'zh-L3-EX-03', text: '一共多少钱？', tr: { en: 'How much is it in total?', ja: '全部でいくらですか。' } }
      ]
    },
    {
      id: 'L4',
      name: 'L4 出行',
      subtitle: '问路 · 交通 · 方位',
      passLine: 76,
      practice: [
        { id: 'zh-L4-01', text: '请问洗手间在什么地方？', tr: { en: 'Excuse me, where is the restroom?', ja: 'トイレはどこですか。' } },
        { id: 'zh-L4-02', text: '地铁站离这里远吗？', tr: { en: 'Is the subway station far from here?', ja: '地下鉄の駅はここから遠いですか。' } },
        { id: 'zh-L4-03', text: '一直往前走，第二个路口右转。', tr: { en: 'Go straight and turn right at the second crossing.', ja: 'まっすぐ行って二つ目の角を右に曲がってください。' } },
        { id: 'zh-L4-04', text: '走路大概十分钟。', tr: { en: 'It takes about ten minutes on foot.', ja: '歩いて十分くらいです。' } },
        { id: 'zh-L4-05', text: '我坐五路公交车去。', tr: { en: 'I take bus number five.', ja: '五番のバスで行きます。' } },
        { id: 'zh-L4-06', text: '这趟车到火车站吗？', tr: { en: 'Does this bus go to the train station?', ja: 'このバスは駅に行きますか。' } },
        { id: 'zh-L4-07', text: '我迷路了。', tr: { en: 'I am lost.', ja: '道に迷いました。' } },
        { id: 'zh-L4-08', text: '这里打车方便吗？', tr: { en: 'Is it easy to get a taxi here?', ja: 'ここでタクシーは拾いやすいですか。' } }
      ],
      exam: [
        { id: 'zh-L4-EX-01', text: '请问最近的银行怎么走？', tr: { en: 'How do I get to the nearest bank?', ja: '一番近い銀行へはどう行きますか。' } },
        { id: 'zh-L4-EX-02', text: '车站在马路对面。', tr: { en: 'The station is across the road.', ja: '駅は道の向かい側です。' } },
        { id: 'zh-L4-EX-03', text: '下车以后往左走。', tr: { en: 'After getting off, walk to the left.', ja: '降りてから左に歩いてください。' } }
      ]
    },
    {
      id: 'L5',
      name: 'L5 校园',
      subtitle: '课堂 · 工作 · 协作',
      passLine: 76,
      practice: [
        { id: 'zh-L5-01', text: '这道题有一点难。', tr: { en: 'This question is a little difficult.', ja: 'この問題は少し難しいです。' } },
        { id: 'zh-L5-02', text: '我下午有个会议。', tr: { en: 'I have a meeting this afternoon.', ja: '午後に会議があります。' } },
        { id: 'zh-L5-03', text: '报告我明天交。', tr: { en: 'I will hand in the report tomorrow.', ja: '報告書は明日提出します。' } },
        { id: 'zh-L5-04', text: '你能帮我看看这句话对吗？', tr: { en: 'Could you check whether this sentence is correct?', ja: 'この文が正しいか見てもらえますか。' } },
        { id: 'zh-L5-05', text: '这个项目因为下雨推迟了。', tr: { en: 'The project was delayed because of the rain.', ja: '雨でプロジェクトが遅れました。' } },
        { id: 'zh-L5-06', text: '我在公司做设计工作。', tr: { en: 'I do design work at the company.', ja: '会社でデザインの仕事をしています。' } },
        { id: 'zh-L5-07', text: '下周一交作业。', tr: { en: 'Homework is due next Monday.', ja: '宿題は来週の月曜が締め切りです。' } },
        { id: 'zh-L5-08', text: '我不太懂老师的意思。', tr: { en: 'I do not quite understand the teacher.', ja: '先生の言いたいことがよく分かりません。' } }
      ],
      exam: [
        { id: 'zh-L5-EX-01', text: '图书馆很安静，适合自习。', tr: { en: 'The library is quiet and good for study.', ja: '図書館は静かで自習に向いています。' } },
        { id: 'zh-L5-EX-02', text: '这份文件请打印两份。', tr: { en: 'Please print two copies of this file.', ja: 'この書類を二部印刷してください。' } },
        { id: 'zh-L5-EX-03', text: '我们组负责界面设计。', tr: { en: 'Our group is in charge of the interface design.', ja: '私たちの班は画面設計を担当します。' } }
      ]
    },
    {
      id: 'L6',
      name: 'L6 电话',
      subtitle: '打电话 · 预约 · 转达',
      passLine: 78,
      practice: [
        { id: 'zh-L6-01', text: '喂，你好，请问是李老师吗？', tr: { en: 'Hello, is this Mr Li?', ja: 'もしもし、李先生ですか。' } },
        { id: 'zh-L6-02', text: '我想预约明天上午。', tr: { en: 'I would like to book tomorrow morning.', ja: '明日の午前を予約したいです。' } },
        { id: 'zh-L6-03', text: '请稍等，我查一下。', tr: { en: 'Please wait a moment, let me check.', ja: '少々お待ちください、確認します。' } },
        { id: 'zh-L6-04', text: '不好意思，我打错了。', tr: { en: 'Sorry, I dialed the wrong number.', ja: 'すみません、間違えました。' } },
        { id: 'zh-L6-05', text: '我十分钟后给你回电话。', tr: { en: 'I will call you back in ten minutes.', ja: '十分後に折り返します。' } },
        { id: 'zh-L6-06', text: '今天下午已经约满了。', tr: { en: 'This afternoon is fully booked.', ja: '今日の午後は予約がいっぱいです。' } },
        { id: 'zh-L6-07', text: '我想取消明天的预约。', tr: { en: 'I would like to cancel tomorrow appointment.', ja: '明日の予約をキャンセルしたいです。' } },
        { id: 'zh-L6-08', text: '你听得到我说话吗？', tr: { en: 'Can you hear me?', ja: '私の声が聞こえますか。' } }
      ],
      exam: [
        { id: 'zh-L6-EX-01', text: '请留个联系方式。', tr: { en: 'Please leave your contact information.', ja: 'ご連絡先を教えてください。' } },
        { id: 'zh-L6-EX-02', text: '麻烦转告他我打过电话。', tr: { en: 'Please tell him that I called.', ja: '電話したと伝えてください。' } },
        { id: 'zh-L6-EX-03', text: '我们改到周五下午吧。', tr: { en: 'Let us change it to Friday afternoon.', ja: '金曜の午後に変更しましょう。' } }
      ]
    },
    {
      id: 'L7',
      name: 'L7 观点',
      subtitle: '喜好 · 看法 · 比较',
      passLine: 78,
      practice: [
        { id: 'zh-L7-01', text: '我觉得坚持练习是提高口语的关键。', tr: { en: 'I think sticking with practice is the key to speaking well.', ja: '練習を続けることが上達の鍵だと思います。' } },
        { id: 'zh-L7-02', text: '我更喜欢早上学习。', tr: { en: 'I prefer studying in the morning.', ja: '朝に勉強するほうが好きです。' } },
        { id: 'zh-L7-03', text: '这本书讲的是如何管理时间。', tr: { en: 'This book is about how to manage time.', ja: 'この本は時間の管理について書かれています。' } },
        { id: 'zh-L7-04', text: '我不太同意他的看法。', tr: { en: 'I do not quite agree with his view.', ja: '彼の意見にはあまり賛成できません。' } },
        { id: 'zh-L7-05', text: '与其担心结果，不如先把眼前的事做好。', tr: { en: 'Rather than worry about the result, do the task at hand well.', ja: '結果を心配するより目の前のことをやりましょう。' } },
        { id: 'zh-L7-06', text: '这个方案听起来不错，但成本有点高。', tr: { en: 'The plan sounds good, but the cost is a bit high.', ja: 'この案は良さそうですがコストが高いです。' } },
        { id: 'zh-L7-07', text: '我觉得读书比刷短视频有用。', tr: { en: 'I think reading is more useful than short videos.', ja: '読書は短い動画より役に立つと思います。' } },
        { id: 'zh-L7-08', text: '每个人都有自己的节奏。', tr: { en: 'Everyone has their own pace.', ja: '人にはそれぞれ自分のペースがあります。' } }
      ],
      exam: [
        { id: 'zh-L7-EX-01', text: '这部电影值得看两遍。', tr: { en: 'This movie is worth watching twice.', ja: 'この映画は二回見る価値があります。' } },
        { id: 'zh-L7-EX-02', text: '我更愿意周末待在家里。', tr: { en: 'I would rather stay home on weekends.', ja: '週末は家にいたいです。' } },
        { id: 'zh-L7-EX-03', text: '这个观点很有意思。', tr: { en: 'That is an interesting point of view.', ja: 'その見方は面白いですね。' } }
      ]
    },
    {
      id: 'L8',
      name: 'L8 叙述',
      subtitle: '讲经历 · 描述场景',
      passLine: 78,
      practice: [
        { id: 'zh-L8-01', text: '昨天我和朋友去看了电影。', tr: { en: 'Yesterday I went to a movie with a friend.', ja: '昨日友達と映画を見に行きました。' } },
        { id: 'zh-L8-02', text: '周末我一般在家看书。', tr: { en: 'I usually read at home on weekends.', ja: '週末はたいてい家で本を読みます。' } },
        { id: 'zh-L8-03', text: '外面下雨了，记得带伞。', tr: { en: 'It is raining outside, remember your umbrella.', ja: '雨が降っているので傘を忘れずに。' } },
        { id: 'zh-L8-04', text: '这座城市这几年变化很大。', tr: { en: 'This city has changed a lot in recent years.', ja: 'この街はここ数年で大きく変わりました。' } },
        { id: 'zh-L8-05', text: '我奶奶教我做面条。', tr: { en: 'My grandmother taught me to make noodles.', ja: '祖母が麺の作り方を教えてくれました。' } },
        { id: 'zh-L8-06', text: '旅行的时候我们拍了很多照片。', tr: { en: 'We took many photos during the trip.', ja: '旅行中にたくさん写真を撮りました。' } },
        { id: 'zh-L8-07', text: '他一边工作一边准备考试。', tr: { en: 'He works while preparing for exams.', ja: '彼は働きながら試験の準備をしています。' } },
        { id: 'zh-L8-08', text: '那天下雪，路上很滑。', tr: { en: 'It snowed that day and the road was slippery.', ja: 'その日は雪で道が滑りました。' } }
      ],
      exam: [
        { id: 'zh-L8-EX-01', text: '小时候我常在这个院子里玩。', tr: { en: 'As a child I often played in this yard.', ja: '子供のころよくこの庭で遊びました。' } },
        { id: 'zh-L8-EX-02', text: '我花了三个小时才写完。', tr: { en: 'It took me three hours to finish writing.', ja: '書き終えるのに三時間かかりました。' } },
        { id: 'zh-L8-EX-03', text: '那家店的老板很热情。', tr: { en: 'The owner of that shop is very warm.', ja: 'あの店の店主はとても親切です。' } }
      ]
    },
    {
      id: 'L9',
      name: 'L9 讨论',
      subtitle: '建议 · 分析 · 协作',
      passLine: 80,
      practice: [
        { id: 'zh-L9-01', text: '我们应该先把问题弄清楚。', tr: { en: 'We should understand the problem first.', ja: 'まず問題をはっきりさせるべきです。' } },
        { id: 'zh-L9-02', text: '他建议我们换个方法试试。', tr: { en: 'He suggested trying another method.', ja: '彼は別の方法を試すよう提案しました。' } },
        { id: 'zh-L9-03', text: '如果没有你的提醒，我肯定会忘。', tr: { en: 'Without your reminder, I would definitely forget.', ja: 'あなたの注意がなければ忘れていました。' } },
        { id: 'zh-L9-04', text: '这件事交给我处理吧。', tr: { en: 'Leave this matter to me.', ja: 'この件は私に任せてください。' } },
        { id: 'zh-L9-05', text: '和去年相比，今年报名的人多了一倍。', tr: { en: 'Twice as many people signed up as last year.', ja: '去年に比べて申込者が二倍になりました。' } },
        { id: 'zh-L9-06', text: '无论结果如何，这段经历都有价值。', tr: { en: 'Whatever the result, this experience is valuable.', ja: '結果がどうであれ、この経験には価値があります。' } },
        { id: 'zh-L9-07', text: '我们需要更多时间准备。', tr: { en: 'We need more time to prepare.', ja: 'もっと準備の時間が必要です。' } },
        { id: 'zh-L9-08', text: '这个问题我们已经讨论很多次了。', tr: { en: 'We have discussed this question many times.', ja: 'この問題は何度も話し合いました。' } }
      ],
      exam: [
        { id: 'zh-L9-EX-01', text: '我建议先做一个小范围测试。', tr: { en: 'I suggest a small test first.', ja: 'まず小さく試すことを勧めます。' } },
        { id: 'zh-L9-EX-02', text: '时间不够的话，可以砍掉次要功能。', tr: { en: 'If time is short, cut the less important features.', ja: '時間が足りなければ、重要度の低い機能を削れます。' } },
        { id: 'zh-L9-EX-03', text: '大家分工，周五前汇总。', tr: { en: 'Divide the work and gather everything by Friday.', ja: '分担して金曜までにまとめましょう。' } }
      ]
    },
    {
      id: 'L10',
      name: 'L10 流利',
      subtitle: '正式场合 · 表达完整',
      passLine: 80,
      practice: [
        { id: 'zh-L10-01', text: '感谢各位在百忙之中参加今天的会议。', tr: { en: 'Thank you all for attending today despite your busy schedule.', ja: 'ご多忙の中、本日の会議にご参加いただき感謝します。' } },
        { id: 'zh-L10-02', text: '关于这个问题，我想补充两点。', tr: { en: 'On this issue, I would like to add two points.', ja: 'この問題について二点補足したいと思います。' } },
        { id: 'zh-L10-03', text: '综合各方面考虑，我们倾向于第二个方案。', tr: { en: 'Considering everything, we prefer the second plan.', ja: '総合的に考えて二案を支持します。' } },
        { id: 'zh-L10-04', text: '这件事还需要进一步确认。', tr: { en: 'This still needs further confirmation.', ja: 'この件はさらに確認が必要です。' } },
        { id: 'zh-L10-05', text: '我们会尽快给出答复。', tr: { en: 'We will reply as soon as possible.', ja: 'できるだけ早く回答します。' } },
        { id: 'zh-L10-06', text: '持续学习比一时的努力更重要。', tr: { en: 'Continuous learning matters more than a burst of effort.', ja: '学び続けることは一時的な努力より大切です。' } },
        { id: 'zh-L10-07', text: '沟通不畅往往是问题的根源。', tr: { en: 'Poor communication is often the root of the problem.', ja: '意思疎通の不足が問題の根源になりがちです。' } },
        { id: 'zh-L10-08', text: '希望大家提出宝贵的意见。', tr: { en: 'I hope you will share valuable suggestions.', ja: '貴重なご意見をお願いします。' } }
      ],
      exam: [
        { id: 'zh-L10-EX-01', text: '以上是我的汇报，谢谢大家。', tr: { en: 'That is my report, thank you all.', ja: '以上が私の報告です、ありがとうございました。' } },
        { id: 'zh-L10-EX-02', text: '如有疑问，欢迎随时联系我。', tr: { en: 'If you have any questions, feel free to contact me.', ja: 'ご不明な点があればいつでもご連絡ください。' } },
        { id: 'zh-L10-EX-03', text: '我们将持续改进服务质量。', tr: { en: 'We will keep improving the quality of our service.', ja: 'サービスの質を継続的に改善します。' } }
      ]
    }
  ]
}
