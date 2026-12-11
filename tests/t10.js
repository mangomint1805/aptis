APTIS.add({
  id: 't10',
  title: 'Practice Test 10',
  theme: 'Gia đình, ăn uống, kỷ niệm tuổi thơ, đi làm, nhà hàng mới',

  /* ===== CORE: GRAMMAR ===== */
  grammar: [
    // A1
    { q: `My parents ___ in a small village near the sea.`, o: [`live`, `lives`, `living`], a: 0,
      ex: `Chủ ngữ "my parents" số nhiều, nói sự thật hiện tại → hiện tại đơn "live" (không thêm -s).` },
    { q: `A: ___ is your birthday?  B: It's in June.`, o: [`Who`, `What`, `When`], a: 2,
      ex: `Câu trả lời là thời gian (in June) → hỏi bằng "When".` },
    { q: `My uncle works as ___ engineer in a big factory.`, o: [`a`, `an`, `some`], a: 1,
      ex: `"engineer" bắt đầu bằng nguyên âm /e/ → dùng "an". "some" không đi với danh từ đếm được số ít.` },
    { q: `My sister can ___ very well. Her pizza is amazing!`, o: [`cooks`, `cook`, `cooking`], a: 1,
      ex: `Sau động từ khuyết thiếu "can" dùng động từ nguyên mẫu không "to" → cook.` },
    { q: `I ___ like spicy food, so I never eat chilli.`, o: [`don't`, `doesn't`, `not`], a: 0,
      ex: `Phủ định hiện tại đơn với chủ ngữ I → don't. "doesn't" dùng cho he/she/it.` },
    // A2
    { q: `When I was a child, I ___ to the beach with my grandparents every summer.`, o: [`go`, `went`, `have gone`], a: 1,
      ex: `"When I was a child" là thời gian đã qua → quá khứ đơn "went".` },
    { q: `This is the ___ restaurant in our town – it's always full.`, o: [`popular`, `more popular`, `most popular`], a: 2,
      ex: `"the ... in our town" → so sánh nhất; tính từ dài → the most popular.` },
    { q: `We ___ dinner with my aunt tomorrow evening. We booked a table last week.`, o: [`are having`, `had`, `have had`], a: 0,
      ex: `Kế hoạch đã sắp xếp cho tương lai (tomorrow, đã đặt bàn) → hiện tại tiếp diễn "are having".` },
    { q: `I've never ___ Korean food before. Is it very spicy?`, o: [`ate`, `eat`, `eaten`], a: 2,
      ex: `Hiện tại hoàn thành: have + V3. Quá khứ phân từ của "eat" là "eaten".` },
    { q: `You ___ touch the oven – it's still very hot!`, o: [`mustn't`, `don't have to`, `needn't`], a: 0,
      ex: `Cảnh báo, cấm làm vì nguy hiểm → mustn't. "don't have to / needn't" chỉ là không cần.` },
    // B1
    { q: `My dad ___ to play football every Sunday, but now he prefers golf.`, o: [`was used`, `used`, `uses`], a: 1,
      ex: `Thói quen trong quá khứ nay không còn → used to + V. "was used to" nghĩa là "đã quen với", phải đi với V-ing.` },
    { q: `The soup was ___ hot that I couldn't eat it.`, o: [`such`, `too`, `so`], a: 2,
      ex: `Cấu trúc so + tính từ + that ... (quá ... đến nỗi). "such" đi với danh từ; "too" không đi với "that".` },
    { q: `The waiter asked us if we ___ ready to order.`, o: [`were`, `are`, `have been`], a: 0,
      ex: `Câu tường thuật, động từ "asked" ở quá khứ → lùi thì: are → were.` },
    { q: `I'm really looking forward to ___ my cousins at the wedding.`, o: [`see`, `seeing`, `have seen`], a: 1,
      ex: `look forward to + V-ing ("to" ở đây là giới từ) → seeing.` },
    { q: `The island can only ___ by boat or by small plane.`, o: [`reach`, `reached`, `be reached`], a: 2,
      ex: `Hòn đảo "được đến" bằng thuyền → bị động sau "can": can be + V3 → be reached.` },
    // B2
    { q: `By the end of this year, my parents ___ married for thirty years.`, o: [`will have been`, `will be`, `have been`], a: 0,
      ex: `"By the end of this year" + khoảng thời gian (for thirty years) → tương lai hoàn thành "will have been".` },
    { q: `I'd rather you ___ your phone at the dinner table.`, o: [`don't use`, `didn't use`, `not use`], a: 1,
      ex: `would rather + người khác + quá khứ đơn (dù nói về hiện tại) → didn't use.` },
    { q: `If I hadn't missed the bus this morning, I ___ at the office now.`, o: [`would have been`, `will be`, `would be`], a: 2,
      ex: `Điều kiện hỗn hợp: quá khứ (hadn't missed) ảnh hưởng hiện tại (now) → would be.` },
    { q: `The kitchen ___ have forgotten our order – we've been waiting for an hour.`, o: [`must`, `can't`, `should`], a: 0,
      ex: `Suy đoán gần như chắc chắn về quá khứ (đợi cả tiếng) → must have + V3. "can't have" là chắc chắn KHÔNG.` },
    { q: `After three attempts, my brother finally managed ___ his driving test.`, o: [`passing`, `to pass`, `pass`], a: 1,
      ex: `manage + to V (xoay xở làm được) → to pass.` },
    // C1
    { q: `Only after the meal was over ___ that he had left his wallet at home.`, o: [`he realised`, `he did realise`, `did he realise`], a: 2,
      ex: `"Only after ..." đứng đầu câu → đảo trợ động từ lên trước chủ ngữ: did he realise.` },
    { q: `___ it not been for my grandmother, I would never have learnt to cook.`, o: [`Had`, `Has`, `If`], a: 0,
      ex: `Đảo ngữ điều kiện loại 3: Had it not been for = If it had not been for (nếu không nhờ có).` },
    { q: `Little ___ that the tiny café would one day become a famous restaurant.`, o: [`they knew`, `did they know`, `knew they`], a: 1,
      ex: `"Little" (hầu như không) đứng đầu câu → đảo ngữ với trợ động từ: did they know.` },
    { q: `Under no circumstances ___ the kitchen without washing your hands.`, o: [`you should enter`, `should you enter`, `you enter`], a: 1,
      ex: `"Under no circumstances" (tuyệt đối không) đứng đầu câu → đảo ngữ: should you enter.` },
    { q: `He talks as though he ___ the owner of the restaurant, but he only works there part-time.`, o: [`is`, `will be`, `were`], a: 2,
      ex: `as though + điều không có thật ở hiện tại → dùng quá khứ giả định "were".` }
  ],

  /* ===== CORE: VOCABULARY ===== */
  vocab: [
    { type: 'synonym',
      instr: 'Select a word from the list that has the most similar meaning to the word on the left.',
      prompts: [`delicious`, `enormous`, `journey`, `quiet`, `remember`],
      options: [`silent`, `trip`, `bitter`, `huge`, `forget`, `tasty`, `meal`, `recall`, `noisy`, `tiny`],
      a: [5, 3, 1, 0, 7],
      ex: [`delicious = tasty (ngon); "bitter" là đắng`, `enormous = huge (khổng lồ); "tiny" là trái nghĩa`, `journey = trip (chuyến đi)`, `quiet = silent (yên lặng); "noisy" là trái nghĩa`, `remember = recall (nhớ lại); "forget" là trái nghĩa`] },
    { type: 'sentence',
      instr: 'Finish each sentence using a word from the drop-down list.',
      prompts: [
        `Can you ___ the table? Dinner is almost ready.`,
        `My grandfather ___ me how to fish when I was six.`,
        `Please ___ the carrots into small pieces.`,
        `We always ___ my grandmother's birthday with a big family lunch.`,
        `I'm so full – I can't ___ another bite!`
      ],
      options: [`cut`, `learnt`, `celebrate`, `eat`, `cook`, `set`, `taught`, `put`, `drink`, `visit`],
      a: [5, 6, 0, 2, 3],
      ex: [`set the table: dọn bàn (bày bát đĩa) để ăn`, `teach somebody how to ...: dạy ai làm gì → taught; "learnt" không có tân ngữ chỉ người như vậy`, `cut ... into pieces: cắt thành miếng`, `celebrate a birthday: tổ chức mừng sinh nhật`, `eat another bite: ăn thêm miếng nữa`] },
    { type: 'definition',
      instr: 'Select a word from the list that matches the definition.',
      prompts: [
        `a person whose job is to bring food and drinks to customers in a restaurant`,
        `a list of the dishes that you can order in a restaurant`,
        `the child of your aunt or uncle`,
        `a piece of land with water all around it`,
        `sweet food that you eat at the end of a meal`
      ],
      options: [`island`, `chef`, `menu`, `coast`, `dessert`, `cousin`, `waiter`, `bill`, `nephew`, `starter`],
      a: [6, 2, 5, 0, 4],
      ex: [`waiter: bồi bàn; "chef" là đầu bếp nấu ăn`, `menu: thực đơn; "bill" là hoá đơn`, `cousin: anh chị em họ; "nephew" là cháu trai (con của anh chị em)`, `island: hòn đảo; "coast" là bờ biển`, `dessert: món tráng miệng ăn cuối bữa; "starter" là món khai vị`] },
    { type: 'sentence',
      instr: 'Complete each sentence using a word from the drop-down list.',
      prompts: [
        `The restaurant was so ___ that we had to wait an hour for a table.`,
        `Visiting my old primary school brought back ___ memories of my childhood.`,
        `The islanders are very ___ – they grow their own vegetables and repair their own boats.`,
        `The new museum has ___ thousands of visitors since it opened in May.`,
        `Because of the storm, the ferry service was ___ for two days.`
      ],
      options: [`suspended`, `vivid`, `deserted`, `attracted`, `crowded`, `self-sufficient`, `ignored`, `rejected`, `ashamed`, `dependent`],
      a: [4, 1, 5, 3, 0],
      ex: [`crowded: đông đúc → phải chờ bàn; "deserted" (vắng tanh) là trái nghĩa`, `vivid memories: ký ức sống động, rõ nét`, `self-sufficient: tự cung tự cấp; "dependent" (phụ thuộc) là trái nghĩa`, `attract visitors: thu hút khách`, `suspended: tạm ngừng (dịch vụ phà ngừng chạy 2 ngày)`] },
    { type: 'collocation',
      instr: 'Select a word from the list that is most often used with the word on the left.',
      prompts: [`do`, `catch`, `keep`, `have`, `set`],
      options: [`photo`, `housework`, `decision`, `cold`, `breakfast`, `noise`, `alarm`, `mistake`, `promise`, `speech`],
      a: [1, 3, 8, 4, 6],
      ex: [`do (the) housework: làm việc nhà`, `catch a cold: bị cảm lạnh`, `keep a promise: giữ lời hứa`, `have breakfast: ăn sáng`, `set an alarm: đặt báo thức`] }
  ],

  /* ===== READING ===== */
  reading: {
    p1: {
      title: 'Read the message from Sophie to her brother. Choose one word from the list for each gap.',
      text: `Hi Ben,\nIt's Mum's birthday on Sunday, so we're having a family [1] at Grandma's house. Everyone is coming, even Uncle Tom from Scotland. Grandma is going to [2] her famous chicken soup. Can you bring some [3]? Mum loves roses. Lunch starts at one o'clock, but please come a bit [4] to help me put the chairs out. Grandma's kitchen is very small, so we're going to eat outside in the [5].\nLove,\nSophie`,
      gaps: [
        { o: [`lunch`, `holiday`, `lesson`], a: 0, ex: `Phía sau có "Lunch starts at one o'clock" → bữa trưa gia đình (family lunch).` },
        { o: [`eat`, `make`, `buy`], a: 1, ex: `"her famous chicken soup" → món súp nổi tiếng do bà nấu → make.` },
        { o: [`cake`, `books`, `flowers`], a: 2, ex: `"Mum loves roses" (hoa hồng) → flowers.` },
        { o: [`late`, `early`, `slowly`], a: 1, ex: `Đến để giúp xếp ghế trước khi ăn → đến sớm (early).` },
        { o: [`bedroom`, `bathroom`, `garden`], a: 2, ex: `"eat outside" → ăn ngoài vườn (garden).` }
      ]
    },
    p2: [
      { title: 'The order of the sentences in the story has been mixed up. Put them in the right order.',
        topic: `A family sports day`,
        first: `Every June, our town holds a family sports day in the park by the river.`,
        sents: [
          `This year, my parents, my little sister and I decided to enter as a team.`,
          `Our first event was the egg-and-spoon race, which my sister had been practising for weeks.`,
          `Unfortunately, she dropped her egg just before the finish line and burst into tears.`,
          `To cheer her up, Dad promised that we would win the next event, the three-legged race.`,
          `He was wrong, of course, but we laughed so much that none of us cared about winning any more.`
        ],
        ex: `"This year" nối với "Every June" → cả nhà đăng ký thành một đội → "Our first event" (môn đầu tiên) là đua trứng → "she" = em gái làm rơi trứng → "To cheer her up" (dỗ em) bố hứa thắng môn sau → "He was wrong" = bố đoán sai.` },
      { title: 'The order of the sentences in the story has been mixed up. Put them in the right order.',
        topic: `A dinner at a restaurant`,
        first: `Last Friday, Lan took her parents to a new Italian restaurant to celebrate their wedding anniversary.`,
        sents: [
          `When they arrived, a waiter showed them to a table by the window and gave them the menus.`,
          `They took a long time to choose, because everything on them looked delicious.`,
          `In the end, they all ordered the same dish: the chef's special seafood pasta.`,
          `It was so good that her father asked the waiter if he could thank the chef in person.`,
          `A few minutes later, the chef came out of the kitchen, smiling, and gave them free desserts.`
        ],
        ex: `Đến nhà hàng → bồi bàn đưa "the menus" → "them" = thực đơn, chọn lâu → "In the end" gọi cùng một món → "It" = món mì, ngon nên bố muốn cảm ơn đầu bếp → "A few minutes later" đầu bếp ra tặng tráng miệng.` }
    ],
    p3: {
      title: 'Four people respond in the comments section of an online magazine article about childhood memories. Read the texts and then answer the questions below.',
      people: [
        { name: 'Olivia', text: `My clearest memories are of summer holidays at my grandparents' farm. I remember feeding the chickens, swimming in the river and staying up late to look at the stars. Recently, though, I found some old family photos and realised that it rained on almost every one of those holidays! Somehow my mind has only kept the sunny moments. I don't think that's a bad thing. I'd much rather remember the happy parts than the long, boring afternoons we spent indoors playing cards.` },
        { name: 'Ravi', text: `I grew up in a busy city, and to be honest, I don't remember much before the age of about eight. My older sister often tells me stories about things we did together, but I can't always tell whether I really remember them or whether I've just heard them so many times. What I do remember clearly is my mother's cooking, especially the spicy soup she made every Sunday. Even now, just the smell of that soup takes me straight back to our tiny kitchen.` },
        { name: 'Margaret', text: `As a retired primary school teacher, I've always been interested in what children remember. In my experience, it's rarely the expensive presents or the big trips. Former pupils who come to visit me talk about small things: the day we planted sunflowers, or the morning a dog ran into the classroom. Parents today spend a fortune trying to create perfect experiences for their children, but I believe they're wasting their money. Simple, everyday moments are what really stay with us.` },
        { name: 'Tom', text: `My childhood wasn't always easy. My parents divorced when I was ten, and we moved house three times in two years. For a long time, I avoided thinking about that period at all. Now that I have children of my own, I've started writing down my memories, both good and bad, so that I can understand my past better. It has been surprisingly helpful, and I'd recommend it to anyone, although I should warn you that it isn't always comfortable.` }
      ],
      items: [
        { q: 'Who realised that they had forgotten the less pleasant parts of an experience?', a: 0, ex: `Olivia: xem ảnh mới biết trời mưa gần như suốt, "my mind has only kept the sunny moments".` },
        { q: 'Who finds it hard to separate real memories from stories they have been told?', a: 1, ex: `Ravi: "I can't always tell whether I really remember them or whether I've just heard them".` },
        { q: 'Who thinks some parents spend money on the wrong things?', a: 2, ex: `Margaret: "Parents today spend a fortune ... they're wasting their money".` },
        { q: 'Who has found a way to deal with a difficult time in their past?', a: 3, ex: `Tom: viết lại ký ức để hiểu quá khứ (bố mẹ ly hôn, chuyển nhà) → "surprisingly helpful".` },
        { q: 'Who says that a smell brings back memories?', a: 1, ex: `Ravi: "just the smell of that soup takes me straight back".` },
        { q: 'Who bases their opinion on what other people have told them?', a: 2, ex: `Margaret dựa vào lời học trò cũ khi đến thăm kể lại. (Ravi nghe chị kể nhưng không rút ra ý kiến chung từ đó.)` },
        { q: 'Who suggests that other people should try something they do?', a: 3, ex: `Tom: "I'd recommend it to anyone".` }
      ]
    },
    p4: {
      title: 'Read the passage quickly. Choose a heading for each numbered paragraph from the drop-down box. There is one more heading than you need.',
      topic: 'Living on a small island',
      paras: [
        `When people first arrive on Kerra, a small island off the west coast with fewer than three hundred inhabitants, the first thing they notice is the silence. There are no traffic lights, no queues and only one road, which goes round the island in less than an hour. Nobody seems to be in a hurry. Shopkeepers stop to chat, drivers wave at every car they pass, and a trip to the post office can easily take all morning. For many newcomers, it takes weeks to stop checking the time.`,
        `This peaceful image, however, depends heavily on the sea. Everything that the island cannot produce itself, from post to petrol, arrives on the ferry, which sails three times a week in summer and only twice in winter. When storms blow in from the Atlantic, the boat simply does not run. Islanders have learnt to keep extra food and medicine in their cupboards, because a week of bad weather can leave them without deliveries, and hospital appointments on the mainland are often missed.`,
        `In such a small place, privacy is almost impossible. If you buy a new coat, have a visitor or come home late, the whole island knows about it by lunchtime. Some residents find this comforting: when someone is ill, neighbours appear with soup without being asked, and nobody ever locks their front door. Others, especially younger people, find it hard to live where every small mistake is remembered and discussed for years.`,
        `Earning a living on Kerra also requires flexibility. There are very few full-time positions, so most adults combine several different roles. The woman who runs the shop may also drive the island's only taxi and clean the holiday cottages, while the local fisherman repairs boats in winter and works as a tour guide in summer. As one resident put it, the island does not need specialists; it needs people who are willing to do a bit of everything.`,
        `Family life brings its own challenges. The island has a primary school with just eleven pupils, taught together in one classroom by a single teacher. Once children reach the age of twelve, however, they have to cross to the mainland for secondary school, where they live in a boarding house from Monday to Friday. Parents describe the first Monday morning ferry as one of the hardest days of their lives, and many teenagers never return to live on the island once they finish their education.`,
        `Shopping, too, is very different from life in a town. The island's single shop sells a bit of everything, but the range is small and prices are much higher than on the mainland because of transport costs. If the shop runs out of milk, islanders simply do without until the next ferry. As a result, many households grow their own vegetables, keep hens for eggs and share whatever extra food they have with their neighbours.`,
        `For decades, the population of Kerra fell steadily as young people left for jobs in the cities. Recently, though, there are signs of change. Fast internet arrived on the island three years ago, and since then several families have moved over from the mainland, bringing jobs they can do from home. The school has gained four new pupils, and a café has opened by the harbour. Summer tourists still come and go, but it is these permanent new residents who give islanders hope for the future.`
      ],
      headings: [
        `Doing more than one job`,
        `New arrivals bring hope`,
        `A slower pace of life`,
        `Growing up and moving away`,
        `A magnet for summer tourists`,
        `When the weather decides`,
        `Limited choice in the shop`,
        `Everybody knows your business`
      ],
      a: [2, 5, 7, 0, 3, 6, 1],
      ex: [
        `Đoạn 1: yên tĩnh, không ai vội, mất hàng tuần mới thôi xem giờ → nhịp sống chậm.`,
        `Đoạn 2: mọi thứ đến bằng phà, bão là phà không chạy → thời tiết quyết định.`,
        `Đoạn 3: không có riêng tư, cả đảo biết hết chuyện của bạn → "Everybody knows your business".`,
        `Đoạn 4: ít việc toàn thời gian, mỗi người làm nhiều vai trò → làm nhiều hơn một việc.`,
        `Đoạn 5: trẻ 12 tuổi phải sang đất liền học, nhiều em không quay về → lớn lên và rời đi.`,
        `Đoạn 6: một cửa hàng duy nhất, ít hàng, giá cao → ít lựa chọn.`,
        `Đoạn 7: các gia đình mới chuyển đến mang lại hy vọng. Có nhắc khách du lịch mùa hè nhưng chỉ là phụ ("come and go") → tiêu đề "A magnet for summer tourists" là bẫy, thừa.`
      ]
    }
  },

  /* ===== LISTENING ===== */
  listening: {
    p1: [
      { q: 'What does the man want to drink?', o: ['tea', 'coffee', 'orange juice'], a: 0,
        script: [
          ['bf_alice', `Hi there. What can I get you?`],
          ['bm_george', `A coffee, please. Oh, wait – actually, I've already had two coffees this morning. I'll have a tea instead. And an orange juice for my son, please.`],
          ['bf_alice', `No problem. That's one tea and one orange juice.`]
        ],
        ex: `Anh đổi từ coffee sang "a tea instead". Orange juice là cho con trai.` },
      { q: 'What time will the family dinner start?', o: ['6.00', '6.30', '7.00'], a: 2,
        script: [['bf_emma', `Hi Jack, it's Mum. Just a quick message about dinner on Saturday. I told you half past six before, but Dad doesn't finish work until six, so we've changed it to seven o'clock. Please don't be late, because Grandma is coming too. See you then.`]],
        ex: `Giờ cũ là 6.30, đổi thành "seven o'clock". 6.00 là giờ bố tan làm.` },
      { q: `Where are the man’s keys?`, o: ['in his coat', 'on the table', 'in the car'], a: 1,
        script: [
          ['bm_lewis', `I can't find my keys anywhere. I've looked in my coat pocket twice.`],
          ['bf_lily', `Did you leave them in the car again?`],
          ['bm_lewis', `No, I locked the car, so I had them then. Oh, look – here they are, on the kitchen table, under the newspaper.`]
        ],
        ex: `"here they are, on the kitchen table". Túi áo đã tìm, xe đã khoá → không phải.` },
      { q: 'What will the woman cook tonight?', o: ['fish', 'pasta', 'chicken'], a: 2,
        script: [
          ['bm_daniel', `What are we having for dinner tonight? Pasta again?`],
          ['bf_isabella', `No, we had pasta yesterday. I wanted to cook fish, but the shop had sold out. So I bought a chicken – I'll roast it with some potatoes.`],
          ['bm_daniel', `Lovely.`]
        ],
        ex: `Cá đã hết hàng, mì ăn hôm qua → "I bought a chicken" để nướng.` },
      { q: `How old is the woman’s grandmother?`, o: ['85', '90', '95'], a: 0,
        script: [['bf_lily', `This weekend we're having a party for my grandmother. She's eighty-five today, and she's still very active. Her brother, my great-uncle Fred, is ninety, and he's coming all the way from Wales. He always jokes that he wants to live until he's ninety-five, just to beat everyone else in the family!`]],
        ex: `Bà "eighty-five today". 90 là tuổi của ông Fred; 95 là câu đùa của ông.` },
      { q: 'Which day is the restaurant closed?', o: ['Monday', 'Tuesday', 'Sunday'], a: 1,
        script: [['bm_george', `Thank you for calling The Olive Tree. We are open for lunch and dinner from Wednesday to Monday. Please note that we are closed all day on Tuesdays. On Sundays we serve lunch only, and our popular Monday quiz night starts at eight. To book a table, please leave your name and number after the tone.`]],
        ex: `"closed all day on Tuesdays". Chủ nhật chỉ phục vụ bữa trưa; thứ Hai có quiz.` },
      { q: 'How much did the woman pay for the meal?', o: ['£24', '£30', '£36'], a: 2,
        script: [
          ['bm_fable', `So how much was dinner at that new place?`],
          ['bf_emma', `Well, the food came to thirty pounds and the drinks were six, so thirty-six in total. That's more than the twenty-four pounds we paid at the Thai place last month, but it was definitely worth it.`]
        ],
        ex: `Đồ ăn 30 + đồ uống 6 = 36 bảng. 24 bảng là bữa ăn tháng trước.` },
      { q: 'What is the woman going to do this weekend?', o: ['go camping', 'visit her parents', 'stay at home'], a: 0,
        script: [
          ['bm_lewis', `Any plans for the weekend? Are you visiting your parents?`],
          ['bf_alice', `Not this time – they're on holiday in Spain. I'd love to just stay at home and relax, but some friends invited me to go camping in the hills, and I've already said yes.`]
        ],
        ex: `Bố mẹ đi nghỉ ở Tây Ban Nha; muốn ở nhà nhưng "I've already said yes" đi cắm trại.` },
      { q: 'Why is the man calling?', o: ['to cancel a lunch', 'to change the place of a lunch', 'to invite a friend to lunch'], a: 1,
        script: [['bm_daniel', `Hi Kate, it's Paul. About our lunch on Thursday – don't worry, it's still on, same time, half past twelve. But the café on Bridge Street is closed for repairs this week, so let's meet at the Italian place next to the library instead. I've already booked a table. See you Thursday!`]],
        ex: `Bữa trưa vẫn diễn ra ("still on") nhưng đổi địa điểm sang quán Ý → đổi nơi ăn.` },
      { q: 'Where does the man suggest meeting?', o: ['outside the cinema', 'at the bus stop', 'in the café'], a: 2,
        script: [
          ['bf_isabella', `Shall we meet outside the cinema before the film?`],
          ['bm_george', `It's going to be really cold tonight. And the bus stop is always too crowded. Why don't we meet in the café opposite the cinema at quarter to eight? Then we can have a hot drink first.`],
          ['bf_isabella', `Good idea.`]
        ],
        ex: `Anh gợi ý "meet in the café opposite the cinema". Ngoài rạp là ý của cô; bến xe buýt quá đông.` },
      { q: `What does the woman think of the new café?`, o: ['It is too expensive.', 'The service is too slow.', 'It is too noisy.'], a: 0,
        script: [
          ['bm_fable', `Have you tried the new café on the corner yet?`],
          ['bf_lily', `Yes, I went on Monday. The staff were really quick, and it's lovely and quiet inside, so it's a good place to work. But nine pounds for a sandwich? I won't be going there very often.`]
        ],
        ex: `Phục vụ nhanh, yên tĩnh; chê 9 bảng một chiếc bánh mì → quá đắt.` },
      { q: 'What is the main purpose of the announcement?', o: ['to advertise a special offer', 'to find the parents of a child', 'to say the shop is closing early'], a: 1,
        script: [['bf_emma', `Attention, please. We have a little boy called Sam, aged about four, wearing a red jumper, at the customer service desk by the main doors. He's looking for his mum and dad. If you are Sam's parents, please come to the desk now. Thank you. And just a reminder that the store closes at eight o'clock tonight, as usual.`]],
        ex: `Thông báo chính là tìm bố mẹ cho bé Sam. Cửa hàng đóng lúc 8 giờ "as usual" (không đóng sớm); không có khuyến mãi.` },
      { q: 'How does the man feel about moving back to his hometown?', o: ['nervous', 'excited', 'relieved'], a: 2,
        script: [
          ['bf_alice', `So you're moving home after ten years in London! Are you nervous?`],
          ['bm_lewis', `No, not really. And I wouldn't say I'm excited either – it's a very quiet town. Mostly, I just feel that a weight has been lifted. The rent in London was killing me, and now I'll be near my parents, who need more help.`]
        ],
        ex: `"a weight has been lifted" = nhẹ nhõm (relieved). Anh nói rõ không lo lắng và cũng không hào hứng.` }
    ],
    p2: {
      title: 'Four people are talking about how they travel to work or school. Complete the sentences, then choose the answer from the list. Use each answer once only. There are more answers than you need.',
      options: [
        'changed the way they travel for health reasons.',
        'uses the journey time to do some work.',
        'shares the journey with a family member.',
        'says their way of travelling saves them money.',
        'is often late because of the traffic.',
        'enjoys the journey because of the views.'
      ],
      speakers: [
        { script: [['bf_isabella', `Every morning I walk my son to his primary school, which takes about fifteen minutes. We chat about his day and play silly word games on the way, and honestly, it's my favourite part of the day. After I drop him off at the gate, I catch the bus into town. The bus is cheap enough, but it's often slow, so I've learnt to leave home early.`]],
          a: 2, ex: `Đi bộ cùng con trai đến trường mỗi sáng → đi chung với người nhà. Xe buýt rẻ nhưng không phải ý chính.` },
        { script: [['bm_daniel', `I'm a teacher, and I take the train to work – it's about fifty minutes each way. The scenery isn't exactly exciting, just factories and car parks, so I don't look out of the window much. Instead, I get out my laptop and mark homework or plan my lessons. By the time I arrive, half my preparation is done, so I can relax a bit more in the evenings.`]],
          a: 1, ex: `Chấm bài, soạn giáo án trên tàu → dùng thời gian đi đường để làm việc. Phong cảnh "isn't exactly exciting" (bẫy).` },
        { script: [['bf_lily', `Until last year, I drove to the office every day. Then my doctor told me my blood pressure was too high and that I needed more exercise, so I bought a bike. People assume I cycle to save money, but actually the bike and all the equipment cost me a fortune! Still, I feel much fitter now, and I'm sleeping better too.`]],
          a: 0, ex: `Bác sĩ khuyên tập thể dục nên chuyển sang đạp xe → vì sức khoẻ. Không tiết kiệm tiền ("cost me a fortune").` },
        { script: [['bm_lewis', `I live on the other side of the bay from my college, so I take the ferry. It isn't always reliable – in bad weather it's sometimes cancelled, and then I have to take a long bus ride round. But on a clear morning, with the sun coming up over the hills and the birds following the boat, there's nothing better. I wouldn't swap it for anything.`]],
          a: 5, ex: `Thích chuyến phà vì mặt trời mọc trên đồi → vì cảnh đẹp. Phà đôi khi bị huỷ do thời tiết, không phải kẹt xe.` }
      ]
    },
    p3: {
      title: 'Listen to two people discussing a new museum in town. Read the opinions below and decide whose opinion matches the statements: the man, the woman, or both the man and the woman.',
      script: [
        ['bf_emma', `Have you been to the new museum yet? I went on Saturday with my nephews.`],
        ['bm_george', `I've only seen it from the outside. To be honest, I think the building is a bit of an eyesore – all that glass and metal right next to the old church.`],
        ['bf_emma', `Really? I quite like it. It's certainly different. Anyway, inside it's fantastic for kids. There are interactive screens everywhere, and you can even dress up as a Roman soldier. My nephews didn't want to leave.`],
        ['bm_george', `That's good to hear, but I'm not sure it's worth twelve pounds a ticket. For a family of four, that's nearly fifty pounds just to get in.`],
        ['bf_emma', `I thought that too at first, but your ticket lets you go back as many times as you like for a year. If you live here, that's actually good value.`],
        ['bm_george', `Hmm, I didn't know that. What's in it, apart from the Romans?`],
        ['bf_emma', `There's a big section on space and a dinosaur room. But I was a bit disappointed that there's almost nothing about the history of the town itself – the old wool mills, the river trade, that kind of thing.`],
        ['bm_george', `That's exactly what I'd want to see! My grandfather worked in one of those mills. It seems strange to build a museum here and then ignore our own story.`],
        ['bf_emma', `I agree. Maybe they'll add something later. They've said they want to change the exhibitions regularly.`],
        ['bm_george', `Well, I suppose I should go and see it before I complain any more.`]
      ],
      items: [
        { q: 'The design of the building does not suit the area.', a: 'M', ex: `Người đàn ông: "the building is a bit of an eyesore" cạnh nhà thờ cổ; người phụ nữ "quite like it".` },
        { q: 'The museum is good for children.', a: 'W', ex: `Người phụ nữ kể các cháu không muốn về. Người đàn ông chưa vào, chỉ nói "good to hear" → chỉ là ý của chị.` },
        { q: 'The ticket price is reasonable for local people.', a: 'W', ex: `Chị: vé dùng được cả năm, "good value" cho người sống ở đây. Anh cho là đắt và chỉ nói "I didn't know that".` },
        { q: 'The museum should include more about local history.', a: 'B', ex: `Chị thất vọng vì thiếu lịch sử thị trấn; anh đồng tình: "That's exactly what I'd want to see!", chị nói tiếp "I agree".` }
      ]
    },
    p4: [
      { title: 'Listen to a writer talking on the radio about her new city guide and answer the questions.',
        script: [['bf_isabella', `My new guide to the city came out last month, and people keep asking me why the world needs another one. It's a fair question – there are dozens of guidebooks, and of course everything is online now. What makes this one different is how it's organised. Most guides are arranged around the famous attractions: the cathedral, the castle, the art gallery. Mine is arranged by neighbourhood. Each chapter takes one area and walks you through it street by street, with the bakeries, markets and small parks that the people who live there actually use. I do include the big sights, naturally, but only briefly. Frankly, you can find everything about the castle on its own website. What you can't easily find is the little family restaurant at the end of a side street that has been serving the same fish soup for forty years. To research the book, I spent two years living in a different neighbourhood every three months. That was exhausting, and my family weren't always delighted, but it was the only way to get to know each area properly. You can't write about a place honestly after spending a weekend there.`]],
        qs: [
          { q: 'What is special about the new city guide?', o: ['It is available only online.', 'It is organised by area rather than by attraction.', 'It focuses mainly on famous sights.'], a: 1,
            ex: `"Mine is arranged by neighbourhood" thay vì theo điểm tham quan nổi tiếng. Các địa danh lớn chỉ được nói "briefly"; sách không phải chỉ có online.` },
          { q: 'Why did the writer live in different neighbourhoods?', o: ['She wanted to understand each area in depth.', 'Her family wanted to try different places.', 'She could not afford to stay in one place.'], a: 0,
            ex: `"the only way to get to know each area properly". Gia đình "weren't always delighted" → không phải ý của gia đình.` }
        ] },
      { title: 'Listen to a woman talking about opening a new restaurant and answer the questions.',
        script: [['bf_alice', `Six months ago, my husband and I opened our first restaurant, a small Vietnamese place on the edge of the city centre. Friends told us we were mad not to choose the main square, where all the tourists go. It's true that the rent there is enormous, but that wasn't really what decided it. We chose this street because it's surrounded by offices and flats, so we have customers at lunchtime and in the evening all year round, not just in the summer season. People expect the hardest part to be the cooking, but my husband has been a chef for fifteen years, so the kitchen has been the easy bit. Finding good staff, on the other hand, has been a constant struggle. We've had three different waiters since we opened, and each time someone leaves, we lose regular customers who liked them. If I could give one piece of advice to anyone starting out, it would be to pay your staff a little more than you think you can afford. It costs much less than training new people every few months. Next year we hope to open on Sundays as well, but only when we have a team we can rely on.`]],
        qs: [
          { q: 'Why did the couple choose the location of the restaurant?', o: ['The rent was much lower than in the main square.', 'It attracts tourists in the summer.', 'Local people can eat there throughout the year.'], a: 2,
            ex: `"surrounded by offices and flats ... all year round". Tiền thuê "wasn't really what decided it"; du khách là ở quảng trường chính.` },
          { q: 'What does the speaker say has been the biggest difficulty?', o: ['keeping good staff', 'preparing the food', 'opening on Sundays'], a: 0,
            ex: `"Finding good staff ... has been a constant struggle", đã thay ba bồi bàn. Nấu ăn là phần dễ; mở Chủ nhật chỉ là dự định.` }
        ] }
    ]
  },

  /* ===== WRITING ===== */
  writing: {
    club: 'a nature club',
    p1: { intro: 'You want to join a nature club. You have 5 messages from a member of the club. Write short answers (1–5 words) to each message.',
          qs: ['What is your name?', 'Where do you live?', 'What is your favourite animal?', 'How often do you go outdoors?', 'What do you take with you on a walk?'],
          samples: ['My name is Minh.', 'In Da Nang, near the beach.', 'Elephants, definitely.', 'Every weekend.', 'Water, snacks and a camera.'] },
    p2: { intro: 'You are a new member of the nature club. Fill in the form. Write in sentences. Use 20–30 words.',
          q: 'Please tell us why you want to join the nature club.',
          sample: `I love spending time outdoors, especially walking in the mountains. I want to join because I hope to learn more about local plants and birds and make new friends.`,
          tips: 'Viết 2–3 câu hoàn chỉnh: bạn thích gì ở thiên nhiên, rồi lý do tham gia (học thêm, gặp bạn mới). Đếm chữ để không dưới 20 hay quá 30 từ.' },
    p3: { intro: 'You are a member of the nature club. You are talking to three other members in the club chat room. Talk to them using sentences. Use 30–40 words per answer.',
          qs: [
            { who: 'Lucy', q: 'Hi! Welcome to the club. What is the most beautiful natural place you have ever visited?' },
            { who: 'Sam', q: 'Do you prefer the mountains or the sea? Why?' },
            { who: 'Ella', q: 'What can ordinary people do to protect nature in their area?' }
          ],
          samples: [
            `The most beautiful place I've visited is Ha Long Bay. I went there with my family a few years ago. We sailed between hundreds of limestone islands and swam in clear green water. It was absolutely breathtaking.`,
            `I definitely prefer the mountains. The air is cooler and fresher, and I love the feeling of reaching the top after a long climb. Beaches are nice too, but they're often crowded and too hot in summer.`,
            `I think small actions really matter. People can stop using plastic bags, pick up litter when they go for walks and plant trees in their gardens. Local groups could also organise regular clean-ups of parks and rivers.`
          ] },
    p4: { intro: 'You are a member of the nature club. You received this email from the club manager.',
          email: `Dear member,\nI am writing to tell you about some changes to our club activities. Because of damage to the paths, the council has asked us to stop our monthly walks in Green Valley Park. From next month, our walks will take place in Oak Forest, which is 40 km away. We will travel there by coach, and each member will need to pay £10 per trip. In addition, our beach clean-up days will be reduced from six to two a year.\nWe would be pleased to hear your views.\nBest wishes,\nHelen Ward\nClub Manager`,
          informal: { task: 'Write an email to your friend. Write about your feelings and what you think the club should do. Write about 50 words.',
            sample: `Hi Lan,\nDid you get Helen's email? I'm really disappointed that we can't walk in Green Valley any more – it's so close! Paying ten pounds every time is a lot, too. I think the club should help repair the paths so we can go back. What do you reckon?\nMinh` },
          formal: { task: 'Write an email to the manager of the club. Write about your feelings and what you think the club should do. Write 120–150 words.',
            sample: `Dear Ms Ward,\n\nThank you for your email about the changes to our activities. I am writing to share my views.\n\nFirstly, I am sorry to hear that we can no longer walk in Green Valley Park. It is easy to reach by public transport, and many members, including me, enjoy it very much. Perhaps the club could offer to help the council repair the paths, so that we could return in the future.\n\nSecondly, I am concerned about the cost of the coach. Ten pounds per trip may be too expensive for students and retired members. I would suggest asking the council for a small grant or organising car sharing instead.\n\nFinally, I was disappointed that there will be fewer beach clean-ups, as they are an important way to help the environment.\n\nI look forward to hearing from you.\n\nYours sincerely,\nTran Van Minh` },
          tips: 'Thư cho bạn: mở "Hi ...", dùng từ viết tắt (I’m, can’t), giọng thân mật, khoảng 50 từ. Thư cho quản lý: mở "Dear Ms Ward", kết "Yours sincerely", không viết tắt, chia đoạn (Firstly, Secondly, Finally), nêu cảm xúc lịch sự và đề xuất cụ thể (Perhaps the club could..., I would suggest...).' }
  },

  /* ===== SPEAKING ===== */
  speaking: {
    p1: { qs: ['Please tell me about your favourite food.', 'What did you enjoy doing when you were a child?', 'How often do you spend time in nature?'],
          samples: [
            `My favourite food is my mother's fish soup. She cooks it with tomatoes, pineapple and fresh herbs, so it's sour and a little sweet at the same time. We usually have it on Sunday evenings, and it always reminds me of home.`,
            `When I was a child, I loved playing football in the street with the other kids in my neighbourhood. We played every afternoon after school until it got dark. I also enjoyed flying kites with my father on the dyke near our house.`,
            `Not as often as I'd like, to be honest. During the week I'm busy with work, but I try to go for a walk in the park near my flat every Sunday morning. A few times a year, I go camping or hiking with my friends.`
          ] },
    p2: { img: { q: 'family having picnic in park', alt: 'Một nhóm trẻ em đang ăn picnic trên bãi cỏ trong vườn' },
          qs: ['Describe this picture.', 'Do you enjoy eating outdoors? Why or why not?', 'Why do you think some families spend less time together these days?'],
          samples: [
            `This picture shows a group of children having a picnic on the grass in a garden on a sunny day. They're sitting on colourful blankets with cups and food around them. One boy is waving his hand and everyone is smiling, and there's a wooden fence and some plants behind them, so it looks very relaxing.`,
            `Yes, I really enjoy it, especially in spring and autumn when the weather is mild. Food somehow tastes better in the fresh air, and it's a nice change from sitting at the table at home. The only problem is insects, and in summer it's usually too hot here.`,
            `I think the main reason is that people are much busier than before. Parents often work long hours, and children have extra classes after school. Also, when families are at home, everyone tends to look at their own phone instead of talking to each other.`
          ] },
    p3: { imgs: [
            { q: 'family cooking together in kitchen', alt: 'Một gia đình cùng nhau nấu ăn trong bếp' },
            { q: 'people eating dinner in restaurant', alt: 'Một nhóm người đang ăn tối trong nhà hàng' }
          ],
          qs: ['Tell me what you see in the two pictures.', 'Do you prefer eating at home or eating in a restaurant? Why?', 'How have people’s eating habits changed in your country?'],
          samples: [
            `In the first picture, a family is cooking together in a bright kitchen. The mother is cutting vegetables while her little daughter helps her and the grandmother watches and smiles. In the second picture, a group of people are having dinner in a restaurant, and a waiter is serving their food. The first looks warm and homely, while the second looks more formal and special.`,
            `Generally, I prefer eating at home. It's cheaper and healthier, because you know exactly what goes into the food, and it's more relaxing. However, I enjoy going to a restaurant for special occasions like birthdays, because nobody has to cook or wash up, and you can try dishes you can't make yourself.`,
            `In Vietnam, eating habits have changed a lot. In the past, almost every family cooked and ate together every evening. Nowadays, many young people eat out or order food through apps because they're busy. Fast food has also become much more popular, which is convenient but not always healthy.`
          ] },
    p4: { img: { q: 'group of friends hiking mountain trail', alt: 'Một nhóm bạn đang đi bộ leo núi trên đường mòn' },
          qs: ['Tell me about a time when you spent a day in the countryside or in nature.', 'How did you feel?', 'Why do you think it is important for people who live in cities to spend time in nature?'],
          sample: `Last spring, my friends and I decided to escape the city for a day and go hiking in Ba Vi National Park, which is about two hours from Hanoi. We left very early in the morning by motorbike and started walking up the mountain at around eight o'clock. The path was steep and quite muddy in places, so it took us almost three hours to reach the top. On the way, we passed through a beautiful forest full of birds and saw an old French church covered in trees. When we finally got to the top, the view of the valley was amazing, and we sat there for a long time eating the sticky rice we had brought. At first I felt exhausted and a bit worried that I couldn't keep up with the others, but in the end I felt really proud and very peaceful. I think spending time in nature is very important for people who live in cities. City life is noisy and stressful, and the air is often polluted. Being surrounded by trees and fresh air helps people relax, sleep better and clear their minds. It also reminds us how important it is to protect the environment.` }
  }
});
