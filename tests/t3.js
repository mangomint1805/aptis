APTIS.add({
  id: 't3',
  title: 'Practice Test 3',
  theme: 'Giáo dục, công việc, gia đình, giải trí, giao thông & khoa học',

  /* ===== CORE: GRAMMAR ===== */
  grammar: [
    // A1
    { q: 'A: Is this your brother?  B: Yes, ___ name is Daniel.', o: ['his', 'her', 'he'], a: 0,
      ex: 'Cần tính từ sở hữu cho "brother" (nam) → his. "He" là đại từ chủ ngữ, không đứng trước danh từ.' },
    { q: 'My sister ___ to school by bus every day.', o: ['go', 'goes', 'going'], a: 1,
      ex: '"Every day" → hiện tại đơn; chủ ngữ số ít (my sister) → thêm -es: goes.' },
    { q: 'There ___ two new students in our class this year.', o: ['is', 'be', 'are'], a: 2,
      ex: '"Two new students" là số nhiều → There are.' },
    { q: 'A: ___ do you start work?  B: At eight o’clock.', o: ['What time', 'How much', 'Where'], a: 0,
      ex: 'Câu trả lời là giờ (at eight o’clock) → hỏi What time.' },
    { q: 'We can’t play football now. It ___ very hard.', o: ['rains', 'is raining', 'rained'], a: 1,
      ex: '"Now" → việc đang diễn ra → hiện tại tiếp diễn: is raining.' },
    // A2
    { q: 'I ___ my grandparents last weekend.', o: ['visit', 'have visited', 'visited'], a: 2,
      ex: '"Last weekend" là thời điểm đã qua → quá khứ đơn visited. Hiện tại hoàn thành không đi với mốc thời gian cụ thể.' },
    { q: 'This train is ___ than the bus.', o: ['faster', 'fastest', 'more fast'], a: 0,
      ex: 'Có "than" → so sánh hơn; tính từ ngắn fast → faster.' },
    { q: 'You ___ wear a helmet when you ride a bike here. It’s the law.', o: ['might', 'must', 'would'], a: 1,
      ex: '"It’s the law" (luật bắt buộc) → must (phải).' },
    { q: 'Have you ever ___ a film at the cinema on your own?', o: ['watching', 'watched', 'watch'], a: 1,
      ex: 'Have + V3 (hiện tại hoàn thành) → watched.' },
    { q: 'A: Are you free on Saturday?  B: No, I ___ my cousin’s wedding.', o: ['go to', 'went to', 'am going to'], a: 2,
      ex: 'Nói về kế hoạch đã định trong tương lai (Saturday) → am going to.' },
    // B1
    { q: 'If it ___ tomorrow, the match will be cancelled.', o: ['will rain', 'rains', 'rained'], a: 1,
      ex: 'Câu điều kiện loại 1: If + hiện tại đơn, ... will + V. Không dùng "will" sau "if".' },
    { q: 'The museum ___ in 1890 by a local scientist.', o: ['was founded', 'founded', 'has founded'], a: 0,
      ex: 'Bảo tàng "được thành lập" bởi nhà khoa học (by ...) → bị động quá khứ: was founded.' },
    { q: 'I’ve been working here ___ three years.', o: ['since', 'for', 'during'], a: 1,
      ex: '"Three years" là một khoảng thời gian → for. "Since" đi với mốc thời gian (since 2020).' },
    { q: 'She asked me where ___.', o: ['I lived', 'did I live', 'do I live'], a: 0,
      ex: 'Câu hỏi gián tiếp: không đảo ngữ, lùi thì → where I lived.' },
    { q: 'That’s the teacher ___ helped me with my university application.', o: ['which', 'whose', 'who'], a: 2,
      ex: 'Đại từ quan hệ thay cho người (the teacher), làm chủ ngữ → who.' },
    // B2
    { q: 'If I ___ about the strike, I would have taken a taxi.', o: ['knew', 'had known', 'have known'], a: 1,
      ex: 'Điều kiện loại 3 (would have taken) → If + quá khứ hoàn thành: had known.' },
    { q: 'By the time we arrived, the film ___.', o: ['had already started', 'already started', 'has already started'], a: 0,
      ex: 'Việc xảy ra trước một việc khác trong quá khứ (we arrived) → quá khứ hoàn thành.' },
    { q: 'I’d rather you ___ the car tonight; I need it early tomorrow.', o: ['don’t take', 'didn’t take', 'won’t take'], a: 1,
      ex: 'Cấu trúc "would rather + chủ ngữ khác + quá khứ đơn" để nói mong muốn ở hiện tại/tương lai → didn’t take.' },
    { q: 'The new laboratory, ___ cost over two million pounds, opens next month.', o: ['that', 'what', 'which'], a: 2,
      ex: 'Mệnh đề quan hệ không xác định (có dấu phẩy) cho vật → which. Không dùng "that" sau dấu phẩy.' },
    { q: 'He denied ___ the confidential report to the press.', o: ['to send', 'send', 'sending'], a: 2,
      ex: 'Deny + V-ing → denied sending.' },
    // C1
    { q: 'Not only ___ late, but he also forgot the documents.', o: ['did he arrive', 'he arrived', 'he did arrive'], a: 0,
      ex: '"Not only" đứng đầu câu → đảo ngữ với trợ động từ: did he arrive.' },
    { q: 'Had the bus been on time, we ___ the beginning of the lecture.', o: ['wouldn’t miss', 'hadn’t missed', 'wouldn’t have missed'], a: 2,
      ex: '"Had the bus been..." là đảo ngữ của điều kiện loại 3 → mệnh đề chính: would(n’t) have + V3.' },
    { q: 'It’s high time the council ___ something about the traffic in the city centre.', o: ['does', 'did', 'has done'], a: 1,
      ex: '"It’s high time + chủ ngữ + quá khứ đơn" (đã đến lúc phải...) → did.' },
    { q: 'Under no circumstances ___ to leave the building during the experiment.', o: ['are visitors allowed', 'visitors are allowed', 'visitors allowed'], a: 0,
      ex: '"Under no circumstances" đứng đầu câu → đảo ngữ: are visitors allowed.' },
    { q: 'She is said ___ the company before it became successful.', o: ['to leave', 'having left', 'to have left'], a: 2,
      ex: 'Việc rời công ty xảy ra trước thời điểm nói → be said + to have + V3: to have left.' }
  ],

  /* ===== CORE: VOCABULARY ===== */
  vocab: [
    { type: 'synonym',
      instr: 'Select a word from the list that has the most similar meaning to the word on the left.',
      prompts: ['choose', 'repair', 'reply', 'tidy', 'purchase'],
      options: ['answer', 'sell', 'select', 'break', 'buy', 'neat', 'ask', 'fix', 'messy', 'lose'],
      a: [2, 7, 0, 5, 4],
      ex: ['choose = select (chọn)', 'repair = fix (sửa chữa); "break" là làm hỏng – nghĩa ngược lại', 'reply = answer (trả lời); "ask" là hỏi', 'tidy = neat (gọn gàng); "messy" là bừa bộn – trái nghĩa', 'purchase = buy (mua); "sell" là bán'] },
    { type: 'sentence',
      instr: 'Finish each sentence using a word from the drop-down list.',
      prompts: [
        'I always ___ my teeth before I go to bed.',
        'Please ___ the window; it’s cold in here.',
        'My father ___ a small bakery in the town centre.',
        'Can you ___ me your pen for a minute?',
        'We missed the bus, so we had to ___ for the next one.'
      ],
      options: ['borrow', 'wait', 'brush', 'open', 'lend', 'runs', 'close', 'drive', 'cut', 'walks'],
      a: [2, 6, 5, 4, 1],
      ex: ['brush your teeth = đánh răng.', 'Trời lạnh → đóng (close) cửa sổ, không phải mở (open).', 'run a business/shop = điều hành, quản lý (cửa hàng).', 'lend sb sth = cho ai mượn; "borrow" là đi mượn, không có cấu trúc "borrow me".', 'wait for = chờ, đợi (chuyến xe tiếp theo).'] },
    { type: 'definition',
      instr: 'Select a word from the list that matches the definition.',
      prompts: [
        'a person who travels to work every day by train, bus or car',
        'a place where scientists do experiments',
        'the money you pay to study at a college or university',
        'a person who is part of your family, such as an aunt or a cousin',
        'a film or programme that is intended to make people laugh'
      ],
      options: ['tutor', 'comedy', 'passenger', 'fees', 'relative', 'laboratory', 'documentary', 'commuter', 'salary', 'neighbour'],
      a: [7, 5, 3, 4, 1],
      ex: ['commuter = người đi làm hằng ngày bằng phương tiện; "passenger" chỉ là hành khách nói chung.', 'laboratory = phòng thí nghiệm.', 'fees = học phí (tiền mình trả); "salary" là lương (tiền mình nhận).', 'relative = họ hàng; "neighbour" là hàng xóm.', 'comedy = phim/chương trình hài; "documentary" là phim tài liệu.'] },
    { type: 'sentence',
      instr: 'Complete each sentence using a word from the drop-down list.',
      prompts: [
        'The company decided to ___ fifty new staff next year.',
        'After months of research, the team finally made an important ___.',
        'The concert was ___ because the singer was ill.',
        'Parents should ___ their children to read for pleasure.',
        'The government plans to ___ the price of public transport for students.'
      ],
      options: ['recruit', 'postpone', 'discovery', 'encourage', 'experiment', 'cancelled', 'reduce', 'retire', 'prevent', 'attended'],
      a: [0, 2, 5, 3, 6],
      ex: ['recruit staff = tuyển nhân viên.', 'make a discovery = có phát hiện; "experiment" đi với "do/carry out", không đi với "make".', 'was cancelled = bị huỷ; "postpone" ở dạng nguyên mẫu nên không đứng sau "was".', 'encourage sb to do sth = khuyến khích ai làm gì; "prevent" đi với "from + V-ing".', 'reduce the price = giảm giá.'] },
    { type: 'collocation',
      instr: 'Select a word from the list that is most often used with the word on the left.',
      prompts: ['heavy', 'public', 'household', 'part-time', 'scientific'],
      options: ['research', 'ticket', 'chores', 'sky', 'traffic', 'shelf', 'job', 'window', 'transport', 'music'],
      a: [4, 8, 2, 6, 0],
      ex: ['heavy traffic = giao thông đông đúc, kẹt xe.', 'public transport = phương tiện công cộng.', 'household chores = việc nhà.', 'part-time job = việc làm bán thời gian.', 'scientific research = nghiên cứu khoa học.'] }
  ],

  /* ===== READING ===== */
  reading: {
    p1: {
      title: 'Read the email from Mia to her grandmother. Choose one word from the list for each gap.',
      text: 'Hi Grandma,\nThank you for the birthday card! I [1] it on Monday. School is going well. My favourite subject this term is science because our teacher is very [2]. Next week we are going [3] a trip to the Science Museum. Mum says you are coming to stay with us in [4]. I can’t wait to see you! Please bring your photo [5] so we can look at old pictures together.\nLove,\nMia',
      gaps: [
        { o: ['receive', 'received', 'receiving'], a: 1, ex: '"On Monday" là việc đã xảy ra → quá khứ đơn received.' },
        { o: ['friendly', 'hungry', 'cheap'], a: 0, ex: 'Lý do thích môn học → giáo viên "friendly" (thân thiện). "Hungry", "cheap" không hợp nghĩa.' },
        { o: ['in', 'at', 'on'], a: 2, ex: 'Cụm cố định: go on a trip (đi chuyến tham quan).' },
        { o: ['Sunday', 'July', 'morning'], a: 1, ex: '"In" + tháng → in July. Thứ dùng "on" (on Sunday), buổi cần "the" (in the morning).' },
        { o: ['table', 'window', 'album'], a: 2, ex: 'photo album = quyển album ảnh, để xem ảnh cũ cùng nhau.' }
      ]
    },
    p2: [
      { title: 'The order of the sentences in the story has been mixed up. Put them in the right order.',
        topic: 'Laura’s first day at work',
        first: 'Last Monday was Laura’s first day as a receptionist at a busy dental clinic.',
        sents: [
          'She arrived at half past seven, thirty minutes before her shift began.',
          'While she was waiting, the manager came out and introduced himself.',
          'He then showed her around the building and explained how the booking system worked.',
          'After that, she spent the rest of the morning answering the phone with help from a colleague.',
          'By the end of the day, she was tired but sure that she had chosen the right job.'
        ],
        ex: 'Đến sớm 30 phút → "While she was waiting" (trong lúc chờ vì đến sớm) → quản lý xuất hiện; "He then" thay cho "the manager" nên phải đứng sau câu giới thiệu quản lý → "After that ... the rest of the morning" → "By the end of the day" kết thúc câu chuyện.' },
      { title: 'The order of the sentences in the text has been mixed up. Put them in the right order.',
        topic: 'A science fair project',
        first: 'Every spring, Hilltop Secondary School holds a science fair for its younger students.',
        sents: [
          'This year, a group of three twelve-year-olds decided to investigate how much water the school wastes.',
          'To do this, they put small meters on the taps in four of the school’s toilets.',
          'These meters showed that almost a third of the water was being lost through dripping taps.',
          'When the head teacher saw their results, she asked a plumber to repair every tap in the building.',
          'As a result, the school’s water bill has fallen by twenty per cent, and the students won first prize.'
        ],
        ex: '"This year" nối với "every spring" ở câu đầu → "To do this" chỉ việc điều tra → "These meters" nhắc lại "small meters" → "their results" là kết quả đo → "As a result" nêu kết quả cuối cùng (hoá đơn nước giảm, đoạt giải).' }
    ],
    p3: {
      title: 'Four people respond in the comments section of an online magazine article about families having one evening a week without screens. Read the texts and then answer the questions below.',
      people: [
        { name: 'Rachel', text: 'We introduced a screen-free Wednesday evening about a year ago, and I would recommend it to any family. When I first suggested it, my two teenagers were horrified and spent the whole evening complaining that they were bored. Now, though, they actually remind me when it’s Wednesday. We usually play cards, do a jigsaw or go for a walk if the weather is nice. The biggest change is that we have proper conversations. I hear far more about their friends and their worries than I ever did before.' },
        { name: 'Tom', text: 'I understand the idea, but I don’t think banning screens is the answer. Some of the best evenings we have as a family involve a screen. Every Friday we choose a film and watch it together with a big bowl of popcorn, and my son and I have been playing the same football video game for months. We laugh, argue and celebrate together. The problem isn’t the technology itself; it’s when everybody sits in a different room staring at their own device. Families should focus on sharing screen time, not removing it.' },
        { name: 'Priya', text: 'As a primary school teacher, I see the effects of late-night screen use every week. Children arrive in the morning exhausted because they were watching videos in bed, and they simply can’t concentrate in lessons. However, I’m not sure a whole evening without screens is necessary. A simpler rule would be to switch off all devices an hour before bedtime and keep phones out of bedrooms. But this only works if parents do the same. Children notice when adults check their emails at the dinner table.' },
        { name: 'Martin', text: 'My grandchildren are always on their tablets, but I try not to judge. When I was young, my parents said exactly the same thing about television, and we turned out fine. I also think a full evening without screens is unrealistic for older children nowadays. My granddaughter is sixteen, and almost all of her homework has to be done online. Families should agree on sensible limits that suit them, rather than following a rule they read about in a magazine.' }
      ],
      items: [
        { q: 'Who says their children were unhappy with the idea at first?', a: 0, ex: 'Rachel: "my two teenagers were horrified and spent the whole evening complaining".' },
        { q: 'Who mentions the effect of screens on children’s performance at school?', a: 2, ex: 'Priya: trẻ đến lớp mệt mỏi, "can’t concentrate in lessons".' },
        { q: 'Who believes screens can bring a family closer together?', a: 1, ex: 'Tom: xem phim, chơi game cùng con – "We laugh, argue and celebrate together".' },
        { q: 'Who points out that concerns about screens are not new?', a: 3, ex: 'Martin: bố mẹ ông từng nói y hệt về tivi ("said exactly the same thing about television").' },
        { q: 'Who says the family now communicates better?', a: 0, ex: 'Rachel: "we have proper conversations", nghe con kể nhiều hơn.' },
        { q: 'Who thinks parents need to set a good example?', a: 2, ex: 'Priya: "this only works if parents do the same" – trẻ để ý khi người lớn xem email lúc ăn.' },
        { q: 'Who says schoolwork makes a complete break from screens difficult?', a: 3, ex: 'Martin: cháu gái 16 tuổi làm gần hết bài tập trên mạng → bỏ màn hình cả tối là không thực tế.' }
      ]
    },
    p4: {
      title: 'Read the passage quickly. Choose a heading for each numbered paragraph from the drop-down box. There is one more heading than you need.',
      topic: 'The science of sleep',
      paras: [
        'For thousands of years, people have wondered why we spend around a third of our lives asleep. Some ancient writers believed that sleep was caused by warm vapours rising from the stomach to the head, while others saw it as a kind of temporary death. Even in the nineteenth century, many doctors assumed that the brain simply switched off at night, like a lamp. The question seemed impossible to answer, because nobody could observe what was happening inside a sleeping person’s head.',
        'That changed in the twentieth century with the invention of machines that could record the electrical activity of the brain. By placing small sensors on volunteers’ heads, researchers discovered that the brain is far from quiet during the night. In the 1950s, scientists noticed periods when sleepers’ eyes moved rapidly beneath their eyelids and their brain waves looked almost as active as when they were awake. This stage, now known as REM sleep, turned out to be when most vivid dreams occur.',
        'More recent studies suggest that one of sleep’s main jobs is to clean the brain. During the day, brain cells produce waste substances that can be harmful if they build up. Experiments on mice in 2013 showed that, during sleep, the spaces between brain cells grow larger, allowing fluid to flow through and wash these substances away. Some researchers believe that if this process is regularly disrupted, it may increase the risk of certain diseases in later life.',
        'Sleep also seems to play an essential role in learning. In one typical experiment, students are taught a list of words or a new skill and then tested twelve hours later. Those who have slept during that period usually perform significantly better than those who have stayed awake. It appears that the sleeping brain replays the day’s experiences, strengthening important connections and deciding what is worth keeping. In other words, a good night’s rest helps turn short-term information into lasting knowledge.',
        'How much sleep we need changes throughout our lives. Newborn babies may sleep for up to seventeen hours a day, while most adults need between seven and nine. Teenagers present a particular challenge: their internal body clock naturally shifts later, so they often feel wide awake at eleven at night and struggle to get up in the morning. For this reason, some schools have experimented with later start times and reported improvements in both attendance and exam results.',
        'Unfortunately, many people regularly sleep less than they should, and the consequences are serious. Tired workers make more mistakes, take more days off sick and are more likely to be involved in road accidents. One study estimated that lack of sleep costs the UK economy tens of billions of pounds every year in lost productivity. At an individual level, long-term sleep loss has been linked to weight gain, heart problems and depression.',
        'The good news is that most people can improve their sleep without medication. Experts recommend going to bed and getting up at the same time every day, even at weekends. Bedrooms should be cool, dark and quiet, and screens should be put away at least an hour before bedtime, as their light can confuse the body clock. Avoiding coffee in the afternoon and taking regular exercise can also make a noticeable difference.'
      ],
      headings: [
        'Clearing away the brain’s waste',
        'The price of tiredness',
        'An old and puzzling question',
        'A new treatment for sleeplessness',
        'Changing needs across a lifetime',
        'Practical ways to sleep better',
        'Looking inside the sleeping brain',
        'How sleep helps us remember'
      ],
      a: [2, 6, 0, 7, 4, 1, 5],
      ex: [
        'Đoạn 1 nói con người thắc mắc từ hàng nghìn năm nay vì sao ta ngủ, chưa ai trả lời được → câu hỏi xưa và khó hiểu.',
        'Đoạn 2: máy ghi hoạt động điện của não giúp "nhìn vào" bộ não khi ngủ, phát hiện giấc ngủ REM.',
        'Đoạn 3: giấc ngủ giúp "clean the brain", rửa trôi chất thải giữa các tế bào não.',
        'Đoạn 4: ngủ giúp học, biến thông tin ngắn hạn thành kiến thức lâu dài → giúp ghi nhớ.',
        'Đoạn 5: nhu cầu ngủ thay đổi theo tuổi (trẻ sơ sinh, người lớn, thiếu niên).',
        'Đoạn 6: hậu quả và cái giá của việc thiếu ngủ (sai sót, tai nạn, thiệt hại kinh tế, bệnh tật).',
        'Đoạn 7: các thói quen đơn giản để ngủ ngon "without medication". Bẫy: tiêu đề "A new treatment" không đúng vì đoạn này không nói về phương pháp chữa mới.'
      ]
    }
  },

  /* ===== LISTENING ===== */
  listening: {
    p1: [
      { q: 'Where are the man’s keys?', o: ['In his bag', 'On the kitchen table', 'In the car'], a: 1,
        script: [
          ['bm_george', 'Mum, have you seen my keys? I thought they were in my bag, but they’re not there.'],
          ['bf_emma', 'Did you leave them in the car again?'],
          ['bm_george', 'No, I’ve already checked the car.'],
          ['bf_emma', 'Well, there’s a set of keys on the kitchen table, next to the fruit bowl.'],
          ['bm_george', 'Oh yes, those are mine. Thanks, Mum!']
        ],
        ex: 'Không có trong túi, đã kiểm tra xe; chìa khoá ở "on the kitchen table".' },
      { q: 'What time does the film start?', o: ['7.15', '7.45', '8.00'], a: 2,
        script: [
          ['bm_lewis', 'Hi Sophie, it’s Jack. About the cinema tonight. I thought the film started at a quarter past seven, but I’ve just checked online and it actually starts at eight. So let’s meet outside at a quarter to eight instead. See you later!']
        ],
        ex: 'Phim bắt đầu lúc 8 giờ ("actually starts at eight"). 7.15 là giờ Jack nhầm, 7.45 là giờ hẹn gặp.' },
      { q: 'How does the woman usually get to work?', o: ['By bike', 'By train', 'On foot'], a: 0,
        script: [
          ['bm_daniel', 'You look a bit wet. Did you walk here this morning?'],
          ['bf_lily', 'Yes, my bike had a flat tyre, so I had to walk. Normally I cycle. It only takes fifteen minutes.'],
          ['bm_daniel', 'Why didn’t you get the train?'],
          ['bf_lily', 'There isn’t a station near my flat, unfortunately.']
        ],
        ex: '"Normally I cycle" → thường đi xe đạp. Hôm nay đi bộ chỉ vì xe hỏng; gần nhà không có ga tàu.' },
      { q: 'How many brothers and sisters does the woman have?', o: ['Two', 'Three', 'Four'], a: 1,
        script: [
          ['bm_lewis', 'Is that a photo of your family?'],
          ['bf_alice', 'Yes. That’s me with my two sisters, and the boy at the front is my little brother.'],
          ['bm_lewis', 'So there are four children in your family?'],
          ['bf_alice', 'That’s right. It was always very noisy at home!']
        ],
        ex: 'Hai chị/em gái + một em trai = ba anh chị em. "Four" là tổng số con, tính cả cô ấy.' },
      { q: 'What subject will the students have on Thursday?', o: ['Chemistry', 'Geography', 'History'], a: 2,
        script: [
          ['bf_isabella', 'Good morning, everyone. Just a quick change to this week’s timetable. Mr Hall is away on Thursday, so there won’t be any chemistry that day. Instead, you’ll have history with Mrs Ward. The chemistry lesson will move to Friday afternoon, in place of geography, and geography will now be next Monday.']
        ],
        ex: 'Thứ Năm thầy Hall vắng nên không học hoá; thay bằng "history with Mrs Ward".' },
      { q: 'What did the man complain about?', o: ['The seats', 'The volume of the music', 'The price of the tickets'], a: 0,
        script: [
          ['bf_emma', 'So, how was the concert last night?'],
          ['bm_fable', 'The band was brilliant, and for once the music wasn’t too loud. The tickets were quite expensive, but honestly, it was worth it. My only complaint is that the seats were really hard. My back still hurts!']
        ],
        ex: '"My only complaint is that the seats were really hard." Nhạc không quá to, vé đắt nhưng "worth it".' },
      { q: 'What does the caller want Mr Patel to do?', o: ['Send some documents', 'Phone her back', 'Complete a form'], a: 1,
        script: [
          ['bf_alice', 'Hello, Mr Patel. This is Karen from Greenway Recruitment. Thanks for sending your CV. The company was very impressed and would like to meet you. Could you call me back to arrange a time for an interview? There’s no need to send any more documents, and you don’t have to fill in an application form either. Thanks!']
        ],
        ex: '"Could you call me back" → gọi lại. Không cần gửi thêm giấy tờ, không cần điền đơn.' },
      { q: 'Which platform will the train to Bristol leave from?', o: ['Platform 2', 'Platform 4', 'Platform 7'], a: 2,
        script: [
          ['bm_george', 'Attention, please. The ten forty train to Bristol, which was due to leave from platform four, will now depart from platform seven. Passengers for Cardiff should remain on platform four. Please note that platform two is closed today for repairs.']
        ],
        ex: 'Tàu đi Bristol chuyển từ sân ga 4 sang "platform seven". Sân ga 4 dành cho khách đi Cardiff, sân ga 2 đóng cửa.' },
      { q: 'What is the woman’s new job?', o: ['Editor', 'Teacher', 'Translator'], a: 0,
        script: [
          ['bm_daniel', 'Congratulations on the new job! Are you still teaching?'],
          ['bf_lily', 'No, I gave that up in the summer. I did think about becoming a translator, but in the end I’ve joined a publishing company. I’ll be editing children’s books, so I’m still working with young people in a way.']
        ],
        ex: 'Cô đã bỏ dạy, chỉ "think about" làm phiên dịch, cuối cùng làm biên tập sách thiếu nhi ("editing children’s books").' },
      { q: 'Why did the man’s experiment go wrong?', o: ['The equipment was broken', 'He made a mistake with the measurements', 'The instructions were confusing'], a: 1,
        script: [
          ['bf_isabella', 'How did your experiment go yesterday?'],
          ['bm_lewis', 'Not well, I’m afraid. At first I thought the equipment was faulty, but it was working perfectly. And the instructions were clear enough. The real problem was that I measured the temperature in Fahrenheit instead of Celsius, so all my figures were wrong.']
        ],
        ex: '"The real problem" là đo nhiệt độ sai đơn vị. Thiết bị vẫn chạy tốt, hướng dẫn rõ ràng.' },
      { q: 'What does the woman suggest doing on Saturday?', o: ['Going to the zoo', 'Going to the cinema', 'Visiting a museum'], a: 2,
        script: [
          ['bm_george', 'What shall we do with the kids on Saturday? How about the cinema?'],
          ['bf_emma', 'We went to the cinema last week. And the zoo is far too expensive for all five of us. Why don’t we take them to the new science museum? It’s free on Saturdays.'],
          ['bm_george', 'That’s a good idea.']
        ],
        ex: '"Why don’t we take them to the new science museum?" là lời đề nghị. Rạp phim vừa đi tuần trước, sở thú quá đắt.' },
      { q: 'What is the main purpose of the talk?', o: ['To explain how to apply for courses', 'To describe the sports facilities', 'To introduce current students'], a: 0,
        script: [
          ['bf_alice', 'Welcome to our open day. Before you look round the college, I’d like to explain how to apply for our courses, because the process has changed a lot this year. Tours of the sports facilities and the library will start at eleven, and you can meet current students over lunch. But first, let’s look at the application form.']
        ],
        ex: 'Mục đích chính: giải thích cách nộp hồ sơ ("explain how to apply"). Tham quan khu thể thao và gặp sinh viên là hoạt động sau đó.' },
      { q: 'How does the man feel about working from home?', o: ['Lonely', 'Relieved', 'Bored'], a: 1,
        script: [
          ['bf_lily', 'So, are you enjoying working from home?'],
          ['bm_fable', 'Well, I thought I’d feel lonely, but I talk to my colleagues online all day. And I expected to be bored, but I’ve got more work than ever. Honestly, I’m just relieved that I don’t have to sit in traffic for two hours every day.']
        ],
        ex: 'Anh ấy tưởng sẽ cô đơn và chán nhưng thực tế không; cảm xúc thật: "relieved" (nhẹ nhõm) vì không phải kẹt xe.' }
    ],
    p2: {
      title: 'Four people are talking about their first job. Complete the sentences, then choose the answer from the list. Use each answer once only. There are more answers than you need.',
      options: [
        'learned that it is important to ask for help.',
        'found the working hours difficult.',
        'enjoyed working with the public.',
        'was paid less than they had expected.',
        'met someone who became a lifelong friend.',
        'used the job to decide on a future career.'
      ],
      speakers: [
        { script: [['bf_emma', 'My first job was at a bakery when I was sixteen. I didn’t serve customers; I was in the back, helping the baker. I loved the smell of fresh bread, and the pay was actually quite good for a teenager. But I had to start at five in the morning, three days a week. I was always exhausted, and I fell asleep in lessons more than once.']],
          a: 1, ex: 'Phải bắt đầu lúc 5 giờ sáng, luôn kiệt sức → giờ làm việc vất vả. Cô không phục vụ khách, lương lại khá tốt.' },
        { script: [['bm_lewis', 'I started as an assistant in an office straight after university. I was too proud to admit when I didn’t understand something, so I made some terrible mistakes. Once I even sent a confidential report to the wrong client. My manager wasn’t angry, but she told me nobody expects you to know everything at the start. Since then, I’ve never been afraid to put my hand up and ask.']],
          a: 0, ex: 'Bài học: đừng ngại hỏi ("never been afraid to put my hand up and ask") → hiểu tầm quan trọng của việc nhờ giúp đỡ.' },
        { script: [['bf_alice', 'I worked in a pet shop during the summer holidays. The money wasn’t great, but I knew that before I started, and I didn’t mind because I loved the animals. A vet came in every week to check them, and she used to let me watch. That’s when I realised what I wanted to do with my life. The following year I applied to study veterinary science.']],
          a: 5, ex: 'Nhờ xem bác sĩ thú y làm việc, cô biết mình muốn làm gì và đăng ký học ngành thú y. Bẫy: lương thấp nhưng cô đã biết trước, không phải "less than expected".' },
        { script: [['bm_daniel', 'My first job was at the local cinema, selling popcorn and cleaning up after the films. The shifts finished very late, but I didn’t mind that at all. On my very first night, another boy my age showed me what to do, and we spent the whole summer laughing together. That was twenty years ago, and last year he was the best man at my wedding.']],
          a: 4, ex: 'Cậu bạn cùng tuổi gặp ở chỗ làm sau này làm phù rể trong đám cưới → bạn thân cả đời. Ca làm muộn nhưng anh "didn’t mind".' }
      ]
    },
    p3: {
      title: 'Listen to two people discussing whether young people need to go to university. Read the opinions below and decide whose opinion matches the statements: the man, the woman, or both the man and the woman.',
      script: [
        ['bf_isabella', 'Did I tell you my nephew has decided not to go to university? He’s starting an apprenticeship with an engineering firm instead.'],
        ['bm_george', 'Good for him. Honestly, I think a lot of young people go to university just because everyone expects them to. You learn far more by actually doing a job than by sitting in lectures for three years.'],
        ['bf_isabella', 'I’m not so sure. Some jobs need a lot of theory first. And university isn’t only about the course. It was the first time I lived away from home, managed my own money and made my own decisions. That really changed me as a person.'],
        ['bm_george', 'I’m not convinced. You could learn all that by getting a job and renting a flat.'],
        ['bf_isabella', 'Perhaps. Mind you, I do worry about the cost. My nephew’s friends will finish their degrees with enormous debts.'],
        ['bm_george', 'Exactly. Charging over nine thousand pounds a year puts a lot of families off completely. It’s simply too expensive.'],
        ['bf_isabella', 'I agree with you there. But I still think there’s something special about learning with other people in a real classroom. My nephew says he might do an online degree later, but you miss out on the discussions and the friendships.'],
        ['bm_george', 'Well, I did a course online last year and I found it perfectly fine, to be honest. Although I admit I never actually spoke to any of the other students.']
      ],
      items: [
        { q: 'A degree is less useful than learning on the job.', a: 'M', ex: 'Người nam: "You learn far more by actually doing a job than by sitting in lectures". Người nữ cho rằng nhiều nghề cần lý thuyết trước.' },
        { q: 'Going to university helps young people become independent.', a: 'W', ex: 'Người nữ: lần đầu sống xa nhà, tự quản lý tiền, tự quyết định. Người nam nói có thể học điều đó bằng cách đi làm.' },
        { q: 'University costs too much for many families.', a: 'B', ex: 'Người nữ lo về chi phí và nợ; người nam: "simply too expensive"; người nữ: "I agree with you there".' },
        { q: 'Studying online is not as good as studying in person.', a: 'W', ex: 'Người nữ: học online bỏ lỡ thảo luận và bạn bè. Người nam thấy học online "perfectly fine".' }
      ]
    },
    p4: [
      { title: 'Listen to a city transport planner talking on a local radio programme and answer the questions.',
        script: [['bm_daniel', 'When our city first proposed closing the main shopping street to cars, the reaction was almost entirely negative. Shop owners were convinced that customers would stop coming, and drivers complained that the traffic would simply move to the surrounding roads. Many people assumed the scheme was about reducing air pollution, and that was certainly a benefit. But our main goal was actually safety. In the previous five years, there had been more than sixty accidents involving pedestrians on that one street, and something had to change. Two years on, the results have surprised even us. We expected air quality to improve, and it has, slightly. What we didn’t predict was the effect on local businesses. Rather than falling, takings in the street’s shops and cafés rose by around fifteen per cent, because people now stay longer and walk past more shop windows. Traffic on the nearby roads did increase at first, as we thought it would, but within about six months it had returned to normal, as drivers found new routes or switched to the bus. Of course, not everyone is happy. Some older residents still find it difficult to reach the shops, and we’re working on a better minibus service for them.']],
        qs: [
          { q: 'What was the main reason for closing the street to cars?', o: ['To reduce air pollution', 'To make the street safer for pedestrians', 'To help local shops'], a: 1,
            ex: '"Our main goal was actually safety" – hơn sáu mươi vụ tai nạn liên quan người đi bộ. Giảm ô nhiễm chỉ là lợi ích phụ ("certainly a benefit").' },
          { q: 'What result was unexpected?', o: ['Traffic increased on nearby roads', 'Air quality improved', 'Shops and cafés made more money'], a: 2,
            ex: '"What we didn’t predict was the effect on local businesses" – doanh thu tăng khoảng 15%. Không khí cải thiện và giao thông tăng lúc đầu đều đã được dự đoán.' }
        ] },
      { title: 'Listen to part of a lecture about how students revise and answer the questions.',
        script: [['bf_emma', 'Most students revise by reading their notes again and again, and highlighting the important parts. It feels productive, and after a few readings the material seems familiar. The problem is that familiarity isn’t the same as knowledge. Recognising a page when you see it doesn’t mean you can recall that information in an exam. Researchers have compared various revision methods, and one stands out: testing yourself. In a well-known type of study, two groups learn the same text. One group reads it four times; the other reads it once and then practises recalling it three times without looking. When they’re tested immediately, the re-readers often do slightly better. But a week later, the situation is reversed, and the self-testing group remembers far more. What’s interesting is how the students judge these methods. When asked, most say that re-reading worked best for them, which is exactly the opposite of what the results show. Self-testing feels harder and more frustrating, and that difficulty is precisely what makes it effective. So my advice is simple: close the book, write down everything you can remember, and only then check what you’ve missed. It’s less comfortable, but it pays off.']],
        qs: [
          { q: 'According to the speaker, what is the problem with re-reading notes?', o: ['It gives a false sense of knowing the material', 'It takes up too much revision time', 'It is more frustrating than other methods'], a: 0,
            ex: '"Familiarity isn’t the same as knowledge" – thấy quen nhưng chưa chắc nhớ được khi thi. Chính tự kiểm tra mới là cách "frustrating".' },
          { q: 'What does the speaker find interesting about the students in these studies?', o: ['They did better on the first test after self-testing', 'They preferred testing themselves', 'They misjudged which method helped them most'], a: 2,
            ex: 'Đa số nói đọc lại hiệu quả nhất – "exactly the opposite of what the results show" → đánh giá sai. Bẫy: ở bài kiểm tra ngay lập tức, nhóm đọc lại mới làm tốt hơn.' }
        ] }
    ]
  },

  /* ===== WRITING ===== */
  writing: {
    club: 'a sports and fitness club',
    p1: { intro: 'You want to join a sports and fitness club. You have 5 messages from a member of the club. Write short answers (1–5 words) to each message.',
          qs: ['What is your name?', 'What sport do you like doing?', 'How often do you exercise?', 'Where do you usually exercise?', 'What do you wear when you exercise?'],
          samples: ['My name is Linh Nguyen.', 'I like playing badminton.', 'Three times a week.', 'In the park near home.', 'A T-shirt and trainers.'] },
    p2: { intro: 'You are a new member of the sports and fitness club. Fill in the form. Write in sentences. Use 20–30 words.',
          q: 'Please tell us why you want to join the sports and fitness club.',
          sample: 'I want to join because I sit at a desk all day and need more exercise. I also hope to meet friendly people and try new sports, such as tennis.',
          tips: 'Viết 2 câu hoàn chỉnh: một câu nêu lý do chính (sức khoẻ, công việc ít vận động), một câu nêu mong muốn thêm (kết bạn, thử môn mới). Dùng "because", "also" để nối ý; đếm đủ 20–30 từ.' },
    p3: { intro: 'You are a member of the sports and fitness club. You are talking to three other members in the club chat room. Talk to them using sentences. Use 30–40 words per answer.',
          qs: [
            { who: 'Sam', q: 'Hi! Welcome to the club. Do you prefer exercising alone or in a group? Why?' },
            { who: 'Ella', q: 'What is the most popular sport in your country, and why do you think people like it so much?' },
            { who: 'Ben', q: 'Some people say watching sport on TV is a waste of time. What do you think?' }
          ],
          samples: [
            'Thanks, Sam! I definitely prefer exercising in a group. When I train alone, I often give up after twenty minutes, but other people keep me motivated. It is also much more fun to chat and laugh together.',
            'Football is by far the most popular sport in Vietnam. I think people love it because it is cheap and easy to play anywhere. Also, when the national team plays, the whole country celebrates together.',
            'I partly agree, Ben. Watching sport for hours every day is probably a waste of time. However, watching a big match with friends is relaxing, and seeing professional athletes can inspire us to exercise more ourselves.'
          ] },
    p4: { intro: 'You are a member of the sports and fitness club. You received this email from the club manager.',
          email: 'Dear member,\nWe are writing to let you know about some changes at the club. From next month, the gym will close at 8 p.m. instead of 10 p.m. on weekdays because of rising energy costs. We are also planning to replace two of our weekly group classes with online video sessions that members can follow at home. Membership fees will stay the same.\nWe would welcome your views on these changes.\nThe Club Manager',
          informal: { task: 'Write an email to your friend. Write about your feelings and what you think the club should do. Write about 50 words.',
            sample: 'Hi Mai,\nHave you seen the club’s email? I’m really annoyed! The gym will close at eight on weekdays, so I’ll hardly have time to go after work. They’re also replacing some classes with online videos – that’s not why we joined! I think we should complain together. Coffee on Saturday?\nLinh' },
          formal: { task: 'Write an email to the manager of the club. Write about your feelings and what you think the club should do. Write 120–150 words.',
            sample: 'Dear Sir or Madam,\nI am writing in response to your email about the planned changes at the club. Although I understand that energy costs have risen, I am disappointed by both decisions.\nFirstly, closing the gym at 8 p.m. will make it very difficult for many members to use it. I work until six and often cannot arrive before half past seven, so I would have very little time to train. Secondly, I joined the club mainly for its group classes. Exercising with an instructor and other people keeps me motivated, which online videos cannot do.\nI would like to suggest some alternatives. Perhaps the gym could close earlier at weekends, when it is quieter, but remain open later on weekdays. In addition, the club could offer a small discount to members who choose online sessions.\nI hope you will consider these suggestions.\nYours faithfully,\nLinh Nguyen' },
          tips: 'Thư cho bạn: mở "Hi + tên", dùng từ rút gọn (I’m, that’s), câu cảm thán, giọng thân mật, kết ngắn gọn. Thư cho quản lý: mở "Dear Sir or Madam", không viết tắt, nêu cảm xúc lịch sự (I am disappointed), chia đoạn với Firstly/Secondly, đưa đề xuất cụ thể (I would like to suggest...), kết "Yours faithfully" + họ tên đầy đủ.' }
  },

  /* ===== SPEAKING ===== */
  speaking: {
    p1: { qs: ['Please tell me about your family.', 'What do you usually do at the weekend?', 'Tell me about the place where you work or study.'],
          samples: [
            'There are four people in my family: my parents, my younger brother and me. My father is an engineer and my mother runs a small shop. We are very close, and we always have dinner together on Sundays.',
            'At the weekend I usually relax at home on Saturday morning, and then I meet my friends in the afternoon. We often go to the cinema or play badminton. On Sundays I visit my grandparents in the countryside.',
            'I study at a university in the city centre. The campus is quite old, but the library is modern and comfortable, so I spend a lot of time there. The best thing about it is the friendly teachers.'
          ] },
    p2: { img: { q: 'students doing science experiment classroom', alt: 'Học sinh làm thí nghiệm khoa học trong phòng học' },
          qs: ['Describe this picture.', 'Do you think science is an important school subject? Why?', 'Tell me about a teacher who helped you.'],
          samples: [
            'This picture shows a group of students doing a science experiment in a classroom. They are wearing white coats and safety glasses. One girl is pouring a liquid into a glass tube while the others are watching carefully. In the background, there is a teacher who seems to be explaining something. They all look interested and focused.',
            'Yes, I think science is very important. It teaches students to ask questions, test their ideas and think logically. Also, science helps us understand everyday things, like health, technology and the environment, so it is useful even for people who do not become scientists.',
            'When I was in secondary school, my English teacher helped me a lot. I was very shy and afraid of speaking, but she encouraged me to join the English club and gave me extra practice after class. Thanks to her, I became much more confident.'
          ] },
    p3: { imgs: [ { q: 'crowded commuter train rush hour', alt: 'Tàu điện đông nghẹt người đi làm giờ cao điểm' }, { q: 'person cycling to work city bike lane', alt: 'Một người đạp xe đi làm trên làn đường dành cho xe đạp trong thành phố' } ],
          qs: ['Tell me what you see in the two pictures.', 'Which way of travelling to work would you prefer? Why?', 'How could cities encourage people to leave their cars at home?'],
          samples: [
            'The first picture shows a very crowded train during the rush hour. Many people are standing close together and some look tired. The second picture shows a man cycling along a bike lane in a city. He looks relaxed and the street seems quite quiet. Both pictures show people travelling to work, but the experience looks very different.',
            'I would prefer to cycle to work, as long as the distance is not too far. Cycling is good for my health and it is cheaper than the train. On a crowded train I would feel stressed, whereas on a bike I can enjoy the fresh air. However, in bad weather the train would be more practical.',
            'First, cities should make public transport cheaper, faster and more reliable. Second, they could build more safe bike lanes so that people are not afraid to cycle. Finally, increasing parking charges in the city centre might also persuade drivers to leave their cars at home.'
          ] },
    p4: { img: { q: 'family watching film together living room', alt: 'Một gia đình cùng xem phim trong phòng khách' },
          qs: ['Tell me about a time when you watched a film or show that you really enjoyed.', 'How did you feel while you were watching it?', 'Why do you think people enjoy watching films together?'],
          sample: 'I would like to talk about a time last winter when I watched an animated film with my whole family. It was a Saturday evening, and my little brother had chosen a film about a young girl who travels through a magical forest to save her village. At first, I thought it would be a children’s film and that I would be bored, but I was completely wrong. The story was clever and funny, and the music was beautiful.\nWhile I was watching it, I felt relaxed and happy, and towards the end I was actually quite emotional. My mother even cried a little, which made everybody laugh. I also felt grateful, because we are all very busy and we rarely spend a whole evening together.\nI think people enjoy watching films together because it creates a shared experience. You laugh at the same moments, you discuss the story afterwards, and you create memories. Watching alone can be enjoyable too, but watching with the people you love makes it much more special.' }
  }
});
