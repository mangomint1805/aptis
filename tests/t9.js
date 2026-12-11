APTIS.add({
  id: 't9',
  title: 'Practice Test 9',
  theme: 'Lễ hội văn hoá, tình nguyện, điện ảnh, công nghệ, nơi làm việc',

  /* ===== CORE: GRAMMAR ===== */
  grammar: [
    // A1
    { q: `Listen! Someone ___ at the front door.`, o: [`knock`, `is knocking`, `knocks`], a: 1,
      ex: `"Listen!" → việc đang xảy ra ngay lúc nói → hiện tại tiếp diễn "is knocking".` },
    { q: `We love our new flat. ___ kitchen is big and sunny.`, o: [`Its`, `It's`, `It`], a: 0,
      ex: `Đứng trước danh từ "kitchen" → tính từ sở hữu "Its" (của nó). "It's" = It is.` },
    { q: `The festival starts ___ 10 a.m. on Saturday.`, o: [`on`, `in`, `at`], a: 2,
      ex: `Trước giờ cụ thể (10 a.m.) dùng "at".` },
    { q: `A: ___ do you go to the cinema?  B: About once a month.`, o: [`How often`, `How long`, `How much`], a: 0,
      ex: `Câu trả lời "once a month" (mỗi tháng một lần) → hỏi tần suất: How often.` },
    { q: `We ___ to the beach with our cousins last weekend.`, o: [`go`, `goes`, `went`], a: 2,
      ex: `Có "last weekend" → quá khứ đơn: went.` },
    // A2
    { q: `I'm going ___ my cousin at the airport tomorrow.`, o: [`meet`, `to meet`, `meeting`], a: 1,
      ex: `be going to + V nguyên mẫu → going to meet.` },
    { q: `This is the ___ film I have ever seen. I almost left after twenty minutes.`, o: [`worse`, `baddest`, `worst`], a: 2,
      ex: `"the ... I have ever seen" → so sánh nhất; bad → worst (bất quy tắc). Không có "baddest".` },
    { q: `A: Have you finished your homework?  B: No, not ___.`, o: [`already`, `yet`, `still`], a: 1,
      ex: `Câu phủ định ngắn với hiện tại hoàn thành → "not yet" (chưa).` },
    { q: `Visitors ___ take photos inside the museum. There's a sign that says "No cameras".`, o: [`mustn't`, `don't have to`, `needn't`], a: 0,
      ex: `Có biển "No cameras" → bị cấm → mustn't. "don't have to / needn't" chỉ là không bắt buộc.` },
    { q: `We were really tired, ___ we went home early.`, o: [`because`, `but`, `so`], a: 2,
      ex: `Mệt (nguyên nhân) → về sớm (kết quả) → so.` },
    // B1
    { q: `During the festival, all volunteers ___ a free lunch every day.`, o: [`are given`, `give`, `are giving`], a: 0,
      ex: `Tình nguyện viên "được cho" bữa trưa → bị động hiện tại đơn: are given.` },
    { q: `He told me that he ___ the film the week before.`, o: [`has seen`, `had seen`, `sees`], a: 1,
      ex: `Câu tường thuật, việc xảy ra trước thời điểm nói "the week before" → lùi về quá khứ hoàn thành: had seen.` },
    { q: `She is interested ___ as a volunteer at the film festival.`, o: [`to work`, `work`, `in working`], a: 2,
      ex: `be interested in + V-ing → "in working".` },
    { q: `If you don't water plants, they ___.`, o: [`die`, `would die`, `died`], a: 0,
      ex: `Điều luôn đúng → câu điều kiện loại 0: If + hiện tại đơn, hiện tại đơn → die.` },
    { q: `You'd better ___ an umbrella. It looks like rain.`, o: [`to take`, `taking`, `take`], a: 2,
      ex: `had better ('d better) + V nguyên mẫu không "to" → take.` },
    // B2
    { q: `By next June, I ___ at this company for ten years.`, o: [`will work`, `will have worked`, `am working`], a: 1,
      ex: `"By next June ... for ten years" → hành động hoàn tất tính đến một mốc tương lai → tương lai hoàn thành: will have worked.` },
    { q: `The road is wet. It ___ rained during the night.`, o: [`must have`, `should have`, `can't have`], a: 0,
      ex: `Suy đoán chắc chắn về quá khứ dựa trên bằng chứng (đường ướt) → must have. "can't have" mâu thuẫn với bằng chứng.` },
    { q: `I'd rather you ___ smoke in the house, if you don't mind.`, o: [`don't`, `didn't`, `won't`], a: 1,
      ex: `would rather + chủ ngữ khác + quá khứ đơn (nói về hiện tại) → didn't.` },
    { q: `The manager made us ___ the whole report again.`, o: [`to write`, `writing`, `write`], a: 2,
      ex: `make somebody do something (chủ động, không có "to") → write.` },
    { q: `The more you practise, ___ you will become.`, o: [`the more confident`, `more confident`, `the most confident`], a: 0,
      ex: `Cấu trúc "càng ... càng": The + so sánh hơn ..., the + so sánh hơn ... → the more confident.` },
    // C1
    { q: `Only after the film had finished ___ that she had left her bag in the cinema.`, o: [`she realised`, `did she realise`, `she did realise`], a: 1,
      ex: `"Only after ..." đứng đầu câu → đảo trợ động từ lên trước chủ ngữ: did she realise.` },
    { q: `___ the festival been better advertised, far more people would have come.`, o: [`Had`, `If`, `Should`], a: 0,
      ex: `Điều kiện loại 3 dạng đảo: Had + chủ ngữ + V3 = If + chủ ngữ + had + V3. Vế sau "would have come" cho biết là loại 3. "If" thì phải có "had"; "Should" dùng cho điều kiện loại 1.` },
    { q: `The community centre, ___ volunteers worked for months, finally opened last week.`, o: [`which`, `on which`, `that`], a: 1,
      ex: `work on something → giới từ "on" đưa lên trước đại từ quan hệ: on which. Sau dấu phẩy không dùng "that".` },
    { q: `The director is believed ___ the country last year.`, o: [`to leave`, `to have left`, `having left`], a: 1,
      ex: `Bị động tường thuật: is believed + to have + V3 khi việc xảy ra trước thời điểm hiện tại (last year) → to have left.` },
    { q: `Little ___ that her small student film would one day win an international prize.`, o: [`she knew`, `knew she`, `did she know`], a: 2,
      ex: `"Little" đứng đầu câu mang nghĩa phủ định → đảo ngữ với trợ động từ: did she know.` }
  ],

  /* ===== CORE: VOCABULARY ===== */
  vocab: [
    { type: 'synonym',
      instr: 'Select a word from the list that has the most similar meaning to the word on the left.',
      prompts: [`famous`, `assist`, `difficult`, `repair`, `enormous`],
      options: [`fix`, `hard`, `well-known`, `easy`, `help`, `giant`, `break`, `hurt`, `tiny`, `hidden`],
      a: [2, 4, 1, 0, 5],
      ex: [`famous = well-known (nổi tiếng); "hidden" là trái nghĩa`, `assist = help (giúp đỡ)`, `difficult = hard (khó); "easy" là trái nghĩa`, `repair = fix (sửa chữa); "break" là làm hỏng`, `enormous = giant (khổng lồ); "tiny" là trái nghĩa`] },
    { type: 'sentence',
      instr: 'Finish each sentence using a word from the drop-down list.',
      prompts: [
        `Please ___ your phone off before the film starts.`,
        `I ___ a lot of photos at the festival last weekend.`,
        `Can you ___ me your charger? My battery is nearly dead.`,
        `We ___ the whole evening dancing in the square.`,
        `It's raining heavily, so the outdoor concert has been ___.`
      ],
      options: [`spent`, `borrow`, `turn`, `took`, `cancelled`, `lend`, `made`, `put`, `passed`, `opened`],
      a: [2, 3, 5, 0, 4],
      ex: [`turn your phone off: tắt điện thoại`, `take photos → quá khứ took (chụp ảnh); không dùng "made"`, `lend me (cho tôi mượn). "borrow" là đi mượn: Can I borrow your charger?`, `spend time doing something → spent the evening dancing`, `Trời mưa to → buổi hoà nhạc ngoài trời bị huỷ (cancelled)`] },
    { type: 'definition',
      instr: 'Select a word from the list that matches the definition.',
      prompts: [
        `a person who performs in films or plays`,
        `the written words of a film or play that the actors say`,
        `a person who gives their time to help others without being paid`,
        `a small piece of software that you download onto your phone`,
        `a public celebration, often lasting several days, with music, food or other events`
      ],
      options: [`script`, `audience`, `festival`, `actor`, `website`, `volunteer`, `director`, `app`, `employee`, `stage`],
      a: [3, 0, 5, 7, 2],
      ex: [`actor: diễn viên; "director" là đạo diễn`, `script: kịch bản (lời thoại viết sẵn)`, `volunteer: tình nguyện viên (không nhận lương); "employee" là nhân viên có lương`, `app: ứng dụng tải về điện thoại; "website" thì mở bằng trình duyệt`, `festival: lễ hội`] },
    { type: 'sentence',
      instr: 'Complete each sentence using a word from the drop-down list.',
      prompts: [
        `The team worked late every night to ___ the deadline.`,
        `Her first novel received excellent ___ from critics.`,
        `Please don't ___ the speaker while she is talking.`,
        `The new software will ___ staff to work from anywhere.`,
        `He was ___ to discover that his flight had been cancelled for the second time.`
      ],
      options: [`enable`, `reviews`, `delighted`, `interrupt`, `prevent`, `meet`, `furious`, `rewards`, `interfere`, `reach`],
      a: [5, 1, 3, 0, 6],
      ex: [`meet the deadline: kịp hạn chót (cụm cố định); không nói "reach the deadline"`, `reviews: bài nhận xét, đánh giá của giới phê bình`, `interrupt the speaker: ngắt lời; "interfere" phải đi với "with"`, `enable somebody to do: giúp ai có thể làm gì; "prevent" đi với "from"`, `Chuyến bay bị huỷ lần hai → tức giận (furious), không thể là "delighted" (vui mừng)`] },
    { type: 'collocation',
      instr: 'Select a word from the list that is most often used with the word on the left.',
      prompts: [`do`, `catch`, `keep`, `strong`, `give`],
      options: [`speech`, `research`, `rain`, `cold`, `secret`, `coffee`, `mistake`, `photo`, `noise`, `fast`],
      a: [1, 3, 4, 5, 0],
      ex: [`do research: nghiên cứu`, `catch a cold: bị cảm lạnh`, `keep a secret: giữ bí mật`, `strong coffee: cà phê đặc; mưa to là "heavy rain", không phải "strong rain"`, `give a speech: phát biểu, diễn thuyết`] }
  ],

  /* ===== READING ===== */
  reading: {
    p1: {
      title: 'Read the email from Emma to her friend. Choose one word from the list for each gap.',
      text: `Hi Sophie,\nHow are you? I spent Sunday at my grandmother's house. She has just [1] a new smartphone, but she doesn't know how to use it yet. I showed her how to [2] photos to our family group, and now she sends us pictures of her garden every day! She is very [3] with it. Next week I'm going to teach her how to make video [4]. She lives quite [5] from us, so it will be nice to see her face more often.\nLove,\nEmma`,
      gaps: [
        { o: [`bought`, `sold`, `paid`], a: 0, ex: `Bà vừa có điện thoại mới nhưng chưa biết dùng → vừa mua (bought). "paid" cần "for".` },
        { o: [`say`, `send`, `speak`], a: 1, ex: `send photos to the group: gửi ảnh vào nhóm.` },
        { o: [`angry`, `bored`, `happy`], a: 2, ex: `Bà gửi ảnh mỗi ngày → rất vui (happy with it).` },
        { o: [`games`, `calls`, `songs`], a: 1, ex: `make video calls: gọi video, khớp với "see her face more often".` },
        { o: [`far`, `near`, `close`], a: 0, ex: `Gọi video để thấy mặt bà thường xuyên hơn → bà sống xa (far from us).` }
      ]
    },
    p2: [
      { title: 'The order of the sentences in the text has been mixed up. Put them in the right order.',
        topic: `A cultural festival`,
        first: `Every September, our town holds a two-day festival to celebrate the many cultures of the people who live here.`,
        sents: [
          `The idea came from a group of neighbours who wanted to share food and music from their home countries.`,
          `In its first year, the event had only ten stalls and a small stage in the local park.`,
          `Since then, it has grown so much that it now fills the whole town centre.`,
          `This year, more than thirty thousand visitors came to try dishes from over forty countries.`,
          `Because of this success, the organisers are now planning to add a third day next year.`
        ],
        ex: `"The idea" = ý tưởng tổ chức lễ hội ở câu đầu → "In its first year" (năm đầu tiên) → "Since then" (từ đó đến nay lớn dần) → "This year" (năm nay) → "this success" chỉ con số 30.000 khách ở câu trước.` },
      { title: 'The order of the sentences in the story has been mixed up. Put them in the right order.',
        topic: `A group presentation`,
        first: `Last month, four students in my business class were asked to give a group presentation about a local company.`,
        sents: [
          `At our first meeting, we chose a small coffee shop that had recently opened near the university.`,
          `We then divided the work so that each person would research one part of the business.`,
          `Mine was marketing, so I interviewed the owner about how she advertised on social media.`,
          `A week before the deadline, we put all our parts together and practised the presentation twice.`,
          `On the day itself, everything went smoothly, and our teacher said it was the best-organised talk in the class.`
        ],
        ex: `Buổi họp đầu chọn công ty → "then" chia việc, mỗi người "one part" → "Mine" = phần của tôi → ghép các phần ("our parts") trước hạn → "On the day itself" (ngày thuyết trình).` }
    ],
    p3: {
      title: 'Four people respond in the comments section of an online magazine article about volunteering. Read the texts and then answer the questions below.',
      people: [
        { name: 'Grace', text: `I started volunteering at a children's hospital when I was at university, mainly because I thought it would look good on my CV. To be honest, that was the only reason at first. But after a few months, I realised how much I enjoyed it. Reading stories to sick children and seeing them smile made me feel useful in a way that my studies never did. It also showed me what I wanted to do with my life: I'm now training to be a nurse. Volunteering is a great way to find out what you are good at.` },
        { name: 'Ahmed', text: `I have mixed feelings about volunteering. Of course, helping others is a good thing. But I've noticed that some large organisations now use volunteers to do work that used to be done by paid staff, such as running shops or answering phones. That doesn't seem fair to me, especially when so many young people are struggling to find jobs. I still volunteer myself – I coach a football team for teenagers on Saturday mornings – but I think the government should make sure that volunteering never replaces proper employment.` },
        { name: 'Sophie', text: `Since I retired two years ago, I have belonged to a group that cleans up the beaches near my town once a month. I'll admit that I didn't think much about pollution before, but now I'm shocked by the amount of plastic we collect. What I love most, though, is the people. I live alone, and I used to go for days without having a proper conversation. Now I have a whole group of friends of all ages. Some of the younger members have even taught me how to edit videos on my phone!` },
        { name: 'Martin', text: `Many people tell me they would love to volunteer but simply don't have the time. I understand, because I work long hours too. However, volunteering doesn't have to mean giving up every weekend. I help a small charity by checking the English on their website for an hour or two a month, and I can do it from my kitchen table whenever I'm free. My company also gives every employee two paid days a year to volunteer. Small amounts of help, if enough people give them, really add up.` }
      ],
      items: [
        { q: 'Who admits that their first reason for volunteering was not to help others?', a: 0, ex: `Grace: ban đầu làm vì "it would look good on my CV" và "that was the only reason at first".` },
        { q: 'Who thinks volunteers are sometimes used instead of paid workers?', a: 1, ex: `Ahmed: tổ chức dùng tình nguyện viên làm việc "that used to be done by paid staff".` },
        { q: 'Who says volunteering has made them feel less lonely?', a: 2, ex: `Sophie sống một mình, trước đây nhiều ngày không nói chuyện với ai, giờ có "a whole group of friends".` },
        { q: 'Who says it is possible to volunteer without leaving home?', a: 3, ex: `Martin kiểm tra tiếng Anh cho website "from my kitchen table" (tại nhà).` },
        { q: 'Who has learnt a new skill from other volunteers?', a: 2, ex: `Sophie: các thành viên trẻ dạy bà "how to edit videos on my phone".` },
        { q: 'Who believes the government should take action?', a: 1, ex: `Ahmed: "the government should make sure that volunteering never replaces proper employment". Martin nhắc công ty của anh, không nhắc chính phủ.` },
        { q: 'Who says volunteering helped them choose a career?', a: 0, ex: `Grace: tình nguyện cho cô biết muốn làm gì, giờ đang học làm y tá.` }
      ]
    },
    p4: {
      title: 'Read the passage quickly. Choose a heading for each numbered paragraph from the drop-down box. There is one more heading than you need.',
      topic: 'The history of cinema',
      paras: [
        `Long before the first cinema opened, inventors were trying to make pictures move. In 1878, the photographer Eadweard Muybridge used a row of cameras to take quick photographs of a running horse. When the pictures were shown one after another, the horse appeared to gallop. Over the next twenty years, several inventors built machines that could record and show moving images. In December 1895, the Lumière brothers held one of the first public film shows for a paying audience in Paris. Their films were less than a minute long and showed everyday scenes, such as workers leaving a factory.`,
        `For the next thirty years, films had pictures but no recorded sound. Actors had to tell the story through their faces and bodies, and short lines of written text appeared on the screen to explain what characters were saying. However, cinemas were rarely silent. Most had a pianist, and the larger ones had a full orchestra, playing music that matched the action on the screen. Comedy was especially popular, and stars such as Charlie Chaplin became famous all over the world, partly because audiences did not need to understand any particular language.`,
        `Everything changed in 1927, when The Jazz Singer became the first feature-length film in which audiences could hear actors speak and sing. It was a huge success, and the studios quickly realised that sound was the future. Within a few years, almost every new film had recorded dialogue, and cinemas spent large sums of money on new equipment. The change was not easy for everyone. A number of silent-film stars found that their voices did not suit the new technology, but for most of the industry, sound brought bigger audiences than ever before.`,
        `Some early filmmakers had painted colour onto their films by hand, one frame at a time, but the results were slow to produce and often looked unnatural. In the 1930s, a process called Technicolor made it possible to record bright, realistic colours with the camera itself. Films such as The Wizard of Oz, released in 1939, amazed audiences with their rich colours. Even so, the process was expensive and complicated, so many films continued to be made in black and white until the 1960s.`,
        `From the 1920s to the late 1940s, Hollywood was controlled by a small number of large companies. These studios employed their own writers, directors and actors on long contracts, and they decided which films stars would appear in. Many of them also owned chains of cinemas, which meant they could make a film and then guarantee that it would be shown. Some studios produced more than fifty films a year. This period is often called the golden age of Hollywood.`,
        `In the 1950s, a serious threat to cinema appeared: television. As more families bought a TV set, they found it easier and cheaper to stay at home for their entertainment, and cinema audiences fell sharply. To win people back, the film industry tried to offer things that a small screen could not. Films became wider and more spectacular, some were shown in 3D, and drive-in cinemas, where people watched from their cars, became popular in the United States.`,
        `Towards the end of the twentieth century, computers began to transform filmmaking. In 1995, Toy Story became the first feature film to be made entirely with computer animation, and soon computer effects were being used to create everything from dinosaurs to entire cities. Today, most films are shot and shown digitally, and many people watch them on streaming services at home. Some critics have predicted the end of the cinema, yet every year millions of people still choose to watch new films on the big screen.`
      ],
      headings: [
        `A new rival in the living room`,
        `Films without voices`,
        `Computers change everything`,
        `From still photographs to moving images`,
        `The stars who lost their jobs`,
        `Adding colour to the screen`,
        `The power of the big studios`,
        `Learning to talk`
      ],
      a: [3, 1, 7, 5, 6, 0, 2],
      ex: [
        `Đoạn 1: Muybridge chụp ảnh ngựa chạy, anh em Lumière chiếu phim đầu tiên → từ ảnh tĩnh đến hình ảnh chuyển động.`,
        `Đoạn 2: phim chưa có tiếng thoại, diễn viên diễn bằng nét mặt, có nhạc sống → phim không có giọng nói.`,
        `Đoạn 3: The Jazz Singer (1927) – phim đầu tiên khán giả nghe được diễn viên nói → phim "học nói". Có một câu về ngôi sao phim câm mất việc nhưng chỉ là chi tiết phụ → "The stars who lost their jobs" là tiêu đề thừa (bẫy).`,
        `Đoạn 4: tô màu bằng tay, rồi Technicolor, The Wizard of Oz → thêm màu cho màn ảnh.`,
        `Đoạn 5: vài hãng lớn kiểm soát Hollywood, giữ diễn viên bằng hợp đồng dài, sở hữu rạp → quyền lực của các hãng phim lớn.`,
        `Đoạn 6: TV xuất hiện, gia đình ở nhà xem, khán giả rạp giảm → đối thủ mới trong phòng khách.`,
        `Đoạn 7: Toy Story, hiệu ứng máy tính, phim kỹ thuật số → máy tính thay đổi mọi thứ.`
      ]
    }
  },

  /* ===== LISTENING ===== */
  listening: {
    p1: [
      { q: 'Which day will the film club meet this week?', o: ['Thursday', 'Friday', 'Saturday'], a: 0,
        script: [['bf_emma', `Hi Jack, it's Anna from the film club. Just to let you know, we usually meet on Friday, but this week the room isn't free, so we're meeting on Thursday instead, at the same time. And don't forget the trip to the cinema on Saturday. See you soon!`]],
        ex: `Thường họp thứ Sáu nhưng tuần này "meeting on Thursday instead". Thứ Bảy là buổi đi rạp.` },
      { q: 'What does the man want to buy?', o: ['some headphones', 'a phone case', 'a charger'], a: 2,
        script: [
          ['bm_george', `Excuse me, I need a charger for this phone. I left mine at the hotel.`],
          ['bf_lily', `Of course, they're just here. Would you like a phone case or some headphones as well? They're on special offer this week.`],
          ['bm_george', `No, thanks. My case is fine, and I've already got good headphones. Just the charger, please.`]
        ],
        ex: `Anh ấy cần "a charger". Ốp điện thoại và tai nghe là người bán gợi ý nhưng anh từ chối.` },
      { q: 'How many people are coming to the party?', o: ['eight', 'twelve', 'fifteen'], a: 1,
        script: [
          ['bf_alice', `How many people are coming to your birthday party on Saturday?`],
          ['bm_lewis', `Well, I invited fifteen, but three of them can't come because they're away. So there'll be twelve of us. That's still much better than last year – only eight people came!`]
        ],
        ex: `Mời 15, 3 người không đến được → 12. Con số 8 là năm ngoái.` },
      { q: 'Where were the woman’s keys?', o: ['in her bag', 'in the car', 'on the kitchen table'], a: 1,
        script: [
          ['bf_isabella', `I can't find my keys anywhere. They're not on the kitchen table, where I usually leave them, and I've looked in my bag twice.`],
          ['bm_daniel', `Hang on, I've just been out to the car. Are these yours? They were on the front seat.`],
          ['bf_isabella', `Oh, thank goodness! Yes, they are.`]
        ],
        ex: `Chìa khoá ở "the front seat" trong xe. Bàn bếp và túi xách là chỗ cô đã tìm nhưng không thấy.` },
      { q: 'What time does the museum close today?', o: ['4.30', '5.00', '6.00'], a: 0,
        script: [['bm_fable', `Good morning and welcome to the City Museum. Please note that although the museum normally closes at six o'clock, today it will close at half past four because of a private event. The café on the ground floor will stay open until five. Thank you, and enjoy your visit.`]],
        ex: `Hôm nay đóng cửa lúc "half past four" = 4.30. 6.00 là giờ đóng cửa thường ngày, 5.00 là giờ quán cà phê đóng.` },
      { q: 'What is the woman’s job now?', o: ['a teacher', 'a nurse', 'a web designer'], a: 2,
        script: [
          ['bm_lewis', `It's great to see you again! Are you still teaching at the primary school?`],
          ['bf_emma', `No, I stopped teaching about two years ago. I trained as a nurse for a while, but it wasn't really for me. Now I design websites for small companies, and I love it.`]
        ],
        ex: `Hiện nay cô "design websites" → nhà thiết kế web. Giáo viên là việc cũ, y tá chỉ học một thời gian.` },
      { q: 'What does the woman suggest doing this evening?', o: ['going to the cinema', 'eating at a restaurant', 'staying at home'], a: 2,
        script: [
          ['bm_george', `Shall we go to the cinema tonight?`],
          ['bf_alice', `I checked, and there's nothing good on this week. And restaurants are always so expensive on Saturdays. Why don't we just order a pizza and watch something at home?`],
          ['bm_george', `Fine by me.`]
        ],
        ex: `Cô ấy đề xuất "order a pizza and watch something at home" → ở nhà. Rạp phim là ý của người đàn ông; nhà hàng thì đắt.` },
      { q: 'How much did the woman pay for her laptop?', o: ['£350', '£400', '£450'], a: 1,
        script: [
          ['bm_daniel', `Nice laptop! Was it expensive?`],
          ['bf_lily', `It was four hundred and fifty pounds in the shop, but I found it online for fifty pounds less. I nearly bought a tablet instead – that was three hundred and fifty – but I need a proper keyboard for work.`]
        ],
        ex: `450 trừ 50 = 400 bảng. 450 là giá ở cửa hàng; 350 là giá máy tính bảng cô không mua.` },
      { q: 'What is wrong with the man’s laptop?', o: ['the screen', 'the battery', 'the keyboard'], a: 0,
        script: [['bm_lewis', `Hi Kate, it's Ollie. I can't send you the report today, sorry – my laptop's at the repair shop again. It's not the battery this time; they replaced that last month. The keyboard's a bit old, but it still works. The problem is the screen – it keeps going completely black. They say it'll be ready tomorrow.`]],
        ex: `"The problem is the screen". Pin đã thay tháng trước, bàn phím cũ nhưng vẫn dùng được.` },
      { q: 'Why has the concert been moved?', o: ['Not enough tickets were sold.', 'The singer is ill.', 'Bad weather is expected.'], a: 2,
        script: [['bf_isabella', `Here is an announcement for everyone with tickets for tonight's open-air concert in Riverside Park. The concert will now take place indoors at the town hall. Ticket sales have been excellent, and the singer is in great health, so the show will go ahead. The change is simply because strong winds and heavy rain are forecast for this evening.`]],
        ex: `Lý do: "strong winds and heavy rain are forecast". Vé bán rất chạy và ca sĩ khoẻ → hai phương án kia sai.` },
      { q: 'What does the man think about online meetings?', o: ['They last too long.', 'It is hard to concentrate in them.', 'They save the company money.'], a: 1,
        script: [
          ['bf_emma', `Do you prefer online meetings to meeting in the office?`],
          ['bm_fable', `Not really. They don't go on any longer than normal meetings, and I know the company saves money on travel. But personally, I find it really hard to stay focused when I'm looking at a screen full of faces. I always end up checking my emails.`]
        ],
        ex: `Ý kiến riêng của anh: "hard to stay focused" → khó tập trung. Anh nói họp không dài hơn; tiết kiệm tiền là điều anh biết, không phải nhận xét chính.` },
      { q: 'How does the woman feel about the festival?', o: ['nervous', 'proud', 'annoyed'], a: 0,
        script: [
          ['bm_daniel', `You must be really proud. You've organised all the food stalls for the festival!`],
          ['bf_alice', `Ask me again after Saturday! I'm not annoyed with anyone – everyone's been really helpful. But I can't stop worrying that something will go wrong. What if it rains, or half the stalls don't turn up?`]
        ],
        ex: `"can't stop worrying that something will go wrong" → lo lắng (nervous). "proud" là lời người đàn ông; cô nói rõ "not annoyed".` },
      { q: 'What does the man like most about his new job?', o: ['The pay is better.', 'His colleagues are friendlier.', 'He has more freedom.'], a: 2,
        script: [
          ['bf_lily', `So, how's the new job? Better money, I hope?`],
          ['bm_george', `Actually, the pay is about the same as before. And the people are nice, but my old colleagues were friendly too. What I really love is that nobody tells me how to do my work. I can organise my own day however I like.`]
        ],
        ex: `"nobody tells me how to do my work ... organise my own day" → tự do hơn. Lương như cũ, đồng nghiệp cũ cũng thân thiện.` }
    ],
    p2: {
      title: 'Four people are talking about listening to music. Complete the sentences, then choose the answer from the list. Use each answer once only. There are more answers than you need.',
      options: [
        'listens to music to help them concentrate.',
        'prefers listening to music with other people.',
        'uses music to make exercise easier.',
        'has started listening to older music.',
        'listens to music to help them fall asleep.',
        'listens to music much less than before.'
      ],
      speakers: [
        { script: [['bf_lily', `I always have music on when I'm studying or writing reports. It has to be music without words, though – usually piano or film soundtracks – because if there's singing, I start listening to the lyrics instead of working. With the right music, I can sit at my desk for three hours without looking at my phone. Some of my friends use music to get to sleep, but that doesn't work for me at all.`]],
          a: 0, ex: `Nghe nhạc không lời khi học/làm việc để không xao nhãng → giúp tập trung. Nhạc để ngủ là của bạn cô, không phải cô.` },
        { script: [['bm_lewis', `I started running last year, and honestly I don't think I'd have kept going without my playlist. I choose songs with a fast beat, and somehow my legs just follow the rhythm. When a really good song comes on near the end of a run, I forget how tired I am. My dad keeps telling me to listen to the bands he liked in the seventies, but I'm not interested.`]],
          a: 2, ex: `Danh sách nhạc nhịp nhanh giúp chạy bộ đỡ mệt → dùng nhạc để tập thể dục dễ hơn. Nhạc thập niên 70 là bố gợi ý nhưng anh không nghe (bẫy).` },
        { script: [['bf_alice', `When I was a student, I had headphones in all day, and I used to fall asleep listening to albums. Since I had my two children, though, that's completely changed. The house is noisy enough already! These days I mostly listen to podcasts or the news in the car, and I probably only hear a few songs a week. I do miss it sometimes.`]],
          a: 5, ex: `Trước nghe cả ngày, giờ "only hear a few songs a week" → nghe ít hơn trước nhiều. Nghe nhạc để ngủ là thói quen ngày xưa (bẫy).` },
        { script: [['bm_daniel', `For me, music is something to share. I go to concerts whenever I can afford it, and on Friday nights a few friends come round and we take turns choosing songs. Listening alone on headphones just feels a bit lonely to me. I can't work with music on either – I find it distracting – so I keep it for the evenings and weekends.`]],
          a: 1, ex: `Thích đi hoà nhạc và nghe cùng bạn bè, nghe một mình thấy cô đơn → thích nghe cùng người khác. Anh nói không thể vừa làm việc vừa nghe nhạc.` }
      ]
    },
    p3: {
      title: 'Listen to two people discussing children, teenagers and technology. Read the opinions below and decide whose opinion matches the statements: the man, the woman, or both the man and the woman.',
      script: [
        ['bf_emma', `I read today that children under five shouldn't spend more than an hour a day looking at screens. Do you think that's right?`],
        ['bm_george', `Definitely. My nephew is four, and if he's on a tablet for too long, he gets really bad-tempered. Small children need to be playing and talking to people.`],
        ['bf_emma', `I agree completely. It's teenagers I find more complicated. My daughter's school wants to ban phones for the whole school day, and I think it's a brilliant idea. She might actually talk to her friends at lunchtime.`],
        ['bm_george', `I'm not so sure. Lots of parents want to be able to contact their kids, and phones can be useful in lessons, for research, for example. I'd rather schools taught students to use them sensibly.`],
        ['bf_emma', `Maybe. So what worries you most, then?`],
        ['bm_george', `Social media, honestly. Teenagers compare themselves with perfect photos all day long, and I think it's making a lot of them anxious and unhappy.`],
        ['bf_emma', `I think that's a bit exaggerated. Most teenagers I know just use it to chat with their friends, and they seem fine. It's not that different from us spending hours on the phone when we were young.`],
        ['bm_george', `Perhaps. But one thing I'm sure about is that kids need to understand technology properly – coding, how apps actually work. Those skills will matter in almost every job in the future.`],
        ['bf_emma', `But do they really need lessons in that? They pick it up so quickly on their own. I'd rather schools spent the time on reading and sport.`]
      ],
      items: [
        { q: 'Young children should spend only a short time on screens.', a: 'B', ex: `Chị hỏi, anh nói "Definitely", chị đáp "I agree completely" → cả hai.` },
        { q: 'Phones should not be allowed at school.', a: 'W', ex: `Chị gọi lệnh cấm là "a brilliant idea"; anh "not so sure", muốn dạy dùng hợp lý → chỉ người phụ nữ.` },
        { q: 'Social media is damaging young people’s happiness.', a: 'M', ex: `Anh: mạng xã hội khiến nhiều teen "anxious and unhappy"; chị cho là "exaggerated" → chỉ người đàn ông.` },
        { q: 'Schools should teach children how technology works.', a: 'M', ex: `Anh muốn trẻ học lập trình, cách ứng dụng hoạt động; chị cho rằng trẻ tự học được, nên dành giờ cho đọc và thể thao.` }
      ]
    },
    p4: [
      { title: 'Listen to a woman talking on a radio programme about starting a podcast and answer the questions.',
        script: [['bf_isabella', `When people ask me how my podcast began, they usually expect to hear about some big plan. In fact, it started almost by accident. I'd been working as a librarian for years, and I kept finding amazing stories about our town in old newspapers. My friends got tired of hearing about them, so I thought: why not record them for anyone who's interested? Some people assume I did it to make money. I didn't, and even now it only just pays for itself. And I was terrified of speaking in public, so it certainly wasn't to build my confidence, although that has been a nice side effect. The biggest surprise has been how little equipment you need. I began with a forty-pound microphone and free editing software, and I still use the same microphone today. What really matters, I've learnt, is not perfect sound quality but consistency. In my first year, I published episodes whenever I felt like it, and the number of listeners stayed tiny, even after I'd told all my friends about it. When I started releasing a new episode every Tuesday without fail, my audience doubled in three months. Listeners like to know when to expect you.`]],
        qs: [
          { q: 'Why did the speaker start her podcast?', o: ['to earn some extra money', 'to become more confident at speaking', 'to share stories she had found'], a: 2,
            ex: `Cô tìm được nhiều câu chuyện về thị trấn trong báo cũ và muốn ghi âm cho người quan tâm. Cô nói rõ không vì tiền; tự tin hơn chỉ là "side effect".` },
          { q: 'What helped her podcast to grow?', o: ['publishing episodes on a regular schedule', 'buying better recording equipment', 'telling her friends about it'], a: 0,
            ex: `Phát hành đều đặn mỗi thứ Ba → khán giả tăng gấp đôi. Cô vẫn dùng micro cũ; kể cho bạn bè mà lượng nghe vẫn ít.` }
        ] },
      { title: 'Listen to part of a talk about professionalism at work and answer the questions.',
        script: [['bm_daniel', `When we talk about professionalism, many people immediately think of appearance: a smart suit, a tidy desk. Clothes certainly matter in some jobs, but in our research with over two hundred managers, appearance came surprisingly low on the list. Technical skills also mattered less than you might expect. What managers valued above everything else was reliability: doing what you said you would do, when you said you would do it. As one manager put it, "I can teach someone the software in a week. I can't teach them to care about deadlines." Interestingly, being professional does not mean never making mistakes. The employees that managers trusted most were the ones who admitted their errors quickly and suggested how to fix them, rather than hiding them or blaming a colleague. Of course, it's tempting to stay quiet and hope nobody notices. But a small mistake reported early is usually easy to solve, while the same mistake discovered weeks later can be very expensive. So if you want to be seen as professional, my advice is simple: be honest about problems, and keep your promises – even the small ones.`]],
        qs: [
          { q: 'According to the research, what did managers value most?', o: ['a smart appearance', 'being reliable', 'strong technical skills'], a: 1,
            ex: `"What managers valued above everything else was reliability". Ngoại hình xếp thấp, kỹ năng chuyên môn "mattered less than you might expect".` },
          { q: 'What does the speaker say about mistakes?', o: ['Professional employees rarely make them.', 'It is better to discuss them with a colleague first.', 'Reporting them early is the best approach.'], a: 2,
            ex: `Lỗi nhỏ báo sớm thì dễ sửa, phát hiện muộn thì tốn kém → nên báo sớm. Người nói khẳng định chuyên nghiệp không có nghĩa là không mắc lỗi; "colleague" chỉ xuất hiện ở ý đổ lỗi cho đồng nghiệp.` }
        ] }
    ]
  },

  /* ===== WRITING ===== */
  writing: {
    club: 'a television club',
    p1: { intro: 'You want to join a television club. You have 5 messages from a member of the club. Write short answers (1–5 words) to each message.',
          qs: ['What is your name?', 'How many hours of TV do you watch a week?', 'What is your favourite TV programme?', 'Who do you usually watch TV with?', 'Where do you usually watch TV?'],
          samples: ['My name is Minh Anh.', 'About ten hours.', 'A cooking competition show.', 'My parents and sister.', 'In the living room.'] },
    p2: { intro: 'You are a new member of the television club. Fill in the form. Write in sentences. Use 20–30 words.',
          q: 'Please tell us what kind of TV programmes you enjoy and why.',
          sample: `I really enjoy nature documentaries because they show amazing places I will probably never visit. I also like crime series, as I love trying to guess the ending.`,
          tips: 'Viết 2–3 câu đầy đủ: nêu loại chương trình bạn thích (documentaries, crime series, talk shows, cooking shows...) và lý do (because / as ...). Đếm chữ: 20–30 từ.' },
    p3: { intro: 'You are a member of the television club. You are talking to three other members in the club chat room. Talk to them using sentences. Use 30–40 words per answer.',
          qs: [
            { who: 'Lucy', q: 'Hi! Welcome to the club. Do you prefer watching TV series or films? Why?' },
            { who: 'Jack', q: 'Tell us about a TV programme you loved when you were a child.' },
            { who: 'Mia', q: 'Some people say watching TV is a waste of time. What do you think?' }
          ],
          samples: [
            `Thanks, Lucy! I generally prefer TV series, because there is more time to get to know the characters and the story can develop slowly. Films are great too, but they often finish just when I start caring about the people.`,
            `When I was about eight, I loved a cartoon about a group of animals who travelled around the world. I watched it every afternoon after school with my brother, and we even played games based on the stories.`,
            `I don't completely agree. Of course, watching TV for hours every day isn't healthy. However, good documentaries and news programmes can teach us a lot, and comedy shows help people relax after a stressful day. It depends what you watch.`
          ] },
    p4: { intro: 'You are a member of the television club. You received this email from the club manager.',
          email: `Dear member,\nI am writing to inform you about some changes to the club. Our club room will be closed for repairs for the next three months. During this time, our weekly screening evenings will move from Friday evenings to Sunday afternoons and will take place at the community centre on the other side of town. Unfortunately, our monthly talks with guest speakers from the TV industry will also be cancelled until the club room reopens.\nWe would like to hear what members think about these changes.\nBest wishes,\nHelen Ward\nClub Manager`,
          informal: { task: 'Write an email to your friend. Write about your feelings and what you think the club should do. Write about 50 words.',
            sample: `Hi Tom,\nHave you seen the club's email? I'm so disappointed! Sunday afternoons are no good for me because I work, and the community centre is miles away. I'll really miss the guest talks, too. Maybe the club could hold the talks online instead. What do you reckon?\nMinh Anh` },
          formal: { task: 'Write an email to the manager of the club. Write about your feelings and what you think the club should do. Write 120–150 words.',
            sample: `Dear Ms Ward,\n\nThank you for your email about the changes to the club. I fully understand that the repairs are necessary, but I would like to share some concerns.\n\nFirstly, moving the screening evenings to Sunday afternoons will be difficult for many members, including myself, as I work at weekends. In addition, the community centre is not easy to reach by public transport. Would it be possible to keep the screenings on Friday evenings, perhaps in a room at the local library or another central location?\n\nSecondly, I was sorry to hear that the guest talks will be cancelled. These events are one of the main reasons I joined the club. I would suggest holding them online for the next three months, so that members can still take part.\n\nThank you for considering my suggestions. I look forward to hearing from you.\n\nYours sincerely,\nNguyen Minh Anh` },
          tips: 'Thư cho bạn: mở "Hi ...", giọng thân mật, dùng viết tắt (I\'m, I\'ll), bày tỏ cảm xúc thẳng thắn, khoảng 50 từ. Thư cho quản lý: "Dear Ms Ward" ... "Yours sincerely", không viết tắt, chia đoạn (Firstly, Secondly), nêu lo ngại lịch sự và đưa ra đề xuất cụ thể (Would it be possible to...?, I would suggest...).' }
  },

  /* ===== SPEAKING ===== */
  speaking: {
    p1: { qs: ['Please tell me about your favourite festival or holiday.', 'What do you usually use your phone for?', 'Tell me about a friend you often spend time with.'],
          samples: [
            `My favourite festival is Tet, the Lunar New Year. Every year my whole family gets together at my grandparents' house. We clean and decorate the house, cook traditional food like banh chung, and the children receive lucky money. It's the only time of year when everyone can relax together.`,
            `I use my phone for almost everything. During the day I mainly use it to message my colleagues and check my emails. In the evening I read the news, listen to music or watch short videos. I also use it to pay for things, so I rarely carry cash any more.`,
            `My closest friend is Huong. We met at secondary school, so we've known each other for more than ten years. We usually meet at a café on Sunday mornings and chat about everything. She's very funny and honest, and she always gives me good advice when I have a problem.`
          ] },
    p2: { img: { q: 'volunteers packing food boxes at food bank', alt: 'Các tình nguyện viên đang chuyển thùng thực phẩm từ thiện lên xe' },
          qs: ['Describe this picture.', 'Have you ever done any volunteer work? Tell me about it.', 'Why do you think some people don’t volunteer?'],
          samples: [
            `This picture shows some volunteers at a food bank car park. A man is lifting a box of food into the back of a car, and there are more boxes and packs of bottled water on the ground beside him. The boot is full, and everyone seems busy and well-organised, so I think the food is probably going to families who need help.`,
            `Yes, when I was at university I joined a volunteer group that taught English to children in a village outside the city. We went there every Sunday for about a year. It was tiring because of the long journey, but the children were so enthusiastic that it was really rewarding.`,
            `I think the main reason is lack of time. Many people work long hours and have families to look after, so they feel they have no energy left. Some people also don't know where to start or think their help won't make a difference. If organisations offered short, flexible tasks, more people might take part.`
          ] },
    p3: { imgs: [
            { q: 'lantern festival street at night colourful lanterns', alt: 'Hàng trăm chiếc đèn lồng nhiều màu được treo trong dịp lễ hội' },
            { q: 'crowd at outdoor music festival stage', alt: 'Đám đông khán giả tại một lễ hội âm nhạc ngoài trời trước sân khấu' }
          ],
          qs: ['Tell me what you see in the two pictures.', 'Which of these events would you prefer to go to? Why?', 'Why do you think festivals are important for a community?'],
          samples: [
            `In the first picture, there are hundreds of colourful silk lanterns hanging together, probably in a shop or a street at night during a festival. In the second picture, a huge crowd of young people is cheering at an outdoor music festival, with their hands in the air and confetti everywhere. The first looks calm and traditional, while the second is loud and energetic.`,
            `I would prefer the lantern festival. I enjoy traditional events because they teach me something about culture and history, and the atmosphere is relaxing. Music festivals look exciting, but I don't really like big crowds, and they can be very noisy and expensive. I'd rather walk around, eat street food and enjoy the lights.`,
            `Festivals bring people together. Neighbours who rarely talk to each other meet, celebrate and work together to organise events. They also help to keep traditions alive, because children learn about their culture in a fun way. On top of that, festivals attract visitors, which is good for local businesses.`
          ] },
    p4: { img: { q: 'young woman helping elderly woman use smartphone', alt: 'Một bà cụ đang ngồi ngoài trời xem điện thoại thông minh' },
          qs: ['Tell me about a time when you taught someone how to do something.', 'How did you feel?', 'Why do you think some older people find new technology difficult?'],
          sample: `Last year, my grandfather decided he wanted to use a smartphone so that he could see photos of his great-grandchildren, who live abroad. My parents were too busy, so I offered to teach him. We sat together every evening for about two weeks. First, I showed him how to make calls and send messages, and then how to open the photos that the family shared in our group chat. It was harder than I expected, because he kept pressing the wrong buttons and forgetting his password, so I wrote all the steps down in a notebook in big letters. At the beginning, I felt quite impatient, to be honest, and I had to remind myself to slow down. But on the day he made his first video call to my aunt in Australia, he was so happy that he almost cried, and I felt really proud of both of us. I think some older people find new technology difficult because they didn't grow up with it, so things that seem obvious to young people, like icons and menus, are completely new to them. They may also have problems with their eyesight, and they are often afraid of breaking something or being cheated online. With patience and clear instructions, however, most of them can learn surprisingly quickly.` }
  }
});
