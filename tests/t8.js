APTIS.add({
  id: 't8',
  title: 'Practice Test 8',
  theme: 'Cuối tuần, đời sinh viên, nghề nghiệp, podcast, làm việc tại nhà',

  /* ===== CORE: GRAMMAR ===== */
  grammar: [
    // A1
    { q: `My friends and I ___ to the cinema every Friday evening.`, o: [`goes`, `go`, `going`], a: 1,
      ex: `Thói quen → hiện tại đơn; chủ ngữ "My friends and I" (số nhiều) → go.` },
    { q: `A: ___ old is your brother?  B: He's nineteen.`, o: [`How`, `What`, `Which`], a: 0,
      ex: `Hỏi tuổi → How old.` },
    { q: `There is ___ apple and two bananas in my bag.`, o: [`a`, `some`, `an`], a: 2,
      ex: `"apple" bắt đầu bằng nguyên âm và là số ít → an. "some" không đi với danh từ đếm được số ít.` },
    { q: `Shh! I ___ to a podcast right now.`, o: [`am listening`, `listen`, `listens`], a: 0,
      ex: `"right now" → hành động đang diễn ra → hiện tại tiếp diễn "am listening".` },
    { q: `Our college library opens ___ 8 o'clock.`, o: [`in`, `on`, `at`], a: 2,
      ex: `Trước giờ cụ thể dùng "at".` },
    // A2
    { q: `I ___ to the new café yet. Is it good?`, o: [`didn't go`, `haven't been`, `don't go`], a: 1,
      ex: `"yet" → hiện tại hoàn thành; "have been to" = đã từng đến → haven't been.` },
    { q: `This is the ___ exam I have ever taken!`, o: [`most difficult`, `more difficult`, `difficultest`], a: 0,
      ex: `Có "the ... I have ever" → so sánh nhất; tính từ dài → the most difficult.` },
    { q: `We're ___ visit my grandparents this weekend. We've already bought the train tickets.`, o: [`will`, `going to`, `go to`], a: 1,
      ex: `Kế hoạch đã định sẵn (đã mua vé) → be going to + V. "We're will" sai ngữ pháp.` },
    { q: `You ___ use your phone during the exam. It's against the rules.`, o: [`don't have to`, `needn't`, `mustn't`], a: 2,
      ex: `"against the rules" (trái quy định) → cấm → mustn't. "don't have to/needn't" là không cần.` },
    { q: `She speaks English very ___.`, o: [`good`, `well`, `best`], a: 1,
      ex: `Bổ nghĩa cho động từ "speaks" → cần trạng từ "well". "good" là tính từ.` },
    // B1
    { q: `The exam results ___ on the college website tomorrow morning.`, o: [`will publish`, `will be published`, `are publishing`], a: 1,
      ex: `Kết quả "được" đăng (bị động), thời gian tương lai → will be published.` },
    { q: `He told me that he ___ the whole podcast the day before.`, o: [`had listened to`, `has listened to`, `listens to`], a: 0,
      ex: `Câu tường thuật, "the day before" → lùi về quá khứ hoàn thành "had listened to".` },
    { q: `I'd rather ___ at home this evening than go out.`, o: [`staying`, `to stay`, `stay`], a: 2,
      ex: `would rather + V nguyên mẫu (không "to") → stay.` },
    { q: `I'm looking forward ___ you at the welcome party.`, o: [`to see`, `seeing`, `to seeing`], a: 2,
      ex: `look forward to + V-ing ("to" là giới từ) → to seeing.` },
    { q: `You can borrow my laptop ___ you bring it back by Friday.`, o: [`as long as`, `unless`, `even though`], a: 0,
      ex: `"as long as" = miễn là (điều kiện). "unless" = trừ khi; "even though" = mặc dù → không hợp nghĩa.` },
    // B2
    { q: `By the end of next month, I ___ for this company for ten years.`, o: [`will work`, `will have worked`, `am working`], a: 1,
      ex: `"By the end of next month" + khoảng thời gian "for ten years" → tương lai hoàn thành "will have worked".` },
    { q: `She ___ have left already – her coat is still here.`, o: [`can't`, `mustn't`, `shouldn't`], a: 0,
      ex: `Suy đoán chắc chắn điều KHÔNG xảy ra trong quá khứ → can't have + V3. "mustn't have" không dùng để suy đoán.` },
    { q: `The manager had all the old computers ___ last week.`, o: [`replace`, `replacing`, `replaced`], a: 2,
      ex: `Cấu trúc nhờ/thuê người làm: have something + V3 → had ... replaced.` },
    { q: `He spoke quietly so as ___ wake the baby.`, o: [`not to`, `to not`, `not`], a: 0,
      ex: `so as not to + V: để không... Thứ tự đúng là "not to".` },
    { q: `If I hadn't missed the bus this morning, I ___ at work now.`, o: [`would have been`, `will be`, `would be`], a: 2,
      ex: `Câu điều kiện hỗn hợp: giả định quá khứ (hadn't missed) → kết quả ở hiện tại (now) → would be.` },
    // C1
    { q: `Under no circumstances ___ leave the building during the fire drill.`, o: [`you should`, `should you`, `you shouldn't`], a: 1,
      ex: `"Under no circumstances" đứng đầu câu → đảo ngữ: should you. Đã có nghĩa phủ định nên không thêm "not".` },
    { q: `Were the council ___ the plan, thousands of new jobs would be created.`, o: [`approve`, `approving`, `to approve`], a: 2,
      ex: `Đảo ngữ điều kiện loại 2: Were + S + to V = If the council approved → to approve.` },
    { q: `I'd sooner you ___ my phone without asking me first.`, o: [`didn't use`, `don't use`, `won't use`], a: 0,
      ex: `would sooner/rather + chủ ngữ khác + quá khứ đơn (nói về hiện tại) → didn't use.` },
    { q: `So popular ___ that the tickets sold out in minutes.`, o: [`the concert was`, `was the concert`, `did the concert be`], a: 1,
      ex: `"So + tính từ" đứng đầu câu → đảo ngữ: So popular was the concert that...` },
    { q: `___ it not been for her help, I would never have finished the project.`, o: [`If`, `Should`, `Had`], a: 2,
      ex: `Had it not been for = If it hadn't been for (nếu không nhờ), điều kiện loại 3 đảo ngữ → Had.` }
  ],

  /* ===== CORE: VOCABULARY ===== */
  vocab: [
    { type: 'synonym',
      instr: 'Select a word from the list that has the most similar meaning to the word on the left.',
      prompts: [`easy`, `job`, `quiet`, `help`, `rich`],
      options: [`noisy`, `simple`, `wealthy`, `hobby`, `assist`, `poor`, `silent`, `work`, `refuse`, `hard`],
      a: [1, 7, 6, 4, 2],
      ex: [`easy = simple (dễ); "hard" là trái nghĩa`, `job = work (công việc); "hobby" là sở thích`, `quiet = silent (yên lặng); "noisy" là trái nghĩa`, `help = assist (giúp đỡ)`, `rich = wealthy (giàu); "poor" là trái nghĩa`] },
    { type: 'sentence',
      instr: 'Finish each sentence using a word from the drop-down list.',
      prompts: [
        `I usually ___ my homework in the evening after dinner.`,
        `Can you ___ me your notes from yesterday's class?`,
        `We ___ a great film at the cinema last night.`,
        `She wants to ___ a new language this year.`,
        `Please ___ off your phone before the lesson starts.`
      ],
      options: [`learn`, `make`, `turn`, `borrow`, `do`, `saw`, `pass`, `lend`, `looked`, `put`],
      a: [4, 7, 5, 0, 2],
      ex: [`do homework: làm bài tập (không nói "make homework")`, `lend somebody something: cho ai mượn; "borrow" là đi mượn, không có "borrow me"`, `saw a film: đã xem phim; "looked" cần "at"`, `learn a language: học một ngôn ngữ`, `turn off: tắt (điện thoại)`] },
    { type: 'definition',
      instr: 'Select a word from the list that matches the definition.',
      prompts: [
        `a person who is studying at a university or college`,
        `money that you receive for doing your job, usually every month`,
        `a written list of your education and work experience that you send when you apply for a job`,
        `a meeting where someone asks you questions to see if you are right for a job`,
        `a person who is learning the skills needed for a job, often in the first months at a company`
      ],
      options: [`interview`, `teacher`, `salary`, `trainee`, `student`, `tip`, `CV`, `manager`, `letter`, `exam`],
      a: [4, 2, 6, 0, 3],
      ex: [`student: sinh viên`, `salary: lương (trả hằng tháng); "tip" là tiền boa`, `CV: sơ yếu lý lịch`, `interview: buổi phỏng vấn; "exam" là bài thi`, `trainee: thực tập sinh, người đang được đào tạo`] },
    { type: 'sentence',
      instr: 'Complete each sentence using a word from the drop-down list.',
      prompts: [
        `Many podcasts are paid for by companies that want to ___ their products.`,
        `She ___ the job offer because the salary was too low.`,
        `The government plans to ___ more money in rural roads and schools.`,
        `Working from home can be ___, so it's important to call your colleagues regularly.`,
        `He is very ___ – he always finishes his work before the deadline.`
      ],
      options: [`invest`, `reliable`, `borrow`, `declined`, `isolating`, `advertise`, `generous`, `collapsed`, `spend`, `crowded`],
      a: [5, 3, 0, 4, 1],
      ex: [`advertise products: quảng cáo sản phẩm`, `declined the offer: từ chối lời mời làm việc`, `invest money in ...: đầu tư vào; "spend" đi với "on", không đi với "in"`, `isolating: khiến cô lập, cô đơn → cần gọi đồng nghiệp`, `reliable: đáng tin cậy, luôn xong việc đúng hạn`] },
    { type: 'collocation',
      instr: 'Select a word from the list that is most often used with the word on the left.',
      prompts: [`do`, `catch`, `keep`, `hold`, `miss`],
      options: [`meeting`, `decision`, `research`, `noise`, `cold`, `point`, `photo`, `secret`, `mistake`, `shower`],
      a: [2, 4, 7, 0, 5],
      ex: [`do research: nghiên cứu`, `catch a cold: bị cảm lạnh`, `keep a secret: giữ bí mật`, `hold a meeting: tổ chức cuộc họp`, `miss the point: không hiểu ý chính`] }
  ],

  /* ===== READING ===== */
  reading: {
    p1: {
      title: 'Read the email from Amy to her friend. Choose one word from the list for each gap.',
      text: `Hi Sophie,\nI hope you're well. I'm writing to tell you about my new evening class. I go every Tuesday and Thursday, and the [1] is really friendly and patient. There are only six people in my group, so it's quite [2]. We are learning to play the guitar, and I [3] at home every day for half an hour. My fingers hurt a bit at the moment! Next month we are going to play a short concert in the college [4]. Can you come and [5] us? It's on the 14th at seven.\nLove,\nAmy`,
      gaps: [
        { o: [`teacher`, `student`, `doctor`], a: 0, ex: `Người dạy lớp tối, "friendly and patient" → giáo viên (teacher).` },
        { o: [`big`, `small`, `late`], a: 1, ex: `"only six people" → nhóm nhỏ (small).` },
        { o: [`sleep`, `cook`, `practise`], a: 2, ex: `Học đàn guitar, ở nhà mỗi ngày nửa tiếng → luyện tập (practise).` },
        { o: [`kitchen`, `car park`, `hall`], a: 2, ex: `Biểu diễn hoà nhạc → hội trường (hall).` },
        { o: [`listen`, `hear`, `speak`], a: 1, ex: `come and hear us: đến nghe chúng mình chơi. "listen" phải có "to" (listen to us).` }
      ]
    },
    p2: [
      { title: 'The order of the sentences in the story has been mixed up. Put them in the right order.',
        topic: `Weekend activities: a new hobby`,
        first: `Every Saturday morning, Jack and his sister Lucy try to do something new together.`,
        sents: [
          `Last weekend, they decided to join a free yoga class in the park near their flat.`,
          `When they arrived, they were surprised to see more than fifty people waiting on the grass.`,
          `The teacher, a tall man with a loud voice, then asked everyone to stand in a big circle.`,
          `For the next hour, he showed them a series of slow movements, which were much harder than they looked.`,
          `By the end of the class, Jack's legs were shaking, but they both agreed to come back the following week.`
        ],
        ex: `Câu đầu nói thói quen thử điều mới → "Last weekend" kể lần cụ thể (lớp yoga) → "When they arrived" (đến công viên) → giáo viên xuất hiện → "he" = giáo viên dạy các động tác → "By the end of the class" kết thúc.` },
      { title: 'The order of the sentences in the text has been mixed up. Put them in the right order.',
        topic: `A college welcoming day`,
        first: `Welcome Day for new students at Riverside College will take place on Monday 9th September.`,
        sents: [
          `The day begins at 9 a.m. in the main hall, where the head of the college will give a short welcome speech.`,
          `After the speech, students will be divided into small groups, and each group will meet a student guide.`,
          `These guides, who are all second-year students, will take you on a tour of the campus, including the library and the sports centre.`,
          `At the end of the tour, you can collect your student ID card from the reception desk next to the library.`,
          `Finally, the day will finish with a free barbecue on the main lawn, where you can meet your new classmates.`
        ],
        ex: `Theo thời gian và từ nối: The day begins → After the speech (bài phát biểu vừa nhắc) → These guides (người hướng dẫn vừa nhắc) → At the end of the tour (chuyến tham quan vừa nhắc) → Finally.` }
    ],
    p3: {
      title: 'Four people respond in the comments section of an online magazine article about choosing a career. Read the texts and then answer the questions below.',
      people: [
        { name: 'Olivia', text: `When I was at school, my parents were sure I would become a doctor, and for a while I believed them. But I spent every free moment drawing, and in the end I chose to study graphic design instead. My parents were worried at first, but surprisingly I now earn a good salary and they're proud of me. My advice is to try a job before you commit to it. I did two weeks of work experience at a design studio when I was seventeen, and that was what convinced me.` },
        { name: 'Tom', text: `Everyone says you should follow your passion, but I'm not so sure. I chose accountancy because it offered a steady income and good job security, not because I loved numbers. Do I find my job exciting? Not really, but I don't mind it, and I finish at half past five every day. That gives me time for the things I really care about – playing football and singing in a choir. For me, a job doesn't have to be fun; it just has to pay the bills and leave room for the rest of my life.` },
        { name: 'Grace', text: `I work as a careers adviser, and students often come to me in a panic because they think they have to choose the perfect job at eighteen. I always tell them to relax. Research suggests that most people today will change careers several times during their working lives, so your first choice is rarely your final one. What matters more is developing skills you can take anywhere, such as communication and problem-solving. Those will be useful whatever you end up doing.` },
        { name: 'Ahmed', text: `I worked in a bank for twelve years before I realised how unhappy I was. At thirty-five, I went back to university to train as a primary school teacher. My friends thought I was mad, and to be honest, the first year was very hard – I was the oldest person in every class. I also had to accept a much lower salary than before. But I have never regretted the decision. I now wake up looking forward to work, which never happened at the bank. It's never too late to change direction.` }
      ],
      items: [
        { q: 'Who says their family wanted them to do a different job?', a: 0, ex: `Olivia: bố mẹ chắc chắn cô sẽ làm bác sĩ ("my parents were sure I would become a doctor").` },
        { q: 'Who thinks that enjoying your job is not essential?', a: 1, ex: `Tom: "a job doesn't have to be fun; it just has to pay the bills".` },
        { q: 'Who says people are unlikely to stay in one career all their lives?', a: 2, ex: `Grace: "most people today will change careers several times". Ahmed có đổi nghề nhưng chỉ kể chuyện của mình.` },
        { q: 'Who changed career when they were already an adult with work experience?', a: 3, ex: `Ahmed làm ngân hàng 12 năm, đến 35 tuổi mới đi học làm giáo viên.` },
        { q: 'Who recommends trying out a job before choosing it?', a: 0, ex: `Olivia: "try a job before you commit to it" – cô đã đi thực tập 2 tuần.` },
        { q: 'Who accepted earning less money in order to be happier?', a: 3, ex: `Ahmed: "accept a much lower salary ... never regretted". Olivia thì ngược lại – nay lương tốt (bẫy).` },
        { q: 'Who values having free time for activities outside work?', a: 1, ex: `Tom tan làm lúc 5 giờ 30 để chơi bóng đá và hát trong dàn hợp xướng.` }
      ]
    },
    p4: {
      title: 'Read the passage quickly. Choose a heading for each numbered paragraph from the drop-down box. There is one more heading than you need.',
      topic: 'The rise of podcasts',
      paras: [
        `The word "podcast" first appeared in the early 2000s, a combination of "iPod" and "broadcast". At that time, making and finding one was far from simple. Shows were mostly recorded by enthusiastic amateurs in their bedrooms, often with cheap microphones and little idea of how to edit sound. Listeners, meanwhile, had to download each episode onto a computer and then copy it to a music player. Unsurprisingly, the audience was tiny, and few people outside the technology world had even heard of the format.`,
        `All of that changed with the arrival of the smartphone. Suddenly, people carried a device that could find, download and play any episode in a few seconds, wherever they were. Free apps automatically delivered new episodes as soon as they were released, so listeners no longer had to remember to check. Within a few years, a single true-crime series was being downloaded millions of times a week, and journalists began to talk about a podcast "boom".`,
        `Much of the appeal lies in how easily podcasts fit into busy lives. Unlike television or a book, they do not need our eyes, only our ears. People listen while driving to work, cooking dinner, running in the park or folding the washing. For many, an hour-long conversation about history or science has turned a boring daily commute into the most enjoyable part of the day. In a sense, podcasts allow us to learn something new without finding extra time to do it.`,
        `There is also something unusually personal about the experience. Most people listen alone, through headphones, so the presenter's voice seems to be speaking directly into their ear. Over months or years, regular listeners often feel that they know the hosts personally, sharing their jokes, opinions and even details of their family lives. Some fans say a favourite show feels like spending time with old friends, which may explain why they stay loyal to it for so long.`,
        `Starting a podcast is cheaper and easier than ever before. All you really need is a laptop, a reasonable microphone and something to say, and there are free websites that will publish your episodes around the world. As a result, millions of shows now exist. Yet keeping one going is another matter. Industry figures suggest that the majority of podcasts stop after fewer than ten episodes, when their creators realise how much time each one takes to plan, record and edit.`,
        `For the most successful shows, however, podcasting has become big business. Advertisers like the format because listeners tend to trust hosts and actually hear the adverts, rather than skipping them. Some programmes also ask fans to pay a small monthly fee for extra episodes. Large media companies have spent huge sums buying popular shows and signing well-known presenters. Even so, only a small number of creators earn enough to make podcasting their full-time job.`,
        `What happens next is hard to predict. Many popular shows are now filmed as well as recorded, so they can be watched online as videos, and some people wonder whether the simple audio podcast will survive. New tools that can automatically translate a host's voice into other languages could also bring shows to audiences around the world. Whatever form it takes, it seems likely that the habit of listening to real conversations will remain.`
      ],
      headings: [
        `Listening while doing something else`,
        `What lies ahead`,
        `Humble beginnings`,
        `Why radio is losing its audience`,
        `Following the money`,
        `A voice that feels like a friend`,
        `The device that changed everything`,
        `Easy to start, hard to continue`
      ],
      a: [2, 6, 0, 5, 7, 4, 1],
      ex: [
        `Đoạn 1: thuở đầu do người nghiệp dư làm, khó tải, ít người nghe → khởi đầu khiêm tốn.`,
        `Đoạn 2: điện thoại thông minh giúp tìm và nghe podcast dễ dàng → thiết bị thay đổi mọi thứ.`,
        `Đoạn 3: nghe trong lúc lái xe, nấu ăn, chạy bộ → vừa nghe vừa làm việc khác.`,
        `Đoạn 4: giọng nói qua tai nghe, người nghe thấy như bạn cũ → giọng nói như một người bạn.`,
        `Đoạn 5: bắt đầu rẻ và dễ, nhưng phần lớn dừng lại trước tập 10 → dễ bắt đầu, khó duy trì.`,
        `Đoạn 6: quảng cáo, phí thành viên, công ty lớn mua chương trình → chuyện tiền bạc.`,
        `Đoạn 7: video podcast, công cụ dịch tự động → tương lai. Bài không nói radio mất khán giả → tiêu đề thừa là bẫy.`
      ]
    }
  },

  /* ===== LISTENING ===== */
  listening: {
    p1: [
      { q: 'What day is the party?', o: ['Friday', 'Saturday', 'Sunday'], a: 1,
        script: [['bf_emma', `Hi Kate, it's Emily. Just a quick message about my birthday party. I wanted to have it on Friday, but lots of people are working late that day, so it's going to be on Saturday instead. My brother's visiting on Sunday, so that wasn't possible. I really hope you can come!`]],
        ex: `Định làm thứ Sáu nhưng đổi sang thứ Bảy ("on Saturday instead"). Chủ nhật anh trai đến chơi.` },
      { q: 'What does the man order?', o: ['a cheese sandwich', 'a chicken salad', 'some tomato soup'], a: 0,
        script: [
          ['bf_lily', `Hello, what can I get you?`],
          ['bm_lewis', `Could I have the chicken salad, please?`],
          ['bf_lily', `Sorry, we've just sold the last one. The tomato soup is very good today.`],
          ['bm_lewis', `Hmm, it's too hot for soup. I'll just have a cheese sandwich, then.`]
        ],
        ex: `Salad gà đã hết, chê súp vì trời nóng → gọi bánh mì kẹp phô mai.` },
      { q: 'Where are the woman\'s keys?', o: ['in her bag', 'on the table', 'in her coat pocket'], a: 2,
        script: [
          ['bf_alice', `I can't find my keys anywhere! I always put them in my bag, but they're not there.`],
          ['bm_george', `Did you leave them on the kitchen table? You sometimes do.`],
          ['bf_alice', `No, I've already looked there... Oh, wait! Here they are, in my coat pocket. Silly me.`]
        ],
        ex: `Không có trong túi, không ở trên bàn → tìm thấy trong túi áo khoác.` },
      { q: 'How much will the man pay for his concert ticket?', o: ['£10', '£15', '£20'], a: 2,
        script: [
          ['bm_daniel', `How much are tickets for the concert tonight?`],
          ['bf_isabella', `They're fifteen pounds online, but twenty on the door. Students only pay ten.`],
          ['bm_daniel', `I finished university last year, unfortunately. And I've just checked – it's sold out online, so I'll have to buy one on the door.`]
        ],
        ex: `Không còn là sinh viên, vé online đã hết → mua tại cửa 20 bảng.` },
      { q: 'What time does the swimming pool open on Sundays?', o: ['7.00', '8.30', '10.00'], a: 1,
        script: [['bf_emma', `Thank you for calling Hillside Swimming Pool. From Monday to Saturday, the pool is open from seven in the morning until ten at night. On Sundays, we open at half past eight and close at six. Swimming lessons for children start at ten o'clock on Saturday mornings.`]],
        ex: `Chủ nhật mở lúc 8.30 ("half past eight"). 7.00 là các ngày trong tuần; 10.00 là giờ học bơi thứ Bảy.` },
      { q: 'What is the woman going to do this evening?', o: ['study', 'go to the gym', 'meet friends'], a: 0,
        script: [
          ['bm_fable', `Are you coming to the gym with me tonight?`],
          ['bf_lily', `I'd love to, but I've got a history exam tomorrow, so I need to stay in and go through my notes. Some friends asked me to go out for pizza too, but I said no.`],
          ['bm_fable', `Fair enough. Good luck tomorrow!`]
        ],
        ex: `Ngày mai thi nên ở nhà ôn bài (study). Từ chối cả đi gym và đi ăn với bạn.` },
      { q: 'How will the man get to college tomorrow?', o: ['by car', 'by bus', 'by bike'], a: 2,
        script: [['bm_george', `Hi Mum, it's me. My car's still at the garage – they say it won't be ready until Friday. I was going to get the bus tomorrow, but the drivers are on strike, so I'll cycle instead. It's only twenty minutes, and the weather's supposed to be nice.`]],
        ex: `Ô tô đang sửa, xe buýt đình công → đạp xe (cycle).` },
      { q: 'What has the student lost?', o: ['his phone', 'his library card', 'his laptop'], a: 1,
        script: [['bf_isabella', `Hello Daniel, this is Mrs Grant from the college library. You left your laptop on one of the desks yesterday – don't worry, it's safe at the front desk. But you also told us you'd lost your library card. You'll need to fill in a form for a new one, so please bring your phone number and a photo.`]],
        ex: `Laptop chỉ để quên và đang được giữ an toàn; thứ bị mất là thẻ thư viện.` },
      { q: 'Why is the man calling?', o: ['to make a complaint', 'to ask for information', 'to book a table'], a: 0,
        script: [['bm_lewis', `Hello, I had dinner at your restaurant last night. I'd booked a table for six people, but when we arrived we had to wait forty minutes, and then two of the meals were cold. I'm not calling to book again, I'm afraid. I just think someone should know how disappointing the evening was.`]],
        ex: `Kể việc chờ lâu, đồ ăn nguội, "how disappointing" → phàn nàn. Có nhắc đặt bàn nhưng là chuyện tối qua.` },
      { q: 'What does the woman think of the new comedy series?', o: ['It is too long.', 'It is too serious.', 'It is very funny.'], a: 2,
        script: [
          ['bm_daniel', `Have you watched that new comedy series yet? Some reviews say the episodes are far too long.`],
          ['bf_alice', `I watched three episodes last night and honestly, I didn't notice the length at all. I was laughing the whole time. My sister found it a bit too serious, but I don't agree.`]
        ],
        ex: `"I was laughing the whole time" → rất hài. "too long" là ý của bài phê bình, "too serious" là ý của chị gái.` },
      { q: 'What is the main purpose of the message?', o: ['to cancel a lesson', 'to change the room of a lesson', 'to change the time of a lesson'], a: 1,
        script: [['bf_emma', `Hello everyone, this is a message from the language centre. Tomorrow's Spanish class will still go ahead at the usual time of six o'clock, so nothing is cancelled. However, because room twelve is being painted, we'll meet in room twenty on the second floor instead. See you there.`]],
        ex: `Giờ học vẫn như cũ, không huỷ; chỉ đổi phòng 12 sang phòng 20.` },
      { q: 'How does the man feel about his new job?', o: ['nervous', 'bored', 'excited'], a: 0,
        script: [
          ['bf_lily', `So you start your new job on Monday! You must be really excited.`],
          ['bm_george', `Everyone keeps saying that. I am a bit, I suppose, but mostly I'm worried I'll make mistakes in front of my new boss. At least it won't be boring like my last job.`]
        ],
        ex: `"mostly I'm worried I'll make mistakes" → lo lắng (nervous). "excited" chỉ "a bit"; "boring" nói về công việc cũ.` },
      { q: 'What does the woman suggest they do?', o: ['take a taxi', 'walk home', 'wait for the next bus'], a: 2,
        script: [
          ['bm_fable', `We've just missed the bus. Shall we get a taxi?`],
          ['bf_isabella', `At this time of night it would cost a fortune. And it's much too far to walk in this rain.`],
          ['bm_fable', `So what do you want to do?`],
          ['bf_isabella', `The timetable says there's another one in fifteen minutes. Let's just stay here under the shelter.`]
        ],
        ex: `Taxi quá đắt, đi bộ quá xa → chờ chuyến xe buýt sau 15 phút. Taxi là gợi ý của người đàn ông.` }
    ],
    p2: {
      title: 'Four people are talking about how they study best. Complete the sentences, then choose the answer from the list. Use each answer once only. There are more answers than you need.',
      options: [
        'prefers to study in complete silence.',
        'learns best by explaining things to other people.',
        'studies better with music in the background.',
        'uses pictures and colours to remember information.',
        'studies early in the morning.',
        'takes short breaks at regular times.'
      ],
      speakers: [
        { script: [['bf_emma', `I've never been able to learn from pages of notes. Instead, I draw mind maps on big sheets of paper, with the main topic in the middle and different colours for each idea. Sometimes I add little drawings too. In the exam I can actually see the page in my head. My brother needs total silence to work, but noise doesn't really bother me.`]],
          a: 3, ex: `Vẽ sơ đồ tư duy với nhiều màu, thêm hình vẽ → dùng hình ảnh và màu sắc. Cần im lặng là anh trai cô (bẫy).` },
        { script: [['bm_lewis', `I study with a group of friends from my course. Every week, each of us chooses one topic and teaches it to the others. When I have to explain something out loud, I quickly find out whether I really understand it. I tried listening to music while I studied once, but I just ended up singing along, so that didn't work.`]],
          a: 1, ex: `Mỗi người dạy lại một chủ đề cho nhóm, "explain something out loud" → học bằng cách giải thích cho người khác. Nghe nhạc thì không hiệu quả với anh.` },
        { script: [['bf_lily', `My secret is a kitchen timer. I work for twenty-five minutes, and when it rings I stop for five minutes – I make a cup of tea or walk around the garden. After four rounds, I have a longer rest. People always tell me to get up early and study at dawn, but I'm definitely not a morning person, so I do it in the evenings.`]],
          a: 5, ex: `Học 25 phút, nghỉ 5 phút theo đồng hồ → nghỉ ngắn đều đặn. Cô nói rõ không học buổi sáng (bẫy).` },
        { script: [['bm_daniel', `My flatmates think I'm strange, but I can't concentrate when it's completely quiet. I always put on some calm music without words, quite low, and it helps me focus for hours. My friends write their notes with lots of coloured pens, but that's never worked for me – I just use a normal black pen.`]],
          a: 2, ex: `Không tập trung được khi quá yên tĩnh, luôn bật nhạc nhẹ → học tốt hơn khi có nhạc. Bút màu là cách của bạn anh.` }
      ]
    },
    p3: {
      title: 'Listen to two people discussing home schooling. Read the opinions below and decide whose opinion matches the statements: the man, the woman, or both the man and the woman.',
      script: [
        ['bf_alice', `My cousin has just taken her two kids out of school. She's going to teach them at home from now on.`],
        ['bm_george', `Really? That's a big decision. Why did she do that?`],
        ['bf_alice', `Mainly because her son was so unhappy. He's quite bright, and he was bored in class, always waiting for everyone else to catch up. At home he can move on as soon as he's ready.`],
        ['bm_george', `Well, I'll admit that's a real advantage. In a class of thirty, a teacher can't go at the right speed for everyone. But I'd be worried about the social side. Children need to be around other kids every day to learn how to get on with people.`],
        ['bf_alice', `That's what everyone says, but they're not locked in the house! They go to a swimming club and a drama group, and they meet other home-schooled families twice a week. Honestly, I think they've got more friends now than before.`],
        ['bm_george', `Maybe. But who's going to do all the teaching? Most parents work full-time. I can't imagine finding six hours a day for maths and science lessons.`],
        ['bf_alice', `My cousin seems to manage it. Anyway, I think schools have become far too focused on tests. Kids spend half the year preparing for exams instead of actually learning.`],
        ['bm_george', `I don't agree with that at all. Exams give children something to aim for, and employers need some way of comparing people.`]
      ],
      items: [
        { q: 'Home schooling lets children learn at their own speed.', a: 'B', ex: `Người phụ nữ: con trai có thể học tiếp ngay khi sẵn sàng; người đàn ông: "that's a real advantage" → cả hai.` },
        { q: 'Home-schooled children may not have enough contact with other children.', a: 'M', ex: `Người đàn ông lo về mặt xã hội; người phụ nữ phản bác: các bé có nhiều bạn hơn trước.` },
        { q: 'Schools pay too much attention to exams.', a: 'W', ex: `Người phụ nữ: "schools have become far too focused on tests"; người đàn ông "I don't agree".` },
        { q: 'Most parents do not have time to teach their children.', a: 'M', ex: `Người đàn ông: "Most parents work full-time"; người phụ nữ cho rằng em họ vẫn xoay xở được.` }
      ]
    },
    p4: [
      { title: 'Listen to a researcher talking on the radio about working from home and answer the questions.',
        script: [['bf_isabella', `Since the pandemic, millions of people have been working from home for at least part of the week, and our research team has spent the last two years studying how they cope. When we started, we expected loneliness to be the main complaint. In fact, most of the people we interviewed said they kept in touch with colleagues quite easily through video calls and messages. Technical problems, like slow internet, were mentioned too, but people generally saw them as a minor irritation. What really stood out was something else: the working day simply didn't end. Without a journey home, many people kept answering emails at the kitchen table until nine or ten at night, and on average they worked nearly an hour longer each day than they had in the office. So what can be done? The obvious answer is a separate room used only for work, but for most people living in small flats, that just isn't realistic. Instead, we suggest something much simpler: a fixed habit at the end of the day. That might be a short walk around the block, changing your clothes, or switching off the laptop and putting it in a drawer. It sounds small, but it tells your brain that work is over.`]],
        qs: [
          { q: 'According to the research, what was the biggest problem for people working from home?', o: ['technical difficulties', 'feeling lonely', 'working longer hours'], a: 2,
            ex: `"the working day simply didn't end ... worked nearly an hour longer". Cô đơn chỉ là điều nhóm nghiên cứu dự đoán; lỗi kỹ thuật chỉ là "minor irritation".` },
          { q: 'What does the speaker recommend?', o: ['having a separate room for work', 'creating a routine that marks the end of work', 'returning to the office for part of the week'], a: 1,
            ex: `"a fixed habit at the end of the day" (đi bộ, thay đồ, cất laptop). Phòng làm việc riêng "isn't realistic" với đa số; quay lại văn phòng không được đề xuất.` }
        ] },
      { title: 'Listen to a council officer presenting a regional development plan at a public meeting and answer the questions.',
        script: [['bm_lewis', `Good evening, and thank you for coming. I'd like to explain the main points of the Westmoor Development Plan, which the regional council approved last month. Westmoor is a beautiful area, and visitors love our coastline and hills. But we have a serious problem: over the last fifteen years, almost a third of our young people have moved away to the big cities, and many villages now have more retired people than children. The central purpose of this plan is to give young people a reason to stay. Tourism will play a part, of course, but tourist jobs are often seasonal and badly paid, so we can't rely on them alone. Instead, we'll create a technology park near Ashford, offer cheaper rents for new small businesses, and bring fast broadband to every village by 2030. Many of you have asked about transport. There will be no new motorway, but bus services between the villages will double. And how will we pay for all this? I know some of you are worried about higher council tax, but that won't happen. Around two-thirds of the money will come from central government, and the rest from the council's existing budget. We have talked to several private investors, but none of those discussions has led to an agreement yet.`]],
        qs: [
          { q: 'What is the main aim of the plan?', o: ['to attract more tourists to the coast', 'to stop young people leaving the region', 'to improve the road network'], a: 1,
            ex: `"The central purpose of this plan is to give young people a reason to stay". Du lịch chỉ "play a part"; không xây đường cao tốc mới.` },
          { q: 'What does the speaker say about how the plan will be paid for?', o: ['Most of the money will come from the national government.', 'Private investors have agreed to pay half of the cost.', 'Local people will have to pay higher taxes.'], a: 0,
            ex: `"two-thirds of the money will come from central government". Nhà đầu tư tư nhân chưa đồng ý; thuế địa phương "won't happen".` }
        ] }
    ]
  },

  /* ===== WRITING ===== */
  writing: {
    club: 'a music club',
    p1: { intro: 'You want to join a music club. You have 5 messages from a member of the club. Write short answers (1–5 words) to each message.',
          qs: ['What is your name?', 'What kind of music do you like?', 'Can you play a musical instrument?', 'When do you usually listen to music?', 'Who is your favourite singer?'],
          samples: ['My name is Hoa.', 'Pop and jazz.', 'Yes, the piano.', 'On my way to work.', 'Adele, I think.'] },
    p2: { intro: 'You are a new member of the music club. Fill in the form. Write in sentences. Use 20–30 words.',
          q: 'Please tell us why you want to join the music club.',
          sample: `Music helps me relax after a long day. I want to join because I would like to improve my piano skills and play together with other people who love music.`,
          tips: 'Viết 2–3 câu hoàn chỉnh: âm nhạc có ý nghĩa gì với bạn, rồi lý do tham gia (học thêm kỹ năng, chơi nhạc cùng người khác, kết bạn). Đếm chữ để nằm trong khoảng 20–30 từ.' },
    p3: { intro: 'You are a member of the music club. You are talking to three other members in the club chat room. Talk to them using sentences. Use 30–40 words per answer.',
          qs: [
            { who: 'Mia', q: 'Hi and welcome! Tell us about a concert or music event you have been to.' },
            { who: 'Jake', q: 'Do you think all children should learn a musical instrument at school? Why or why not?' },
            { who: 'Chloe', q: 'Some people say music streaming apps are bad for musicians. What do you think?' }
          ],
          samples: [
            `Last year I went to an outdoor concert in Hanoi with my cousins. A famous band played for nearly three hours, and thousands of people were singing along. It was crowded and hot, but the atmosphere was absolutely amazing.`,
            `Yes, I think they should, at least for a year or two. Learning an instrument teaches children patience and concentration. However, it shouldn't be compulsory for older students, because some of them would rather spend time on other subjects.`,
            `I partly agree. Streaming apps pay artists very little for each song, so it's hard for new musicians to earn a living. On the other hand, these apps help them reach listeners all over the world for free.`
          ] },
    p4: { intro: 'You are a member of the music club. You received this email from the club manager.',
          email: `Dear member,\nI am writing to tell you about some changes to the club. Our practice room will be closed for repairs for the next two months. During this time, our weekly jam sessions will move from Wednesday evenings to Sunday mornings at the community centre on the other side of town. In addition, because of rising costs, this year's summer concert will not take place in the park. Instead, we will stream it online.\nWe would be happy to hear your views on these changes.\nBest regards,\nSarah Brown\nClub Manager`,
          informal: { task: 'Write an email to your friend. Write about your feelings and what you think the club should do. Write about 50 words.',
            sample: `Hi Lan,\nHave you read the club's email? I'm so disappointed about the summer concert – playing online just isn't the same! And Sunday mornings are terrible for me because I work then. Maybe the club could find a cheaper place for the concert, like the school hall. What do you think?\nHoa` },
          formal: { task: 'Write an email to the manager of the club. Write about your feelings and what you think the club should do. Write 120–150 words.',
            sample: `Dear Ms Brown,\n\nThank you for your email about the recent changes to the club. I am writing to share my views.\n\nFirstly, I understand that the practice room needs repairs. However, moving the jam sessions to Sunday mornings will be difficult for many members, including me, as I work at weekends. The community centre is also quite far for people without a car. Would it be possible to keep the sessions on weekday evenings, perhaps at a closer location such as the library meeting room?\n\nSecondly, I was very disappointed to hear that the summer concert will only be streamed online. For many of us, performing in front of a live audience is the highlight of the year. Instead of cancelling the event in the park, the club could sell cheap tickets or ask local businesses for sponsorship.\n\nI look forward to hearing from you.\n\nYours sincerely,\nNguyen Thi Hoa` },
          tips: 'Thư cho bạn: mở "Hi ...", giọng thoải mái, dùng từ viết tắt (I\'m, isn\'t), khoảng 50 từ. Thư cho quản lý: mở "Dear Ms Brown", kết "Yours sincerely", không viết tắt, chia đoạn (Firstly, Secondly), thể hiện cảm xúc lịch sự và đưa đề xuất cụ thể (Would it be possible...?, the club could...).' }
  },

  /* ===== SPEAKING ===== */
  speaking: {
    p1: { qs: ['Please tell me about a subject you enjoyed at school.', 'What do you like doing in the evenings?', 'Tell me about a skill you would like to learn.'],
          samples: [
            `My favourite subject at school was geography. I loved learning about different countries, their climates and the way people live there. Our teacher often showed us photos and short videos, which made the lessons really interesting, and I think that's why I enjoy travelling so much today.`,
            `In the evenings I usually have dinner with my family and then spend some time relaxing. I often listen to a podcast while I wash the dishes, and after that I read a few chapters of a book or watch an episode of a series before going to bed.`,
            `I'd really like to learn how to cook properly. At the moment I can only make a few simple dishes, like fried rice and noodles. If I could cook well, I'd eat more healthily and save money, and I could also invite my friends round for dinner.`
          ] },
    p2: { img: { q: 'chef cooking in restaurant kitchen', alt: 'Một đầu bếp đang nấu ăn trong bếp nhà hàng' },
          qs: ['Describe this picture.', 'Would you like to do this job? Why or why not?', 'What do you think makes a job satisfying?'],
          samples: [
            `This picture shows a chef working in a busy restaurant kitchen. He's wearing a white jacket and hat, and he's cooking something in a large pan over a high flame. Behind him there are shelves with pots, plates and ingredients. It looks hot and quite stressful, but he seems very focused.`,
            `I don't think I'd like to be a chef, even though I enjoy eating good food. The hours are very long, and chefs usually work in the evenings and at weekends, when their friends are free. It must also be exhausting to stand in a hot kitchen all day. I'd prefer a job with more regular hours.`,
            `In my opinion, a job is satisfying when you feel that your work makes a difference to other people. A fair salary is important too, of course, but friendly colleagues and chances to learn new skills matter just as much. If you look forward to going to work most mornings, you have a good job.`
          ] },
    p3: { imgs: [
            { q: 'family having picnic in park', alt: 'Một gia đình đang dã ngoại trên bãi cỏ trong công viên' },
            { q: 'young man playing video games at home', alt: 'Một chàng trai ngồi chơi điện tử trong phòng khách ở nhà' }
          ],
          qs: ['Tell me what you see in the two pictures.', 'Which of these ways of spending a weekend would you prefer? Why?', 'Why do you think many young people spend their free time indoors these days?'],
          samples: [
            `In the first picture, a family is having a picnic on the grass in a sunny park. They are sitting on a blanket, sharing food and laughing together. In the second picture, a young man is sitting alone on a sofa at home, holding a controller and playing a video game. The first scene looks active and sociable, while the second looks relaxing but a bit lonely.`,
            `I would definitely prefer the picnic. After a long week at work or university, it's nice to get some fresh air and spend time with the people you love. Playing video games can be fun for an hour or two, but if I stayed inside all weekend, I would feel tired and bored by Sunday evening.`,
            `I think there are several reasons. Firstly, smartphones and games consoles offer endless entertainment, so young people don't feel they need to go out. Secondly, in big cities there are not many safe, green spaces, and going out can be expensive. Finally, many young people now keep in touch with friends online instead of meeting them in person.`
          ] },
    p4: { img: { q: 'graduation ceremony students throwing caps', alt: 'Ba nữ sinh viên mặc áo choàng, đội mũ chụp ảnh trong lễ tốt nghiệp' },
          qs: ['Tell me about a time when you achieved something you were proud of.', 'How did you feel?', 'Why do you think some people work harder when they have a clear goal?'],
          sample: `One achievement I'm really proud of is getting my university degree two years ago. My course was in business, and the final year was extremely demanding, because I had to write a long research project while also working part-time in a café to pay my fees. There were many nights when I studied until two in the morning, and at one point I seriously thought about giving up. However, my parents and my best friend kept encouraging me, and I made a strict timetable so that I could balance work and study. On graduation day, when I walked across the stage to receive my certificate, I felt incredibly proud and relieved. I could see my parents in the audience, and my mother was crying with happiness, which made the moment even more emotional. I also felt grateful to everyone who had supported me. I think people work harder when they have a clear goal because it gives them a reason to keep going when things get difficult. If you know exactly what you want, it's easier to plan your time and to measure your progress. A goal also makes small sacrifices, like missing a party or getting up early, feel worthwhile, because you can see that each step brings you closer to success.` }
  }
});
