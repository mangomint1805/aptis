APTIS.add({
  id: 't1',
  title: 'Practice Test 1',
  theme: 'Công việc, học tập & du lịch',

  /* ===== CORE: GRAMMAR ===== */
  grammar: [
    // A1
    { q: `My brother ___ in a bank in the city centre.`, o: [`work`, `works`, `working`], a: 1,
      ex: `Thói quen/sự thật → hiện tại đơn; chủ ngữ "my brother" (ngôi 3 số ít) → works.` },
    { q: `There aren't ___ eggs in the fridge, so I'll go to the shop.`, o: [`some`, `no`, `any`], a: 2,
      ex: `Câu phủ định "aren't" → dùng "any". "no" đi với "are" (There are no eggs), không đi với "aren't".` },
    { q: `A: Whose coat is this?  B: I think it's ___.`, o: [`hers`, `her`, `she`], a: 0,
      ex: `Đứng một mình thay cho "her coat" → đại từ sở hữu "hers".` },
    { q: `We usually go swimming ___ Saturday mornings.`, o: [`in`, `on`, `at`], a: 1,
      ex: `Trước ngày trong tuần (kể cả "Saturday mornings") dùng giới từ "on".` },
    { q: `How ___ sugar do you want in your tea?`, o: [`much`, `many`, `lot`], a: 0,
      ex: `"sugar" là danh từ không đếm được → How much.` },
    // A2
    { q: `I ___ a shower when you called, so I didn't hear the phone.`, o: [`had`, `was having`, `have had`], a: 1,
      ex: `Hành động đang diễn ra thì hành động khác xen vào (when you called) → quá khứ tiếp diễn "was having".` },
    { q: `This hotel is ___ than the one we stayed in last year.`, o: [`more comfortable`, `comfortabler`, `most comfortable`], a: 0,
      ex: `Có "than" → so sánh hơn; tính từ dài → more comfortable.` },
    { q: `I've lived in this flat ___ 2019.`, o: [`from`, `for`, `since`], a: 2,
      ex: `Hiện tại hoàn thành + mốc thời gian (2019) → since. "for" đi với khoảng thời gian (for six years).` },
    { q: `You ___ wear a uniform at our school, but you can if you want.`, o: [`can't`, `mustn't`, `don't have to`], a: 2,
      ex: `"but you can if you want" → không bắt buộc → don't have to. "mustn't/can't" là cấm.` },
    { q: `If it ___ tomorrow, we'll stay at home.`, o: [`rains`, `will rain`, `rained`], a: 0,
      ex: `Câu điều kiện loại 1: If + hiện tại đơn, ... will + V → rains.` },
    // B1
    { q: `The museum ___ in 1885 by a local businessman.`, o: [`built`, `was built`, `has built`], a: 1,
      ex: `Bảo tàng được xây (bị động), có năm 1885 và "by" → was built.` },
    { q: `She asked me where ___.`, o: [`I lived`, `did I live`, `do I live`], a: 0,
      ex: `Câu hỏi gián tiếp: không đảo ngữ, lùi thì → where I lived.` },
    { q: `I'm not used to ___ up so early.`, o: [`get`, `got`, `getting`], a: 2,
      ex: `be used to + V-ing (quen với việc gì) → getting.` },
    { q: `That's the woman ___ son plays for the national team.`, o: [`who`, `whose`, `which`], a: 1,
      ex: `Chỉ sở hữu (con trai của bà ấy) → whose.` },
    { q: `If I ___ more time, I would learn to play the piano.`, o: [`would have`, `have`, `had`], a: 2,
      ex: `Câu điều kiện loại 2 (không có thật ở hiện tại): If + quá khứ đơn, would + V → had.` },
    // B2
    { q: `By the time we arrived at the station, the train ___.`, o: [`already left`, `had already left`, `has already left`], a: 1,
      ex: `Hành động xảy ra trước một hành động khác trong quá khứ (arrived) → quá khứ hoàn thành "had already left".` },
    { q: `I wish I ___ so much money on clothes last month.`, o: [`hadn't spent`, `didn't spend`, `wouldn't spend`], a: 0,
      ex: `Ước điều trái với quá khứ (last month) → wish + quá khứ hoàn thành "hadn't spent".` },
    { q: `She denied ___ the window, but nobody believed her.`, o: [`to break`, `breaking`, `break`], a: 1,
      ex: `deny + V-ing → denied breaking.` },
    { q: `___ the bad weather, the flight left on time.`, o: [`Despite`, `Although`, `However`], a: 0,
      ex: `Theo sau là cụm danh từ "the bad weather" → Despite. "Although" cần mệnh đề; "However" không nối như vậy.` },
    { q: `You ___ have told me about the meeting! I didn't know anything about it.`, o: [`must`, `can`, `should`], a: 2,
      ex: `Trách việc lẽ ra phải làm mà không làm → should have + V3. "must have" là suy đoán, mâu thuẫn với "I didn't know".` },
    // C1
    { q: `Not only ___ late, but he also forgot the documents.`, o: [`he arrived`, `did he arrive`, `he did arrive`], a: 1,
      ex: `"Not only" đứng đầu câu → đảo ngữ với trợ động từ: did he arrive.` },
    { q: `Had I known about the delay, I ___ a later train.`, o: [`had caught`, `would catch`, `would have caught`], a: 2,
      ex: `"Had I known" = If I had known (điều kiện loại 3) → would have caught.` },
    { q: `It's high time the council ___ something about the traffic.`, o: [`will do`, `did`, `does`], a: 1,
      ex: `It's (high) time + chủ ngữ + quá khứ đơn → did.` },
    { q: `The new policy, ___ was announced last week, has been widely criticised.`, o: [`which`, `that`, `what`], a: 0,
      ex: `Mệnh đề quan hệ không xác định (có dấu phẩy) chỉ vật → which; không dùng "that" sau dấu phẩy.` },
    { q: `Hardly ___ the house when it started to pour with rain.`, o: [`we left`, `we had left`, `had we left`], a: 2,
      ex: `Hardly ... when: đảo ngữ với quá khứ hoàn thành → had we left.` }
  ],

  /* ===== CORE: VOCABULARY ===== */
  vocab: [
    { type: 'synonym',
      instr: 'Select a word from the list that has the most similar meaning to the word on the left.',
      prompts: [`angry`, `purchase`, `reply`, `tiny`, `choose`],
      options: [`answer`, `huge`, `cross`, `select`, `sell`, `buy`, `happy`, `small`, `ask`, `throw`],
      a: [2, 5, 0, 7, 3],
      ex: [`angry = cross (tức giận; "cross" là cách nói Anh-Anh)`, `purchase = buy (mua)`, `reply = answer (trả lời)`, `tiny = small (nhỏ xíu); "huge" là trái nghĩa`, `choose = select (chọn)`] },
    { type: 'sentence',
      instr: 'Finish each sentence using a word from the drop-down list.',
      prompts: [
        `I always ___ my teeth before I go to bed.`,
        `Can you ___ the window? It's very hot in here.`,
        `The bus was late, so I ___ my train.`,
        `Please ___ your shoes at the door and leave them on the mat.`,
        `We need to ___ a table at the restaurant for Friday evening.`
      ],
      options: [`book`, `lost`, `brush`, `close`, `missed`, `remove`, `fix`, `open`, `wear`, `caught`],
      a: [2, 7, 4, 5, 0],
      ex: [`brush my teeth: đánh răng`, `Trời nóng → mở cửa sổ (open), không phải close`, `Xe buýt trễ → lỡ tàu (missed my train)`, `remove your shoes: cởi giày ra để ở thảm`, `book a table: đặt bàn`] },
    { type: 'definition',
      instr: 'Select a word from the list that matches the definition.',
      prompts: [
        `a person who travels to a place for pleasure`,
        `an official document that shows your nationality and that you need to travel abroad`,
        `the money you pay to travel on a bus, train or taxi`,
        `a place where planes take off and land`,
        `a person whose job is to care for patients, usually helping doctors`
      ],
      options: [`fare`, `guide`, `tourist`, `ticket`, `nurse`, `airport`, `passport`, `station`, `doctor`, `wallet`],
      a: [2, 6, 0, 5, 4],
      ex: [`tourist: khách du lịch`, `passport: hộ chiếu (thể hiện quốc tịch)`, `fare: tiền vé/cước đi xe; "ticket" là cái vé, không phải số tiền`, `airport: sân bay`, `nurse: y tá, hỗ trợ bác sĩ (doctor là bác sĩ)`] },
    { type: 'sentence',
      instr: 'Complete each sentence using a word from the drop-down list.',
      prompts: [
        `The company has decided to ___ fifty new staff next year.`,
        `Scientists are trying to ___ the cause of the disease.`,
        `The meeting has been ___ until next Thursday because the manager is ill.`,
        `Her speech was so ___ that half the audience fell asleep.`,
        `Can you ___ how much the repairs will cost?`
      ],
      options: [`tedious`, `dismiss`, `postponed`, `recruit`, `vivid`, `identify`, `cancelled`, `estimate`, `pretend`, `abandon`],
      a: [3, 5, 2, 0, 7],
      ex: [`recruit: tuyển (nhân viên mới)`, `identify the cause: xác định nguyên nhân`, `postponed until ...: hoãn đến; "cancelled" (huỷ) không đi với "until next Thursday"`, `tedious: tẻ nhạt → khán giả ngủ gật`, `estimate: ước tính chi phí`] },
    { type: 'collocation',
      instr: 'Select a word from the list that is most often used with the word on the left.',
      prompts: [`make`, `heavy`, `take`, `pay`, `tell`],
      options: [`attention`, `homework`, `truth`, `kitchen`, `mistake`, `sport`, `traffic`, `knowledge`, `photo`, `birthday`],
      a: [4, 6, 8, 0, 2],
      ex: [`make a mistake: mắc lỗi`, `heavy traffic: giao thông đông đúc`, `take a photo: chụp ảnh`, `pay attention: chú ý`, `tell the truth: nói sự thật`] }
  ],

  /* ===== READING ===== */
  reading: {
    p1: {
      title: 'Read the email from Maria to her friend. Choose one word from the list for each gap.',
      text: `Hi Jess,\nThanks for your message. I'm sorry I didn't [1] you back yesterday – I was really busy at work. My new job is going well and my colleagues are very [2]. They helped me a lot in my first week. The office is near my flat, so I [3] there every morning – I don't need the car or the bus. On Friday some of us are going to the [4] to see a new film. Would you like to come? It starts at eight, so we could [5] for a pizza before that.\nSee you soon,\nMaria`,
      gaps: [
        { o: [`say`, `call`, `tell`], a: 1, ex: `call somebody back: gọi lại cho ai. "say/tell you back" không đúng.` },
        { o: [`tired`, `friendly`, `late`], a: 1, ex: `"They helped me a lot" → đồng nghiệp thân thiện (friendly).` },
        { o: [`drive`, `fly`, `walk`], a: 2, ex: `Văn phòng gần nhà và "I don't need the car or the bus" → đi bộ (walk).` },
        { o: [`cinema`, `library`, `museum`], a: 0, ex: `"to see a new film" → rạp chiếu phim (cinema).` },
        { o: [`take`, `bring`, `meet`], a: 2, ex: `meet for a pizza: gặp nhau đi ăn pizza.` }
      ]
    },
    p2: [
      { title: 'The order of the sentences in the story has been mixed up. Put them in the right order.',
        topic: `Tom's first day as a volunteer`,
        first: `Last summer, Tom decided to spend his free Saturdays volunteering at a local animal shelter.`,
        sents: [
          `On his first morning there, he was met by the manager, a cheerful woman called Ruth.`,
          `She showed him around the building and explained that his main job would be walking the dogs.`,
          `This sounded easy, but the first dog he took out was a huge animal called Bruno.`,
          `Bruno pulled so hard on the lead that Tom ended up running through the park behind him.`,
          `When they finally got back, Ruth laughed and told him that Bruno did the same to every new volunteer.`
        ],
        ex: `"there" chỉ trại cứu hộ ở câu đầu → Ruth được giới thiệu → "She" = Ruth → "This" = việc dắt chó đi dạo → "Bruno" được nhắc lại → "they" (Tom và Bruno) quay về, Ruth cười.` },
      { title: 'The order of the sentences in the text has been mixed up. Put them in the right order.',
        topic: `How to borrow a city electric bike`,
        first: `Borrowing one of the city's electric bikes is simple if you follow a few steps.`,
        sents: [
          `First, download the official app and create an account with your email address.`,
          `Once your account is ready, add a payment card so that you can be charged for each journey.`,
          `After that, find the nearest docking station on the app's map and walk there.`,
          `When you reach the station, scan the code on the bike you want and it will unlock automatically.`,
          `Finally, at the end of your trip, return the bike to any station and push it in until you hear a click.`
        ],
        ex: `Theo các từ nối: First → Once your account is ready (tài khoản vừa tạo) → After that → When you reach the station (trạm vừa tìm) → Finally.` }
    ],
    p3: {
      title: 'Four people respond in the comments section of an online magazine article about taking a gap year before university. Read the texts and then answer the questions below.',
      people: [
        { name: 'Hannah', text: `I took a year off after school and spent it working in a hotel in Edinburgh and then travelling around South America. People warned me that I would lose the habit of studying, but in fact I came back far more motivated, because by then I finally knew which subject I wanted to study. The money I had earned also meant I didn't need a part-time job during my first year. My only regret is that I didn't learn Spanish properly before I left – it would have made the travelling much easier.` },
        { name: 'Marcus', text: `In my opinion, gap years are mostly for people whose parents can pay for them. Most of my friends couldn't afford to spend months abroad, and the ones who stayed at home just worked in shops and got bored. I went straight to university and I'm glad I did: I finished my degree at twenty-one and started earning a proper salary while others were still studying. If you want to travel, you can do it in the summer holidays, which are surprisingly long at university.` },
        { name: 'Priya', text: `My gap year was a mixed experience. The first few months, when I volunteered on a conservation project in Kenya, were unforgettable and taught me to be independent. However, the second half of the year was a waste of time, because I had no real plan and spent most days at home doing nothing. My advice is simple: before you leave school, write down exactly what you are going to do each month. A gap year can be valuable, but only if it is properly organised.` },
        { name: 'Daniel', text: `As a university lecturer, I notice that students who have taken a year out often take a more active part in seminars and are more confident when they speak. On the other hand, some of them find it hard to get back into the routine of writing essays and meeting deadlines, especially in their first term. So I wouldn't say a gap year is right or wrong. What matters most is that young people make the decision for themselves, rather than doing it simply because their friends are.` }
      ],
      items: [
        { q: 'Who says a gap year helped them decide what to study?', a: 0, ex: `Hannah: "by then I finally knew which subject I wanted to study".` },
        { q: 'Who thinks gap years are unfair to people with less money?', a: 1, ex: `Marcus: "mostly for people whose parents can pay for them".` },
        { q: 'Who recommends planning the year in detail?', a: 2, ex: `Priya: "write down exactly what you are going to do each month".` },
        { q: 'Who says some students find academic work difficult at first?', a: 3, ex: `Daniel: "find it hard to get back into the routine of writing essays ... in their first term".` },
        { q: 'Who mentions a skill they wish they had developed before travelling?', a: 0, ex: `Hannah tiếc vì không học tiếng Tây Ban Nha trước khi đi.` },
        { q: 'Who believes the choice should not depend on what friends do?', a: 3, ex: `Daniel: "rather than doing it simply because their friends are".` },
        { q: 'Who points out that students already have time to travel during university?', a: 1, ex: `Marcus: có thể đi du lịch trong kỳ nghỉ hè "surprisingly long at university".` }
      ]
    },
    p4: {
      title: 'Read the passage quickly. Choose a heading for each numbered paragraph from the drop-down box. There is one more heading than you need.',
      topic: 'The surprising value of boredom',
      paras: [
        `Few of us enjoy being bored, and modern life offers endless ways to escape the feeling. Waiting for a bus, standing in a queue or sitting in a doctor's waiting room used to mean staring at the wall. Today, most people reach for their phones within seconds. We scroll, check messages and watch short videos, often without really noticing that we are doing it. For many, even a few minutes with nothing to do now feels uncomfortable, almost like a problem that needs to be solved immediately.`,
        `This discomfort is not new. For centuries, boredom was regarded not simply as an unpleasant feeling but as a moral failing. Writers and religious leaders warned that an idle mind would lead to bad behaviour, and people who complained of having nothing to do were often seen as lazy or ungrateful. Children were told that only boring people get bored. In other words, being bored was something to be ashamed of, rather than a normal part of everyday experience.`,
        `More recently, however, researchers have begun to see boredom in a more positive light. In one well-known type of experiment, volunteers are first asked to do something extremely dull, such as copying numbers from a list, and are then given a creative task, like thinking of new uses for a plastic cup. Again and again, the bored volunteers produce more ideas, and more original ones, than those who skipped the dull activity. Boredom, it seems, pushes us to look for something new.`,
        `Part of the explanation lies in what happens inside our heads when we are not focused on anything in particular. Far from switching off, the brain becomes busy in a different way. Thoughts wander freely between memories, plans and imagined situations, connecting ideas that would never meet during concentrated work. Many people find that solutions to problems arrive in exactly these moments – in the shower, on a long walk or just before falling asleep – when the mind has been left alone.`,
        `None of this means that boredom is always good for us. When it lasts for long periods, it is linked to a range of difficulties, from overeating to risky driving and gambling. People in repetitive jobs with little variety, or those who are isolated at home, may experience boredom as something heavy and draining rather than inspiring. The key difference appears to be whether the feeling is occasional and short, or constant and without any obvious way out.`,
        `Some experts believe that young people in particular are missing out on the benefits of short periods of boredom. Many parents feel they must fill every hour of their children's week with lessons, clubs and screens. Yet children who are given unstructured free time are often forced to invent their own games, build things and make up stories. In doing so, they develop imagination and learn to rely on themselves instead of waiting for adults to keep them busy.`,
        `So how can the rest of us make room for a little boredom? The advice is surprisingly simple. Try leaving your phone in your pocket the next time you are waiting for something, or go for a walk without headphones. Some people set aside ten minutes a day to sit quietly and do nothing at all. It may feel strange at first, but these small, empty spaces in the day could turn out to be some of the most productive.`
      ],
      headings: [
        `When boredom becomes a problem`,
        `A link with creative thinking`,
        `Small steps to welcome dull moments`,
        `Once seen as a weakness of character`,
        `Why some jobs are more boring than others`,
        `A feeling we try hard to avoid`,
        `Letting children find their own entertainment`,
        `What the brain does when we do nothing`
      ],
      a: [5, 3, 1, 7, 0, 6, 2],
      ex: [
        `Đoạn 1 mô tả việc ta lập tức cầm điện thoại để thoát khỏi cảm giác chán → cảm giác ta cố né tránh.`,
        `Đoạn 2: xưa kia chán bị coi là "moral failing", người chán bị xem là lười → bị coi là khuyết điểm tính cách.`,
        `Đoạn 3: người làm việc nhàm chán trước thì nghĩ ra nhiều ý tưởng hơn → liên hệ với sáng tạo.`,
        `Đoạn 4: não không tắt mà hoạt động theo cách khác khi ta không tập trung → bộ não làm gì khi ta không làm gì.`,
        `Đoạn 5: chán kéo dài gây ăn nhiều, lái xe liều... → khi chán thành vấn đề. Có nhắc "repetitive jobs" nhưng không giải thích vì sao công việc nhàm chán → tiêu đề thừa là bẫy.`,
        `Đoạn 6: trẻ có thời gian rảnh tự nghĩ ra trò chơi → để trẻ tự tìm cách giải trí.`,
        `Đoạn 7: lời khuyên cụ thể (cất điện thoại, đi bộ không tai nghe) → những bước nhỏ.`
      ]
    }
  },

  /* ===== LISTENING ===== */
  listening: {
    p1: [
      { q: 'What time is the new dentist appointment?', o: ['2.15', '2.30', '3.00'], a: 1,
        script: [['bf_emma', `Hello, this is a message for Mr Patel from Green Street Dental Surgery. We need to move your appointment on Thursday. It was at quarter past two, but the dentist isn't free then. Could you come at half past two instead? Please remember we close at three o'clock on Thursdays. Thank you, goodbye.`]],
        ex: `Lịch cũ là 2.15 (quarter past two), lịch mới "half past two" = 2.30. 3.00 là giờ phòng khám đóng cửa.` },
      { q: 'What does the woman want to buy?', o: ['a jacket', 'a scarf', 'some gloves'], a: 2,
        script: [
          ['bm_george', `Good morning. Can I help you with anything?`],
          ['bf_lily', `Yes, please. I'm looking for some warm gloves. It's freezing outside and I've lost my old ones. I've already got a nice scarf, so I don't need one of those.`],
          ['bm_george', `No problem. The gloves are just over there, next to the winter jackets.`]
        ],
        ex: `Cô ấy tìm "warm gloves". Đã có khăn (scarf); áo khoác (jackets) chỉ là chỗ để găng tay.` },
      { q: 'Where is the man now?', o: ['at the station', 'at the office', 'at home'], a: 0,
        script: [['bm_lewis', `Hi Sarah, it's Ben. Sorry, but I'm going to be late for dinner. I left the office at six, but my train was cancelled, so I'm still standing here on the platform. I'll text you when I'm on the next one. Don't wait for me – just start eating at home without me.`]],
        ex: `Anh ấy đã rời văn phòng và "still standing here on the platform" → đang ở ga. "home" là nơi Sarah ăn tối.` },
      { q: 'How will the woman travel to the airport?', o: ['by taxi', 'by bus', 'by train'], a: 2,
        script: [
          ['bm_daniel', `How are you getting to the airport tomorrow? Are you taking a taxi?`],
          ['bf_alice', `No, that's far too expensive. I thought about the bus, but it takes nearly two hours. The train only takes forty minutes, so I've already booked a ticket.`],
          ['bm_daniel', `Good idea. I'll give you a lift to the station if you like.`]
        ],
        ex: `Taxi quá đắt, xe buýt quá lâu → cô ấy đã đặt vé tàu (train).` },
      { q: 'What will the weather be like on Saturday?', o: ['sunny', 'rainy', 'windy'], a: 0,
        script: [['bf_isabella', `And now for the weekend weather. Friday will be dry but windy, especially near the coast. On Saturday the wind will drop and we'll see plenty of sunshine all day, so it's a great day to be outside. But don't forget your umbrella on Sunday, because heavy rain is expected in the afternoon.`]],
        ex: `Thứ Bảy "plenty of sunshine". Gió là thứ Sáu, mưa là Chủ nhật.` },
      { q: 'How much does the man pay?', o: ['£8.50', '£12', '£15'], a: 0,
        script: [
          ['bf_emma', `That's two tickets for the museum. Adult tickets are fifteen pounds each.`],
          ['bm_fable', `Oh, I'm a student, actually. Here's my card.`],
          ['bf_emma', `Then yours is eight pounds fifty. And the guidebook is twelve pounds, if you'd like one.`],
          ['bm_fable', `No, thanks. And I'll just pay for my own ticket – my friend is paying for herself.`]
        ],
        ex: `Anh ấy là sinh viên → 8.50 bảng và chỉ trả vé của mình, không mua sách hướng dẫn (12 bảng). 15 bảng là vé người lớn của bạn.` },
      { q: 'What should the man bring to the training session?', o: ['his laptop', 'a pen', 'his passport'], a: 2,
        script: [['bf_lily', `Hi Tom, it's Claire from Human Resources. Just a quick reminder about your training session tomorrow. You don't need to bring your laptop, because we'll provide computers, and there'll be pens and paper on the tables. But please bring your passport, because we need to make a copy of it for your file. See you at nine.`]],
        ex: `Không cần laptop, bút có sẵn → chỉ cần mang hộ chiếu (passport).` },
      { q: 'Where can the owner collect the purse?', o: ['next to the café', 'next to the toy department', 'next to the main entrance'], a: 1,
        script: [['bm_george', `Good afternoon, shoppers. A small black purse has been found near the café on the ground floor. If it's yours, please collect it from the customer service desk on the second floor, next to the toy department. Please don't go to the information point by the main entrance, as it's closed today. Thank you.`]],
        ex: `Nhận ở quầy dịch vụ "next to the toy department". Ví được tìm thấy gần quán cà phê; quầy ở cửa chính đóng cửa.` },
      { q: 'Why is the woman calling the hotel?', o: ['to ask about prices', 'to cancel a booking', 'to change the date of a booking'], a: 2,
        script: [['bf_alice', `Hello, this is Laura Mills. I've booked a double room at your hotel for the fourteenth of May. I don't want to cancel it, but I now need to arrive one day later, on the fifteenth. I know the price might be a bit different, and that's fine. Could you call me back to confirm? Thanks very much.`]],
        ex: `"I don't want to cancel it ... arrive one day later" → đổi ngày. Giá cả chỉ được nhắc qua.` },
      { q: 'What does the man like most about his new flat?', o: ['the location', 'the size', 'the view'], a: 0,
        script: [
          ['bf_emma', `So, how's the new flat?`],
          ['bm_lewis', `Really good, thanks. It's a bit smaller than my old one, but I don't mind that. And everyone talks about the view from the balcony, which is lovely. But honestly, the best thing is that it's only five minutes from work. I can get up so much later now!`]
        ],
        ex: `"the best thing is that it's only five minutes from work" → vị trí (location). Nhỏ hơn và ban công chỉ là thông tin phụ.` },
      { q: 'What is the main purpose of the announcement?', o: ['to report a delay', 'to announce a change of platform', 'to advertise food on the train'], a: 1,
        script: [['bm_daniel', `Attention please. Passengers for the quarter past ten service to Manchester, please note that because of engineering work, this train will now leave from platform six, not platform two. The train is not delayed and will leave on time. Food and drinks are available on board as usual. We apologise for any inconvenience.`]],
        ex: `Ý chính là đổi sân ga từ 2 sang 6. Tàu "not delayed"; đồ ăn chỉ được nhắc "as usual".` },
      { q: 'How does the woman feel about her course?', o: ['disappointed', 'surprised', 'bored'], a: 0,
        script: [
          ['bm_george', `How's your photography course going? You were so excited about it.`],
          ['bf_isabella', `Well, I'm not bored exactly – there's always lots to do. But I expected to learn how to use my camera properly, and so far we've just looked at famous photos. It isn't really what I paid for.`],
          ['bm_george', `I'm surprised to hear that. The reviews were great.`]
        ],
        ex: `Khoá học không như mong đợi ("isn't really what I paid for") → thất vọng. Cô nói rõ "not bored"; "surprised" là cảm xúc của người đàn ông.` },
      { q: 'What does the man suggest?', o: ['taking a break', 'asking for help', 'working later'], a: 1,
        script: [
          ['bf_lily', `I'm never going to finish this report today. Maybe I should just stay late tonight.`],
          ['bm_fable', `You stayed late yesterday, and you look exhausted. Why don't you ask Kate to do the charts? She's really quick, and she isn't busy this afternoon.`],
          ['bf_lily', `I suppose I could. I'll have a coffee break first, though.`]
        ],
        ex: `"Why don't you ask Kate ..." → nhờ giúp đỡ. Ở lại muộn và nghỉ uống cà phê là ý của người phụ nữ.` }
    ],
    p2: {
      title: 'Four people are talking about their first job. Complete the sentences, then choose the answer from the list. Use each answer once only. There are more answers than you need.',
      options: [
        'learnt a lesson about money.',
        'was surprised by how friendly the colleagues were.',
        'found the working hours difficult.',
        'got the job through a family member.',
        'made a mistake on the first day.',
        'still works for the same company.'
      ],
      speakers: [
        { script: [['bm_lewis', `My first job was in a bakery when I was seventeen. My uncle offered to speak to the owner for me, but I wanted to do it on my own, so I just walked in with my CV. The work itself was easy, and the other staff were nice enough, but I had to start at four in the morning. I was always exhausted, and by Wednesday I could hardly keep my eyes open at school.`]],
          a: 2, ex: `Phải bắt đầu lúc 4 giờ sáng, luôn kiệt sức → giờ làm khó khăn. Chú có đề nghị giúp nhưng anh tự xin việc.` },
        { script: [['bf_emma', `I started as a receptionist at a hotel. On my very first morning I gave a guest the key to the wrong room, and he walked in on another family having breakfast! I was so embarrassed. Luckily, my manager just laughed about it. The hours were long, but I honestly didn't mind that at all. I left after a year to go to university.`]],
          a: 4, ex: `Đưa nhầm chìa khoá ngay buổi sáng đầu tiên → mắc lỗi ngày đầu. Cô không ngại giờ làm và đã nghỉ việc.` },
        { script: [['bm_daniel', `I worked in a clothes shop during the summer holidays. It was the first time I'd ever had my own money, and I spent my whole first month's wages in about a week, mostly on concert tickets. Then I had nothing left for my share of the rent. My dad wasn't impressed! Since then, I've always put a bit aside every month.`]],
          a: 0, ex: `Tiêu hết lương, không còn tiền trả nhà, từ đó luôn để dành → bài học về tiền bạc.` },
        { script: [['bf_alice', `I joined a small software company straight after college, answering customer emails. I expected everyone to be friendly, but at first nobody really talked to me. Anyway, twelve years later, I'm still there. I'm now head of the customer team, and the company has grown from fifteen people to over two hundred. I've had offers from other firms, but I've never wanted to leave.`]],
          a: 5, ex: `"twelve years later, I'm still there" → vẫn làm cho công ty đó. Đồng nghiệp lúc đầu không thân thiện (bẫy).` }
      ]
    },
    p3: {
      title: 'Listen to two people discussing a plan to close the city centre to cars. Read the opinions below and decide whose opinion matches the statements: the man, the woman, or both the man and the woman.',
      script: [
        ['bf_isabella', `Did you see that the council wants to close the city centre to cars from next year?`],
        ['bm_george', `I did. I'm not sure it's a good idea, to be honest. A lot of people drive in from the villages to do their shopping. If they can't park nearby, they'll just go to the big shopping centre out of town instead, and the small shops in the centre will suffer.`],
        ['bf_isabella', `I understand that, but have you walked down the high street at rush hour recently? The pollution is awful. My son has asthma and he really notices it whenever we're in town. Something has to change.`],
        ['bm_george', `Honestly, I think the pollution is exaggerated – it's no worse than in any other town. And anyway, the buses here are terrible. They're always late, and the last one leaves before eleven. You can't ask people to leave their cars at home if there's no proper alternative.`],
        ['bf_isabella', `Actually, I agree with you there. The council should sort out the buses before they do anything else. Otherwise people will just get angry.`],
        ['bm_george', `Exactly. And what about my mum? She's eighty-two and she can't walk more than a few hundred metres. How is she supposed to get to the doctor's in the centre?`],
        ['bf_isabella', `Well, I imagine there would be exceptions for people like her. I really don't think that's a serious problem.`],
        ['bm_george', `Maybe, but I'd want to see the details first.`]
      ],
      items: [
        { q: 'Small shops in the centre may lose customers.', a: 'M', ex: `Người đàn ông: khách sẽ đến trung tâm mua sắm ngoại ô, "the small shops ... will suffer".` },
        { q: 'Public transport needs to improve first.', a: 'B', ex: `Anh chê xe buýt; chị đồng ý: "The council should sort out the buses before they do anything else".` },
        { q: 'The air in the city centre is unhealthy.', a: 'W', ex: `Người phụ nữ: "The pollution is awful", con trai bị hen suyễn. Người đàn ông cho rằng ô nhiễm bị "exaggerated" → chỉ người phụ nữ.` },
        { q: 'Older people could find it harder to get around.', a: 'M', ex: `Anh lo cho mẹ 82 tuổi; chị cho rằng "not a serious problem" → chỉ người đàn ông.` }
      ]
    },
    p4: [
      { title: 'Listen to a museum curator talking on the radio about a new exhibition and answer the questions.',
        script: [['bf_emma', `This spring, our museum is opening an exhibition with a slightly unusual subject: lost property. For more than sixty years, the city's railway stations have kept records of the things passengers leave behind, and we've been lucky enough to borrow some of the strangest items. Of course, you'll see the umbrellas and gloves you'd expect – they make up the vast majority of what gets lost. But we've also got a wedding dress, a stuffed fox and a set of false teeth that nobody ever came back for. Now, people often assume the exhibition is simply meant to make them laugh, and I hope it does. But what we really want visitors to think about is how our habits have changed over time. In the nineteen seventies, the most common lost item was a hat. Today, it's a phone charger. Those ordinary objects tell us a great deal about how people lived. Interestingly, when we tested the exhibition with a small group, the older visitors spent far longer at each display than the younger ones, mostly because they kept recognising things they'd owned themselves.`]],
        qs: [
          { q: 'What is the main purpose of the exhibition?', o: ['to entertain visitors with funny objects', `to show how people's habits have changed`, 'to return lost items to their owners'], a: 1,
            ex: `"what we really want visitors to think about is how our habits have changed". Gây cười chỉ là phụ ("I hope it does"); không ai đến nhận lại đồ.` },
          { q: 'What did the museum notice about older visitors?', o: ['They preferred the strangest items.', 'They found the exhibition less amusing.', 'They stayed longer because the objects were familiar.'], a: 2,
            ex: `"spent far longer at each display ... because they kept recognising things they'd owned themselves".` }
        ] },
      { title: 'Listen to part of a lecture about studying for exams and answer the questions.',
        script: [['bm_daniel', `Today I want to talk about a very common belief: that re-reading your notes is the best way to prepare for an exam. Most students do it, and, to be fair, plenty of teachers have never told them otherwise. It isn't even particularly quick. The real reason it's so popular is that it feels productive. When you read something for the second or third time, it seems familiar, and that familiarity tricks you into thinking you've learnt it. Unfortunately, recognising information is not the same as being able to recall it. Research on learning consistently shows that a far more effective method is what's called retrieval practice – in simple terms, testing yourself. Close the book, try to write down everything you remember, and then check what you missed. It feels harder, and students often say they dislike it for exactly that reason. But that difficulty is the point: the effort of pulling information out of your memory is what makes it stick. Now, I'm not saying you should never look at your notes again. Re-reading has its place, particularly just before you test yourself. It simply shouldn't be the whole of your revision.`]],
        qs: [
          { q: 'According to the speaker, why do students like re-reading their notes?', o: ['It is recommended by most teachers.', 'It takes less time than other methods.', 'It makes them feel they have learnt the material.'], a: 2,
            ex: `"The real reason it's so popular is that it feels productive ... tricks you into thinking you've learnt it". Giáo viên chỉ "never told them otherwise"; "It isn't even particularly quick".` },
          { q: `What is the speaker's view of re-reading?`, o: ['It should be avoided completely.', 'It is useful as part of a wider approach.', 'It works best after testing yourself.'], a: 1,
            ex: `"Re-reading has its place ... It simply shouldn't be the whole of your revision". Nên đọc lại TRƯỚC khi tự kiểm tra, không phải sau.` }
        ] }
    ]
  },

  /* ===== WRITING ===== */
  writing: {
    club: 'a travel club',
    p1: { intro: 'You want to join a travel club. You have 5 messages from a member of the club. Write short answers (1–5 words) to each message.',
          qs: ['What is your name?', 'Where do you live?', 'How often do you travel?', 'What is your favourite way to travel?', 'Which country would you like to visit next?'],
          samples: ['My name is Linh.', 'In Hanoi, near the lake.', 'Two or three times a year.', 'By train.', 'Japan, definitely.'] },
    p2: { intro: 'You are a new member of the travel club. Fill in the form. Write in sentences. Use 20–30 words.',
          q: 'Please tell us why you want to join our travel club.',
          sample: `I love discovering new places and cultures. I want to join because I hope to meet people who share this interest and get useful tips for my next trip.`,
          tips: 'Viết 2–3 câu hoàn chỉnh: nói bạn thích gì ở du lịch, rồi lý do tham gia câu lạc bộ (gặp người cùng sở thích, học kinh nghiệm). Đếm chữ để không dưới 20 hay quá 30 từ.' },
    p3: { intro: 'You are a member of the travel club. You are talking to three other members in the club chat room. Talk to them using sentences. Use 30–40 words per answer.',
          qs: [
            { who: 'Sam', q: 'Hi! Welcome to the club. Tell us about the best trip you have ever taken.' },
            { who: 'Ella', q: 'Do you prefer travelling alone or with other people? Why?' },
            { who: 'Ben', q: 'Some people say holidays abroad are bad for the environment. What do you think?' }
          ],
          samples: [
            `The best trip I've ever taken was to Da Lat with my university friends. We hired motorbikes, explored waterfalls and stayed in a lovely wooden guesthouse. The weather was cool and the scenery was absolutely stunning.`,
            `I usually prefer travelling with a couple of close friends, because it's more fun to share experiences and it's also cheaper. However, travelling alone now and then is useful, since you have to be more independent and confident.`,
            `I partly agree. Flying creates a lot of pollution, so we should probably fly less often. But tourism also brings jobs to many communities. I think the best solution is taking longer trips less frequently and using trains where possible.`
          ] },
    p4: { intro: 'You are a member of the travel club. You received this email from the club manager.',
          email: `Dear member,\nI am writing to let you know about some changes to our club. Because of rising costs, the annual membership fee will increase from £40 to £65 from next month. In addition, we will organise two group trips a year instead of four, but each trip will be longer. Our monthly evening talks will also move online.\nWe would be grateful to hear members' views on these changes.\nBest wishes,\nJames Carter\nClub Manager`,
          informal: { task: 'Write an email to your friend. Write about your feelings and what you think the club should do. Write about 50 words.',
            sample: `Hi Mai,\nDid you see the club's email? I'm really annoyed about the fee going up to £65 – that's a huge jump! I don't mind fewer trips, but I'll miss chatting with everyone at the evening talks. Maybe the club could offer a cheaper student membership. What do you think?\nLinh` },
          formal: { task: 'Write an email to the manager of the club. Write about your feelings and what you think the club should do. Write 120–150 words.',
            sample: `Dear Mr Carter,\n\nThank you for your email about the recent changes to the club. I am writing to express some concerns.\n\nFirstly, I was disappointed to learn that the membership fee will rise to £65. While I understand that costs have increased, this is a significant jump, and it may discourage younger members from renewing. Perhaps the club could introduce a reduced rate for students or allow members to pay in instalments.\n\nSecondly, I am not convinced that moving the evening talks online is a good idea. For many members, these meetings are the main chance to socialise and share travel experiences in person. I would suggest holding some talks face to face.\n\nOn the other hand, I welcome the idea of longer trips, as they will allow us to explore destinations more deeply.\n\nI look forward to hearing from you.\n\nYours sincerely,\nNguyen Thi Linh` },
          tips: 'Thư cho bạn: mở "Hi ...", dùng từ viết tắt (I\'m, don\'t), giọng thoải mái, khoảng 50 từ. Thư cho quản lý: mở "Dear Mr Carter", kết "Yours sincerely", không viết tắt, chia đoạn rõ (Firstly, Secondly, On the other hand), nêu cảm xúc lịch sự và đề xuất cụ thể (Perhaps the club could..., I would suggest...).' }
  },

  /* ===== SPEAKING ===== */
  speaking: {
    p1: { qs: ['Please tell me about where you live.', 'What do you usually do at weekends?', 'Tell me about the weather in your country.'],
          samples: [
            `I live in a small flat in Hanoi with my parents and my younger brother. It's in a quiet street, but it's close to a big market, so it's very convenient. My favourite place in the area is a little park where I go jogging.`,
            `At weekends I usually have a lie-in on Saturday morning, and then I meet my friends for coffee. On Sundays I often visit my grandparents and help them in their garden. In the evening I try to read a book or watch a film to relax.`,
            `In the north of Vietnam, where I live, we have four seasons. Summer is very hot and humid, and there are often heavy storms. Winter is cool and quite damp. My favourite season is autumn, because the weather is mild and the sky is usually clear.`
          ] },
    p2: { img: { q: 'people working in open plan office', alt: 'Nhân viên làm việc tại một văn phòng không gian mở' },
          qs: ['Describe this picture.', 'Would you like to work in an office like this? Why or why not?', 'What are the advantages and disadvantages of working from home?'],
          samples: [
            `This picture shows a modern open-plan office. There are several people sitting at long desks, working on laptops. On the left, two colleagues seem to be discussing something on a screen. The room is bright, with large windows, and there are some plants, so it looks like a pleasant place to work.`,
            `I think I'd like it, but only for some of the time. Working in an open space makes it easy to share ideas and ask for help quickly. On the other hand, it can be quite noisy, and I find it hard to concentrate when people are talking on the phone near me.`,
            `The main advantage of working from home is that you save time and money on travelling, and you can organise your day more flexibly. However, it can be lonely, and some people find it difficult to separate work from family life. In my opinion, a mix of both is the best solution.`
          ] },
    p3: { imgs: [
            { q: 'student studying alone in library', alt: 'Một sinh viên ngồi học một mình trong thư viện' },
            { q: 'group of students studying together', alt: 'Một nhóm sinh viên học cùng nhau quanh bàn' }
          ],
          qs: ['Tell me what you see in the two pictures.', 'Which way of studying do you think is more effective? Why?', 'How has technology changed the way people study?'],
          samples: [
            `In the first picture, a young woman is studying on her own in a quiet library, surrounded by books and taking notes. In the second picture, there is a group of students sitting around a table, looking at a laptop and talking. The first one looks calm and focused, while the second looks more lively and sociable.`,
            `I think it depends on the task. Studying alone is better when you need to memorise information or concentrate on difficult reading, because there are fewer distractions. But studying in a group is more effective for projects or when you don't understand something, since friends can explain things in a different way. Personally, I like to combine the two.`,
            `Technology has changed studying enormously. Nowadays students can watch online lectures, find information in seconds and use apps to practise vocabulary. It also makes group work easier, because people can share documents online. The downside is that phones and social media can be very distracting, so students need to be disciplined.`
          ] },
    p4: { img: { q: 'tourist looking at map lost in city street', alt: 'Một du khách đứng trên phố, bối rối nhìn bản đồ' },
          qs: ['Tell me about a time when you got lost.', 'How did you feel?', 'Why do you think some people enjoy exploring new places without a plan?'],
          sample: `A couple of years ago, I went to Bangkok with a friend, and on our second day we decided to explore the old part of the city on foot. My phone battery had died, and the paper map we had was not very detailed, so after about an hour we realised we had no idea where we were. The streets all looked similar, and it was getting dark. At first I felt quite anxious, because we didn't speak any Thai and we were worried about missing the last boat back to our hotel. However, we stopped at a small food stall, and the owner, who spoke a little English, drew a simple map for us and even recommended a dish to try. In the end, we got back safely, and that evening turned out to be one of the best memories of the whole trip. I think some people enjoy exploring without a plan because it gives them a sense of freedom and adventure. When you don't follow a guidebook, you often discover hidden places that most tourists never see, and you have more chances to meet local people. Of course, it's important to be careful, but I believe a little uncertainty makes travelling much more exciting.` }
  }
});
