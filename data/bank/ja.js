// data/bank/ja.js —— 日语题库：10 个阶段，每阶段 8 句练习 + 3 句考试
// tr 提供中文、英文译文，母语是哪种就显示哪种
module.exports = {
  code: 'ja',
  stages: [
    {
      id: 'L1',
      name: 'L1 问候',
      subtitle: '寒暄 · 自我介绍',
      passLine: 74,
      practice: [
        { id: 'ja-L1-01', text: 'おはようございます。', tr: { zh: '早上好。', en: 'Good morning.' } },
        { id: 'ja-L1-02', text: 'こんにちは、はじめまして。', tr: { zh: '你好，初次见面。', en: 'Hello, nice to meet you.' } },
        { id: 'ja-L1-03', text: 'わたしは学生です。', tr: { zh: '我是学生。', en: 'I am a student.' } },
        { id: 'ja-L1-04', text: 'お名前は何ですか。', tr: { zh: '你叫什么名字？', en: 'What is your name?' } },
        { id: 'ja-L1-05', text: '中国から来ました。', tr: { zh: '我来自中国。', en: 'I came from China.' } },
        { id: 'ja-L1-06', text: '日本語を勉強しています。', tr: { zh: '我在学日语。', en: 'I am studying Japanese.' } },
        { id: 'ja-L1-07', text: 'よろしくお願いします。', tr: { zh: '请多关照。', en: 'Nice to meet you.' } },
        { id: 'ja-L1-08', text: 'また明日会いましょう。', tr: { zh: '明天再见。', en: 'See you tomorrow.' } }
      ],
      exam: [
        { id: 'ja-L1-EX-01', text: 'はじめまして、田中と申します。', tr: { zh: '初次见面，我姓田中。', en: 'Nice to meet you, I am Tanaka.' } },
        { id: 'ja-L1-EX-02', text: 'お会いできてうれしいです。', tr: { zh: '很高兴见到你。', en: 'I am glad to meet you.' } },
        { id: 'ja-L1-EX-03', text: 'お元気ですか。', tr: { zh: '你好吗？', en: 'How are you?' } }
      ]
    },
    {
      id: 'L2',
      name: 'L2 时间',
      subtitle: '数字 · 时间 · 日程',
      passLine: 74,
      practice: [
        { id: 'ja-L2-01', text: '今何時ですか。', tr: { zh: '现在几点？', en: 'What time is it now?' } },
        { id: 'ja-L2-02', text: '毎朝七時に起きます。', tr: { zh: '我每天早上七点起床。', en: 'I get up at seven every morning.' } },
        { id: 'ja-L2-03', text: '会議は三時から始まります。', tr: { zh: '会议三点开始。', en: 'The meeting starts at three.' } },
        { id: 'ja-L2-04', text: '電車は八時半に出ます。', tr: { zh: '电车八点半出发。', en: 'The train leaves at half past eight.' } },
        { id: 'ja-L2-05', text: '二十分ぐらい待ちました。', tr: { zh: '我等了二十分钟左右。', en: 'I waited about twenty minutes.' } },
        { id: 'ja-L2-06', text: '今日は十二月八日です。', tr: { zh: '今天是十二月八日。', en: 'Today is December eighth.' } },
        { id: 'ja-L2-07', text: '十分遅れました。', tr: { zh: '迟到了十分钟。', en: 'I was ten minutes late.' } },
        { id: 'ja-L2-08', text: '店は十時に開きます。', tr: { zh: '商店十点开门。', en: 'The shop opens at ten.' } }
      ],
      exam: [
        { id: 'ja-L2-EX-01', text: '授業は九時に始まります。', tr: { zh: '课九点开始。', en: 'Class starts at nine.' } },
        { id: 'ja-L2-EX-02', text: '三十分かかりました。', tr: { zh: '花了三十分钟。', en: 'It took thirty minutes.' } },
        { id: 'ja-L2-EX-03', text: '明日の朝九時に集合です。', tr: { zh: '明天早上九点集合。', en: 'We meet at nine tomorrow morning.' } }
      ]
    },
    {
      id: 'L3',
      name: 'L3 购物',
      subtitle: '购物 · 点餐 · 付款',
      passLine: 74,
      practice: [
        { id: 'ja-L3-01', text: 'これはいくらですか。', tr: { zh: '这个多少钱？', en: 'How much is this?' } },
        { id: 'ja-L3-02', text: '水を一杯ください。', tr: { zh: '请给我一杯水。', en: 'Please give me a glass of water.' } },
        { id: 'ja-L3-03', text: '少し安くなりませんか。', tr: { zh: '能便宜一点吗？', en: 'Could it be a little cheaper?' } },
        { id: 'ja-L3-04', text: '二人で予約したいです。', tr: { zh: '我想订两个人的位子。', en: 'I would like to book a table for two.' } },
        { id: 'ja-L3-05', text: 'メニューを見せてください。', tr: { zh: '请给我看一下菜单。', en: 'Please show me the menu.' } },
        { id: 'ja-L3-06', text: 'この料理は辛いですか。', tr: { zh: '这道菜辣吗？', en: 'Is this dish spicy?' } },
        { id: 'ja-L3-07', text: 'カードで払えますか。', tr: { zh: '可以刷卡吗？', en: 'Can I pay by card?' } },
        { id: 'ja-L3-08', text: 'これの大きいサイズはありますか。', tr: { zh: '这个有大一号的吗？', en: 'Do you have a larger size of this?' } }
      ],
      exam: [
        { id: 'ja-L3-EX-01', text: 'お会計をお願いします。', tr: { zh: '请结账。', en: 'The bill, please.' } },
        { id: 'ja-L3-EX-02', text: '持ち帰りでお願いします。', tr: { zh: '请帮我打包。', en: 'Takeaway, please.' } },
        { id: 'ja-L3-EX-03', text: 'とてもおいしいです。', tr: { zh: '非常好吃。', en: 'It is very delicious.' } }
      ]
    },
    {
      id: 'L4',
      name: 'L4 出行',
      subtitle: '问路 · 交通 · 方位',
      passLine: 74,
      practice: [
        { id: 'ja-L4-01', text: '駅はどこですか。', tr: { zh: '车站在哪里？', en: 'Where is the station?' } },
        { id: 'ja-L4-02', text: '地下鉄の駅は遠いですか。', tr: { zh: '地铁站远吗？', en: 'Is the subway station far?' } },
        { id: 'ja-L4-03', text: 'まっすぐ行ってください。', tr: { zh: '请一直往前走。', en: 'Please go straight.' } },
        { id: 'ja-L4-04', text: '二つ目の信号を右に曲がってください。', tr: { zh: '请在第2个红绿灯右转。', en: 'Please turn right at the second traffic light.' } },
        { id: 'ja-L4-05', text: '歩いて十分ぐらいです。', tr: { zh: '走路大约十分钟。', en: 'It takes about ten minutes on foot.' } },
        { id: 'ja-L4-06', text: '五番のバスに乗ります。', tr: { zh: '我坐五路公交车。', en: 'I take bus number five.' } },
        { id: 'ja-L4-07', text: '道に迷いました。', tr: { zh: '我迷路了。', en: 'I am lost.' } },
        { id: 'ja-L4-08', text: 'ここでタクシーは拾えますか。', tr: { zh: '这里能打到车吗？', en: 'Can I get a taxi here?' } }
      ],
      exam: [
        { id: 'ja-L4-EX-01', text: 'すみません、銀行はどこですか。', tr: { zh: '请问银行在哪里？', en: 'Excuse me, where is the bank?' } },
        { id: 'ja-L4-EX-02', text: '駅は道の向かい側です。', tr: { zh: '车站在马路对面。', en: 'The station is across the road.' } },
        { id: 'ja-L4-EX-03', text: 'このバスは空港に行きますか。', tr: { zh: '这趟车到机场吗？', en: 'Does this bus go to the airport?' } }
      ]
    },
    {
      id: 'L5',
      name: 'L5 学习',
      subtitle: '课堂 · 打工 · 协作',
      passLine: 74,
      practice: [
        { id: 'ja-L5-01', text: 'この問題は少し難しいです。', tr: { zh: '这个问题有点难。', en: 'This problem is a little difficult.' } },
        { id: 'ja-L5-02', text: '午後に会議があります。', tr: { zh: '我下午有个会。', en: 'I have a meeting in the afternoon.' } },
        { id: 'ja-L5-03', text: 'レポートは明日提出します。', tr: { zh: '报告明天交。', en: 'I will submit the report tomorrow.' } },
        { id: 'ja-L5-04', text: '図書館で勉強します。', tr: { zh: '我在图书馆学习。', en: 'I study at the library.' } },
        { id: 'ja-L5-05', text: 'アルバイトをしています。', tr: { zh: '我在打工。', en: 'I have a part-time job.' } },
        { id: 'ja-L5-06', text: 'この文は正しいですか。', tr: { zh: '这句话对吗？', en: 'Is this sentence correct?' } },
        { id: 'ja-L5-07', text: '先生の話がよく分かりません。', tr: { zh: '我不太懂老师说的。', en: 'I do not quite understand the teacher.' } },
        { id: 'ja-L5-08', text: '来週までに終わらせます。', tr: { zh: '我会在下周之前完成。', en: 'I will finish it by next week.' } }
      ],
      exam: [
        { id: 'ja-L5-EX-01', text: '資料を二部コピーしてください。', tr: { zh: '请复印两份资料。', en: 'Please copy two sets of materials.' } },
        { id: 'ja-L5-EX-02', text: '今日は残業します。', tr: { zh: '今天加班。', en: 'I will work overtime today.' } },
        { id: 'ja-L5-EX-03', text: 'デザインの仕事をしています。', tr: { zh: '我做设计工作。', en: 'I do design work.' } }
      ]
    },
    {
      id: 'L6',
      name: 'L6 电话',
      subtitle: '打电话 · 预约 · 转达',
      passLine: 76,
      practice: [
        { id: 'ja-L6-01', text: 'もしもし、田中ですが。', tr: { zh: '喂，我是田中。', en: 'Hello, this is Tanaka.' } },
        { id: 'ja-L6-02', text: '明日の午前を予約したいです。', tr: { zh: '我想预约明天上午。', en: 'I would like to book tomorrow morning.' } },
        { id: 'ja-L6-03', text: '少々お待ちください。', tr: { zh: '请稍等。', en: 'Please wait a moment.' } },
        { id: 'ja-L6-04', text: 'すみません、番号を間違えました。', tr: { zh: '抱歉，我打错号码了。', en: 'Sorry, I dialed the wrong number.' } },
        { id: 'ja-L6-05', text: '十分後にかけ直します。', tr: { zh: '我十分钟后回电话。', en: 'I will call back in ten minutes.' } },
        { id: 'ja-L6-06', text: '今日の午後は予約がいっぱいです。', tr: { zh: '今天下午已经约满了。', en: 'This afternoon is fully booked.' } },
        { id: 'ja-L6-07', text: '予約をキャンセルしたいです。', tr: { zh: '我想取消预约。', en: 'I would like to cancel my reservation.' } },
        { id: 'ja-L6-08', text: 'よく聞こえますか。', tr: { zh: '听得到吗？', en: 'Can you hear me clearly?' } }
      ],
      exam: [
        { id: 'ja-L6-EX-01', text: '伝言をお願いできますか。', tr: { zh: '能帮我留言吗？', en: 'Could you take a message?' } },
        { id: 'ja-L6-EX-02', text: '金曜の午後に変更できますか。', tr: { zh: '能改到周五下午吗？', en: 'Can we change it to Friday afternoon?' } },
        { id: 'ja-L6-EX-03', text: '折り返しお電話します。', tr: { zh: '我会回电话。', en: 'I will call you back.' } }
      ]
    },
    {
      id: 'L7',
      name: 'L7 观点',
      subtitle: '喜好 · 看法 · 比较',
      passLine: 76,
      practice: [
        { id: 'ja-L7-01', text: '毎日少しずつ練習することが大切です。', tr: { zh: '每天一点点练习很重要。', en: 'Practicing a little every day is important.' } },
        { id: 'ja-L7-02', text: 'コーヒーよりお茶のほうが好きです。', tr: { zh: '比起咖啡我更喜欢茶。', en: 'I prefer tea to coffee.' } },
        { id: 'ja-L7-03', text: 'この本は時間の使い方について書かれています。', tr: { zh: '这本书讲的是怎么利用时间。', en: 'This book is about how to use time.' } },
        { id: 'ja-L7-04', text: '私はそうは思いません。', tr: { zh: '我不这么认为。', en: 'I do not think so.' } },
        { id: 'ja-L7-05', text: '結果より過程が大事だと思います。', tr: { zh: '我觉得过程比结果重要。', en: 'I think the process matters more than the result.' } },
        { id: 'ja-L7-06', text: 'この案はいいですが、コストが高いです。', tr: { zh: '这个方案不错，但成本高。', en: 'This plan is good but the cost is high.' } },
        { id: 'ja-L7-07', text: '週末は家でゆっくり休みたいです。', tr: { zh: '周末想在家好好休息。', en: 'I want to relax at home on weekends.' } },
        { id: 'ja-L7-08', text: '人によって学び方は違います。', tr: { zh: '每个人的学习方式不同。', en: 'Learning styles differ from person to person.' } }
      ],
      exam: [
        { id: 'ja-L7-EX-01', text: 'この映画は二回見る価値があります。', tr: { zh: '这部电影值得看两遍。', en: 'This movie is worth watching twice.' } },
        { id: 'ja-L7-EX-02', text: 'それは面白い考え方ですね。', tr: { zh: '这个想法很有意思。', en: 'That is an interesting idea.' } },
        { id: 'ja-L7-EX-03', text: '私は朝型です。', tr: { zh: '我是早起型的人。', en: 'I am a morning person.' } }
      ]
    },
    {
      id: 'L8',
      name: 'L8 叙述',
      subtitle: '讲经历 · 描述场景',
      passLine: 76,
      practice: [
        { id: 'ja-L8-01', text: '昨日は友達と映画を見に行きました。', tr: { zh: '昨天和朋友去看电影了。', en: 'Yesterday I went to a movie with a friend.' } },
        { id: 'ja-L8-02', text: '旅行中にたくさん写真を撮りました。', tr: { zh: '旅行时拍了很多照片。', en: 'I took many photos during the trip.' } },
        { id: 'ja-L8-03', text: '祖母が麺の作り方を教えてくれました。', tr: { zh: '奶奶教我做面条。', en: 'My grandmother taught me to make noodles.' } },
        { id: 'ja-L8-04', text: '雨が降っているので、タクシーで行きます。', tr: { zh: '因为下雨，我坐出租车去。', en: 'Because it is raining, I will take a taxi.' } },
        { id: 'ja-L8-05', text: 'この街はここ数年で大きく変わりました。', tr: { zh: '这座城市近几年变化很大。', en: 'This city has changed a lot in recent years.' } },
        { id: 'ja-L8-06', text: '子供のころよくこの公園で遊びました。', tr: { zh: '小时候常在这个公园玩。', en: 'I often played in this park as a child.' } },
        { id: 'ja-L8-07', text: '書き終えるのに三時間かかりました。', tr: { zh: '写完花了三个小时。', en: 'It took three hours to finish writing.' } },
        { id: 'ja-L8-08', text: 'あの店の店主はとても親切です。', tr: { zh: '那家店的老板很热情。', en: 'The owner of that shop is very kind.' } }
      ],
      exam: [
        { id: 'ja-L8-EX-01', text: '週末は家で本を読みます。', tr: { zh: '周末在家看书。', en: 'I read at home on weekends.' } },
        { id: 'ja-L8-EX-02', text: 'その日は雪で道が滑りました。', tr: { zh: '那天下雪，路很滑。', en: 'It snowed that day and the road was slippery.' } },
        { id: 'ja-L8-EX-03', text: '私はこの町で生まれました。', tr: { zh: '我出生在这个小镇。', en: 'I was born in this town.' } }
      ]
    },
    {
      id: 'L9',
      name: 'L9 请求',
      subtitle: '请求 · 建议 · 协作',
      passLine: 78,
      practice: [
        { id: 'ja-L9-01', text: 'この言葉の意味を教えてください。', tr: { zh: '请告诉我这个词的意思。', en: 'Please tell me the meaning of this word.' } },
        { id: 'ja-L9-02', text: 'もう少しゆっくり話してください。', tr: { zh: '请说得慢一点。', en: 'Please speak a little more slowly.' } },
        { id: 'ja-L9-03', text: '写真を撮ってもいいですか。', tr: { zh: '可以拍照吗？', en: 'May I take a photo?' } },
        { id: 'ja-L9-04', text: '手伝ってもらえますか。', tr: { zh: '能帮我一下吗？', en: 'Could you help me?' } },
        { id: 'ja-L9-05', text: '別の方法を試してみましょう。', tr: { zh: '我们换个方法试试。', en: 'Let us try another method.' } },
        { id: 'ja-L9-06', text: 'まず問題をはっきりさせましょう。', tr: { zh: '先把问题弄清楚。', en: 'Let us clarify the problem first.' } },
        { id: 'ja-L9-07', text: 'もっと時間が必要だと思います。', tr: { zh: '我觉得需要更多时间。', en: 'I think we need more time.' } },
        { id: 'ja-L9-08', text: 'この件は私に任せてください。', tr: { zh: '这件事交给我。', en: 'Leave this matter to me.' } }
      ],
      exam: [
        { id: 'ja-L9-EX-01', text: 'もう一度説明していただけますか。', tr: { zh: '能再解释一遍吗？', en: 'Could you explain once more?' } },
        { id: 'ja-L9-EX-02', text: '先に小さく試してみませんか。', tr: { zh: '要不要先小范围试一下？', en: 'Shall we test it on a small scale first?' } },
        { id: 'ja-L9-EX-03', text: '何かあればいつでも連絡してください。', tr: { zh: '有事随时联系我。', en: 'Contact me anytime if anything comes up.' } }
      ]
    },
    {
      id: 'L10',
      name: 'L10 流利',
      subtitle: '正式场合 · 表达完整',
      passLine: 78,
      practice: [
        { id: 'ja-L10-01', text: 'ご多忙の中、ご参加いただきありがとうございます。', tr: { zh: '感谢各位百忙之中参加。', en: 'Thank you for joining despite your busy schedule.' } },
        { id: 'ja-L10-02', text: 'この問題について二点補足したいと思います。', tr: { zh: '关于这个问题我想补充两点。', en: 'I would like to add two points on this issue.' } },
        { id: 'ja-L10-03', text: '総合的に考えて、二番目の案を支持します。', tr: { zh: '综合考虑，我支持第二个方案。', en: 'Considering everything, I support the second plan.' } },
        { id: 'ja-L10-04', text: 'この件はさらに確認が必要です。', tr: { zh: '这件事还需要进一步确认。', en: 'This matter needs further confirmation.' } },
        { id: 'ja-L10-05', text: 'できるだけ早くお返事します。', tr: { zh: '我们会尽快回复。', en: 'We will reply as soon as possible.' } },
        { id: 'ja-L10-06', text: '学び続けることが何より大切です。', tr: { zh: '持续学习最重要。', en: 'Continuous learning matters most.' } },
        { id: 'ja-L10-07', text: '意思疎通の不足が問題の原因になりがちです。', tr: { zh: '沟通不畅常常是问题的原因。', en: 'Poor communication is often the cause of problems.' } },
        { id: 'ja-L10-08', text: 'ぜひご意見をお聞かせください。', tr: { zh: '请一定告诉我们你的意见。', en: 'Please share your opinion with us.' } }
      ],
      exam: [
        { id: 'ja-L10-EX-01', text: '以上が私の報告です。', tr: { zh: '以上就是我的汇报。', en: 'That is my report.' } },
        { id: 'ja-L10-EX-02', text: 'ご不明な点があればお知らせください。', tr: { zh: '有不明白的地方请告诉我。', en: 'Let us know if anything is unclear.' } },
        { id: 'ja-L10-EX-03', text: 'サービスの質を継続的に改善してまいります。', tr: { zh: '我们会持续改进服务质量。', en: 'We will keep improving the quality of our service.' } }
      ]
    }
  ]
}
