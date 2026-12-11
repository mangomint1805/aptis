APTIS.add({
  id: 't7',
  title: 'Practice Test 7',
  theme: 'Quán xá, nơi chốn, việc làm, tập thể dục, nhà văn',

  /* ===== CORE: GRAMMAR ===== */
  grammar: [
    // A1
    { q: `My father ___ a cup of coffee every morning before work.`, o: [`drink`, `drinking`, `drinks`], a: 2,
      ex: `Thói quen hằng ngày → hiện tại đơn; chủ ngữ "my father" (ngôi 3 số ít) → drinks.` },
    { q: `A: ___ you like some milk in your coffee?  B: Yes, please.`, o: [`Would`, `Are`, `Have`], a: 0,
      ex: `Mời lịch sự: "Would you like ...?" → Would.` },
    { q: `I can't find my glasses. Have you seen ___?`, o: [`it`, `them`, `their`], a: 1,
      ex: `"glasses" (kính) là danh từ số nhiều → đại từ tân ngữ "them".` },
    { q: `The café opens ___ seven o'clock every day.`, o: [`on`, `in`, `at`], a: 2,
      ex: `Trước giờ cụ thể dùng "at": at seven o'clock.` },
    { q: `My cousin is ___ waitress in a small restaurant by the river.`, o: [`an`, `a`, `some`], a: 1,
      ex: `Nghề nghiệp, danh từ đếm được số ít, bắt đầu bằng phụ âm /w/ → a waitress.` },
    // A2
    { q: `I ___ to the gym three times last week.`, o: [`went`, `go`, `have gone`], a: 0,
      ex: `Có "last week" (thời gian đã qua) → quá khứ đơn "went". Hiện tại hoàn thành không đi với "last week".` },
    { q: `This is the ___ coffee I have ever tasted!`, o: [`good`, `better`, `best`], a: 2,
      ex: `"the ... I have ever tasted" → so sánh nhất: the best.` },
    { q: `Look at those dark clouds! It ___ rain.`, o: [`will to`, `is going to`, `goes to`], a: 1,
      ex: `Dự đoán dựa trên dấu hiệu đang thấy (mây đen) → be going to: is going to rain.` },
    { q: `You ___ run near the swimming pool. It's dangerous.`, o: [`mustn't`, `don't have to`, `needn't`], a: 0,
      ex: `"It's dangerous" → cấm → mustn't. "don't have to/needn't" chỉ là không bắt buộc.` },
    { q: `My sister is very good ___ writing short stories.`, o: [`in`, `on`, `at`], a: 2,
      ex: `be good at + V-ing/danh từ → at.` },
    // B1
    { q: `I ___ for this company since I left university.`, o: [`work`, `have worked`, `am working`], a: 1,
      ex: `Có "since" + việc kéo dài đến hiện tại → hiện tại hoàn thành "have worked".` },
    { q: `If I ___ you, I would ask your manager for more training.`, o: [`were`, `am`, `would be`], a: 0,
      ex: `Lời khuyên với câu điều kiện loại 2: If I were you, I would ...` },
    { q: `He told me that he ___ his new job the week before.`, o: [`has started`, `starts`, `had started`], a: 2,
      ex: `Câu tường thuật, "the week before" → lùi thì quá khứ đơn thành quá khứ hoàn thành "had started".` },
    { q: `The library ___ I study every weekend is going to close.`, o: [`where`, `which`, `who`], a: 0,
      ex: `Chỉ nơi chốn, sau đó là mệnh đề đầy đủ "I study" → where. "which" cần "in which".` },
    { q: `I'm looking forward to ___ from you soon.`, o: [`hear`, `hearing`, `heard`], a: 1,
      ex: `look forward to + V-ing ("to" là giới từ) → hearing.` },
    // B2
    { q: `By the end of this year, I ___ at the café for five years.`, o: [`will work`, `am working`, `will have worked`], a: 2,
      ex: `"By the end of this year" + khoảng thời gian (for five years) → tương lai hoàn thành "will have worked".` },
    { q: `The more you practise, the ___ you will become.`, o: [`more confident`, `most confident`, `confident`], a: 0,
      ex: `Cấu trúc "the + so sánh hơn ..., the + so sánh hơn ..." → the more confident.` },
    { q: `He must ___ the bus. He's never this late.`, o: [`miss`, `have missed`, `be missed`], a: 1,
      ex: `Suy đoán chắc chắn về việc đã xảy ra → must have + V3: must have missed.` },
    { q: `The coach made us ___ ten extra laps after the match.`, o: [`to run`, `running`, `run`], a: 2,
      ex: `make somebody + V nguyên mẫu (không "to") → made us run.` },
    { q: `___ she was exhausted, she still went to the gym after work.`, o: [`Even though`, `Despite`, `In spite`], a: 0,
      ex: `Sau chỗ trống là mệnh đề "she was exhausted" → Even though. "Despite/In spite of" đi với danh từ hoặc V-ing.` },
    // C1
    { q: `Only after she had finished her third novel ___ to earn a living from writing.`, o: [`she began`, `did she begin`, `she did begin`], a: 1,
      ex: `"Only after ..." đứng đầu câu → đảo ngữ ở mệnh đề chính: did she begin.` },
    { q: `Were the library ___ longer hours, more students would use it.`, o: [`open`, `opened`, `to open`], a: 2,
      ex: `Đảo ngữ điều kiện loại 2: Were + S + to V = If the library opened ... → to open.` },
    { q: `The training course was nowhere near as useful ___ I had hoped.`, o: [`as`, `than`, `so`], a: 0,
      ex: `So sánh ngang bằng "as ... as"; "nowhere near as useful as" = kém xa so với mong đợi.` },
    { q: `The manager, ___ I had sent three emails, never replied.`, o: [`whom`, `to whom`, `who`], a: 1,
      ex: `send an email TO somebody → giới từ "to" đưa lên trước đại từ quan hệ: to whom.` },
    { q: `So ___ was the demand for the course that a second class had to be added.`, o: [`great`, `greatly`, `greater`], a: 0,
      ex: `Đảo ngữ "So + tính từ + be + S + that ..." (= The demand was so great that ...) → tính từ "great".` }
  ],

  /* ===== CORE: VOCABULARY ===== */
  vocab: [
    { type: 'synonym',
      instr: 'Select a word from the list that has the most similar meaning to the word on the left.',
      prompts: [`quiet`, `wealthy`, `finish`, `error`, `simple`],
      options: [`rich`, `noisy`, `easy`, `poor`, `silent`, `mistake`, `begin`, `complete`, `difficult`, `answer`],
      a: [4, 0, 7, 5, 2],
      ex: [`quiet = silent (yên lặng); "noisy" là trái nghĩa`, `wealthy = rich (giàu có); "poor" là trái nghĩa`, `finish = complete (hoàn thành); "begin" là trái nghĩa`, `error = mistake (lỗi)`, `simple = easy (đơn giản, dễ); "difficult" là trái nghĩa`] },
    { type: 'sentence',
      instr: 'Finish each sentence using a word from the drop-down list.',
      prompts: [
        `Could I have a ___ of tea, please?`,
        `It's very cold outside, so ___ your warm coat.`,
        `The shop is ___ on Sundays, so we can't go there today.`,
        `Please ___ quietly. People are reading in the library.`,
        `My grandmother likes to ___ slowly around the park every morning.`
      ],
      options: [`walk`, `cup`, `open`, `closed`, `cook`, `plate`, `wear`, `speak`, `shout`, `carry`],
      a: [1, 6, 3, 7, 0],
      ex: [`a cup of tea: một tách trà`, `wear your coat: mặc áo khoác`, `"we can't go there today" → cửa hàng đóng cửa (closed)`, `speak quietly: nói nhỏ; "shout" (hét) không đi với "quietly"`, `walk slowly around the park: đi bộ chậm quanh công viên`] },
    { type: 'definition',
      instr: 'Select a word from the list that matches the definition.',
      prompts: [
        `a person whose job is to bring food and drinks to customers in a restaurant or café`,
        `a building where you can borrow books for free`,
        `a person who writes books, stories or articles`,
        `a place with equipment where people go to do exercise`,
        `a young person who learns a skilled job by working with an experienced worker`
      ],
      options: [`author`, `chef`, `gym`, `waiter`, `bookshop`, `apprentice`, `library`, `stadium`, `manager`, `reader`],
      a: [3, 6, 0, 2, 5],
      ex: [`waiter: người phục vụ; "chef" là đầu bếp nấu ăn`, `library: thư viện (mượn sách); "bookshop" là nơi mua sách`, `author: tác giả; "reader" là người đọc`, `gym: phòng tập; "stadium" là sân vận động để xem thi đấu`, `apprentice: người học nghề`] },
    { type: 'sentence',
      instr: 'Complete each sentence using a word from the drop-down list.',
      prompts: [
        `At the end of the course, you will receive a ___ to show that you have passed.`,
        `Employers want staff who are ___ and always arrive on time.`,
        `The café has a relaxed ___, with soft music and comfortable sofas.`,
        `Regular exercise can ___ your mood and help you sleep better.`,
        `The novel was so ___ that I couldn't put it down until 2 a.m.`
      ],
      options: [`gripping`, `certificate`, `fragile`, `atmosphere`, `reduce`, `reliable`, `boost`, `receipt`, `climate`, `anxious`],
      a: [1, 5, 3, 6, 0],
      ex: [`certificate: chứng chỉ; "receipt" là hoá đơn khi mua hàng`, `reliable: đáng tin cậy, đúng giờ`, `atmosphere: bầu không khí (của một nơi); "climate" là khí hậu`, `boost your mood: cải thiện tâm trạng; "reduce" (giảm) ngược nghĩa`, `gripping: cuốn hút, không thể đặt xuống`] },
    { type: 'collocation',
      instr: 'Select a word from the list that is most often used with the word on the left.',
      prompts: [`do`, `catch`, `keep`, `strong`, `break`],
      options: [`record`, `rain`, `exercise`, `photo`, `cold`, `fit`, `idea`, `coffee`, `traffic`, `speech`],
      a: [2, 4, 5, 7, 0],
      ex: [`do exercise: tập thể dục`, `catch a cold: bị cảm lạnh`, `keep fit: giữ dáng, giữ sức khoẻ`, `strong coffee: cà phê đặc`, `break a record: phá kỷ lục`] }
  ],

  /* ===== READING ===== */
  reading: {
    p1: {
      title: 'Read the email from Mai to her friend. Choose one word from the list for each gap.',
      text: `Hi Ben,\nGuess what? A new café has [1] on the corner of my street. I went there yesterday with my sister. The coffee was really [2], and the cakes were cheap too. The waiter was a student from my college, and he [3] us a free biscuit with our drinks! There is a small room upstairs with lots of books, so you can sit and [4] for hours. Let's go together on Saturday morning. I'll [5] you outside the bank at ten.\nLove,\nMai`,
      gaps: [
        { o: [`opened`, `visited`, `stayed`], a: 0, ex: `Quán mới "has opened": vừa khai trương. "visited/stayed" cần người làm chủ ngữ.` },
        { o: [`hungry`, `noisy`, `delicious`], a: 2, ex: `Khen đồ uống: cà phê rất ngon (delicious). "hungry" dùng cho người.` },
        { o: [`said`, `gave`, `paid`], a: 1, ex: `give somebody something: tặng ai cái gì → gave us a free biscuit.` },
        { o: [`cook`, `swim`, `read`], a: 2, ex: `Phòng trên lầu có "lots of books" → ngồi đọc (read).` },
        { o: [`meet`, `wait`, `go`], a: 0, ex: `meet you outside the bank: gặp bạn trước ngân hàng. "wait" phải là "wait for you".` }
      ]
    },
    p2: [
      { title: 'The order of the sentences in the story has been mixed up. Put them in the right order.',
        topic: `A busy coffee shop`,
        first: `Every morning, Linh arrives at the Corner Coffee Shop at six o'clock, an hour before it opens.`,
        sents: [
          `The first thing she does is switch on the big coffee machine, because it needs twenty minutes to warm up.`,
          `While it is heating up, she takes the fresh cakes out of their boxes and puts them in the glass cabinet.`,
          `By the time the doors open at seven, a long queue of office workers has already formed outside.`,
          `Most of them are in a hurry, so Linh and her colleague have to work fast to serve everyone before eight.`,
          `When the morning rush is finally over, the two of them sit down and enjoy a well-earned coffee of their own.`
        ],
        ex: `Theo trình tự thời gian: "The first thing" → "While it is heating up" (it = máy pha cà phê) → "By the time the doors open at seven" → "Most of them" (= dân văn phòng xếp hàng) → "When the morning rush is over", "the two of them" = Linh và đồng nghiệp.` },
      { title: 'The order of the sentences in the text has been mixed up. Put them in the right order.',
        topic: `Writing about a place`,
        first: `The place I love most in the world is my grandmother's small house in a village near Hue.`,
        sents: [
          `It stands at the end of a narrow lane, surrounded by banana trees and a little vegetable garden.`,
          `Inside, there is only one main room, but it is always full of light and the smell of cooking.`,
          `In the middle of this room is an old wooden table where the whole family eats together.`,
          `Whenever I sit at it, I remember the long summer evenings I spent there as a child.`,
          `That is why, even though I now live in a busy city, I try to go back at least twice a year.`
        ],
        ex: `Đi từ ngoài vào trong: "It" (ngôi nhà) nằm cuối ngõ → "Inside" có một phòng → "this room" có cái bàn → "sit at it" (it = cái bàn) gợi kỷ niệm → "That is why" kết luận.` }
    ],
    p3: {
      title: 'Four people respond in the comments section of an online magazine article about learning a job through training at work. Read the texts and then answer the questions below.',
      people: [
        { name: 'Lucy', text: `I left school at sixteen and started an apprenticeship with an electrical company. My teachers and even some of my friends thought I was throwing my future away by not going to university, and a few of them told me so. But I spent four days a week on real building sites and one day at college, and I was paid from the very first month. Now I'm twenty-two, fully qualified, and I don't owe anyone a penny. Most of my friends are still paying back their student loans.` },
        { name: 'Tom', text: `I manage a hotel, and I've learnt that the best training doesn't happen in a classroom. When someone new joins us, I put them with an experienced member of staff for their first month, so they can watch, ask questions and try things with support. I'll be honest, though: it doesn't always go to plan. In the busy season, my experienced people are often too stretched to give the newcomers proper attention, and some new staff end up learning bad habits instead.` },
        { name: 'Mina', text: `I have a degree in business, and I don't regret it – it taught me how to think and how to write clearly. But when I started my first job in marketing, my employer trained me from the beginning anyway, as if the degree didn't matter. What annoys me is that so many job adverts now ask for a degree when the work really doesn't require one. A good receptionist or sales assistant doesn't need three years at university, and asking for it keeps out a lot of talented people.` },
        { name: 'Gareth', text: `At forty-eight I was made redundant from a factory where I'd worked for twenty-five years. I decided to retrain as a nurse, which meant studying in the evenings and working night shifts in a hospital at the same time. It was hard, but I qualified last year, and I've never been happier at work. My message is that age shouldn't stop anyone. I do think, though, that employers should pay for this kind of training. Many people can't afford to retrain on their own, however much they want to.` }
      ],
      items: [
        { q: 'Who thinks new workers learn best from a more experienced colleague?', a: 1, ex: `Tom ghép nhân viên mới với "an experienced member of staff" trong tháng đầu.` },
        { q: 'Who earned money while they were learning?', a: 0, ex: `Lucy: "I was paid from the very first month". (Gareth cũng đi làm nhưng không nói được trả lương cho việc học.)` },
        { q: 'Who started a new career later in life?', a: 3, ex: `Gareth 48 tuổi mất việc ở nhà máy rồi học lại để làm y tá.` },
        { q: 'Who believes some jobs ask for qualifications that are not really necessary?', a: 2, ex: `Mina: nhiều tin tuyển dụng đòi bằng đại học "when the work really doesn't require one".` },
        { q: 'Who admits that their way of training staff has some problems?', a: 1, ex: `Tom: "it doesn't always go to plan" – mùa đông khách, người cũ quá bận, người mới học thói xấu.` },
        { q: 'Who says other people criticised their decision at first?', a: 0, ex: `Lucy: thầy cô và bạn bè nghĩ cô "throwing my future away" vì không học đại học.` },
        { q: 'Who thinks companies should cover the cost of training?', a: 3, ex: `Gareth: "employers should pay for this kind of training". Lucy chỉ nói về nợ vay sinh viên của bạn bè (bẫy).` }
      ]
    },
    p4: {
      title: 'Read the passage quickly. Choose a heading for each numbered paragraph from the drop-down box. There is one more heading than you need.',
      topic: 'Libraries in the digital age',
      paras: [
        `When the internet first became part of everyday life, many people confidently predicted the end of the public library. If any book, newspaper or encyclopedia could be found online in seconds, they asked, why would anyone travel to a building full of paper? Twenty-five years later, those predictions look rather foolish. Although many libraries have indeed closed, millions of people still use them every week, and in some cities visitor numbers are actually higher than they were before smartphones existed.`,
        `One reason is that libraries have changed what they offer. Most now lend e-books and audiobooks through free apps, so members can borrow a novel at midnight without leaving their sofa. Some have gone much further. In various towns it is now possible to borrow a sewing machine, a set of tools, a telescope or even a guitar, using the same library card that once only worked for books. For families who could never afford these things, this can make a real difference.`,
        `Libraries have also become essential for people who are not online at home. It is easy to forget that a large number of people still have no computer or reliable internet connection. Yet more and more everyday tasks, from applying for jobs to booking a doctor's appointment, can only be done online. Free computers, printers and Wi-Fi, together with staff who can show beginners what to do, mean that these people are not left behind.`,
        `Just as important is the building itself. A library is one of the very few warm, safe indoor spaces where nobody expects you to buy anything. On a typical afternoon you might see students revising for exams, parents with babies at a singing session, older people reading the newspapers and job seekers writing applications. For some visitors, the conversation they have with a librarian is the only one they will have all day.`,
        `The work of librarians has changed as a result. In the past, their main task was to look after the books and help readers find them. Today, they are more likely to be teaching an older person how to make a video call, or helping teenagers judge whether information they have found online can be trusted. In a world full of fake news and misleading advertisements, this second role may be one of the most valuable things a library can offer.`,
        `Despite all this, the future of many libraries is far from certain. Because they are paid for by local councils, they are often among the first services to be cut when budgets are tight. Opening hours have been reduced, experienced staff have lost their jobs, and in some places libraries survive only because volunteers have agreed to run them for free. Supporters argue that this is a false economy, since the services libraries provide save money elsewhere.`,
        `So what might the library of the future look like? Many of the most successful new libraries combine quiet study areas with cafés, meeting rooms and so-called "maker spaces", where people can use 3D printers or record music. Experts agree, however, that there is no single model that works everywhere. The libraries that do best are those that ask local people what they need and are prepared to keep changing as those needs change.`
      ],
      headings: [
        `A place to spend time without spending money`,
        `Why fewer people are reading books today`,
        `Shaping the library of tomorrow`,
        `A prediction that turned out to be wrong`,
        `Helping those without internet access`,
        `Struggling to stay open`,
        `Much more than books to borrow`,
        `From guarding books to guiding learners`
      ],
      a: [3, 6, 4, 0, 7, 5, 2],
      ex: [
        `Đoạn 1: người ta từng dự đoán thư viện sẽ biến mất, nhưng giờ dự đoán đó "look rather foolish" → dự đoán sai. Tiêu đề "fewer people are reading" là bẫy: đoạn nói số người đến thư viện còn tăng.`,
        `Đoạn 2: cho mượn sách điện tử, máy may, dụng cụ, kính thiên văn, đàn guitar → nhiều thứ hơn là sách.`,
        `Đoạn 3: máy tính, Wi-Fi miễn phí cho người không có internet ở nhà → giúp người không có mạng.`,
        `Đoạn 4: nơi ấm áp, an toàn "where nobody expects you to buy anything" → nơi ở lại mà không phải tiêu tiền.`,
        `Đoạn 5: thủ thư trước giữ sách, nay dạy gọi video, dạy nhận biết tin giả → từ giữ sách sang hướng dẫn người học.`,
        `Đoạn 6: bị cắt ngân sách, giảm giờ mở cửa, phải nhờ tình nguyện viên → chật vật để tồn tại.`,
        `Đoạn 7: "the library of the future" có quán cà phê, maker space, lắng nghe người dân → định hình thư viện tương lai.`
      ]
    }
  },

  /* ===== LISTENING ===== */
  listening: {
    p1: [
      { q: 'What does the woman order?', o: ['a latte', 'a cappuccino', 'a cup of tea'], a: 1,
        script: [
          ['bm_lewis', `Morning! What can I get you?`],
          ['bf_emma', `Can I have a latte, please? Oh, actually, no – make that a cappuccino. My friend wants a cup of tea, but she's parking the car, so she'll order when she gets here.`],
          ['bm_lewis', `No problem. One cappuccino coming up.`]
        ],
        ex: `Cô đổi ý từ latte sang cappuccino. Trà là của người bạn, sẽ gọi sau.` },
      { q: 'Where did the man leave his umbrella?', o: ['at the café', 'at the office', 'on the bus'], a: 0,
        script: [['bf_lily', `Hi Dan, it's Jo. You left your umbrella behind when we had coffee this morning – it was still hanging on the back of your chair when I left the café. I didn't take it to the office, sorry, I was in a rush to catch my bus. You could ring them and ask them to keep it for you.`]],
        ex: `Ô treo trên ghế "when I left the café" → để quên ở quán cà phê. Jo không mang về văn phòng; xe buýt là của Jo.` },
      { q: 'Which day is the yoga class now?', o: ['Monday', 'Tuesday', 'Thursday'], a: 2,
        script: [['bf_alice', `Hello everyone, this is a message from Riverside Sports Centre. Our Tuesday evening yoga class is moving because the hall is being painted. For the next month, the class will take place on Thursdays at the same time. The Monday class is not affected. Thank you, and see you on the mat!`]],
        ex: `Lớp thứ Ba chuyển sang "on Thursdays". Lớp thứ Hai không đổi.` },
      { q: 'How many people are coming to the dinner?', o: ['ten', 'six', 'eight'], a: 2,
        script: [
          ['bm_george', `So how many people have we invited to the dinner on Saturday?`],
          ['bf_isabella', `Ten altogether. But Anna and her husband are on holiday that week, so they can't come.`],
          ['bm_george', `Right. I'll book a table for eight, then. I nearly booked for six, like last time!`]
        ],
        ex: `Mời 10 người, 2 người không đến → 8. "six" là số người lần trước.` },
      { q: 'What will the man buy for his sister?', o: ['a book', 'a scarf', 'a cake'], a: 0,
        script: [
          ['bf_alice', `What are you getting your sister for her birthday? A scarf again?`],
          ['bm_daniel', `No, I gave her one last year. Mum's making her a cake, so I'll get her a book. She's been talking about a new crime novel for weeks.`]
        ],
        ex: `"I'll get her a book" → sách. Khăn là quà năm ngoái; bánh do mẹ làm.` },
      { q: 'Where will the speakers meet?', o: ['at the library', 'outside the cinema', 'at the bus stop'], a: 1,
        script: [
          ['bm_fable', `Shall we meet at the bus stop and go to the cinema together?`],
          ['bf_lily', `I'll be coming from the library, so it's easier if I go straight there. Let's just meet outside the cinema at quarter to eight.`],
          ['bm_fable', `Fine. See you there.`]
        ],
        ex: `Hẹn "outside the cinema". Bến xe buýt là đề xuất ban đầu bị từ chối; thư viện là nơi cô đi từ đó.` },
      { q: 'How much is a child ticket for the swimming pool?', o: ['£3', '£4.50', '£6'], a: 0,
        script: [['bm_lewis', `Thank you for calling Parkside Swimming Pool. Our prices are as follows. Adult tickets cost six pounds and children under sixteen pay three pounds. Students and people over sixty-five pay four pounds fifty. Please note that children under eight must be with an adult at all times.`]],
        ex: `Trẻ em dưới 16 tuổi: "three pounds". £6 là vé người lớn, £4.50 là vé sinh viên/người cao tuổi.` },
      { q: 'What is the man’s job now?', o: ['a teacher', 'a journalist', 'a chef'], a: 2,
        script: [
          ['bf_emma', `Are you still teaching at the secondary school?`],
          ['bm_george', `No, I left two years ago. I wanted to be a journalist for a while, but it didn't work out. Now I'm cooking in a restaurant in the old town, and I love it.`]
        ],
        ex: `Hiện "cooking in a restaurant" → đầu bếp. Giáo viên là việc cũ; nhà báo là mong muốn không thành.` },
      { q: 'Why is the library closing early today?', o: ['for a staff meeting', 'because of building work', 'because of a public holiday'], a: 1,
        script: [['bf_isabella', `Attention, please. The library will close at four o'clock today, not at seven as usual. This is because workers need to repair part of the roof this evening. Tomorrow's staff meeting has been moved to next week, and of course we will be closed on Monday for the public holiday.`]],
        ex: `Đóng sớm vì "repair part of the roof" → sửa chữa toà nhà. Họp nhân viên và ngày lễ là thông tin khác.` },
      { q: 'What does the man usually do at lunchtime?', o: ['goes to the gym', 'walks in the park', 'reads in a café'], a: 1,
        script: [
          ['bf_alice', `Do you still go to the gym at lunchtime?`],
          ['bm_daniel', `Not any more – it was always too crowded. These days I usually walk round the park near the office. Sometimes, if it's raining, I just read in the café downstairs.`]
        ],
        ex: `"These days I usually walk round the park" → đi bộ trong công viên. Phòng gym là trước đây; đọc sách ở quán chỉ khi trời mưa.` },
      { q: 'What does the woman think of the novel?', o: ['The story was too slow.', 'The characters were unrealistic.', 'The ending was disappointing.'], a: 2,
        script: [
          ['bm_fable', `Did you finish that novel I lent you?`],
          ['bf_emma', `I did. Some people say it's slow, but I enjoyed taking my time with it, and the characters felt like real people. It was only the last chapter that let me down. After all that, everything was solved in about two pages.`]
        ],
        ex: `"the last chapter ... let me down" → thất vọng về cái kết. Cô bác bỏ ý chậm và khen nhân vật chân thực.` },
      { q: 'What is the main purpose of the message?', o: ['to apologise', 'to invite someone to lunch', 'to change a meeting time'], a: 0,
        script: [['bm_george', `Hi Sarah, it's Mark. I'm really sorry I didn't turn up to the training session this morning. I completely forgot it had been moved to nine. I know you'd prepared a lot for it, and I feel terrible. Let me buy you lunch one day this week to make up for it.`]],
        ex: `Ý chính là xin lỗi vì vắng mặt ("I'm really sorry ... I feel terrible"). Mời ăn trưa chỉ để bù đắp; đổi giờ là chuyện đã xảy ra.` },
      { q: 'Why did the woman decide to change jobs?', o: ['for a higher salary', 'for the chance to learn new skills', 'to have a shorter journey'], a: 1,
        script: [
          ['bm_lewis', `I heard you're leaving the bank. Is the new place paying more?`],
          ['bf_lily', `Actually, it's about the same. And the journey's longer – nearly an hour each way. But they're going to train me in data analysis, which is something I've wanted to learn for years. At the bank, I was doing the same tasks every single day.`]
        ],
        ex: `Lương như cũ, đường đi xa hơn; lý do thật là được đào tạo phân tích dữ liệu → học kỹ năng mới.` }
    ],
    p2: {
      title: 'Four people are talking about how they keep fit. Complete the sentences, then choose the answer from the list. Use each answer once only. There are more answers than you need.',
      options: [
        'exercises to deal with stress from work.',
        'prefers exercising with other people.',
        'started exercising because of a health problem.',
        'exercises at home to save money.',
        'uses an app to record their progress.',
        'finds it hard to stay motivated.'
      ],
      speakers: [
        { script: [['bm_lewis', `I do all my exercise in my living room. I follow free workout videos online – about thirty minutes, four mornings a week. I used to pay for a gym membership, but it was costing me nearly fifty pounds a month, and I realised I could do most of the same things at home for nothing. A few friends go to gym classes together and keep asking me to join, but honestly, I'm happy on my own.`]],
          a: 3, ex: `Bỏ phòng gym 50 bảng/tháng, tập miễn phí ở nhà → tập ở nhà để tiết kiệm. Bạn bè rủ đi tập nhóm nhưng anh thích tập một mình (bẫy).` },
        { script: [['bf_emma', `I go swimming three evenings a week, straight after work. My job in a hospital office is really demanding, and by six o'clock my head is full of problems. Twenty lengths of the pool and it all disappears. I'm lucky, really – I've never had any health problems, and my doctor says I'm very fit. But for me, swimming isn't really about my body. It's about switching off my mind.`]],
          a: 0, ex: `Bơi để quên áp lực công việc ("switching off my mind"). Cô nói rõ chưa từng có vấn đề sức khoẻ (bẫy).` },
        { script: [['bm_george', `I run – or at least, I try to. Every January I sign up for a half marathon, and every year I'm doing really well until about March. Then it gets cold and wet, I miss one run, then another, and suddenly I haven't been out for a month. I downloaded one of those running apps that records your distance, thinking it would push me, but I stopped opening it after a week.`]],
          a: 5, ex: `Mỗi năm đều bỏ dở khi trời lạnh → khó duy trì động lực. Ứng dụng tải về nhưng bỏ sau một tuần (bẫy).` },
        { script: [['bf_lily', `I tried exercising alone at home for a while, but I got bored and gave up. Now I go to a dance class at the community centre on Tuesdays and Fridays. There are about twenty of us, all ages, and we chat and laugh the whole time. Afterwards a group of us usually go for a coffee. I wouldn't go if I had to do it by myself – it's the people that keep me going.`]],
          a: 1, ex: `"it's the people that keep me going" → thích tập cùng người khác. Tập ở nhà một mình đã thất bại (bẫy).` }
      ]
    },
    p3: {
      title: 'Listen to two people discussing a plan for a community garden in their block of flats. Read the opinions below and decide whose opinion matches the statements: the man, the woman, or both the man and the woman.',
      script: [
        ['bf_alice', `Have you seen the notice in the lift? The residents' committee wants to turn part of the roof into a community garden.`],
        ['bm_daniel', `Yes. I think it's a great idea, actually. Vegetables are so expensive now. If we grew our own tomatoes and herbs, we'd save quite a bit every month.`],
        ['bf_alice', `I'm not so sure about that. By the time you've paid for soil, seeds, tools and all the water, I doubt anyone would save much. For me, it isn't about money at all.`],
        ['bm_daniel', `So what is it about, then?`],
        ['bf_alice', `It's about people. I've lived here four years and I still don't know most of my neighbours' names. Working together on something like this would change that.`],
        ['bm_daniel', `That's true. I'd love to meet more people in the building too. Everyone just rushes past each other.`],
        ['bf_alice', `And the roof is perfect. It gets sun all day, and nobody uses it.`],
        ['bm_daniel', `Hmm, that's what worries me. It's very high, and there's only a low wall around the edge. I wouldn't want children up there. And wet soil is heavy – has anyone checked whether the roof can take the weight?`],
        ['bf_alice', `I'm sure the committee will ask an engineer first.`],
        ['bm_daniel', `I hope so. My other concern is who'll actually do the work. After a few weeks, it'll be the same three people watering everything while the rest just turn up to pick the vegetables.`],
        ['bf_alice', `Maybe, but we could put a simple rota on the noticeboard. I really don't think that'll be a big problem.`]
      ],
      items: [
        { q: 'Growing their own vegetables will help residents save money.', a: 'M', ex: `Người nam: "we'd save quite a bit every month". Người nữ không đồng ý: tiền đất, hạt giống, nước sẽ hết phần tiết kiệm.` },
        { q: 'The garden would help neighbours get to know each other.', a: 'B', ex: `Người nữ: chưa biết tên hàng xóm, làm vườn chung sẽ thay đổi điều đó; người nam: "That's true. I'd love to meet more people".` },
        { q: 'The roof is a good place for the garden.', a: 'W', ex: `Người nữ: "the roof is perfect". Người nam lo mái cao, tường thấp, đất ướt nặng.` },
        { q: 'Some residents may not do their fair share of the work.', a: 'M', ex: `Người nam lo chỉ "the same three people" làm việc. Người nữ: "I really don't think that'll be a big problem".` }
      ]
    },
    p4: [
      { title: `Listen to a talk about the daily routines of famous writers and answer the questions.`,
        script: [['bf_isabella', `When we imagine a great novelist at work, we often picture someone waiting for inspiration – staring out of the window for days until, suddenly, a brilliant idea arrives and they write all night. It's a romantic picture, but when you look at how successful writers actually lived, it turns out to be largely untrue. What strikes you most is how ordinary their days were. Many sat down at the same desk at the same time every morning, whether they felt inspired or not, and stopped at lunchtime. Some set themselves a fixed number of words – a few hundred, perhaps a thousand – and refused to get up until they'd reached it. Late-night writing sessions were actually quite rare. Another surprising habit was walking. A remarkable number of writers spent their afternoons on long walks, sometimes for several hours. It wasn't mainly for their health, and it certainly wasn't to escape their families, though a few admitted to that as well. Most described it as a way of giving the mind space. Away from the desk, without forcing anything, problems in the story seemed to solve themselves, and they came back the next morning knowing exactly what to write.`]],
        qs: [
          { q: 'What is the main point of the talk?', o: ['Most great writers depended on sudden inspiration.', 'Regular habits were more important than inspiration.', 'Writers usually did their best work late at night.'], a: 1,
            ex: `Hình ảnh chờ cảm hứng "largely untrue"; nhà văn viết đều đặn cùng giờ mỗi sáng. Viết đêm "quite rare".` },
          { q: 'According to the speaker, why did many writers go for long walks?', o: ['to let ideas develop without forcing them', 'to follow advice from their doctors', 'to get away from their families'], a: 0,
            ex: `"a way of giving the mind space ... without forcing anything, problems ... seemed to solve themselves". Sức khoẻ và tránh gia đình bị phủ nhận ("wasn't mainly", "a few admitted").` }
        ] },
      { title: `Listen to a career coach talking on the radio about making plans for the future and answer the questions.`,
        script: [['bm_daniel', `A lot of the people who come to see me arrive with a detailed five-year plan. They know which job they want, what salary they'll be on, even which city they'll live in. And I always tell them the same thing: the problem isn't that the plan is too hard to write, or that it makes them work too hard. The problem is that it can make them blind. When you're completely focused on one path, you stop noticing the unexpected opportunities that turn up along the way – and in my experience, those are often where the best careers come from. The world of work is changing so quickly that many of the jobs my clients will do in ten years' time don't even exist yet. So instead of a fixed plan, I suggest two things. First, choose a general direction – something like "I want to work with people" or "I want to do something creative". Second, run small experiments: a short online course, some weekend volunteering, a conversation with someone already doing the job. Each one is cheap and quick, and you learn far more from it than from thinking. Some people also like to review what they've tried every few months, which is fine. But the experiments themselves are what really matter.`]],
        qs: [
          { q: 'What does the speaker say is the problem with detailed five-year plans?', o: ['They are too difficult for most people to write.', 'They encourage people to work too hard.', 'They can stop people noticing new opportunities.'], a: 2,
            ex: `"it can make them blind ... you stop noticing the unexpected opportunities". Hai phương án kia bị phủ nhận ngay ("the problem isn't ...").` },
          { q: 'What does the speaker mainly recommend?', o: ['reviewing your plans every few months', 'trying out small activities to learn about different paths', 'thinking carefully before choosing a direction'], a: 1,
            ex: `"run small experiments ... the experiments themselves are what really matter". Xem lại vài tháng một lần chỉ "which is fine"; anh nói học từ thử nghiệm nhiều hơn "from thinking".` }
        ] }
    ]
  },

  /* ===== WRITING ===== */
  writing: {
    club: 'a language club',
    p1: { intro: 'You want to join a language club. You have 5 messages from a member of the club. Write short answers (1–5 words) to each message.',
          qs: ['What is your name?', 'Which languages do you speak?', 'How long have you been learning English?', 'When do you usually study?', 'What is your favourite English word?'],
          samples: ['My name is Minh Anh.', 'Vietnamese, English and some Korean.', 'For about six years.', 'Usually in the evenings.', '"Cosy" – it sounds warm.'] },
    p2: { intro: 'You are a new member of the language club. Fill in the form. Write in sentences. Use 20–30 words.',
          q: 'Please tell us why you want to join the Language Club.',
          sample: `I want to join because I need more chances to speak English with real people. I also hope to make new friends and learn about other cultures.`,
          tips: 'Viết 2–3 câu hoàn chỉnh: lý do chính (luyện nói, cần cho công việc/học tập) + lý do phụ (kết bạn, tìm hiểu văn hoá). Đếm chữ để nằm trong 20–30 từ.' },
    p3: { intro: 'You are a member of the language club. You are talking to three other members in the club chat room. Talk to them using sentences. Use 30–40 words per answer.',
          qs: [
            { who: 'Sam', q: 'Hi! Welcome to the club. What is the best way you have found to learn new vocabulary?' },
            { who: 'Ella', q: 'Do you prefer learning a language in a class or on your own with apps? Why?' },
            { who: 'Ben', q: 'Some people say translation apps will soon make learning languages unnecessary. What do you think?' }
          ],
          samples: [
            `Thanks, Sam! The best way for me is learning words from things I enjoy, like songs and TV series. I write new words in a small notebook with an example sentence, then review them on the bus every morning.`,
            `I prefer a class, mainly because I need someone to correct my mistakes and push me to speak. Apps are useful for vocabulary and quick practice, but on my own I easily lose motivation after a few weeks.`,
            `I don't agree. Translation apps are helpful for travelling or reading signs, but they can't help you build real friendships or understand jokes and culture. Also, talking through a phone all the time feels slow and unnatural.`
          ] },
    p4: { intro: 'You are a member of the language club. You received this email from the club manager.',
          email: `Dear member,\nI am writing to tell you about some changes to the Language Club. From next month, our weekly meetings will move from Saturday afternoons at the community centre to Thursday evenings online. In addition, the conversation sessions with native speakers will no longer be free; each session will cost £5. Finally, we will stop organising our monthly film nights.\nWe would welcome members' views on these changes.\nBest wishes,\nSarah Collins\nClub Manager`,
          informal: { task: 'Write an email to your friend. Write about your feelings and what you think the club should do. Write about 50 words.',
            sample: `Hi Hoa,\nDid you read the club's email? I'm really upset that the meetings are moving online – meeting face to face was the best part! And £5 for each native-speaker session is too much for students. I think the club should keep at least one meeting a month in person. What do you think?\nMinh Anh` },
          formal: { task: 'Write an email to the manager of the club. Write about your feelings and what you think the club should do. Write 120–150 words.',
            sample: `Dear Ms Collins,\n\nThank you for your email about the changes to the Language Club. I am writing to share my views.\n\nFirstly, I am disappointed that the weekly meetings will move online. Many members, including myself, joined the club because we wanted to practise speaking face to face, which is much more natural than talking through a screen. Perhaps the club could hold online meetings most weeks but keep one meeting a month at the community centre.\n\nSecondly, I understand that the club needs money, but £5 for every conversation session may be too expensive for students. I would suggest offering a cheaper package for members who attend regularly.\n\nFinally, I will miss the film nights, as they were a relaxed way to improve our listening skills.\n\nI look forward to hearing from you.\n\nYours sincerely,\nNguyen Minh Anh` },
          tips: 'Thư cho bạn: mở "Hi ...", dùng từ viết tắt (I\'m, it\'s), giọng thân mật, khoảng 50 từ. Thư cho quản lý: mở "Dear Ms Collins", kết "Yours sincerely", không viết tắt, chia đoạn theo từng thay đổi (Firstly, Secondly, Finally), nêu cảm xúc lịch sự (I am disappointed) và đề xuất cụ thể (Perhaps the club could..., I would suggest...).' }
  },

  /* ===== SPEAKING ===== */
  speaking: {
    p1: { qs: ['Please tell me about your favourite café or place to relax.', 'What job would you like to do in the future?', 'How often do you do exercise?'],
          samples: [
            `My favourite place to relax is a small café near my house. It's on the second floor of an old building, so it's quiet and you can see the street below. I usually go there on Sunday mornings with a book and a cup of iced coffee.`,
            `In the future I'd like to work as a tour guide, because I love meeting people from other countries and talking about Vietnamese history. That's one reason why I'm working hard on my English. I'd also like to learn another language, maybe Japanese.`,
            `To be honest, not as often as I should. I go jogging around the lake two or three times a week, usually early in the morning before it gets too hot. When I'm busy with work, I try to take the stairs instead of the lift.`
          ] },
    p2: { img: { q: 'barista making coffee in cafe', alt: 'Một nhân viên pha chế (barista) đang pha cà phê sau quầy của một quán cà phê' },
          qs: ['Describe this picture.', 'Do you prefer drinking coffee at home or in a café? Why?', 'Why do you think coffee shops are so popular with young people?'],
          samples: [
            `This picture shows a barista working behind the counter of a coffee shop. He's wearing a dark apron and he's carefully pouring milk into a cup, probably making a latte. Behind him there's a big coffee machine and some shelves with cups. The café looks warm and cosy, with soft lighting.`,
            `I prefer drinking coffee in a café, even though it's more expensive. At home I usually drink it quickly while I'm doing something else. In a café I can sit down, relax and chat with friends, and the coffee always tastes better when someone else makes it.`,
            `I think coffee shops are popular with young people because they're comfortable places to meet friends without spending too much money. Many cafés also have free Wi-Fi, so students can study or work there for hours. And of course, a lot of young people like taking photos of nice-looking cafés for social media.`
          ] },
    p3: { imgs: [
            { q: 'people running in park morning', alt: 'Mọi người chạy bộ trong công viên vào buổi sáng' },
            { q: 'people working out in gym', alt: 'Một cô gái đang giãn cơ trên thảm trong phòng gym' }
          ],
          qs: ['Tell me what you see in the two pictures.', 'Which of these places would you prefer to exercise in? Why?', 'Why do you think many people do not get enough exercise nowadays?'],
          samples: [
            `In the first picture, some people are running along a path in a green park. It seems to be early morning and the light is soft. In the second picture, a young woman is stretching on a mat indoors in a gym, with weights on the shelves behind her. The first place looks fresh and natural, while the second looks more modern and organised.`,
            `I'd definitely prefer the park. Exercising outside is free, the air is fresher, and looking at trees and the lake makes me feel relaxed. A gym is useful when the weather is bad, and you can get advice from trainers, but I find it noisy and a bit boring to run on a machine.`,
            `I think the main reason is lack of time. Many people work long hours and spend a lot of time in traffic, so when they get home they're too tired to exercise. Also, most jobs today involve sitting at a desk, and people spend their free time on phones instead of being active.`
          ] },
    p4: { img: { q: 'people learning to cook in cooking class', alt: 'Một nhóm người đang học nấu ăn trong một lớp dạy nấu ăn' },
          qs: ['Tell me about a time when you learnt a practical skill.', 'How did you feel while you were learning it?', 'Why do you think practical skills are important for young people today?'],
          sample: `Last year, I decided to take a short cooking course at a small cooking school in my city, because I had just moved out of my parents' house and I realised I couldn't cook anything except instant noodles. The course lasted six weeks, with one lesson every Saturday morning. Our teacher was a chef who had worked in a hotel for many years, and she showed us how to make simple Vietnamese dishes like spring rolls, fish soup and stir-fried vegetables. At the beginning I felt quite nervous and a bit embarrassed, because the other students seemed much more confident than me, and in the first lesson I burnt the garlic twice. However, the teacher was very patient, and after a few weeks I started to enjoy it. By the end of the course, I felt really proud, because I could cook a full meal for my friends. I think practical skills are very important for young people today. Many of us spend so much time studying and using screens that we don't know how to do basic things like cooking, repairing things or managing money. These skills make you more independent, they save money, and they can also give you a lot of confidence.` }
  }
});
