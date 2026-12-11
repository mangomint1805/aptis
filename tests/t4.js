APTIS.add({
  id: 't4',
  title: 'Practice Test 4',
  theme: 'Phim ảnh, cà phê, trò chơi tuổi thơ, môi trường, công việc',

  /* ===== CORE: GRAMMAR ===== */
  grammar: [
    // A1
    { q: `Look! The children ___ in the garden with the dog.`, o: [`play`, `are playing`, `plays`], a: 1,
      ex: `Có "Look!" → việc đang xảy ra ngay lúc nói → hiện tại tiếp diễn "are playing".` },
    { q: `I can't find ___ keys. Have you seen them anywhere?`, o: [`my`, `me`, `mine`], a: 0,
      ex: `Đứng trước danh từ "keys" → tính từ sở hữu "my". "mine" đứng một mình, không đi kèm danh từ.` },
    { q: `A: ___ is that man next to the door?  B: He's our new neighbour.`, o: [`What`, `Which`, `Who`], a: 2,
      ex: `Hỏi về người (câu trả lời là "our new neighbour") → Who.` },
    { q: `My birthday is ___ the fifteenth of June.`, o: [`in`, `at`, `on`], a: 2,
      ex: `Trước ngày cụ thể (the fifteenth of June) dùng "on". "in" chỉ đi với tháng/năm (in June).` },
    { q: `We ___ any milk left. Can you buy some on your way home?`, o: [`don't have`, `doesn't have`, `aren't have`], a: 0,
      ex: `Chủ ngữ "We" → phủ định với "don't have". "doesn't" dùng cho ngôi 3 số ít.` },
    // A2
    { q: `That was the ___ film I have ever seen. I nearly fell asleep.`, o: [`worse`, `worst`, `bad`], a: 1,
      ex: `Có "the ... I have ever seen" → so sánh nhất của "bad" là "the worst".` },
    { q: `I'm ___ to visit my aunt in Da Nang next month. I've already bought the tickets.`, o: [`going`, `will`, `want`], a: 0,
      ex: `Kế hoạch đã quyết định (đã mua vé) → be going to + V: "I'm going to visit".` },
    { q: `Could you speak more ___, please? I can't hear you at the back.`, o: [`loud`, `loudness`, `loudly`], a: 2,
      ex: `Bổ nghĩa cho động từ "speak" → cần trạng từ "loudly".` },
    { q: `She ___ already finished her homework, so she can watch TV now.`, o: [`has`, `have`, `is`], a: 0,
      ex: `"already finished" → hiện tại hoàn thành; chủ ngữ "she" → has.` },
    { q: `We didn't go to the beach ___ it was raining all morning.`, o: [`so`, `because`, `but`], a: 1,
      ex: `Vế sau là lý do (trời mưa) → because. "so" chỉ kết quả.` },
    // B1
    { q: `English ___ in many countries around the world.`, o: [`speaks`, `is speaking`, `is spoken`], a: 2,
      ex: `Tiếng Anh "được nói" → bị động hiện tại đơn: is spoken.` },
    { q: `I ___ tennis every Saturday when I was a child, but now I don't have time.`, o: [`used to play`, `use to play`, `was used to play`], a: 0,
      ex: `Thói quen trong quá khứ nay không còn → used to + V: "used to play".` },
    { q: `If you heat ice, it ___.`, o: [`melted`, `would melt`, `melts`], a: 2,
      ex: `Sự thật hiển nhiên → câu điều kiện loại 0: If + hiện tại đơn, hiện tại đơn → melts.` },
    { q: `My manager asked me ___ the report by Friday.`, o: [`finish`, `to finish`, `finishing`], a: 1,
      ex: `ask somebody to do something → asked me to finish.` },
    { q: `This is the café ___ I first met my husband.`, o: [`where`, `which`, `who`], a: 0,
      ex: `Chỉ nơi chốn, sau đó là một mệnh đề đầy đủ (I first met my husband) → where.` },
    // B2
    { q: `By this time next year, I ___ my degree and started work.`, o: [`will finish`, `will have finished`, `have finished`], a: 1,
      ex: `"By this time next year" → việc hoàn thành trước một mốc trong tương lai → tương lai hoàn thành "will have finished".` },
    { q: `You ___ have left your phone on the bus – I saw you using it in the café afterwards.`, o: [`must`, `should`, `can't`], a: 2,
      ex: `Chắc chắn KHÔNG thể (vì thấy bạn dùng điện thoại sau đó) → can't have + V3. "must have" là chắc chắn có.` },
    { q: `I'd prefer ___ at home tonight rather than go out.`, o: [`stay`, `staying`, `to stay`], a: 2,
      ex: `would prefer + to V → I'd prefer to stay.` },
    { q: `The film was ___ boring that we left before the end.`, o: [`so`, `such`, `too`], a: 0,
      ex: `so + tính từ + that → so boring that. "such" cần danh từ (such a boring film).` },
    { q: `You won't get a seat ___ you book in advance.`, o: [`if`, `unless`, `as long as`], a: 1,
      ex: `unless = if ... not: sẽ không có chỗ nếu KHÔNG đặt trước → unless.` },
    // C1
    { q: `Little ___ that this small decision would change his whole life.`, o: [`did he know`, `he knew`, `he did know`], a: 0,
      ex: `"Little" đứng đầu câu mang nghĩa phủ định → đảo ngữ: Little did he know.` },
    { q: `Before you send it to the manager, the report needs ___ carefully.`, o: [`to check`, `check`, `checking`], a: 2,
      ex: `need + V-ing mang nghĩa bị động (cần được kiểm tra) → needs checking = needs to be checked.` },
    { q: `Were the café ___ its prices again, many regular customers would go elsewhere.`, o: [`raise`, `to raise`, `raising`], a: 1,
      ex: `Were + S + to V = If + S + were to V (giả định khó xảy ra) → Were the café to raise.` },
    { q: `Only after the meeting had finished ___ that the main problem had not been discussed.`, o: [`we realised`, `did we realise`, `we did realise`], a: 1,
      ex: `"Only after ..." đứng đầu câu → đảo ngữ ở mệnh đề chính: did we realise.` },
    { q: `The director, ___ I had written several emails, finally agreed to meet me.`, o: [`to whom`, `whom to`, `to who`], a: 0,
      ex: `write to somebody → giới từ "to" đặt trước đại từ quan hệ: to whom. Sau giới từ không dùng "who".` }
  ],

  /* ===== CORE: VOCABULARY ===== */
  vocab: [
    { type: 'synonym',
      instr: 'Select a word from the list that has the most similar meaning to the word on the left.',
      prompts: [`huge`, `rapid`, `gift`, `error`, `permit`],
      options: [`mistake`, `enormous`, `quick`, `allow`, `present`, `tiny`, `slow`, `refuse`, `prize`, `answer`],
      a: [1, 2, 4, 0, 3],
      ex: [`huge = enormous (khổng lồ); "tiny" là trái nghĩa`, `rapid = quick (nhanh); "slow" là trái nghĩa`, `gift = present (món quà); "prize" là giải thưởng`, `error = mistake (lỗi)`, `permit = allow (cho phép); "refuse" là từ chối`] },
    { type: 'sentence',
      instr: 'Finish each sentence using a word from the drop-down list.',
      prompts: [
        `Can you ___ me your pen for a minute? I've left mine at home.`,
        `I usually ___ the dishes after dinner.`,
        `It's very cold outside, so ___ a warm coat.`,
        `We ___ a lot of photos on our holiday in Hoi An.`,
        `Don't forget to ___ the door when you go out.`
      ],
      options: [`wear`, `lock`, `borrow`, `took`, `wash`, `made`, `lend`, `carry`, `open`, `clean`],
      a: [6, 4, 0, 3, 1],
      ex: [`lend somebody something: cho ai mượn. "borrow" là đi mượn (borrow a pen FROM you).`, `wash the dishes: rửa bát`, `wear a coat: mặc áo khoác`, `take photos → quá khứ "took"; không nói "made photos"`, `lock the door: khoá cửa khi ra ngoài`] },
    { type: 'definition',
      instr: 'Select a word from the list that matches the definition.',
      prompts: [
        `a person whose job is to bring food and drinks to people in a restaurant or café`,
        `a list of the food and drinks that you can order in a restaurant`,
        `extra money that you give to a waiter to thank them for good service`,
        `a person who performs in films or plays`,
        `the place at a cinema or theatre where you buy your tickets`
      ],
      options: [`bill`, `waiter`, `tip`, `chef`, `menu`, `actor`, `director`, `box office`, `receipt`, `audience`],
      a: [1, 4, 2, 5, 7],
      ex: [`waiter: người phục vụ; "chef" là đầu bếp nấu ăn`, `menu: thực đơn`, `tip: tiền boa; "bill" là hoá đơn phải trả`, `actor: diễn viên; "director" là đạo diễn`, `box office: quầy bán vé ở rạp`] },
    { type: 'sentence',
      instr: 'Complete each sentence using a word from the drop-down list.',
      prompts: [
        `The new manager has ___ several changes to the way we work.`,
        `Many workers would ___ more flexible hours to a higher salary.`,
        `The company plans to ___ its offices to a cheaper area outside the city.`,
        `Our team managed to ___ the deadline, even though we started late.`,
        `The film received excellent ___ from critics and won three awards.`
      ],
      options: [`reviews`, `insist`, `meet`, `introduced`, `invest`, `relocate`, `prefer`, `achieve`, `audiences`, `reduced`],
      a: [3, 6, 5, 2, 0],
      ex: [`introduce changes: đưa ra/áp dụng thay đổi`, `prefer A to B: thích A hơn B`, `relocate (its offices) to ...: chuyển văn phòng đến nơi khác`, `meet the deadline: kịp hạn chót; không nói "achieve the deadline"`, `receive excellent reviews: nhận được đánh giá tốt từ giới phê bình`] },
    { type: 'collocation',
      instr: 'Select a word from the list that is most often used with the word on the left.',
      prompts: [`do`, `catch`, `save`, `keep`, `break`],
      options: [`secret`, `energy`, `exercise`, `news`, `bus`, `decision`, `noise`, `photo`, `party`, `mistake`],
      a: [2, 4, 1, 0, 3],
      ex: [`do exercise: tập thể dục`, `catch the bus: bắt kịp xe buýt`, `save energy: tiết kiệm năng lượng`, `keep a secret: giữ bí mật`, `break the news: báo tin (thường là tin xấu). "decision, noise, mistake" đi với "make".`] }
  ],

  /* ===== READING ===== */
  reading: {
    p1: {
      title: 'Read the email from Hoa to her friend. Choose one word from the list for each gap.',
      text: `Hi Ben,\nI hope you are well. I'm writing to tell you about my weekend. On Saturday morning I went to the [1] to buy some fruit and vegetables. It was very busy because the weather was [2] and warm. In the afternoon I [3] a cake for my mum's birthday. It was my first time, but it tasted great! In the evening my family had dinner at a Japanese [4] near our house. On Sunday I was very [5], so I stayed in bed until ten.\nWrite soon,\nHoa`,
      gaps: [
        { o: [`market`, `bank`, `library`], a: 0, ex: `Mua trái cây và rau → chợ (market).` },
        { o: [`cold`, `sunny`, `wet`], a: 1, ex: `"and warm" → trời nắng (sunny). "cold/wet" không đi với "warm".` },
        { o: [`read`, `made`, `drove`], a: 1, ex: `make a cake: làm bánh.` },
        { o: [`hospital`, `school`, `restaurant`], a: 2, ex: `"had dinner at a Japanese ..." → nhà hàng (restaurant).` },
        { o: [`busy`, `hungry`, `tired`], a: 2, ex: `Nằm trên giường đến 10 giờ → mệt (tired).` }
      ]
    },
    p2: [
      { title: 'The order of the sentences in the story has been mixed up. Put them in the right order.',
        topic: `Our school's first outdoor film night`,
        first: `Last month, the students' council at our school decided to organise an outdoor film night on the sports field.`,
        sents: [
          `To choose the film, they asked every class to vote online for one of five family comedies.`,
          `The winner, a funny story about a dog who becomes a famous chef, got almost half of the votes.`,
          `On the evening itself, students brought blankets and cushions and sat on the grass in front of a huge screen.`,
          `Just as the film began, however, it started to rain, and everyone ran inside to the school hall.`,
          `Luckily, the teachers quickly moved the projector there, so the film continued only twenty minutes later.`
        ],
        ex: `Quyết định tổ chức → chọn phim bằng bình chọn ("they" = hội học sinh) → "The winner" (phim thắng bình chọn) → "On the evening itself" (đến buổi tối chiếu) → "however" trời mưa, chạy vào hội trường → "there" = hội trường, phim chiếu tiếp.` },
      { title: 'The order of the sentences in the text has been mixed up. Put them in the right order.',
        topic: `A new coffee shop on Station Road`,
        first: `A new coffee shop called The Green Cup opened on Station Road last Saturday.`,
        sents: [
          `It is owned by Mai Tran, a young woman who used to work as a nurse at the local hospital.`,
          `She says she left that job because she had always dreamt of running her own business.`,
          `Her dream finally came true when an old bookshop on the same street closed down and the building became available.`,
          `Instead of removing all the bookshelves, she decided to keep them and fill them with second-hand books for customers to read.`,
          `As a result, the café is already popular with students, who often spend whole afternoons there with a coffee and a novel.`
        ],
        ex: `"It" = quán cà phê ở câu đầu → "She" = Mai Tran → "that job" (nghề y tá) → "Her dream" (giấc mơ tự kinh doanh) → "the bookshelves" của hiệu sách cũ vừa nhắc → "As a result" sinh viên thích đến đọc sách.` }
    ],
    p3: {
      title: 'Four people respond in the comments section of an online magazine article about the games they played as children. Read the texts and then answer the questions below.',
      people: [
        { name: 'Laura', text: `When I was a child, we played outside until it got dark – hide-and-seek, skipping games, football in the street. Nobody organised anything for us; we made up the rules ourselves and argued about them for hours. Honestly, I think those arguments taught me more about getting on with people than anything I learnt at school. My own kids spend most of their free time on tablets. I don't want to ban them completely, but I've started taking them to the park every Sunday morning and teaching them the games I used to play.` },
        { name: 'Marco', text: `I'm tired of hearing that video games are ruining childhood. I grew up with a games console, and some of my happiest memories are of playing with my brother on rainy afternoons. Those games weren't lonely at all – we laughed, competed and helped each other through difficult levels. People talk about the old street games as if they were perfect, but plenty of children, including me, were left out of them because they weren't fast or strong enough. Every generation has its own games, and older people always think theirs were better.` },
        { name: 'Grace', text: `My grandmother taught me an old board game from her village when I was about six. We played it every weekend for years, and it's one of the main reasons we were so close. Now that she's gone, I still have the wooden board, and last year I taught the game to my nephew. What surprised me was how quickly he got into it, even though he usually only plays on his phone. I think children will enjoy simple games if an adult takes the time to sit down and play with them.` },
        { name: 'Owen', text: `As a primary school teacher, I've noticed that many of the playground games children play today are almost the same as the ones I played thirty years ago – tag, clapping games, jumping over ropes. Some of the words in the songs have changed, but the basic rules haven't. I find that reassuring. Last year our school stopped allowing phones at break time, and at first the children complained a lot. After a few weeks, though, the playground was noisier and busier than ever. Sometimes children just need a little push to remember how to play.` }
      ],
      items: [
        { q: 'Who says childhood games helped them learn how to deal with other people?', a: 0, ex: `Laura: những cuộc cãi nhau về luật chơi dạy cô "about getting on with people".` },
        { q: 'Who believes older people are too positive about the games of the past?', a: 1, ex: `Marco: "older people always think theirs were better" và trò chơi đường phố không "perfect".` },
        { q: 'Who mentions a game that has been passed down in their family?', a: 2, ex: `Grace: bà dạy trò chơi bàn cờ, giờ cô dạy lại cho cháu.` },
        { q: 'Who has noticed that some games have hardly changed over time?', a: 3, ex: `Owen: trò chơi hôm nay "almost the same as the ones I played thirty years ago".` },
        { q: `Who was surprised by a child's reaction to a traditional game?`, a: 2, ex: `Grace: "What surprised me was how quickly he got into it". Học sinh của Owen phàn nàn về quy định cấm điện thoại, không phải về trò chơi.` },
        { q: 'Who says some children were not included in traditional games?', a: 1, ex: `Marco: "plenty of children, including me, were left out of them".` },
        { q: `Who has changed their family's weekend routine?`, a: 0, ex: `Laura: bắt đầu đưa con ra công viên mỗi sáng Chủ nhật. Grace chơi mỗi cuối tuần khi còn nhỏ, không phải thay đổi mới.` }
      ]
    },
    p4: {
      title: 'Read the passage quickly. Choose a heading for each numbered paragraph from the drop-down box. There is one more heading than you need.',
      topic: 'The arrival of the four-day workweek',
      paras: [
        `Not long ago, the idea of working four days a week for the same salary sounded like a fantasy. It was something people joked about on a Friday afternoon, not something managers discussed seriously. In the last few years, however, the situation has changed. Companies in Britain, Iceland, Japan and elsewhere have tested shorter weeks, politicians have included the idea in their plans, and newspapers regularly report on firms that have made the switch. What was once a dream is now a real option for many employers.`,
        `It is worth remembering that the working week we know today was also once a new and controversial idea. A hundred years ago, many factory workers spent six long days at work, and Sunday was the only day of rest. When some large companies introduced a five-day week in the 1920s, critics warned that it would damage business. Instead, workers came back on Monday with more energy, and the two-day weekend slowly spread across the world. Supporters of the four-day week believe history is about to repeat itself.`,
        `So far, the evidence from trials looks promising. In one large British study, around sixty companies reduced their staff's hours without cutting pay. At the end of six months, most firms reported that the amount of work completed had stayed about the same, while sickness and stress among employees had fallen sharply. A few businesses also noticed small savings on electricity, but this was not the main point. Perhaps most tellingly, the great majority of the companies decided to continue with the shorter week once the trial had ended.`,
        `One reason the topic can be confusing is that "four-day week" means different things to different people. In some companies, staff work the same forty hours as before but squeeze them into four longer days. In others, the total number of hours is reduced to around thirty-two, with no change in salary. Some firms close completely on Fridays, while others keep the office open and let employees choose a different free day. Each approach has its own supporters and its own difficulties.`,
        `Not every organisation can make the change easily, however. An office that sends emails and writes reports can simply agree to close on Friday. A hospital, a school or a supermarket cannot. These places need staff to be present every day, so a shorter week for each employee means hiring more people or creating complicated timetables. For sectors that are already struggling to find enough workers, such as healthcare, this may simply be impossible without extra money from the government.`,
        `Even where the system works well, it can have a less obvious cost for the workers themselves. To do five days of work in four, people often cut out the small things that make a job enjoyable: chatting with colleagues, taking a proper lunch break, or stopping to help a new member of staff. Some employees in the trials said that, although they loved their long weekends, their working days had become more tiring and more intense than ever before.`,
        `What, then, is the future of the four-day week? Most experts agree that it is unlikely to become the law everywhere in the near future. Instead, they expect it to spread slowly, first among companies that need to attract talented staff and can organise their work flexibly. Over time, as more firms share their results, others may follow. Rather than a sudden revolution, the shorter week is likely to arrive step by step, in different forms in different industries.`
      ],
      headings: [
        `A slow change rather than a sudden one`,
        `Lower energy bills for companies`,
        `From a joke to a serious option`,
        `Encouraging results from early tests`,
        `Not one model but several`,
        `The five-day week was once new as well`,
        `Harder for some workplaces than others`,
        `Working less but under more pressure`
      ],
      a: [2, 5, 3, 4, 6, 7, 0],
      ex: [
        `Đoạn 1: từ chuyện đùa ngày thứ Sáu ("sounded like a fantasy") nay thành lựa chọn thật → từ trò đùa thành lựa chọn nghiêm túc.`,
        `Đoạn 2: tuần làm 5 ngày từng là ý tưởng mới và bị phản đối vào những năm 1920 → tuần 5 ngày cũng từng là điều mới.`,
        `Đoạn 3: thử nghiệm ở Anh cho thấy năng suất giữ nguyên, căng thẳng giảm → kết quả khả quan. Tiết kiệm tiền điện chỉ được nhắc qua ("not the main point") → tiêu đề "Lower energy bills" là bẫy, không dùng.`,
        `Đoạn 4: các kiểu khác nhau (4 ngày dài, 32 giờ, nghỉ thứ Sáu hoặc tự chọn ngày) → không chỉ một mô hình.`,
        `Đoạn 5: bệnh viện, trường học, siêu thị khó áp dụng → khó hơn với một số nơi làm việc.`,
        `Đoạn 6: ngày làm việc căng và mệt hơn → làm ít ngày hơn nhưng áp lực hơn.`,
        `Đoạn 7: sẽ đến "step by step" chứ không phải "sudden revolution" → thay đổi chậm.`
      ]
    }
  },

  /* ===== LISTENING ===== */
  listening: {
    p1: [
      { q: 'What will the woman cook for dinner?', o: ['chicken', 'pasta', 'fish'], a: 2,
        script: [
          ['bm_george', `What are we having for dinner tonight? Chicken again?`],
          ['bf_emma', `No, we had chicken yesterday. I was going to make pasta, but I saw some lovely fresh fish at the market, so I bought that instead. It'll be ready at seven.`]
        ],
        ex: `Cô ấy định làm mì (pasta) nhưng đã mua cá (fish) thay thế. Gà là món hôm qua.` },
      { q: 'What time does the café open on Sundays?', o: ['9 o’clock', '8 o’clock', '7 o’clock'], a: 0,
        script: [['bf_lily', `Thank you for calling The Corner Café. We're open from seven in the morning on weekdays and from eight on Saturdays. On Sundays we open a bit later, at nine o'clock, and we close at four. We look forward to seeing you soon.`]],
        ex: `"On Sundays we open a bit later, at nine o'clock". 7 giờ là ngày thường, 8 giờ là thứ Bảy.` },
      { q: 'Where are the man’s keys?', o: ['on the kitchen table', 'in his coat pocket', 'in the car'], a: 1,
        script: [
          ['bm_lewis', `I can't find my keys anywhere. Have you seen them? I thought I'd left them on the kitchen table.`],
          ['bf_alice', `They're not there. Did you check the car?`],
          ['bm_lewis', `Yes, I looked there already. Oh, wait – here they are, in the pocket of my coat. Sorry!`]
        ],
        ex: `Cuối cùng anh thấy chìa khoá "in the pocket of my coat". Bàn bếp và ô tô đều đã tìm mà không có.` },
      { q: 'Which day is the football match?', o: ['Tuesday', 'Wednesday', 'Thursday'], a: 2,
        script: [['bm_daniel', `Hi Sam, it's Josh. Just to let you know, the football match isn't on Tuesday any more because the pitch is being repaired. It was going to be Wednesday, but the other team can't play then, so it's now on Thursday at six. See you there!`]],
        ex: `Không phải thứ Ba (sân đang sửa), cũng không phải thứ Tư (đội kia bận) → thứ Năm (Thursday).` },
      { q: 'What does the woman’s sister do?', o: ['She is a teacher.', 'She is a doctor.', 'She is a chef.'], a: 0,
        script: [
          ['bm_fable', `Is your sister still working at the hospital?`],
          ['bf_isabella', `No, that's my cousin – she's a doctor there. My sister teaches maths at a secondary school. She loves cooking, though. Everyone says she should be a chef!`]
        ],
        ex: `"My sister teaches maths" → giáo viên. Bác sĩ là chị họ; "chef" chỉ là lời khen của mọi người.` },
      { q: 'How much does the woman pay?', o: ['£4.50', '£6', '£3'], a: 1,
        script: [
          ['bf_emma', `Can I have a large coffee and a piece of chocolate cake, please?`],
          ['bm_george', `Of course. The coffee is three pounds and the cake is three pounds fifty, so that's six pounds fifty.`],
          ['bf_emma', `Oh, actually, I'll have a small coffee instead. That's two fifty, isn't it?`],
          ['bm_george', `That's right. So that's six pounds altogether.`]
        ],
        ex: `Đổi sang cà phê nhỏ (2.50) + bánh (3.50) = £6. £3 là giá cà phê lớn ban đầu.` },
      { q: 'Where does the woman want to meet?', o: ['at the station', 'at the cinema', 'outside the bookshop'], a: 2,
        script: [['bf_alice', `Hi Tom, it's Anna. About this evening – I know we said we'd meet at the station, but my bus stops nearer the town centre now. Shall we meet outside the bookshop instead? It's just across the road from the cinema, so we won't be late for the film.`]],
        ex: `"Shall we meet outside the bookshop instead?" Nhà ga là kế hoạch cũ; rạp phim là nơi xem phim.` },
      { q: 'What is broken in the man’s flat?', o: ['the heating', 'the fridge', 'the washing machine'], a: 0,
        script: [['bm_lewis', `Hello, this is David Green from Flat 4. I'm calling about a problem in my flat. The washing machine you repaired last week is fine now, thanks. But since yesterday the heating hasn't been working, and it's really cold in here. Could someone come and look at it today? Thanks.`]],
        ex: `Máy giặt đã sửa xong; "the heating hasn't been working" → máy sưởi hỏng. Tủ lạnh không được nhắc là hỏng.` },
      { q: 'Why can’t the woman go to the party?', o: ['She is ill.', 'She has to work.', 'She is going away.'], a: 1,
        script: [
          ['bm_daniel', `Are you coming to Lucy's party on Saturday?`],
          ['bf_lily', `I'd love to, but my manager has asked me to do an extra shift that evening. I'm not very happy about it, because I've only just got over a cold. And I'm going away the weekend after, so I'll miss her next party too!`]
        ],
        ex: `Lý do là phải làm thêm ca (extra shift). Cảm lạnh đã khỏi; đi xa là cuối tuần sau.` },
      { q: 'What does the woman think of the film?', o: ['The story was too long.', 'The music was disappointing.', 'The acting was excellent.'], a: 2,
        script: [
          ['bm_fable', `So, what did you think of the film? I thought it went on for far too long.`],
          ['bf_isabella', `Really? I didn't notice the time at all. The story was a bit simple, I suppose, and I've heard better music in other films. But the actors were brilliant – especially the young girl. She deserves an award.`]
        ],
        ex: `Cô khen "the actors were brilliant". "too long" là ý của người đàn ông; nhạc chỉ "heard better", không phải ý chính.` },
      { q: 'What is the announcement mainly about?', o: ['a change to opening hours', 'a new computer room', 'a problem with the lifts'], a: 0,
        script: [['bf_emma', `Good afternoon, library users. Please note that from next Monday, the library will close at six p.m. instead of eight p.m. on weekdays, while staff are being trained. The new computer room on the second floor will stay open as usual during that time. We're sorry for any inconvenience, and thank you for your patience.`]],
        ex: `Ý chính: thư viện đóng cửa sớm hơn (6 giờ thay vì 8 giờ) → thay đổi giờ mở cửa. Phòng máy tính vẫn mở như cũ.` },
      { q: 'How does the man feel about his new job?', o: ['bored', 'nervous', 'confident'], a: 1,
        script: [
          ['bf_alice', `You start your new job tomorrow, don't you? You must be excited.`],
          ['bm_george', `Well, I'm a bit worried, to be honest. Everyone there seems so experienced, and I'm not sure I'll be good enough. I know I'll get used to it, but I couldn't sleep last night thinking about it.`]
        ],
        ex: `"a bit worried ... not sure I'll be good enough ... couldn't sleep" → lo lắng (nervous). "excited" là lời đoán của người phụ nữ.` },
      { q: 'What does the woman advise the man to do?', o: ['buy a new laptop', 'take the laptop back to the shop', 'ask a friend for help'], a: 2,
        script: [
          ['bm_lewis', `My laptop keeps switching itself off. I think I'll just buy a new one.`],
          ['bf_lily', `Don't do that – it's only a year old. You could take it back to the shop, but they'll probably keep it for weeks. Why don't you ask Minh to look at it first? He fixed mine in about ten minutes.`]
        ],
        ex: `"Why don't you ask Minh to look at it first?" → nhờ bạn giúp. Mua mới là ý anh; mang ra cửa hàng thì mất nhiều tuần.` }
    ],
    p2: {
      title: 'Four people are talking about what they do to protect the environment. Complete the sentences, then choose the answer from the list. Use each answer once only. There are more answers than you need.',
      options: [
        'tries to avoid buying new clothes.',
        'has changed the way they travel to work.',
        'grows some of their own food.',
        'encourages other people to take action.',
        'repairs things instead of throwing them away.',
        'has reduced the amount of meat they eat.'
      ],
      speakers: [
        { script: [['bf_lily', `Last year I sold my car and bought a second-hand bike. It takes me twenty-five minutes to cycle to the office, which is only a bit longer than driving in the traffic, and I feel much fitter. I'm not perfect, though. I still buy far too many new clothes, and I really should do something about that. Maybe that will be my next project.`]],
          a: 1, ex: `Bán ô tô, đạp xe đi làm → thay đổi cách đi làm. Cô vẫn mua nhiều quần áo mới (bẫy).` },
        { script: [['bm_lewis', `Every month I organise a clean-up on the beach near my town. At first it was just me and two friends, but I put some posters up and talked to people in the shops, and now about fifty neighbours come along. My family keep telling me I should stop eating meat as well, but I haven't managed that yet. I think getting the whole community involved makes the biggest difference.`]],
          a: 3, ex: `Rủ hàng xóm cùng dọn bãi biển (từ 3 người lên 50) → khuyến khích người khác hành động. Anh chưa bỏ được thịt (bẫy).` },
        { script: [['bf_alice', `There's a repair café in our neighbourhood every Saturday, and I go along whenever something breaks. Volunteers show you how to fix it yourself. So far I've saved an old lamp, a toaster and my favourite jacket. I did try to grow tomatoes on my balcony once, but they all died, so I've decided to stick to what I'm good at.`]],
          a: 4, ex: `Mang đồ hỏng đến "repair café" để tự sửa → sửa thay vì vứt. Trồng cà chua thất bại (bẫy).` },
        { script: [['bm_george', `For the last two years I haven't bought a single new piece of clothing. Everything I wear comes from charity shops or from swapping with friends. It's actually much more fun than going to a shopping centre. I'd like to leave the car at home too, but there's no bus from my village to the factory where I work, so for now I still have to drive.`]],
          a: 0, ex: `Hai năm không mua quần áo mới → tránh mua quần áo mới. Anh vẫn phải lái xe đi làm (bẫy).` }
      ]
    },
    p3: {
      title: 'Listen to two people discussing changes in their workplace. Read the opinions below and decide whose opinion matches the statements: the man, the woman, or both the man and the woman.',
      script: [
        ['bf_isabella', `Have you read the email from management? From next month we won't have our own desks any more. We just find a free desk when we arrive in the morning.`],
        ['bm_daniel', `I saw it. I'm really not keen. I like having my photos and my things around me, and I don't want to waste time every morning looking for somewhere to sit.`],
        ['bf_isabella', `I feel the same, actually. It sounds a bit cold and impersonal. But the new software they're bringing in is a different matter. It'll write our weekly reports automatically, which could save me hours.`],
        ['bm_daniel', `I'm not so sure. Every time they introduce a new system, we spend months fixing mistakes. I bet we'll end up checking everything twice. And honestly, they should have asked us before deciding all this. Nobody in our team was consulted.`],
        ['bf_isabella', `Well, they can't ask two hundred people about every decision. Managers are paid to make these choices.`],
        ['bm_daniel', `Maybe, but a short survey wouldn't have hurt. What about the plan to have everyone in the office three days a week?`],
        ['bf_isabella', `I'm pleased about that, to be honest. Working from home every day was lonely, and I learn so much more when I can just turn round and ask someone a question.`],
        ['bm_daniel', `I suppose so, but the journey takes me over an hour each way. I'm not looking forward to that.`]
      ],
      items: [
        { q: 'Not having a fixed desk is a disadvantage.', a: 'B', ex: `Anh "really not keen"; chị "I feel the same" → cả hai.` },
        { q: 'The new software will save time.', a: 'W', ex: `Chị: "could save me hours". Anh nghi ngờ, cho rằng sẽ phải kiểm tra lại mọi thứ → chỉ người phụ nữ.` },
        { q: 'Staff should have been asked before the changes were made.', a: 'M', ex: `Anh: "they should have asked us". Chị cho rằng quản lý được trả lương để tự quyết → chỉ người đàn ông.` },
        { q: 'Spending more time in the office is a positive change.', a: 'W', ex: `Chị "pleased", làm ở nhà thấy cô đơn. Anh ngại đi lại hơn một tiếng → chỉ người phụ nữ.` }
      ]
    },
    p4: [
      { title: 'Listen to a researcher talking on the radio about security cameras in public places and answer the questions.',
        script: [['bf_emma', `Over the past thirty years, security cameras have become a normal part of life in most cities. Many people assume that the main benefit of these cameras is that they stop crime from happening in the first place. However, the research tells a more complicated story. In busy city centre streets and on public transport, cameras seem to make very little difference to the number of crimes. Where they do work well is in car parks. There, studies have found that thefts from cars drop noticeably once cameras are installed, probably because the space is enclosed and easy to watch. Cameras are also extremely useful after a crime has taken place, as the police can use the recordings to identify suspects. Now, people often ask me whether I'm worried about the cost of all this equipment. Not really – cameras have become very cheap. What concerns me far more is what happens to the recordings. In many places, there are no clear rules about how long footage is kept, or about who is allowed to watch it. Until that is sorted out, I think we should be careful about installing even more cameras.`]],
        qs: [
          { q: 'According to the researcher, where are security cameras most effective at reducing crime?', o: ['in city centre streets', 'on public transport', 'in car parks'], a: 2,
            ex: `"Where they do work well is in car parks". Phố trung tâm và giao thông công cộng thì "very little difference".` },
          { q: `What is the researcher's main concern about security cameras?`, o: ['how the recordings are stored and used', 'how much the equipment costs', 'how often the cameras break down'], a: 0,
            ex: `"What concerns me far more is what happens to the recordings" (lưu bao lâu, ai được xem). Chi phí thì "Not really", vì camera đã rẻ.` }
        ] },
      { title: 'Listen to a financial adviser giving a talk about managing your spending and answer the questions.',
        script: [['bm_george', `When people come to me because they can never save any money, they usually expect me to tell them to stop buying coffee every morning. In fact, small treats like that are rarely the real problem. The bigger issue is that most people simply don't know where their money goes each month. So many of my clients download a budgeting app, and that's a good start. The apps are cheap, often free, and quite accurate. The trouble is that after a few weeks, most people stop opening them, and they go back to their old habits. So here is my main piece of advice. On the day you get paid, move a fixed amount into a separate savings account before you spend anything at all. Even ten per cent makes a difference. If the money isn't in your everyday account, you won't miss it, and you won't be tempted to spend it. Some people also like to pay for everything in cash for a month, because handing over real notes makes them more aware of what they spend. That can be useful, but it's hard to keep up, and it won't help you build savings in the long term.`]],
        qs: [
          { q: 'What does the speaker say is the main problem with budgeting apps?', o: ['They are too expensive.', 'People stop using them after a while.', 'The information they give is not accurate.'], a: 1,
            ex: `"after a few weeks, most people stop opening them". Ứng dụng "cheap, often free, and quite accurate" → hai phương án kia sai.` },
          { q: 'What does the speaker recommend most strongly?', o: ['paying for everything in cash', 'giving up small daily treats', 'saving money as soon as you are paid'], a: 2,
            ex: `"my main piece of advice": chuyển một khoản cố định vào tài khoản tiết kiệm ngay ngày nhận lương. Bỏ cà phê "rarely the real problem"; trả tiền mặt "hard to keep up".` }
        ] }
    ]
  },

  /* ===== WRITING ===== */
  writing: {
    club: 'an art club',
    p1: { intro: 'You want to join an art club. You have 5 messages from a member of the club. Write short answers (1–5 words) to each message.',
          qs: ['What is your name?', 'How old are you?', 'What kind of art do you like?', 'When do you usually have free time?', 'Who is your favourite artist?'],
          samples: ['My name is Minh Anh.', 'I am twenty-two.', 'Painting with watercolours.', 'On weekday evenings.', 'Vincent van Gogh.'] },
    p2: { intro: 'You are a new member of the art club. Fill in the form. Write in sentences. Use 20–30 words.',
          q: 'Please tell us why you are interested in art.',
          sample: `I have loved drawing since I was a child. Painting helps me relax after a busy day, and I would like to improve my skills and meet other creative people.`,
          tips: 'Viết 2–3 câu hoàn chỉnh: bạn bắt đầu thích vẽ từ khi nào, nghệ thuật mang lại gì cho bạn (thư giãn, sáng tạo), và bạn mong gì ở câu lạc bộ. Đếm chữ để không dưới 20 hay quá 30 từ.' },
    p3: { intro: 'You are a member of the art club. You are talking to three other members in the club chat room. Talk to them using sentences. Use 30–40 words per answer.',
          qs: [
            { who: 'Lucy', q: 'Hi! Welcome to the club. Tell us about a piece of art that you really like.' },
            { who: 'Jack', q: 'Do you prefer to visit art galleries alone or with friends? Why?' },
            { who: 'Sophie', q: 'Some people think art should not be taught at school because it is not useful. What do you think?' }
          ],
          samples: [
            `I really love a painting of a rainy street in Hanoi by a young Vietnamese artist. The colours are soft and grey, but there is one bright red umbrella in the middle. It makes me feel calm every time.`,
            `I usually prefer going with one close friend. We can talk about the pictures and share our opinions, which helps me notice details I would miss. However, sometimes I go alone so I can stay as long as I like.`,
            `I strongly disagree. Art teaches children to be creative, to solve problems in different ways and to express their feelings. These skills are useful in many jobs. Besides, art lessons give students a break from stressful exams.`
          ] },
    p4: { intro: 'You are a member of the art club. You received this email from the club manager.',
          email: `Dear member,\nI am writing to tell you about some changes to the club. Because our building is being repaired, from next month our weekly sessions will take place in a smaller room at the community centre, and the number of places will be limited to fifteen. In addition, members will now need to pay £5 per session for paints and paper. Unfortunately, we have also decided to cancel this year's summer exhibition.\nWe would be happy to hear your views on these changes.\nKind regards,\nSarah Collins\nClub Manager`,
          informal: { task: 'Write an email to your friend. Write about your feelings and what you think the club should do. Write about 50 words.',
            sample: `Hi Lan,\nHave you read Sarah's email? I'm so disappointed that the summer exhibition has been cancelled – I was going to show my new paintings! The £5 for materials is fine, but only fifteen places is a real problem. Maybe they could run two sessions a week. What do you think?\nMinh Anh` },
          formal: { task: 'Write an email to the manager of the club. Write about your feelings and what you think the club should do. Write 120–150 words.',
            sample: `Dear Ms Collins,\n\nThank you for your email about the recent changes to the club. I understand that the repairs are necessary, but I would like to share some concerns.\n\nFirstly, I am worried that limiting each session to fifteen places will mean that many members cannot attend regularly. Perhaps the club could offer two shorter sessions each week, or introduce a simple online booking system so that places are shared fairly.\n\nSecondly, I was very disappointed to hear that the summer exhibition has been cancelled. For many of us, it is the highlight of the year and a chance to show our families what we have achieved. I would suggest holding a smaller exhibition at the community centre instead.\n\nOn the other hand, I think the £5 charge for materials is reasonable.\n\nI look forward to hearing from you.\n\nYours sincerely,\nNguyen Minh Anh` },
          tips: 'Thư cho bạn: mở "Hi ...", dùng từ viết tắt (I\'m, I was going to...), giọng thân mật, nêu cảm xúc nhanh và một gợi ý, khoảng 50 từ. Thư cho quản lý: mở "Dear Ms Collins", kết "Yours sincerely", không viết tắt, chia đoạn (Firstly, Secondly, On the other hand), thể hiện cảm xúc lịch sự (I am worried that..., I was very disappointed...) và đưa đề xuất cụ thể (Perhaps the club could..., I would suggest...).' }
  },

  /* ===== SPEAKING ===== */
  speaking: {
    p1: { qs: ['Please tell me about your favourite food.', 'Describe the home you live in.', 'Tell me about the last journey you made.'],
          samples: [
            `My favourite food is bún chả, a famous dish from Hanoi. It's grilled pork served with rice noodles, fresh herbs and a sweet and sour sauce. I usually have it for lunch with my colleagues at a small restaurant near my office.`,
            `I live in a three-storey house in a narrow street with my parents. It isn't very big, but it's bright and comfortable. My favourite room is my bedroom on the top floor, because it has a small balcony where I keep some plants.`,
            `The last journey I made was to my grandparents' village last month. I went by coach, and it took about three hours. The roads were quite busy, but I enjoyed looking at the rice fields and listening to music on the way.`
          ] },
    p2: { img: { q: 'family cooking together in home kitchen', alt: 'Hai người phụ nữ đang cùng nhau nấu ăn trong bếp' },
          qs: ['Describe this picture.', 'Do you enjoy cooking? Why or why not?', 'Do you think young people today cook less than people in the past? Why?'],
          samples: [
            `This picture shows two women cooking together in a bright home kitchen – maybe a mother and her daughter. One of them is chopping vegetables on a board, while the other is busy at the cooker behind her. They look focused but relaxed, so they seem to be enjoying themselves. There are fresh vegetables and some plates on the table.`,
            `Yes, I really enjoy cooking, especially at the weekend when I have more time. It helps me relax after a busy week, and I like trying new recipes from the internet. The best part is sharing the food with my family and seeing them enjoy it.`,
            `I think so, yes. Many young people are very busy with work or study, and it's so easy to order food on an app nowadays. In the past, people didn't have that option, so they had to cook every day. However, some young people are becoming interested in cooking again because of online videos.`
          ] },
    p3: { imgs: [
            { q: 'modern apartment building in city', alt: 'Một toà chung cư hiện đại giữa thành phố' },
            { q: 'house with garden in countryside', alt: 'Một ngôi nhà có vườn ở vùng nông thôn' }
          ],
          qs: ['Tell me what you see in the two pictures.', 'Which of these places would you prefer to live in? Why?', 'What makes a home comfortable to live in?'],
          samples: [
            `The first picture shows a tall, modern apartment building in a city, with lots of balconies and windows. The second picture shows a small house in the countryside, surrounded by a green garden with trees and flowers. The first place looks busy and convenient, while the second looks quiet and peaceful.`,
            `At this stage of my life, I would prefer to live in the apartment in the city. It would be close to my office, shops and cafés, and there would be good public transport. However, when I am older, I would love to move to a house with a garden, where I could grow vegetables and enjoy the fresh air.`,
            `For me, a comfortable home needs plenty of natural light and enough space so that people don't feel crowded. It should also be quiet and clean. But I think the most important thing is the people you live with. If you get on well with your family or flatmates, even a small home can feel very comfortable.`
          ] },
    p4: { img: { q: 'people carrying cardboard boxes moving house', alt: 'Mọi người đang bê thùng các-tông khi chuyển nhà' },
          qs: ['Tell me about a time when you moved house or helped someone to move.', 'How did you feel on that day?', 'Why do you think many people find moving house stressful?'],
          sample: `Two years ago, I helped my older brother move into his first flat after he got a job in Ho Chi Minh City. We spent the whole weekend packing his things into boxes, and then we hired a small van to take everything across the city. The new flat was on the fifth floor, and unfortunately the lift was broken that day, so we had to carry the boxes, a fridge and a heavy sofa up the stairs. By the evening, we were absolutely exhausted. On that day, I felt tired and a little stressed at first, especially when we couldn't find the box with his kitchen things. However, I also felt proud and happy for him, because it was a big step in his life. In the evening, we sat on the floor among the boxes and ate pizza, and it turned out to be a really nice memory. I think many people find moving house stressful because there are so many things to organise at the same time, such as packing, cleaning and paying bills. It can also be expensive. Moreover, leaving a familiar place can be emotional, because you have to say goodbye to neighbours and get used to a completely new area.` }
  }
});
