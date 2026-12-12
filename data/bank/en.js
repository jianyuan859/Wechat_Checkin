// data/bank/en.js —— 英语题库：10 个阶段，每阶段 8 句练习 + 3 句考试
// tr 同时提供中文、日语译文，母语是哪种就显示哪种
module.exports = {
  code: 'en',
  stages: [
    {
      id: 'L1',
      name: 'L1 问候',
      subtitle: '打招呼 · 自我介绍',
      passLine: 76,
      practice: [
        { id: 'en-L1-01', text: 'Hello, nice to meet you.', tr: { zh: '你好，很高兴认识你。', ja: 'こんにちは、はじめまして。' } },
        { id: 'en-L1-02', text: 'Good morning, how are you today?', tr: { zh: '早上好，你今天怎么样？', ja: 'おはようございます、今日はお元気ですか。' } },
        { id: 'en-L1-03', text: 'My name is Lily and I am from China.', tr: { zh: '我叫莉莉，我来自中国。', ja: '私の名前はリリーで、中国から来ました。' } },
        { id: 'en-L1-04', text: 'I work as a designer in a small company.', tr: { zh: '我在一家小公司做设计师。', ja: '私は小さな会社でデザイナーをしています。' } },
        { id: 'en-L1-05', text: 'This is my first time in this city.', tr: { zh: '这是我第一次来这座城市。', ja: 'この街に来るのは初めてです。' } },
        { id: 'en-L1-06', text: 'Let me introduce my colleague to you.', tr: { zh: '让我把我的同事介绍给你。', ja: '同僚を紹介させてください。' } },
        { id: 'en-L1-07', text: 'I am learning English for my new job.', tr: { zh: '我为了新工作在学英语。', ja: '新しい仕事のために英語を勉強しています。' } },
        { id: 'en-L1-08', text: 'Nice talking to you, see you later.', tr: { zh: '很高兴和你聊天，回头见。', ja: 'お話できてよかったです、またあとで。' } }
      ],
      exam: [
        { id: 'en-L1-EX-01', text: 'Good afternoon, my name is Chen.', tr: { zh: '下午好，我姓陈。', ja: 'こんにちは、陳と申します。' } },
        { id: 'en-L1-EX-02', text: 'I am a student at this university.', tr: { zh: '我是这所大学的学生。', ja: '私はこの大学の学生です。' } },
        { id: 'en-L1-EX-03', text: 'How do you spell your last name?', tr: { zh: '你的姓怎么拼写？', ja: '名字のつづりを教えてください。' } }
      ]
    },
    {
      id: 'L2',
      name: 'L2 时间',
      subtitle: '数字 · 时间 · 日程',
      passLine: 76,
      practice: [
        { id: 'en-L2-01', text: 'What time is it now?', tr: { zh: '现在几点了？', ja: '今何時ですか。' } },
        { id: 'en-L2-02', text: 'The meeting starts at nine in the morning.', tr: { zh: '会议早上九点开始。', ja: '会議は朝九時に始まります。' } },
        { id: 'en-L2-03', text: 'I usually get up at seven o clock.', tr: { zh: '我通常七点起床。', ja: '私はたいてい七時に起きます。' } },
        { id: 'en-L2-04', text: 'The train leaves at half past eight.', tr: { zh: '火车八点半出发。', ja: '電車は八時半に出ます。' } },
        { id: 'en-L2-05', text: 'It took me three hours to finish the report.', tr: { zh: '我花了三个小时完成这份报告。', ja: '報告書を仕上げるのに三時間かかりました。' } },
        { id: 'en-L2-06', text: 'The movie begins in ten minutes.', tr: { zh: '电影十分钟后开始。', ja: '映画は十分後に始まります。' } },
        { id: 'en-L2-07', text: 'I have been waiting for about twenty minutes.', tr: { zh: '我等了大约二十分钟。', ja: '二十分ほど待っています。' } },
        { id: 'en-L2-08', text: 'We have two cats and a dog at home.', tr: { zh: '我们家里有两只猫和一只狗。', ja: '家には猫二匹と犬一匹がいます。' } }
      ],
      exam: [
        { id: 'en-L2-EX-01', text: 'The shop opens at ten and closes at nine.', tr: { zh: '商店十点开门，九点关门。', ja: '店は十時に開いて九時に閉まります。' } },
        { id: 'en-L2-EX-02', text: 'My birthday is on the fifth of May.', tr: { zh: '我的生日是五月五日。', ja: '私の誕生日は五月五日です。' } },
        { id: 'en-L2-EX-03', text: 'There are thirty students in our class.', tr: { zh: '我们班有三十个学生。', ja: 'クラスには三十人の学生がいます。' } }
      ]
    },
    {
      id: 'L3',
      name: 'L3 点餐',
      subtitle: '餐厅 · 购物 · 付款',
      passLine: 76,
      practice: [
        { id: 'en-L3-01', text: 'I would like a glass of water.', tr: { zh: '我想要一杯水。', ja: '水を一杯ください。' } },
        { id: 'en-L3-02', text: 'How much does this cost?', tr: { zh: '这个多少钱？', ja: 'これはいくらですか。' } },
        { id: 'en-L3-03', text: 'I would like to book a table for two at seven.', tr: { zh: '我想订一张七点的两人桌。', ja: '七時に二人用の席を予約したいです。' } },
        { id: 'en-L3-04', text: 'The restaurant is famous for its local dishes.', tr: { zh: '这家餐厅以本地菜出名。', ja: 'このレストランは地元料理で有名です。' } },
        { id: 'en-L3-05', text: 'Could I have the bill, please?', tr: { zh: '请给我账单好吗？', ja: 'お会計をお願いします。' } },
        { id: 'en-L3-06', text: 'Do you have this in a larger size?', tr: { zh: '这件有大一号的吗？', ja: 'これのもっと大きいサイズはありますか。' } },
        { id: 'en-L3-07', text: 'I am just looking, thank you.', tr: { zh: '我只是随便看看，谢谢。', ja: '見ているだけです、ありがとう。' } },
        { id: 'en-L3-08', text: 'This coffee is too hot for me.', tr: { zh: '这杯咖啡对我来说太烫了。', ja: 'このコーヒーは私には熱すぎます。' } }
      ],
      exam: [
        { id: 'en-L3-EX-01', text: 'Can I pay by card?', tr: { zh: '可以刷卡吗？', ja: 'カードで払えますか。' } },
        { id: 'en-L3-EX-02', text: 'The food here is delicious but a bit expensive.', tr: { zh: '这里的东西好吃但有点贵。', ja: 'ここの料理はおいしいですが少し高いです。' } },
        { id: 'en-L3-EX-03', text: 'I would like a cup of hot tea, please.', tr: { zh: '请给我一杯热茶。', ja: '温かいお茶を一杯ください。' } }
      ]
    },
    {
      id: 'L4',
      name: 'L4 出行',
      subtitle: '问路 · 交通 · 方位',
      passLine: 76,
      practice: [
        { id: 'en-L4-01', text: 'Where is the nearest bus stop?', tr: { zh: '最近的公交站在哪里？', ja: '一番近いバス停はどこですか。' } },
        { id: 'en-L4-02', text: 'Could you tell me how to get to the subway station?', tr: { zh: '你能告诉我怎么去地铁站吗？', ja: '地下鉄の駅への行き方を教えてください。' } },
        { id: 'en-L4-03', text: 'How do I get to the train station?', tr: { zh: '我怎样去火车站？', ja: '駅へはどう行けばいいですか。' } },
        { id: 'en-L4-04', text: 'It takes about ten minutes on foot.', tr: { zh: '走路大约十分钟。', ja: '歩いて十分ほどです。' } },
        { id: 'en-L4-05', text: 'Turn left at the second traffic light.', tr: { zh: '在第二个红绿灯左转。', ja: '二つ目の信号を左に曲がってください。' } },
        { id: 'en-L4-06', text: 'I am looking for the city library.', tr: { zh: '我在找市图书馆。', ja: '市立図書館を探しています。' } },
        { id: 'en-L4-07', text: 'The bus is crowded at this hour.', tr: { zh: '这个点公交很挤。', ja: 'この時間のバスは混んでいます。' } },
        { id: 'en-L4-08', text: 'Is it far from here?', tr: { zh: '离这里远吗？', ja: 'ここから遠いですか。' } }
      ],
      exam: [
        { id: 'en-L4-EX-01', text: 'Excuse me, where is the nearest bank?', tr: { zh: '请问最近的银行在哪里？', ja: 'すみません、一番近い銀行はどこですか。' } },
        { id: 'en-L4-EX-02', text: 'You can take the number five bus.', tr: { zh: '你可以坐五路公交。', ja: '五番のバスに乗ればいいです。' } },
        { id: 'en-L4-EX-03', text: 'It is a five minute walk from the station.', tr: { zh: '从车站走五分钟。', ja: '駅から歩いて五分です。' } }
      ]
    },
    {
      id: 'L5',
      name: 'L5 校园',
      subtitle: '课堂 · 工作 · 协作',
      passLine: 76,
      practice: [
        { id: 'en-L5-01', text: 'I have a meeting at three this afternoon.', tr: { zh: '我下午三点有个会。', ja: '午後三時に会議があります。' } },
        { id: 'en-L5-02', text: 'The project was delayed because of the heavy rain.', tr: { zh: '项目因为大雨被推迟了。', ja: '大雨でプロジェクトが遅れました。' } },
        { id: 'en-L5-03', text: 'Please let me know if you need any help.', tr: { zh: '如果你需要帮助请告诉我。', ja: '手伝いが必要なら知らせてください。' } },
        { id: 'en-L5-04', text: 'I am not sure whether I can finish it by Friday.', tr: { zh: '我不确定周五之前能否完成。', ja: '金曜日までに終わるかどうか分かりません。' } },
        { id: 'en-L5-05', text: 'Let me explain the main idea in a simple way.', tr: { zh: '让我用简单的方式解释一下主要思路。', ja: '要点を簡単に説明します。' } },
        { id: 'en-L5-06', text: 'We should leave earlier to avoid the traffic.', tr: { zh: '我们应该早点出发避开堵车。', ja: '渋滞を避けるため早めに出ましょう。' } },
        { id: 'en-L5-07', text: 'Thank you for reminding me about the deadline.', tr: { zh: '谢谢你提醒我截止日期。', ja: '締め切りを思い出させてくれてありがとう。' } },
        { id: 'en-L5-08', text: 'I usually review my notes before the class begins.', tr: { zh: '我通常在上课前复习笔记。', ja: '私はたいてい授業の前にノートを見直します。' } }
      ],
      exam: [
        { id: 'en-L5-EX-01', text: 'The library is quiet, so we can study there.', tr: { zh: '图书馆很安静，我们可以在那里学习。', ja: '図書館は静かなので、そこで勉強できます。' } },
        { id: 'en-L5-EX-02', text: 'Our team will finish the design by next week.', tr: { zh: '我们团队会在下周前完成设计。', ja: '私たちのチームは来週までにデザインを終えます。' } },
        { id: 'en-L5-EX-03', text: 'Could you send me the file again?', tr: { zh: '你能再发一次文件吗？', ja: 'もう一度ファイルを送ってもらえますか。' } }
      ]
    },
    {
      id: 'L6',
      name: 'L6 电话',
      subtitle: '打电话 · 预约 · 转达',
      passLine: 78,
      practice: [
        { id: 'en-L6-01', text: 'Hello, this is Wang speaking. May I speak to Mr Li?', tr: { zh: '你好，我是王，请找李先生。', ja: 'もしもし、王です。李先生をお願いします。' } },
        { id: 'en-L6-02', text: 'I would like to make an appointment for tomorrow morning.', tr: { zh: '我想预约明天上午。', ja: '明日の午前の予約を取りたいです。' } },
        { id: 'en-L6-03', text: 'Could you hold on for a moment, please?', tr: { zh: '请稍等一下好吗？', ja: '少々お待ちいただけますか。' } },
        { id: 'en-L6-04', text: 'I am sorry, I dialed the wrong number.', tr: { zh: '抱歉，我打错电话了。', ja: 'すみません、番号を間違えました。' } },
        { id: 'en-L6-05', text: 'Can you hear me clearly?', tr: { zh: '你能听清我说话吗？', ja: 'よく聞こえますか。' } },
        { id: 'en-L6-06', text: 'I will call you back in ten minutes.', tr: { zh: '我十分钟后回你电话。', ja: '十分後にかけ直します。' } },
        { id: 'en-L6-07', text: 'The doctor is fully booked this afternoon.', tr: { zh: '医生今天下午已经约满了。', ja: '今日の午後は予約がいっぱいです。' } },
        { id: 'en-L6-08', text: 'Please leave a message after the tone.', tr: { zh: '请在提示音后留言。', ja: '発信音のあとにメッセージを残してください。' } }
      ],
      exam: [
        { id: 'en-L6-EX-01', text: 'I would like to cancel my appointment.', tr: { zh: '我想取消预约。', ja: '予約をキャンセルしたいです。' } },
        { id: 'en-L6-EX-02', text: 'Sorry, could you speak a little louder?', tr: { zh: '抱歉，你能说大声一点吗？', ja: 'すみません、もう少し大きな声で話してもらえますか。' } },
        { id: 'en-L6-EX-03', text: 'I am calling about the job advertisement.', tr: { zh: '我打电话是想问招聘的事。', ja: '求人広告の件で電話しました。' } }
      ]
    },
    {
      id: 'L7',
      name: 'L7 观点',
      subtitle: '喜好 · 看法 · 比较',
      passLine: 78,
      practice: [
        { id: 'en-L7-01', text: 'In my opinion, learning by doing is the fastest way to improve.', tr: { zh: '在我看来，边做边学是提升最快的方式。', ja: '私の意見では、実践しながら学ぶのが一番速い上達法です。' } },
        { id: 'en-L7-02', text: 'She likes coffee, but I prefer tea.', tr: { zh: '她喜欢咖啡，但我更喜欢茶。', ja: '彼女はコーヒーが好きですが、私はお茶のほうが好きです。' } },
        { id: 'en-L7-03', text: 'I would rather stay at home than go out tonight.', tr: { zh: '今晚我宁愿待在家里也不出去。', ja: '今夜は出かけるより家にいたいです。' } },
        { id: 'en-L7-04', text: 'This book changed the way I think about time.', tr: { zh: '这本书改变了我对时间的看法。', ja: 'この本は時間についての考え方を変えてくれました。' } },
        { id: 'en-L7-05', text: 'I am not entirely convinced by his explanation.', tr: { zh: '我并不完全相信他的解释。', ja: '彼の説明には完全には納得していません。' } },
        { id: 'en-L7-06', text: 'What impressed me most was the ending of the film.', tr: { zh: '最打动我的是电影的结尾。', ja: '一番印象に残ったのは映画の結末です。' } },
        { id: 'en-L7-07', text: 'I prefer to work in the morning, not at night.', tr: { zh: '我更喜欢早上工作，而不是晚上。', ja: '夜より朝に働くほうが好きです。' } },
        { id: 'en-L7-08', text: 'Honestly, I found the lecture a bit difficult to follow.', tr: { zh: '说实话，我觉得这个讲座有点难跟。', ja: '正直、講義は少し分かりにくかったです。' } }
      ],
      exam: [
        { id: 'en-L7-EX-01', text: 'I think reading is more useful than watching short videos.', tr: { zh: '我觉得读书比刷短视频有用。', ja: '読書は短い動画より役に立つと思います。' } },
        { id: 'en-L7-EX-02', text: 'Everyone has a different way of learning.', tr: { zh: '每个人学习方式不同。', ja: '人によって学び方は違います。' } },
        { id: 'en-L7-EX-03', text: 'That is an interesting point of view.', tr: { zh: '这个观点很有意思。', ja: 'それは面白い見方ですね。' } }
      ]
    },
    {
      id: 'L8',
      name: 'L8 叙述',
      subtitle: '讲经历 · 描述场景',
      passLine: 78,
      practice: [
        { id: 'en-L8-01', text: 'Yesterday I finished a small project and felt proud of myself.', tr: { zh: '昨天我完成了一个小项目，为自己骄傲。', ja: '昨日小さなプロジェクトを終えて、誇りに思いました。' } },
        { id: 'en-L8-02', text: 'Reading before bed helps me relax after a long day.', tr: { zh: '睡前阅读能帮我缓解一天的疲惫。', ja: '寝る前の読書は長い一日の疲れをほぐしてくれます。' } },
        { id: 'en-L8-03', text: 'I often listen to podcasts while walking to work.', tr: { zh: '我常常在走路去上班时听播客。', ja: '通勤中によくポッドキャストを聞きます。' } },
        { id: 'en-L8-04', text: 'Living in a foreign country taught me to be more patient.', tr: { zh: '在国外生活教会我更有耐心。', ja: '外国での生活は私をより辛抱強くしました。' } },
        { id: 'en-L8-05', text: 'The weather forecast says it will rain tomorrow.', tr: { zh: '天气预报说明天会下雨。', ja: '天気予報では明日は雨だそうです。' } },
        { id: 'en-L8-06', text: 'We took a lot of photos during the trip.', tr: { zh: '旅行时我们拍了很多照片。', ja: '旅行中にたくさん写真を撮りました。' } },
        { id: 'en-L8-07', text: 'The streets are full of people on weekends.', tr: { zh: '周末街上全是人。', ja: '週末は通りが人でいっぱいです。' } },
        { id: 'en-L8-08', text: 'He managed to finish the presentation in spite of the noise.', tr: { zh: '尽管有噪音，他还是完成了演讲。', ja: '騒音にもかかわらず彼はプレゼンを終えました。' } }
      ],
      exam: [
        { id: 'en-L8-EX-01', text: 'My grandmother taught me how to cook noodles.', tr: { zh: '我奶奶教我做面条。', ja: '祖母が麺の作り方を教えてくれました。' } },
        { id: 'en-L8-EX-02', text: 'The city has changed a lot in recent years.', tr: { zh: '这座城市近几年变化很大。', ja: 'この街はここ数年で大きく変わりました。' } },
        { id: 'en-L8-EX-03', text: 'It was raining, so we stayed at home.', tr: { zh: '因为下雨，我们待在家里。', ja: '雨だったので家にいました。' } }
      ]
    },
    {
      id: 'L9',
      name: 'L9 讨论',
      subtitle: '建议 · 分析 · 协作',
      passLine: 80,
      practice: [
        { id: 'en-L9-01', text: 'If I had known earlier, I would have made a different choice.', tr: { zh: '如果我早知道，我会做出不同的选择。', ja: 'もっと早く知っていたら違う選択をしていました。' } },
        { id: 'en-L9-02', text: 'He suggested that we try a different approach.', tr: { zh: '他建议我们尝试另一种方法。', ja: '彼は別の方法を試すよう提案しました。' } },
        { id: 'en-L9-03', text: 'We need to figure out what caused the sudden drop in sales.', tr: { zh: '我们需要弄清是什么导致销量突然下滑。', ja: '売上が急に落ちた原因を突き止める必要があります。' } },
        { id: 'en-L9-04', text: 'The key to solving this problem lies in better communication.', tr: { zh: '解决这个问题的关键在于更好的沟通。', ja: 'この問題を解く鍵はより良いコミュニケーションにあります。' } },
        { id: 'en-L9-05', text: 'Compared with last year, my speaking has improved a lot.', tr: { zh: '和去年相比，我的口语进步了很多。', ja: '去年と比べて話す力がかなり伸びました。' } },
        { id: 'en-L9-06', text: 'It is worth taking some time to review the whole process.', tr: { zh: '花些时间回顾整个过程是值得的。', ja: '全体の流れを見直す時間を取る価値はあります。' } },
        { id: 'en-L9-07', text: 'Although the plan sounds reasonable, we still need more evidence.', tr: { zh: '虽然这个计划听起来合理，我们仍需要更多证据。', ja: '計画は妥当に聞こえますが、まだ証拠が必要です。' } },
        { id: 'en-L9-08', text: 'They are expected to reach an agreement by the end of the month.', tr: { zh: '预计他们会在月底前达成协议。', ja: '月末までに合意に達する見込みです。' } }
      ],
      exam: [
        { id: 'en-L9-EX-01', text: 'Let us divide the work and report next Monday.', tr: { zh: '我们分工，下周一汇报。', ja: '作業を分担して来週の月曜に報告しましょう。' } },
        { id: 'en-L9-EX-02', text: 'I am afraid we do not have enough time.', tr: { zh: '恐怕我们时间不够。', ja: '時間が足りないのではないかと思います。' } },
        { id: 'en-L9-EX-03', text: 'Could we move the meeting to Thursday?', tr: { zh: '会议能改到周四吗？', ja: '会議を木曜に移せますか。' } }
      ]
    },
    {
      id: 'L10',
      name: 'L10 流利',
      subtitle: '抽象话题 · 正式表达',
      passLine: 80,
      practice: [
        { id: 'en-L10-01', text: 'I would argue that technology has changed the way we communicate.', tr: { zh: '我认为科技改变了我们的沟通方式。', ja: 'テクノロジーが私たちの伝え方を変えたと私は考えます。' } },
        { id: 'en-L10-02', text: 'There is a growing concern about data privacy among users.', tr: { zh: '用户对数据隐私的担忧日益增加。', ja: 'データのプライバシーに対する懸念が高まっています。' } },
        { id: 'en-L10-03', text: 'The more you practice, the more confident you become.', tr: { zh: '你练得越多，就越自信。', ja: '練習すればするほど自信がつきます。' } },
        { id: 'en-L10-04', text: 'Nothing is more valuable than a second chance.', tr: { zh: '没有什么比第二次机会更珍贵。', ja: '二度目のチャンスほど貴重なものはありません。' } },
        { id: 'en-L10-05', text: 'As far as I am concerned, the benefits outweigh the risks.', tr: { zh: '就我而言，好处大于风险。', ja: '私としては利益がリスクを上回ると思います。' } },
        { id: 'en-L10-06', text: 'The report highlights the importance of continuous learning.', tr: { zh: '这份报告强调了持续学习的重要性。', ja: '報告書は学び続けることの重要性を強調しています。' } },
        { id: 'en-L10-07', text: 'A good conversation requires listening as much as speaking.', tr: { zh: '好的对话需要倾听和表达一样多。', ja: '良い会話には話すことと同じだけ聞くことが必要です。' } },
        { id: 'en-L10-08', text: 'The company is trying to reduce its carbon footprint.', tr: { zh: '这家公司正在努力减少碳排放。', ja: '会社は炭素排出量を減らそうとしています。' } }
      ],
      exam: [
        { id: 'en-L10-EX-01', text: 'What matters most is not the speed but the direction.', tr: { zh: '最重要的不是速度，而是方向。', ja: '大事なのは速さではなく方向です。' } },
        { id: 'en-L10-EX-02', text: 'If we work together, there is nothing we cannot handle.', tr: { zh: '如果我们一起努力，没有什么处理不了的。', ja: '一緒に取り組めば解決できないことはありません。' } },
        { id: 'en-L10-EX-03', text: 'Everything worth doing is worth doing well.', tr: { zh: '值得做的事就值得做好。', ja: 'やる価値のあることは、うまくやる価値があります。' } }
      ]
    }
  ]
}
