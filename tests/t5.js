APTIS.add({
  id: 't5',
  title: 'Practice Test 5',
  theme: 'Âm nhạc, lễ hội, núi non, internet, cuộc sống sau đại học',

  /* ===== CORE: GRAMMAR ===== */
  grammar: [
    // A1
    { q: `Listen! Somebody ___ the piano upstairs.`, o: [`plays`, `is playing`, `play`], a: 1,
      ex: `"Listen!" → hành động đang xảy ra ngay lúc nói → hiện tại tiếp diễn "is playing".` },
    { q: `There ___ a big concert in the park last night.`, o: [`was`, `were`, `is`], a: 0,
      ex: `"last night" → quá khứ; "a big concert" số ít → There was.` },
    { q: `I can't find ___ glasses. Have you seen them?`, o: [`me`, `mine`, `my`], a: 2,
      ex: `Đứng trước danh từ "glasses" → tính từ sở hữu "my". "mine" đứng một mình, không có danh từ theo sau.` },
    { q: `The music festival takes place ___ July every year.`, o: [`on`, `at`, `in`], a: 2,
      ex: `Trước tháng dùng "in" (in July). "on" dùng cho ngày, "at" cho giờ.` },
    { q: `A: ___ do you go to the cinema?  B: About twice a month.`, o: [`How much`, `How often`, `How long`], a: 1,
      ex: `Câu trả lời "twice a month" (tần suất) → How often.` },
    // A2
    { q: `We ___ to a music festival last summer, and it was amazing.`, o: [`went`, `have gone`, `go`], a: 0,
      ex: `"last summer" là thời điểm xác định trong quá khứ → quá khứ đơn "went", không dùng hiện tại hoàn thành.` },
    { q: `Mount Everest is the ___ mountain in the world.`, o: [`higher`, `most high`, `highest`], a: 2,
      ex: `Có "the ... in the world" → so sánh nhất; tính từ ngắn → the highest.` },
    { q: `I ___ my homework yet, so I can't come out tonight.`, o: [`didn't finish`, `haven't finished`, `don't finish`], a: 1,
      ex: `Có "yet" ở câu phủ định → hiện tại hoàn thành "haven't finished".` },
    { q: `You ___ bring food into the concert hall. It isn't allowed.`, o: [`mustn't`, `don't have to`, `needn't`], a: 0,
      ex: `"It isn't allowed" → bị cấm → mustn't. "don't have to/needn't" chỉ là không bắt buộc.` },
    { q: `She's going ___ her grandparents in the mountains this weekend.`, o: [`visit`, `to visit`, `visiting`], a: 1,
      ex: `be going to + V nguyên mẫu → going to visit.` },
    // B1
    { q: `The song ___ by millions of people since it came out last month.`, o: [`was streamed`, `streamed`, `has been streamed`], a: 2,
      ex: `Bài hát "được" nghe (bị động) và có "since" → hiện tại hoàn thành bị động "has been streamed".` },
    { q: `Could you tell me what time ___?`, o: [`the show starts`, `does the show start`, `starts the show`], a: 0,
      ex: `Câu hỏi gián tiếp (Could you tell me ...) → không đảo ngữ: what time the show starts.` },
    { q: `He's the singer ___ I told you about yesterday.`, o: [`whose`, `that`, `what`], a: 1,
      ex: `Thay cho người làm tân ngữ (I told you about him) → that (hoặc who/whom). "whose" chỉ sở hữu, "what" không dùng làm đại từ quan hệ.` },
    { q: `Unless you ___ now, you'll miss the start of the concert.`, o: [`won't leave`, `don't leave`, `leave`], a: 2,
      ex: `Unless = if not, bản thân đã mang nghĩa phủ định → động từ khẳng định, hiện tại đơn: Unless you leave.` },
    { q: `I'm really looking forward to ___ my friends at the festival.`, o: [`seeing`, `see`, `have seen`], a: 0,
      ex: `look forward to + V-ing ("to" ở đây là giới từ) → seeing.` },
    // B2
    { q: `She ___ in the band for ten years when she finally decided to go solo.`, o: [`has played`, `was playing`, `had been playing`], a: 2,
      ex: `Hành động kéo dài (for ten years) tới một mốc trong quá khứ (decided) → quá khứ hoàn thành tiếp diễn "had been playing".` },
    { q: `The match ___ have been cancelled – the stadium lights are all off.`, o: [`can't`, `must`, `should`], a: 1,
      ex: `Suy luận chắc chắn dựa vào bằng chứng (đèn tắt hết) → must have been. "can't have" là ngược nghĩa; "should have" là lẽ ra.` },
    { q: `I'd rather ___ at home tonight than go to the party.`, o: [`stay`, `staying`, `to stay`], a: 0,
      ex: `would rather + V nguyên mẫu (không "to") → stay.` },
    { q: `He suggested ___ a taxi because the last bus had already gone.`, o: [`to take`, `taking`, `take`], a: 1,
      ex: `suggest + V-ing → suggested taking. Không dùng "suggest to do".` },
    { q: `If she hadn't practised so hard as a child, she ___ famous now.`, o: [`wouldn't have been`, `won't be`, `wouldn't be`], a: 2,
      ex: `Câu điều kiện hỗn hợp: điều kiện trong quá khứ (hadn't practised), kết quả ở hiện tại (now) → wouldn't be.` },
    // C1
    { q: `Little ___ that their small website would one day have millions of users.`, o: [`did they realise`, `they realised`, `they did realise`], a: 0,
      ex: `"Little" đứng đầu câu mang nghĩa phủ định → đảo ngữ với trợ động từ: did they realise.` },
    { q: `The band is thought ___ more than ten million albums so far.`, o: [`to sell`, `to have sold`, `having sold`], a: 1,
      ex: `Cấu trúc bị động tường thuật "is thought to"; việc bán đã xảy ra (so far) → to have sold.` },
    { q: `Were it not for the volunteers, the festival ___ impossible to run.`, o: [`is`, `will be`, `would be`], a: 2,
      ex: `"Were it not for" = If it were not for (điều kiện loại 2 đảo ngữ) → would be.` },
    { q: `___ the weather improves, the climb will go ahead as planned.`, o: [`Provided that`, `Unless`, `In case`], a: 0,
      ex: `Provided that = với điều kiện là → thời tiết tốt lên thì cuộc leo núi diễn ra. "Unless" làm câu ngược nghĩa; "In case" là phòng khi.` },
    { q: `So popular ___ that extra dates had to be added.`, o: [`the tour was`, `was the tour`, `the tour had`], a: 1,
      ex: `"So + tính từ" đứng đầu câu → đảo ngữ: So popular was the tour that ...` }
  ],

  /* ===== CORE: VOCABULARY ===== */
  vocab: [
    { type: 'synonym',
      instr: 'Select a word from the list that has the most similar meaning to the word on the left.',
      prompts: [`famous`, `difficult`, `journey`, `clever`, `arrive`],
      options: [`trip`, `easy`, `well-known`, `leave`, `bright`, `map`, `hard`, `unknown`, `reach`, `stupid`],
      a: [2, 6, 0, 4, 8],
      ex: [`famous = well-known (nổi tiếng); "unknown" là trái nghĩa`, `difficult = hard (khó); "easy" là trái nghĩa`, `journey = trip (chuyến đi)`, `clever = bright (thông minh); "stupid" là trái nghĩa`, `arrive = reach (đến nơi); "leave" là trái nghĩa`] },
    { type: 'sentence',
      instr: 'Finish each sentence using a word from the drop-down list.',
      prompts: [
        `Can you turn the music ___? I'm trying to sleep.`,
        `We ___ the whole night dancing at the festival.`,
        `I ___ to the radio every morning in the car.`,
        `It's very cold at the top of the mountain, so don't ___ to bring a warm coat.`,
        `My phone has no ___ up here in the hills, so I can't call you.`
      ],
      options: [`signal`, `hear`, `spent`, `battery`, `down`, `remember`, `listen`, `up`, `forget`, `wasted`],
      a: [4, 2, 6, 8, 0],
      ex: [`Đang muốn ngủ → vặn nhỏ nhạc: turn the music down (up là vặn to)`, `spend the night doing sth: dành cả đêm làm gì`, `listen to the radio: nghe đài; "hear" không đi với "to"`, `don't forget to bring: đừng quên mang theo`, `no signal: không có sóng (ở vùng đồi núi)`] },
    { type: 'definition',
      instr: 'Select a word from the list that matches the definition.',
      prompts: [
        `a large event where people watch bands and singers perform outdoors, often for several days`,
        `the highest point of a mountain`,
        `a person who writes music`,
        `the group of people who watch or listen to a performance`,
        `the words of a song`
      ],
      options: [`audience`, `valley`, `lyrics`, `festival`, `composer`, `summit`, `stage`, `choir`, `tune`, `crowd`],
      a: [3, 5, 4, 0, 2],
      ex: [`festival: lễ hội (âm nhạc)`, `summit: đỉnh núi; "valley" là thung lũng`, `composer: nhà soạn nhạc`, `audience: khán giả của buổi biểu diễn; "crowd" chỉ đám đông nói chung`, `lyrics: lời bài hát; "tune" là giai điệu`] },
    { type: 'sentence',
      instr: 'Complete each sentence using a word from the drop-down list.',
      prompts: [
        `The internet has completely ___ the way people listen to music.`,
        `After graduating, she found it hard to ___ to life without lectures and deadlines.`,
        `The climbers had to ___ their attempt on the summit because of strong winds.`,
        `The study ___ that people who spend time outdoors tend to be happier.`,
        `The new park was ___ with the help of local residents.`
      ],
      options: [`achieve`, `abandon`, `pretended`, `suggests`, `complain`, `transformed`, `designed`, `refused`, `adjust`, `decorated`],
      a: [5, 8, 1, 3, 6],
      ex: [`transform: thay đổi hoàn toàn`, `adjust to sth: thích nghi với`, `abandon an attempt: từ bỏ nỗ lực (vì gió mạnh)`, `The study suggests that ...: nghiên cứu cho thấy`, `designed: được thiết kế; "decorated" (trang trí) không hợp với cả một công viên`] },
    { type: 'collocation',
      instr: 'Select a word from the list that is most often used with the word on the left.',
      prompts: [`live`, `social`, `steep`, `download`, `fresh`],
      options: [`shoe`, `media`, `air`, `table`, `slope`, `heat`, `music`, `glass`, `app`, `river`],
      a: [6, 1, 4, 8, 2],
      ex: [`live music: nhạc sống`, `social media: mạng xã hội`, `steep slope: dốc đứng`, `download an app: tải ứng dụng`, `fresh air: không khí trong lành`] }
  ],

  /* ===== READING ===== */
  reading: {
    p1: {
      title: 'Read the message from Mai to her friend. Choose one word from the list for each gap.',
      text: `Hi Sophie,\nI got back from my trip to the mountains last night. I'm very [1] today because we walked for six hours on Sunday! The views from the top were [2] – you could see three lakes. We stayed in a small wooden [3] near the village. It was cold at night, so we sat next to the fire and [4] songs with a guitar. Next time you should [5] with us. I'll show you my photos on Friday.\nLove,\nMai`,
      gaps: [
        { o: [`hungry`, `tired`, `boring`], a: 1, ex: `Đi bộ sáu tiếng → mệt (tired). "boring" là nhàm chán, không tả cảm giác của người.` },
        { o: [`late`, `expensive`, `beautiful`], a: 2, ex: `"you could see three lakes" → cảnh đẹp (beautiful).` },
        { o: [`hut`, `ship`, `shop`], a: 0, ex: `Chỗ ở bằng gỗ gần làng → túp lều/nhà gỗ nhỏ (hut).` },
        { o: [`spoke`, `sang`, `listened`], a: 1, ex: `sing songs: hát. "listened" phải có "to"; "spoke songs" sai.` },
        { o: [`come`, `visit`, `arrive`], a: 0, ex: `come with us: đi cùng chúng tớ. "visit/arrive with us" không hợp nghĩa.` }
      ]
    },
    p2: [
      { title: 'The order of the sentences in the story has been mixed up. Put them in the right order.',
        topic: `A famous singer`,
        first: `Elena Marsh is now one of Britain's best-known singers, but her start in music was far from glamorous.`,
        sents: [
          `As a teenager, she worked in her parents' café and sang to the customers on Friday evenings.`,
          `One of those customers happened to be a radio producer, who was impressed by her powerful voice.`,
          `He invited her to perform live on his programme, and the recording was soon shared thousands of times online.`,
          `Within a year of that first radio performance, she had signed a contract with a major record company.`,
          `Today, despite selling millions of albums, she still returns to the café every Christmas to sing for free.`
        ],
        ex: `Khởi đầu khiêm tốn → làm ở quán cà phê → "those customers" (khách ở câu trước) → "He" = nhà sản xuất radio → "that first radio performance" → "Today" kết thúc câu chuyện.` },
      { title: 'The order of the sentences in the text has been mixed up. Put them in the right order.',
        topic: `An end-of-term project`,
        first: `At the end of the spring term, our lecturer asked us to work in groups of four on a project about our local area.`,
        sents: [
          `Our group chose to find out why so few young people use the town's public library.`,
          `To begin with, we designed a short questionnaire and gave it to over a hundred students.`,
          `Their answers showed that most of them did not know the library offered free Wi-Fi and study rooms.`,
          `Using these results, we prepared a presentation with suggestions for advertising these services on social media.`,
          `The library manager was so pleased with our ideas that she has decided to put two of them into practice.`
        ],
        ex: `Chọn đề tài → "To begin with" làm bảng hỏi → "Their answers" (của 100 sinh viên) → "these results" → giám đốc thư viện hài lòng với "our ideas".` }
    ],
    p3: {
      title: 'Four people respond in the comments section of an online magazine article about music festivals. Read the texts and then answer the questions below.',
      people: [
        { name: 'Olivia', text: `For me, a summer festival is the highlight of the year. Tickets aren't cheap, so I work extra shifts at the supermarket every weekend from January just to pay for one. It's worth it, though. The best part is wandering between the smaller stages and stumbling across bands I'd never heard of – some of my favourite artists are people I discovered by accident in a tent at two in the afternoon. Yes, there's mud and the food is overpriced, but the atmosphere is like nothing else.` },
        { name: 'Jack', text: `I went to one big festival when I was nineteen and I've never been back. I spent half the weekend queuing for toilets and the other half trying to see the stage over thousands of heads. When the main band finally came on, they looked like ants and the sound kept blowing away in the wind. These days I'd much rather pay to see an artist in a small club, where you're a few metres from the musicians and you can actually hear every note.` },
        { name: 'Fatima', text: `I live in a village right next to a major festival site, so I see a different side of it. For a week every summer, the roads are blocked, the music goes on until three in the morning and our fields are covered in rubbish. To be fair, the pubs and shops make more money in those few days than in the rest of the year. But the organisers rarely talk to us. A meeting with residents, or a few free tickets for locals, would make a big difference to how people here feel.` },
        { name: 'Graham', text: `I first went to festivals in the 1980s, when they felt wild and a bit dangerous. Now they're far more organised and commercial, with brand names on every stage. What annoys me most is the sea of phones in the air – people seem more interested in filming a song than listening to it. Still, I go every year, because my daughter and I have made it our tradition. We don't always like the same bands, but those three days together are something we both look forward to.` }
      ],
      items: [
        { q: 'Who has to work extra to be able to afford a festival?', a: 0, ex: `Olivia làm thêm ca ở siêu thị mỗi cuối tuần từ tháng Một để mua vé.` },
        { q: 'Who prefers to watch music in smaller places?', a: 1, ex: `Jack: "I'd much rather pay to see an artist in a small club".` },
        { q: 'Who admits that festivals are good for local businesses?', a: 2, ex: `Fatima: quán rượu và cửa hàng "make more money in those few days". (Olivia chỉ chê đồ ăn đắt.)` },
        { q: 'Who criticises people for recording performances instead of enjoying them?', a: 3, ex: `Graham: người ta "more interested in filming a song than listening to it".` },
        { q: 'Who enjoys finding new music by chance?', a: 0, ex: `Olivia: tình cờ phát hiện ban nhạc chưa từng nghe "by accident in a tent".` },
        { q: 'Who thinks organisers should communicate more with people living nearby?', a: 2, ex: `Fatima: "the organisers rarely talk to us", đề xuất họp với dân địa phương.` },
        { q: 'Who sees festivals as a way to spend time with a family member?', a: 3, ex: `Graham đi cùng con gái mỗi năm – "our tradition".` }
      ]
    },
    p4: {
      title: 'Read the passage quickly. Choose a heading for each numbered paragraph from the drop-down box. There is one more heading than you need.',
      topic: 'Mountains',
      paras: [
        `Most of the world's great mountain ranges were created by movements deep beneath our feet. The Earth's surface is broken into huge pieces called plates, which move a few centimetres every year. When two plates push against each other, the rock between them has nowhere to go but up. Over millions of years, this slow collision folds and lifts the land into peaks. The Himalayas, formed in exactly this way, are still rising today by around five millimetres a year.`,
        `Anyone who has climbed even a modest hill will have noticed that it gets colder as you go higher. On average, the temperature falls by about six degrees for every thousand metres. Mountains also affect the weather around them. When wet air from the sea meets a mountain range, it is forced upwards, cools and drops its rain on that side. The land on the far side often stays dry, which is why green forests and dusty plains can lie just a few kilometres apart.`,
        `Mountains are sometimes called the water towers of the world, and with good reason. Snow and ice that build up on high ground in winter melt slowly through spring and summer, feeding rivers that flow hundreds or even thousands of kilometres away. Scientists estimate that around half of all people on the planet depend, at least in part, on water that starts its journey in the mountains – for drinking, for farming and for producing electricity.`,
        `High up, every breath contains less oxygen than at sea level, and visitors who climb too quickly can suffer from headaches, sickness and exhaustion. Yet people have lived at great heights for thousands of years. Studies of communities in Tibet and the Andes have shown that their bodies have changed over many generations: some carry more oxygen in their blood, while others breathe faster and more deeply. These differences allow them to work and raise families where newcomers struggle to walk uphill.`,
        `For centuries, mountain villages survived on farming and herding. Families built stone terraces into steep slopes to grow crops, and moved their animals to high pastures in summer. This way of life is now under pressure. Many young people leave for jobs and education in the cities, and in some valleys in Europe and Asia only the elderly remain. Some villages have found new purpose by producing local cheese or crafts, but others are slowly emptying.`,
        `Tourism has brought new money to many of these regions. Ski resorts, walking routes and mountain guides provide jobs where few other options exist. However, popularity comes at a price. On the most famous peaks, long queues of climbers now form near the top, and tonnes of rubbish are left behind each season. Paths are worn away by millions of boots, and traffic jams of tourist coaches fill narrow roads that were never built for them.`,
        `Perhaps the greatest challenge, though, is a warming climate. Mountain glaciers are shrinking faster than at any time in recorded history, and plants and animals are being pushed further uphill in search of cooler conditions – until there is nowhere left to go. As the ice disappears, so does the reliable supply of summer water. What happens in these remote, high places over the coming decades may affect the lives of billions of people living far below.`
      ],
      headings: [
        `A vital source of water`,
        `Visitors bring benefits and problems`,
        `The world's most dangerous climbs`,
        `How mountains are made`,
        `A traditional way of life in decline`,
        `An uncertain future`,
        `Creating their own weather`,
        `Adapting to thin air`
      ],
      a: [3, 6, 0, 7, 4, 1, 5],
      ex: [
        `Đoạn 1: các mảng kiến tạo va vào nhau đẩy đất đá lên → núi được hình thành như thế nào.`,
        `Đoạn 2: càng lên cao càng lạnh, núi chặn mây gây mưa một bên → núi tạo ra thời tiết riêng.`,
        `Đoạn 3: "water towers of the world", một nửa dân số phụ thuộc nước từ núi → nguồn nước sống còn.`,
        `Đoạn 4: ít oxy, cơ thể người Tây Tạng/Andes thích nghi → thích nghi với không khí loãng.`,
        `Đoạn 5: làng núi sống bằng trồng trọt, chăn nuôi; người trẻ bỏ đi → lối sống truyền thống đang suy giảm.`,
        `Đoạn 6: du lịch mang lại việc làm nhưng gây rác, xếp hàng, kẹt xe → lợi và hại. Có nhắc "queues of climbers" nhưng không nói chuyến leo nào nguy hiểm nhất → tiêu đề thừa là bẫy.`,
        `Đoạn 7: băng tan, động thực vật bị đẩy lên cao, ảnh hưởng hàng tỉ người → tương lai bất định.`
      ]
    }
  },

  /* ===== LISTENING ===== */
  listening: {
    p1: [
      { q: 'What instrument does the girl play now?', o: ['the guitar', 'the violin', 'the piano'], a: 2,
        script: [
          ['bm_lewis', `So, Amy, do you play the guitar like your brother?`],
          ['bf_lily', `No, he's the guitar player in our family. I learnt the violin at school, but I didn't like it, so I stopped. Now I have piano lessons every Tuesday, and I love them.`]
        ],
        ex: `"Now I have piano lessons" → piano. Guitar là của anh trai, violin cô đã bỏ.` },
      { q: 'Where are the speakers going to meet?', o: ['outside the cinema', 'at the bus stop', 'in the café'], a: 0,
        script: [['bf_emma', `Hi Josh, it's Kate. About tonight – let's not meet at the bus stop, it's too busy at that time. And the café next door closes at six. So I'll wait for you outside the cinema, by the main doors, at quarter to seven. See you there!`]],
        ex: `Không gặp ở bến xe buýt (đông), quán cà phê đóng cửa lúc 6 giờ → gặp "outside the cinema".` },
      { q: 'What day is the concert?', o: ['Friday', 'Saturday', 'Sunday'], a: 1,
        script: [
          ['bm_george', `Are you going to the jazz concert on Friday?`],
          ['bf_alice', `It isn't on Friday any more. They moved it to Saturday because the singer was ill.`],
          ['bm_george', `Oh, good. I'm busy on Sunday, but Saturday is fine.`]
        ],
        ex: `Buổi hoà nhạc dời từ thứ Sáu sang thứ Bảy. Chủ nhật là ngày người đàn ông bận.` },
      { q: 'How many tickets does the woman buy?', o: ['two', 'three', 'four'], a: 1,
        script: [
          ['bf_isabella', `Hello, I'd like tickets for the festival on Saturday, please. Four, I think… no, wait – my sister can't come.`],
          ['bm_daniel', `So that's three tickets?`],
          ['bf_isabella', `Yes, three. Two adults and one child.`]
        ],
        ex: `Ban đầu định mua bốn, em gái không đi → ba vé (two adults and one child – "two" là bẫy).` },
      { q: 'What did the man lose at the festival?', o: ['his wallet', 'his phone', 'his jacket'], a: 2,
        script: [['bm_fable', `Hello, I'm calling about lost property from the festival last weekend. I've got my wallet and my phone, luckily, but I left my jacket in the big tent near the main stage. It's green, with a black hood. Could you call me back if somebody finds it? Thanks.`]],
        ex: `Ví và điện thoại vẫn còn ("I've got") → mất áo khoác (jacket).` },
      { q: 'How long will the walk to the top take?', o: ['about two hours', 'about three hours', 'about four hours'], a: 0,
        script: [['bm_george', `Good morning, everyone. The map says four hours to the top, but that's on the long path through the forest. Today we're taking the short path, so it'll be about two hours. Coming down is quicker – usually around an hour. Make sure you've all got water.`]],
        ex: `Bốn tiếng là đường dài; nhóm đi đường ngắn → khoảng hai tiếng. Một tiếng là thời gian xuống núi.` },
      { q: `Why can't the woman come to the party?`, o: ['She has to work.', 'She is ill.', 'She is visiting her family.'], a: 0,
        script: [['bf_emma', `Hi Tom, thanks so much for the invitation to your party. I'm really sorry, but I can't come. I was going to visit my parents that weekend, but they're coming here instead next month. The problem is my manager has asked me to do an extra shift on Saturday night. I hope you have a great time!`]],
        ex: `Quản lý nhờ làm thêm ca tối thứ Bảy → phải đi làm. Kế hoạch thăm bố mẹ đã bị huỷ.` },
      { q: `What job does the man's sister do now?`, o: ['She is a nurse.', 'She is a teacher.', 'She is a sound engineer.'], a: 2,
        script: [
          ['bf_alice', `Is your sister still working at the hospital?`],
          ['bm_lewis', `No, she left nursing two years ago. She thought about teaching, but in the end she did a course in music technology. Now she's a sound engineer at a recording studio, and she loves it.`]
        ],
        ex: `Cô ấy đã bỏ nghề y tá, từng nghĩ tới dạy học; hiện là kỹ sư âm thanh (sound engineer).` },
      { q: `What is the problem with the woman's internet?`, o: ['It is too slow.', 'It keeps disconnecting.', 'It is too expensive.'], a: 1,
        script: [['bf_lily', `Hello, I'm calling about my home internet. The speed is fine, and the price is OK, but the connection keeps cutting out – about five or six times an evening. I work from home, so it's a real problem during video calls. Could someone come and check the router, please?`]],
        ex: `Tốc độ và giá đều ổn; vấn đề là mạng "keeps cutting out" → hay bị ngắt kết nối.` },
      { q: 'What is the announcement mainly about?', o: ['a change to the start time', 'a lost child', 'the weather forecast'], a: 0,
        script: [['bm_daniel', `Good afternoon, festival-goers. Because of the strong winds earlier today, the main stage needed some extra safety checks. As a result, tonight's headline band will now start at nine thirty instead of eight thirty. The weather is expected to stay dry this evening. Please remember that the family meeting point is next to the information tent.`]],
        ex: `Ý chính: ban nhạc chính bắt đầu lúc 9.30 thay vì 8.30. Thời tiết và điểm hẹn cho gia đình chỉ là thông tin phụ.` },
      { q: 'What does the woman suggest doing at the weekend?', o: ['going to an art gallery', 'going walking in the hills', 'staying at home'], a: 1,
        script: [
          ['bm_fable', `What shall we do this weekend? I was thinking about the new art gallery in town.`],
          ['bf_isabella', `We've been inside all week, though. The forecast is lovely, so why don't we drive out and walk up to the lake in the hills? We can see the gallery when it rains.`],
          ['bm_fable', `Fair enough. I'd hate to stay at home if it's sunny.`]
        ],
        ex: `"why don't we ... walk up to the lake in the hills" → đi bộ trên đồi. Phòng tranh là ý của người đàn ông.` },
      { q: `How does the man feel about the band's new album?`, o: ['excited', 'bored', 'disappointed'], a: 2,
        script: [
          ['bf_alice', `Have you listened to their new album yet? Everyone's talking about it.`],
          ['bm_george', `I have. I was so excited when they announced it, and I don't think it's boring exactly. But it sounds just like every other pop band now. Their early music was so original. I really expected more.`]
        ],
        ex: `"I really expected more" → thất vọng. "excited" là cảm xúc trước khi album ra; anh nói rõ không chán (not boring).` },
      { q: `Why is the man moving back to his parents' house?`, o: ['to look after his parents', 'to save money', 'because he has lost his job'], a: 1,
        script: [
          ['bf_emma', `I heard you're moving back in with your mum and dad. Is everything OK? Are they unwell?`],
          ['bm_lewis', `No, they're both fine, thanks. And my job's going well. It's just that rent in the city is crazy. If I live with them for a year, I can put most of my salary aside for a deposit on a flat of my own.`]
        ],
        ex: `Bố mẹ khoẻ, công việc tốt; anh muốn để dành tiền đặt cọc mua nhà → tiết kiệm tiền.` }
    ],
    p2: {
      title: 'Four people are talking about how they use the internet. Complete the sentences, then choose the answer from the list. Use each answer once only. There are more answers than you need.',
      options: [
        'mainly uses it to keep in touch with family abroad.',
        'uses it to learn a new skill.',
        'is trying to spend less time online.',
        'uses it mostly for work.',
        'is worried about online privacy.',
        'makes money by selling things online.'
      ],
      speakers: [
        { script: [['bm_daniel', `I'm online most evenings, but not for social media. Last year I decided to teach myself the guitar, and there are thousands of free video lessons out there. I watch one, practise for half an hour, then watch it again. I sometimes video-call my brother to play him a song, but really the internet is my music teacher. I couldn't afford real lessons.`]],
          a: 1, ex: `Tự học guitar qua video – "the internet is my music teacher" → học kỹ năng mới. Gọi video cho anh trai chỉ là phụ.` },
        { script: [['bf_alice', `I used to check my phone the minute I woke up, and I'd still be scrolling at midnight. Last month I deleted three apps and set a rule: no screens after nine. It's been harder than I expected, and I still need my laptop all day for my job. But I'm reading again, and I'm sleeping much better.`]],
          a: 2, ex: `Xoá ứng dụng, đặt quy tắc không dùng màn hình sau 9 giờ → đang cố dùng mạng ít hơn. Dùng laptop cho công việc là bẫy.` },
        { script: [['bm_lewis', `A few years ago I started making wooden toys as a hobby. A friend suggested putting some photos on a craft website, and to my surprise they sold within days. Now I get orders from all over the country, and it pays more than my old part-time job. I'm careful about what personal details I share, of course, but it hasn't been a problem.`]],
          a: 5, ex: `Bán đồ chơi gỗ trên mạng, thu nhập hơn việc bán thời gian cũ → kiếm tiền nhờ bán hàng. Chuyện thông tin cá nhân "hasn't been a problem".` },
        { script: [['bf_isabella', `My grandchildren live in Australia, so for years I only saw them every other Christmas. My daughter showed me how to make video calls, and now we chat every Sunday morning – their evening. I tried following cooking videos too, but I gave up – I prefer my old recipe books. For me, the internet is really about staying close to the family.`]],
          a: 0, ex: `Gọi video với cháu ở Úc mỗi Chủ nhật → giữ liên lạc với gia đình ở nước ngoài. Học nấu ăn qua video đã bỏ.` }
      ]
    },
    p3: {
      title: 'Listen to two people discussing plans to redesign their local park. Read the opinions below and decide whose opinion matches the statements: the man, the woman, or both the man and the woman.',
      script: [
        ['bf_emma', `Have you seen the council's new design for Riverside Park? They've put the plans up in the library.`],
        ['bm_george', `I have. Some of it's good. I really like that they're planting around two hundred new trees. At the moment there's hardly any shade in summer.`],
        ['bf_emma', `Yes, I'm completely with you on the trees. That's the best part. And I'm pleased about the café by the pond. It'll give people a reason to stay longer, especially older people who want somewhere to sit.`],
        ['bm_george', `I'm not so keen on that. A café just means more litter, and the prices will probably be too high for families anyway. People can bring a flask from home.`],
        ['bf_emma', `Maybe. What I don't understand is why they're keeping the car park. Most people walk there, and that space could easily be turned into a garden or a cycle track.`],
        ['bm_george', `Well, I think the car park's necessary – not everyone can walk that far. But what really annoys me is how the whole thing was decided. Nobody asked us. The council just announced it.`],
        ['bf_emma', `That's not quite fair. There was an online survey for six weeks last spring. I filled it in myself.`],
        ['bm_george', `An online survey isn't the same as a proper public meeting. Half the people on my street didn't even know about it.`],
        ['bf_emma', `I suppose they could have advertised it better. Anyway, I'll go to the library and leave a comment about the car park.`]
      ],
      items: [
        { q: 'Planting more trees is a good idea.', a: 'B', ex: `Người đàn ông thích việc trồng 200 cây; người phụ nữ: "I'm completely with you on the trees".` },
        { q: 'A café would encourage people to spend more time in the park.', a: 'W', ex: `Người phụ nữ: quán cà phê "give people a reason to stay longer"; người đàn ông không thích (rác, giá cao).` },
        { q: 'Local people were not properly consulted.', a: 'M', ex: `Người đàn ông: "Nobody asked us", khảo sát online không bằng họp công khai; người phụ nữ cho là "not quite fair".` },
        { q: 'The car park should be replaced with something else.', a: 'W', ex: `Người phụ nữ muốn biến bãi đỗ xe thành vườn hoặc đường xe đạp; người đàn ông cho là "necessary".` }
      ]
    },
    p4: [
      { title: 'Listen to a careers adviser talking on a radio programme about life after university and answer the questions.',
        script: [['bf_isabella', `Every summer I meet hundreds of new graduates, and people usually expect me to say that their biggest worry is finding a job. In fact, most of them find work within six months, even if it isn't their dream job. Money is a concern too, of course, especially for those paying back loans. But the problem I hear about again and again is something nobody warns them about: the sudden loss of structure. For fifteen or sixteen years, their lives have been organised for them – timetables, terms, deadlines, exams. Then, almost overnight, it all disappears. Many graduates tell me they feel lost and even a little lonely, because their friends have scattered to different cities. So my advice is not to rush into the first job you're offered just to fill the gap, and not to sign up for another degree simply because studying feels familiar. Instead, build a routine of your own. Join a sports team or a choir, volunteer one evening a week, set yourself small goals. Those things give your week a shape and, just as importantly, they bring new people into your life.`]],
        qs: [
          { q: 'According to the speaker, what is the most common difficulty for new graduates?', o: ['finding a job', 'paying back loans', 'having no fixed routine'], a: 2,
            ex: `"the problem I hear about again and again is ... the sudden loss of structure" → mất nếp sinh hoạt. Việc làm và tiền chỉ là những lo lắng được nhắc đến trước.` },
          { q: 'What does the speaker advise graduates to do?', o: ['accept the first job they are offered', 'take part in regular activities with other people', 'continue studying for another degree'], a: 1,
            ex: `"Join a sports team or a choir, volunteer..." → tham gia hoạt động đều đặn. Cô khuyên KHÔNG vội nhận việc đầu tiên và KHÔNG học thêm chỉ vì quen.` }
        ] },
      { title: 'Listen to part of a lecture about a research study into happiness and answer the questions.',
        script: [['bm_daniel', `Today I'd like to describe a study that tried to measure happiness as people actually live their lives, rather than asking them to remember how they felt. The researchers recruited about two thousand volunteers, aged from eighteen to over eighty, and installed an app on their phones. Several times a day, at random moments, the app asked three simple questions: How happy do you feel right now? What are you doing? And are you thinking about what you're doing, or about something else? The results were surprising. Nearly half the time, people's minds were wandering. And when they were daydreaming, they reported feeling less happy – even when they were daydreaming about pleasant things. What mattered more than the activity itself was attention. People who were fully focused on what they were doing, even something dull like washing up, tended to feel better than those who were doing something enjoyable but thinking about something else. Now, the study had its weaknesses. It ran for six months, which is longer than most, and the age range was wide. But simply being asked about your mood several times a day may change the way you feel, or at least the way you answer, and that's something we can't completely rule out.`]],
        qs: [
          { q: 'What was the main finding of the study?', o: ['People felt happier when they focused on what they were doing.', 'Pleasant activities always made people happier.', 'People were happiest when they were daydreaming.'], a: 0,
            ex: `"What mattered more than the activity itself was attention" → tập trung vào việc đang làm thì vui hơn. Mơ mộng khiến người ta kém vui hơn, kể cả khi làm việc dễ chịu.` },
          { q: 'What weakness of the study does the speaker mention?', o: ['It only included young people.', 'It did not last long enough.', 'Asking people about their mood may have affected the results.'], a: 2,
            ex: `"being asked about your mood ... may change the way you feel, or at least the way you answer". Độ tuổi 18–80 rất rộng; sáu tháng là "longer than most".` }
        ] }
    ]
  },

  /* ===== WRITING ===== */
  writing: {
    club: 'a photography club',
    p1: { intro: 'You want to join a photography club. You have 5 messages from a member of the club. Write short answers (1–5 words) to each message.',
          qs: ['What is your name?', 'What do you like taking photos of?', 'What do you use to take photos?', 'When are you free to meet?', 'Where is your favourite place to take photos?'],
          samples: ['My name is Hoa.', 'Street life and nature.', 'My phone and a camera.', 'On Saturday mornings.', 'The Old Quarter in Hanoi.'] },
    p2: { intro: 'You are a new member of the photography club. Fill in the form. Write in sentences. Use 20–30 words.',
          q: 'Please tell us why you are interested in photography.',
          sample: `I love capturing special moments and the beauty of ordinary life. Photography helps me notice small details, and I want to improve my skills and learn from other members.`,
          tips: 'Viết 2–3 câu: bạn thích chụp gì / ảnh mang lại điều gì cho bạn, rồi lý do muốn vào câu lạc bộ (học kỹ năng, gặp người cùng sở thích). Đếm chữ: 20–30 từ.' },
    p3: { intro: 'You are a member of the photography club. You are talking to three other members in the club chat room. Talk to them using sentences. Use 30–40 words per answer.',
          qs: [
            { who: 'Sam', q: 'Hi! Welcome to the club. Tell us about a photo you have taken that you are proud of.' },
            { who: 'Ella', q: 'Do you think photos taken with a phone can be as good as photos taken with a camera? Why?' },
            { who: 'Ben', q: 'Some people spend their holidays taking photos instead of enjoying the moment. What do you think?' }
          ],
          samples: [
            `I'm proudest of a photo of my grandmother laughing in her kitchen. The morning light was coming through the window, and she didn't know I was taking it, so her expression looks completely natural. It's still my favourite.`,
            `I think they can be. Modern phones have excellent cameras, and a good eye matters more than expensive equipment. However, a proper camera is still better for low light, sports or wildlife, because you have more control.`,
            `I partly agree. Some tourists hardly look at a place except through a screen, which is a shame. Personally, I take a few good shots, then put my camera away and simply enjoy the view and the atmosphere.`
          ] },
    p4: { intro: 'You are a member of the photography club. You received this email from the club manager.',
          email: `Dear member,\nI am writing to inform you about some changes to the club. Because of reduced funding, our monthly photo trips will stop from next month and will be replaced by online workshops, which will cost £5 each. In addition, this year's members' exhibition will be held in the club meeting room instead of the City Art Gallery.\nWe would welcome your views on these changes.\nBest regards,\nRachel Green\nClub Manager`,
          informal: { task: 'Write an email to your friend. Write about your feelings and what you think the club should do. Write about 50 words.',
            sample: `Hi Lan,\nHave you read Rachel's email? I'm so disappointed! The monthly trips are the best thing about the club, and paying £5 for an online workshop seems crazy. The meeting room is far too small for an exhibition, too. Maybe we could organise trips ourselves and share the costs. What do you think?\nHoa` },
          formal: { task: 'Write an email to the manager of the club. Write about your feelings and what you think the club should do. Write 120–150 words.',
            sample: `Dear Ms Green,\n\nThank you for your email about the recent changes to the club. I understand that funding has been reduced, but I would like to share some concerns.\n\nFirstly, I am sorry that the monthly photo trips will end. For many members, they are the main reason for joining, since they give us the chance to practise outdoors and learn from each other. Instead of cancelling them completely, perhaps the club could organise trips every two months and ask members to pay a small contribution towards transport.\n\nSecondly, I feel that the club meeting room is not suitable for our exhibition, as it is small and few people outside the club will see our work. I would suggest asking local cafés or libraries to display our photos free of charge.\n\nI hope you will consider these ideas.\n\nYours sincerely,\nTran Thi Hoa` },
          tips: 'Thư cho bạn: mở "Hi ...", giọng thân mật, dùng từ viết tắt (I\'m, it\'s), nêu cảm xúc + một gợi ý, khoảng 50 từ. Thư cho quản lý: mở "Dear Ms Green", kết "Yours sincerely", không viết tắt, chia đoạn (Firstly, Secondly), thể hiện thông cảm với lý do của câu lạc bộ rồi đưa đề xuất cụ thể, lịch sự (perhaps the club could..., I would suggest...).' }
  },

  /* ===== SPEAKING ===== */
  speaking: {
    p1: { qs: ['What kind of music do you like?', 'Please tell me about your best friend.', 'What is your favourite kind of weather? Why?'],
          samples: [
            `I listen to quite a lot of different music, but my favourite is Vietnamese indie pop. I like it because the lyrics are often about everyday life, so I can relate to them. I usually listen on my phone when I'm travelling to work.`,
            `My best friend is called Minh, and we've known each other since primary school. He's very funny and easy-going, and he always listens when I have a problem. Although we live in different cities now, we still talk almost every day.`,
            `I love cool, sunny autumn days. In my city, summer is very hot and humid, so when the temperature drops a little, it feels wonderful to be outside. It's the perfect weather for walking around the lake or having coffee on the street.`
          ] },
    p2: { img: { q: 'group of friends having picnic in park', alt: 'Một cặp đôi đang ngồi picnic trên bãi cỏ cạnh chiếc xe hơi' },
          qs: ['Describe this picture.', 'How do you usually spend time with your friends?', 'Why do you think friendship is important in our lives?'],
          samples: [
            `This picture shows a couple having a picnic on the grass. They're sitting close together on a blanket, and the woman is feeding the man something, so they look relaxed and happy. Their car is parked right next to them, and there are fields and trees in the background. It seems to be a warm, sunny afternoon in the countryside.`,
            `Most of the time we meet in a café after work, because everyone is busy during the week. At weekends we sometimes go to the cinema or try a new restaurant together. A few times a year, we also take a short trip to the countryside or the beach.`,
            `I think friendship is extremely important. Friends support us when we have problems and celebrate with us when things go well. They also help us see situations from a different point of view. Research shows that people with close friends tend to be healthier and happier, so it's worth making time for them.`
          ] },
    p3: { imgs: [
            { q: 'people walking with umbrellas on rainy city street', alt: 'Người đi bộ cầm ô trên một con phố thành phố trong ngày mưa' },
            { q: 'family playing on sunny beach', alt: 'Một gia đình vui chơi trên bãi biển vào ngày nắng đẹp' }
          ],
          qs: ['Tell me what you see in the two pictures.', 'Which kind of weather do you prefer? Why?', 'How does the weather affect people’s moods and daily activities?'],
          samples: [
            `In the first picture, a person is walking across a city bridge in the rain, holding an umbrella. The sky is grey and the ground is wet, so it looks quite gloomy. In the second picture, a family is playing on a beach on a bright, sunny day. They look cheerful and relaxed, and the sea in the background is very blue.`,
            `I definitely prefer sunny weather, like in the second picture, because I enjoy being outdoors and I feel more energetic. That said, I don't mind a rainy day now and then if I can stay at home with a good book and a hot drink. What I really dislike is getting soaked on my way to work.`,
            `I think the weather has a big effect on us. When it's sunny, people tend to go out more, meet friends and feel more positive. On grey, rainy days, many people feel tired and stay indoors. The weather also affects practical things, like how we travel, what we wear and even what we eat.`
          ] },
    p4: { img: { q: 'young man playing guitar on stage at small concert', alt: 'Một chàng trai chơi guitar và hát trên sân khấu trong một buổi biểu diễn nhỏ' },
          qs: ['Tell me about a time when you went to see live music or a performance.', 'How did you feel?', 'Why do you think live music is still popular when people can listen to songs online?'],
          sample: `Last year, a friend of mine invited me to a small acoustic concert in a café in Hanoi. I didn't know the singer at all, and to be honest, I almost didn't go because I was tired after work. The café was tiny, with only about fifty people, and the singer was sitting just a few metres away from us with his guitar. He sang his own songs and told stories between them about how he had written each one. At first I felt a bit awkward, because everyone else seemed to know the words. However, after a few songs I was completely absorbed. It felt very personal, almost as if he was singing just for us, and by the end I was really moved. I even bought his album on the way out. I think live music is still popular because it offers something that recordings can't. When you're at a concert, you share the emotions with everyone around you, and every performance is slightly different, so it feels special. You also get to see the musicians' talent and energy up close. Listening online is convenient, but for many people a live show is an unforgettable experience rather than just background music.` }
  }
});
