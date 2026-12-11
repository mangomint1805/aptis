APTIS.add({
  id: 't6',
  title: 'Practice Test 6',
  theme: 'Khoa học, giao thông, thể thao mạo hiểm, nghệ thuật, sách',

  /* ===== CORE: GRAMMAR ===== */
  grammar: [
    // A1
    { q: `Be quiet, please! The baby ___ in the next room.`, o: [`sleep`, `is sleeping`, `sleeps`], a: 1,
      ex: `"Be quiet, please!" → việc đang diễn ra ngay lúc nói → hiện tại tiếp diễn "is sleeping".` },
    { q: `This is my brother, and that is ___ new bike.`, o: [`his`, `him`, `he`], a: 0,
      ex: `Đứng trước danh từ "bike" → tính từ sở hữu "his". "him" là tân ngữ, "he" là chủ ngữ.` },
    { q: `There ___ a small library next to the sports centre.`, o: [`are`, `be`, `is`], a: 2,
      ex: `"a small library" là số ít → There is.` },
    { q: `My sister is very good ___ drawing animals.`, o: [`in`, `on`, `at`], a: 2,
      ex: `Cụm cố định: be good at + V-ing (giỏi về việc gì).` },
    { q: `A: ___ books do you read a month?  B: About three.`, o: [`How often`, `How much`, `How many`], a: 2,
      ex: `"books" là danh từ đếm được số nhiều và câu trả lời là con số → How many.` },
    // A2
    { q: `We ___ to the art gallery last Sunday, but it was closed.`, o: [`went`, `have gone`, `go`], a: 0,
      ex: `Có "last Sunday" (thời điểm đã qua) → quá khứ đơn "went".` },
    { q: `This is the ___ book I have ever read.`, o: [`more exciting`, `most exciting`, `excitingest`], a: 1,
      ex: `"the ... I have ever read" → so sánh nhất; tính từ dài → the most exciting.` },
    { q: `You ___ touch the paintings in the museum. It isn't allowed.`, o: [`mustn't`, `don't have to`, `needn't`], a: 0,
      ex: `"It isn't allowed" → bị cấm → mustn't. "don't have to/needn't" chỉ là không bắt buộc.` },
    { q: `I'm going to join a climbing club ___ I want to get fitter.`, o: [`so`, `but`, `because`], a: 2,
      ex: `Vế sau là lý do (muốn khoẻ hơn) → because.` },
    { q: `She has ___ finished her homework, so she can go out now.`, o: [`yet`, `ever`, `already`], a: 2,
      ex: `Câu khẳng định, việc đã xong sớm → already. "yet" dùng trong câu phủ định/câu hỏi.` },
    // B1
    { q: `Rock climbing is a sport ___ needs a lot of strength.`, o: [`who`, `which`, `whose`], a: 1,
      ex: `Thay cho vật ("a sport") → which. "who" dùng cho người.` },
    { q: `The bridge ___ at the moment, so we have to take another road.`, o: [`is repaired`, `repairs`, `is being repaired`], a: 2,
      ex: `"at the moment" + cây cầu được sửa (bị động) → bị động hiện tại tiếp diễn "is being repaired".` },
    { q: `I'm thinking about ___ a book club this autumn.`, o: [`join`, `to join`, `joining`], a: 2,
      ex: `Sau giới từ "about" → V-ing: joining.` },
    { q: `If you press this button, the machine ___ automatically.`, o: [`stops`, `would stop`, `stopped`], a: 0,
      ex: `Việc luôn xảy ra (cách máy hoạt động) → câu điều kiện loại 0: If + hiện tại đơn, hiện tại đơn → stops.` },
    { q: `He told me that he ___ the novel twice before the film came out.`, o: [`has read`, `had read`, `reads`], a: 1,
      ex: `Câu tường thuật, việc đọc xảy ra trước một mốc quá khứ → quá khứ hoàn thành "had read".` },
    // B2
    { q: `The first railways ___ by steam engines.`, o: [`were powered`, `powered`, `were powering`], a: 0,
      ex: `Đường sắt "được" chạy bằng động cơ hơi nước (bị động), chuyện quá khứ → were powered.` },
    { q: `She ___ have been exhausted after the marathon – she had been running for over four hours.`, o: [`can't`, `must`, `should`], a: 1,
      ex: `Suy đoán chắc chắn về quá khứ dựa trên bằng chứng (chạy hơn 4 tiếng) → must have been.` },
    { q: `I'd rather ___ by train than fly; it's much more relaxing.`, o: [`travel`, `to travel`, `travelling`], a: 0,
      ex: `would rather + động từ nguyên mẫu không "to" → travel.` },
    { q: `By next summer, the city ___ the new tram line.`, o: [`will complete`, `has completed`, `will have completed`], a: 2,
      ex: `"By next summer" (trước một mốc tương lai) → tương lai hoàn thành "will have completed".` },
    { q: `___ she was afraid of heights, she agreed to try paragliding.`, o: [`Despite`, `Even though`, `In spite`], a: 1,
      ex: `Theo sau là mệnh đề (she was afraid ...) → Even though. "Despite/In spite of" + danh từ/V-ing.` },
    // C1
    { q: `Little ___ that their discovery would change medicine for ever.`, o: [`did they know`, `they knew`, `they did know`], a: 0,
      ex: `"Little" đứng đầu câu mang nghĩa phủ định → đảo ngữ: did they know.` },
    { q: `___ the weather been better, we would have gone kayaking.`, o: [`If`, `Had`, `Were`], a: 1,
      ex: `Đảo ngữ điều kiện loại 3: Had + S + V3 = If the weather had been better.` },
    { q: `So difficult ___ that only a few climbers have ever reached the top.`, o: [`the route is`, `is the route`, `does the route`], a: 1,
      ex: `"So + tính từ" đứng đầu câu → đảo ngữ: So difficult is the route that ...` },
    { q: `The instructor insisted that every beginner ___ a helmet.`, o: [`wear`, `wears`, `wore`], a: 0,
      ex: `Sau insist/suggest/recommend that ... dùng động từ nguyên mẫu (giả định cách) → wear.` },
    { q: `___ the top of the mountain, the climbers stopped to take photos.`, o: [`Having reached`, `Reached`, `Being reached`], a: 0,
      ex: `Hai hành động cùng chủ ngữ, leo tới đỉnh xảy ra trước → Having reached (phân từ hoàn thành, chủ động).` }
  ],

  /* ===== CORE: VOCABULARY ===== */
  vocab: [
    { type: 'synonym',
      instr: 'Select a word from the list that has the most similar meaning to the word on the left.',
      prompts: [`brave`, `journey`, `famous`, `difficult`, `quiet`],
      options: [`hard`, `trip`, `silent`, `well-known`, `courageous`, `easy`, `noisy`, `scared`, `unknown`, `road`],
      a: [4, 1, 3, 0, 2],
      ex: [`brave = courageous (dũng cảm); "scared" là trái nghĩa`, `journey = trip (chuyến đi)`, `famous = well-known (nổi tiếng); "unknown" là trái nghĩa`, `difficult = hard (khó); "easy" là trái nghĩa`, `quiet = silent (yên lặng); "noisy" là trái nghĩa`] },
    { type: 'sentence',
      instr: 'Finish each sentence using a word from the drop-down list.',
      prompts: [
        `I always ___ a book from the library on Friday afternoons.`,
        `Our team ___ the match 3–1, so we were very happy.`,
        `Please ___ your seatbelt before the coach leaves.`,
        `She likes to ___ pictures of birds and flowers in her free time.`,
        `Can you ___ me how to get to the station?`
      ],
      options: [`lend`, `won`, `fasten`, `paint`, `lost`, `tell`, `borrow`, `say`, `open`, `cook`],
      a: [6, 1, 2, 3, 5],
      ex: [`borrow from the library: mượn sách từ thư viện; "lend" là cho mượn`, `"so we were very happy" → thắng (won), không phải thua (lost)`, `fasten your seatbelt: thắt dây an toàn`, `paint pictures: vẽ tranh (bằng màu)`, `tell me how to...: chỉ cho tôi cách...; "say" không đi trực tiếp với "me"`] },
    { type: 'definition',
      instr: 'Select a word from the list that matches the definition.',
      prompts: [
        `a person who writes books, stories or articles`,
        `a large vehicle that carries goods by road`,
        `a room or building where scientists do experiments`,
        `a person who watches a sports event`,
        `a building where people can go to look at paintings and other works of art`
      ],
      options: [`spectator`, `lorry`, `library`, `author`, `theatre`, `gallery`, `coach`, `laboratory`, `player`, `reader`],
      a: [3, 1, 7, 0, 5],
      ex: [`author: tác giả; "reader" là người đọc`, `lorry: xe tải chở hàng; "coach" là xe khách chở người`, `laboratory: phòng thí nghiệm`, `spectator: khán giả xem thể thao; "player" là người chơi`, `gallery: phòng tranh; "theatre" là nhà hát`] },
    { type: 'sentence',
      instr: 'Complete each sentence using a word from the drop-down list.',
      prompts: [
        `The scientist hopes her research will lead to a ___ in the treatment of cancer.`,
        `The climbers had to ___ their attempt to reach the summit because of the storm.`,
        `The novel was so ___ that I couldn't put it down until I had finished it.`,
        `The sculpture in the park has been ___ by vandals several times.`,
        `Passengers are ___ to keep their bags with them at all times.`
      ],
      options: [`gripping`, `demanded`, `breakthrough`, `abandon`, `repaired`, `required`, `conclusion`, `tedious`, `damaged`, `pursue`],
      a: [2, 3, 0, 8, 5],
      ex: [`breakthrough: bước đột phá (trong nghiên cứu)`, `abandon an attempt: bỏ dở nỗ lực (vì bão)`, `gripping: cuốn hút; "tedious" (tẻ nhạt) trái với "couldn't put it down"`, `damaged by vandals: bị kẻ phá hoại làm hư hại`, `be required to: được yêu cầu phải; "demanded to" không đúng ngữ pháp`] },
    { type: 'collocation',
      instr: 'Select a word from the list that is most often used with the word on the left.',
      prompts: [`catch`, `break`, `do`, `score`, `public`],
      options: [`goal`, `climb`, `record`, `research`, `bus`, `novel`, `mistake`, `transport`, `photo`, `decision`],
      a: [4, 2, 3, 0, 7],
      ex: [`catch a bus: bắt xe buýt`, `break a record: phá kỷ lục`, `do research: làm nghiên cứu ("make a mistake", không phải "do")`, `score a goal: ghi bàn`, `public transport: giao thông công cộng`] }
  ],

  /* ===== READING ===== */
  reading: {
    p1: {
      title: 'Read the email from Sophie to her friend. Choose one word from the list for each gap.',
      text: `Hi Ben,\nHow are you? Last weekend I went to the new climbing centre in town with my sister. I was a bit [1] at first, because I don't like heights. But the instructor was very patient and [2] us how to use the ropes. After an hour I [3] the top of the wall! I was so proud of myself. We were really hungry afterwards, so we had lunch in the [4] next door. We want to go again next [5]. Would you like to come with us?\nLove,\nSophie`,
      gaps: [
        { o: [`hungry`, `nervous`, `late`], a: 1, ex: `"because I don't like heights" → lo lắng (nervous). "hungry" xuất hiện ở sau nhưng là chuyện sau khi leo.` },
        { o: [`looked`, `spoke`, `showed`], a: 2, ex: `show somebody how to do something: chỉ cho ai cách làm gì.` },
        { o: [`reached`, `arrived`, `went`], a: 0, ex: `reach the top: lên tới đỉnh. "arrive" cần "at", "go" cần "to".` },
        { o: [`bank`, `café`, `garage`], a: 1, ex: `"had lunch" → ăn trưa ở quán cà phê (café).` },
        { o: [`Saturday`, `yesterday`, `before`], a: 0, ex: `"next" + ngày trong tương lai → next Saturday.` }
      ]
    },
    p2: [
      { title: 'The order of the sentences in the story has been mixed up. Put them in the right order.',
        topic: `The first American woman in space`,
        first: `Sally Ride was born in Los Angeles in 1951 and loved science from an early age.`,
        sents: [
          `At university she studied physics, and she later completed a doctorate in the subject.`,
          `While she was finishing her studies, she saw a newspaper advertisement from NASA, which was looking for new astronauts.`,
          `She applied, and in 1978 she was chosen as one of the first women to join the astronaut programme.`,
          `Five years later, in 1983, she flew into space on the Space Shuttle Challenger and became the first American woman in space.`,
          `After leaving NASA, she spent many years encouraging young people, especially girls, to study science.`
        ],
        ex: `Theo thời gian: yêu khoa học từ nhỏ → học vật lý ở đại học → "While she was finishing her studies" thấy quảng cáo của NASA → "She applied" (nộp đơn cho quảng cáo đó) năm 1978 → "Five years later" (1983) bay vào vũ trụ → "After leaving NASA".` },
      { title: 'The order of the sentences in the text has been mixed up. Put them in the right order.',
        topic: `The history of transportation`,
        first: `For most of human history, people travelled on foot or used animals such as horses to carry them.`,
        sents: [
          `Later, the invention of the wheel made it possible to build carts, which could carry much heavier loads.`,
          `For thousands of years after that, carts pulled by animals remained one of the main ways of moving goods on land.`,
          `This changed in the nineteenth century, when steam engines were used to power the first railways.`,
          `Trains were soon followed by cars, which became popular in the early twentieth century.`,
          `Today, these vehicles are changing again, as more and more of them run on electricity instead of petrol.`
        ],
        ex: `"Later" → bánh xe tạo ra xe kéo (carts) → "after that ... carts" nhắc lại → "This changed" (điều trên thay đổi) khi có đường sắt → "Trains were soon followed by cars" → "these vehicles" = cars, nay chạy bằng điện.` }
    ],
    p3: {
      title: 'Four people respond in the comments section of an online magazine article about extreme sports. Read the texts and then answer the questions below.',
      people: [
        { name: 'Laura', text: `I've been teaching paragliding for eight years, and people often assume my job must be terrifying. In fact, most accidents happen because people try to fly without proper training or ignore the weather forecast. My students spend several days practising on the ground before they ever leave it. What I love most is the feeling up in the air: it's surprisingly peaceful, not a big rush of adrenaline at all. I'd say extreme sports teach you to respect nature, because the wind always has the final word.` },
        { name: 'Kevin', text: `When my sixteen-year-old son told me he wanted to start mountain biking down steep forest tracks, I was horrified. I tried to stop him, but that only made him more determined. In the end, we agreed that he would join a club with qualified coaches and always wear full protective equipment. Two years later, he's more confident and organised than ever, and his marks at school have actually improved. I still can't bear to watch him race, though – I just sit in the car park until it's over.` },
        { name: 'Aisha', text: `My friends persuaded me to do a bungee jump for my thirtieth birthday. Everyone promised I would feel amazing afterwards, but honestly, I just felt sick. What bothers me is that many people seem to do these things mainly for the photos and videos they can post online, not because they really enjoy them. Personally, I prefer long-distance hiking, which can be just as challenging in its own way. You don't need to throw yourself off a bridge to prove that you're brave.` },
        { name: 'Gareth', text: `As a doctor in a hospital emergency department, I certainly see injuries from extreme sports, especially when the ski season starts. However, I treat far more people who have hurt themselves playing football or simply falling off a ladder at home. Extreme sports get a lot of negative attention in the news, but the numbers don't really support that. My main concern is that people sometimes head off to remote mountains without telling anyone where they are going, which makes rescues much harder.` }
      ],
      items: [
        { q: 'Who says the activity feels calmer than people expect?', a: 0, ex: `Laura: "it's surprisingly peaceful, not a big rush of adrenaline".` },
        { q: 'Who thinks some people take part mainly to impress others online?', a: 2, ex: `Aisha: "mainly for the photos and videos they can post online".` },
        { q: 'Who believes the dangers of extreme sports are exaggerated in the media?', a: 3, ex: `Gareth: "a lot of negative attention in the news, but the numbers don't really support that".` },
        { q: 'Who mentions an improvement in someone’s schoolwork?', a: 1, ex: `Kevin: con trai tự tin hơn và "his marks at school have actually improved".` },
        { q: 'Who suggests that you can challenge yourself without taking big risks?', a: 2, ex: `Aisha thích đi bộ đường dài, "just as challenging", không cần nhảy cầu. (Laura nói về huấn luyện an toàn, không phải ý này.)` },
        { q: 'Who finds it difficult to watch the activity?', a: 1, ex: `Kevin: "I still can't bear to watch him race" – ngồi trong bãi đỗ xe chờ.` },
        { q: 'Who is worried about people not telling others their plans?', a: 3, ex: `Gareth: người ta lên núi "without telling anyone where they are going", khiến cứu hộ khó hơn.` }
      ]
    },
    p4: {
      title: 'Read the passage quickly. Choose a heading for each numbered paragraph from the drop-down box. There is one more heading than you need.',
      topic: 'Women in mathematics',
      paras: [
        `For centuries, mathematics was seen as a subject for men. Girls were rarely taught more than basic arithmetic, and for a long time women were not allowed to study at most universities or to work as professors. As a result, many people still find it hard to name a single female mathematician from history. Yet women have contributed to the subject for well over a thousand years, often in very difficult conditions. Their achievements have simply received less attention than those of their male colleagues.`,
        `One of the earliest women mathematicians we know about is Hypatia, who lived in the city of Alexandria, in Egypt, around the year 400 AD. She became a respected teacher of mathematics, astronomy and philosophy, and students came from far away to attend her classes. Very little of her own writing has survived, so we know about her mainly from other authors of the period. They described her as one of the most brilliant thinkers of her time and a popular public speaker.`,
        `Sophie Germain, born in Paris in 1776, became interested in mathematics as a teenager after reading about the ancient Greek scientist Archimedes. Her parents thought the subject was unsuitable for a girl and tried to stop her, but she continued studying at night. Women could not attend the famous École Polytechnique, so she obtained notes from its courses and sent her own work to a professor there using a male student's name. The professor, Joseph-Louis Lagrange, was so impressed that he asked to meet the student – and discovered she was a woman.`,
        `In Britain, Ada Lovelace, the daughter of the poet Lord Byron, was encouraged by her mother to study mathematics. She became fascinated by the Analytical Engine, a calculating machine designed by her friend Charles Babbage, which was never actually completed. In 1843 she published detailed notes about it, including a step-by-step method for the machine to calculate a series of numbers. More remarkably, she suggested that such machines might one day work with symbols as well as numbers, and perhaps even compose music.`,
        `In the early twentieth century, the German mathematician Emmy Noether produced work that is still central to modern physics. Her best-known theorem showed a deep connection between symmetry and the laws of conservation, such as the conservation of energy. Even so, she struggled to be accepted. When she was invited to the University of Göttingen in 1915, some professors objected to having a woman on the staff, and for several years she taught courses advertised under a male colleague's name, without receiving a salary.`,
        `Later in the century, Katherine Johnson worked as a mathematician for NASA in the United States. She calculated the paths that spacecraft needed to follow, including the flight of Alan Shepard, the first American in space. When the astronaut John Glenn was preparing to orbit the Earth in 1962, the calculations were done by electronic computers, which were still fairly new. Glenn reportedly asked for Johnson to check the numbers herself before he would fly. Her story reached a wide audience in 2016 through the film Hidden Figures.`,
        `In 2014, the Iranian mathematician Maryam Mirzakhani became the first woman to receive the Fields Medal, often described as the highest honour in mathematics. It was a historic moment, but it also showed how long women had waited for this kind of recognition. Today, many more girls study mathematics at school and university, yet women are still underrepresented among professors and top researchers in many countries. Programmes that offer female role models and mentors are now trying to close this gap.`
      ],
      headings: [
        `Working for years without pay`,
        `Learning the subject in secret`,
        `A respected teacher in the ancient world`,
        `A long-awaited honour and an unfinished story`,
        `Seeing more than numbers in a machine`,
        `Mathematics in ancient Egypt`,
        `Checking the computer's work`,
        `A part of history that is often overlooked`
      ],
      a: [7, 2, 1, 4, 0, 6, 3],
      ex: [
        `Đoạn 1: phụ nữ bị loại khỏi toán học, nhiều người không kể được tên một nhà toán học nữ, thành tựu của họ "received less attention" → phần lịch sử hay bị bỏ qua.`,
        `Đoạn 2: Hypatia là giáo viên được kính trọng thời cổ đại. Có nhắc "Egypt" nhưng đoạn văn không nói về toán học Ai Cập nói chung → "Mathematics in ancient Egypt" là tiêu đề thừa (bẫy).`,
        `Đoạn 3: bố mẹ ngăn cản, Germain học ban đêm và gửi bài dưới tên một nam sinh → học một cách bí mật.`,
        `Đoạn 4: Lovelace cho rằng cỗ máy có thể làm việc với ký hiệu, thậm chí sáng tác nhạc → thấy ở cỗ máy nhiều hơn những con số.`,
        `Đoạn 5: Noether dạy nhiều năm dưới tên đồng nghiệp nam "without receiving a salary" → làm việc không lương.`,
        `Đoạn 6: John Glenn muốn Johnson tự kiểm tra lại số liệu do máy tính điện tử tính → kiểm tra công việc của máy tính.`,
        `Đoạn 7: Mirzakhani nhận Huy chương Fields (vinh dự cao nhất, chờ đợi lâu) nhưng phụ nữ vẫn còn ít ở cấp cao → vinh dự muộn màng và câu chuyện chưa kết thúc.`
      ]
    }
  },

  /* ===== LISTENING ===== */
  listening: {
    p1: [
      { q: 'What does the girl want for her birthday?', o: ['a book', 'a skateboard', 'a camera'], a: 1,
        script: [
          ['bf_emma', `So, Emily, what would you like for your birthday this year? Another book?`],
          ['bf_lily', `No, thanks, Mum. I've got lots of books. Dad said a camera is too expensive, so I'd really like a skateboard, like my friend Jack's.`],
          ['bf_emma', `A skateboard? Well, only if you wear a helmet!`]
        ],
        ex: `Cô bé đã có nhiều sách, bố nói máy ảnh quá đắt → muốn ván trượt (skateboard).` },
      { q: 'Where will the speakers meet?', o: ['outside the cinema', 'in the café', 'at the bus stop'], a: 0,
        script: [['bf_alice', `Hi Tom, it's Kate. About tonight – the film starts at eight. Let's not meet at the bus stop, because it's always so crowded. I thought about the café opposite, but it closes at seven. So let's just meet outside the cinema at quarter to eight. See you later!`]],
        ex: `Trạm xe buýt quá đông, quán cà phê đóng cửa lúc 7 giờ → gặp nhau trước cửa rạp chiếu phim.` },
      { q: 'What time will the painting class start next Tuesday?', o: ['6.00', '6.30', '7.00'], a: 2,
        script: [['bf_isabella', `Hello, this is a message from Greenhill Arts Centre for students on the Tuesday painting course. Your class usually starts at half past six, but next Tuesday it will begin at seven, because the room is being used for a meeting. If you need to buy paper or brushes, the shop will be open from six. Thank you.`]],
        ex: `Thường bắt đầu 6.30, nhưng thứ Ba tới "will begin at seven". 6.00 là giờ cửa hàng mở.` },
      { q: 'How will the man get to the stadium?', o: ['by car', 'by bus', 'by tram'], a: 2,
        script: [
          ['bf_lily', `Are you driving to the match on Saturday?`],
          ['bm_lewis', `No way. Parking near the stadium is impossible. The bus goes there, but it stops a long way from the entrance. The new tram stops right outside, so I'll take that.`],
          ['bf_lily', `Good idea. Maybe I'll do the same.`]
        ],
        ex: `Không lái xe vì khó đỗ, xe buýt dừng xa → đi tàu điện (tram) dừng ngay trước sân.` },
      { q: 'What sport does the woman do now?', o: ['tennis', 'swimming', 'running'], a: 1,
        script: [
          ['bm_george', `Do you still play tennis on Wednesdays?`],
          ['bf_emma', `Not any more. I hurt my arm last year, and the doctor told me to try swimming instead. Now I go to the pool three times a week. My husband keeps asking me to go running with him, but I really hate it.`]
        ],
        ex: `Đã bỏ tennis vì đau tay; bây giờ đi bơi ba lần một tuần. Chạy bộ là việc chồng rủ nhưng cô ghét.` },
      { q: 'What does the man want to borrow?', o: ['a travel guide', 'a cookbook', 'a history book'], a: 0,
        script: [
          ['bm_daniel', `Hi, I'm bringing back this history book. I'm also looking for a travel guide to Scotland.`],
          ['bf_alice', `I'm afraid the Scotland guide is out until next week. We've got a lovely new cookbook, though, if you're interested.`],
          ['bm_daniel', `No, thanks. Could I reserve the guide, then?`]
        ],
        ex: `Anh ấy trả sách lịch sử, từ chối sách nấu ăn và đặt trước sách hướng dẫn du lịch → muốn mượn travel guide.` },
      { q: 'Why is the gallery closed this morning?', o: ['a problem with the lights', 'a private event', 'cleaning work'], a: 1,
        script: [['bm_george', `This is a message for visitors to the Riverside Gallery. The gallery will be closed until two o'clock today because of a private event for the city's art schools. Last week's problem with the lights has now been fixed, and all cleaning is done in the evenings, so it won't affect your visit. We will open as normal this afternoon.`]],
        ex: `Đóng cửa vì "a private event". Sự cố đèn đã sửa xong, dọn dẹp làm buổi tối → không phải lý do.` },
      { q: 'How much did the woman pay for her bike?', o: ['£80', '£200', '£120'], a: 2,
        script: [
          ['bm_fable', `Nice bike! Is it new?`],
          ['bf_isabella', `No, it's second-hand. A new one like this costs about two hundred pounds. I saw a cheaper one for eighty, but the brakes didn't work. So I bought this one for a hundred and twenty. It's almost like new.`]
        ],
        ex: `Xe mới khoảng 200 bảng, xe 80 bảng bị hỏng phanh → cô mua chiếc 120 bảng.` },
      { q: 'What is the man going to do this evening?', o: ['go to a concert', 'study for an exam', 'visit his parents'], a: 0,
        script: [
          ['bf_lily', `Are you coming to the jazz concert tonight?`],
          ['bm_lewis', `I was going to stay in and study for my exam, but I've changed my mind. I'll come with you and study tomorrow morning instead.`],
          ['bf_lily', `Great. Aren't you seeing your parents this weekend?`],
          ['bm_lewis', `Yes, but that's on Sunday.`]
        ],
        ex: `"I've changed my mind. I'll come with you" → đi nghe hoà nhạc. Học để sáng mai, thăm bố mẹ vào Chủ nhật.` },
      { q: 'What did the woman like most about the film?', o: ['its length', 'the story', 'the music'], a: 2,
        script: [
          ['bm_daniel', `So, what did you think of the film?`],
          ['bf_emma', `Well, the story was better in the book, of course. And it was quite long – nearly three hours – but I didn't mind that. What I'll really remember is the music. It was absolutely beautiful.`]
        ],
        ex: `"What I'll really remember is the music" → âm nhạc. Cốt truyện trong sách hay hơn; phim dài nhưng không phải điều cô thích.` },
      { q: 'Why is the man calling?', o: ['to cancel a booking', 'to change a booking', 'to make a complaint'], a: 1,
        script: [['bm_george', `Hello, this is David Hughes. I've booked a badminton court for this Thursday at six. I don't want to cancel it, but could I move it to Friday at the same time? Last time the court was a bit dusty, but that's fine – I'm not complaining. Please call me back. Thanks.`]],
        ex: `"I don't want to cancel ... could I move it to Friday" → đổi lịch đặt sân. Anh nói rõ "I'm not complaining".` },
      { q: 'What is the main purpose of the announcement?', o: ['to announce a new cycle lane', 'to warn drivers about road works', 'to give news about a bus strike'], a: 0,
        script: [['bf_alice', `Good news for cyclists in the city. From Monday, the new cycle lane along River Road will finally be open. There will be some road works on Park Street next week, but they won't affect the new lane. And the bus strike planned for Tuesday has been cancelled, so buses will run as normal.`]],
        ex: `Ý chính là làn xe đạp mới mở từ thứ Hai. Công trình đường và cuộc đình công xe buýt chỉ là thông tin phụ.` },
      { q: 'How does the woman feel about the climbing trip?', o: ['excited', 'nervous', 'disappointed'], a: 2,
        script: [
          ['bm_fable', `So, how was the climbing trip? You were really looking forward to it.`],
          ['bf_isabella', `I was so excited before we left, and I wasn't nervous at all. But it rained the whole weekend, so we spent most of the time sitting in the tent. We didn't climb once. It just wasn't what I'd hoped for.`]
        ],
        ex: `Mưa suốt, không leo được lần nào, "wasn't what I'd hoped for" → thất vọng. Hào hứng là trước chuyến đi; cô nói "wasn't nervous".` }
    ],
    p2: {
      title: 'Four people are talking about their shopping habits. Complete the sentences, then choose the answer from the list. Use each answer once only. There are more answers than you need.',
      options: [
        'tries things on in shops before buying them online.',
        'goes shopping on the same day every week.',
        'has changed when they shop online.',
        'shops online mainly because of where they live.',
        'prefers buying second-hand things.',
        'asks shop staff for advice before buying.'
      ],
      speakers: [
        { script: [['bm_lewis', `I used to do most of my shopping on my phone in bed, usually after midnight when I couldn't sleep. The next morning I'd often have no idea what I'd ordered. Last year I counted eleven parcels I didn't really need. So now I've deleted all the shopping apps, and I only buy things on my laptop during the day. I still shop online a lot – I just think about it first.`]],
          a: 2, ex: `Trước mua lúc nửa đêm, giờ chỉ mua trên laptop ban ngày → thay đổi thời điểm mua online. Anh vẫn mua online nhiều.` },
        { script: [['bf_alice', `I live on a small island off the west coast of Scotland, and the nearest clothes shop is a two-hour ferry ride away. So for me, online shopping isn't really a choice – almost everything arrives by post. I sometimes look at second-hand websites, but to be honest I usually buy new. What I miss most is being able to touch things before I buy them.`]],
          a: 3, ex: `Sống trên đảo, cửa hàng gần nhất cách 2 giờ đi phà → mua online vì nơi ở. Cô có xem đồ cũ nhưng "usually buy new" (bẫy).` },
        { script: [['bm_george', `When I need new shoes or a jacket, I always go into a shop in town first. I try things on, check the size and the colour, and then I go home and order exactly the same thing online, because it's nearly always cheaper. I know that's not very fair on the shop, especially when the assistants have been so helpful. But with prices the way they are, I can't help it.`]],
          a: 0, ex: `Thử đồ ở cửa hàng rồi về đặt online cho rẻ. Có nhắc nhân viên nhiệt tình nhưng anh không nói mình hỏi ý kiến họ (bẫy).` },
        { script: [['bf_emma', `I'm a real creature of habit. Every Saturday morning I walk to the high street with my list and do all my shopping for the week – food, cleaning things, the odd birthday present. I never shop on any other day, and I hardly ever buy anything online. There's a market with some lovely second-hand stalls, but I don't buy from them. I just like the routine.`]],
          a: 1, ex: `"Every Saturday morning ... never shop on any other day" → mua sắm cùng một ngày mỗi tuần. Cô không mua đồ cũ.` }
      ]
    },
    p3: {
      title: 'Listen to two people discussing public art in their city. Read the opinions below and decide whose opinion matches the statements: the man, the woman, or both the man and the woman.',
      script: [
        ['bf_lily', `Have you seen the huge metal sculpture they've put up outside the station?`],
        ['bm_daniel', `I have. Honestly, I can't see the point of it. Apparently it cost three hundred thousand pounds. That money could have repaired half the roads in town.`],
        ['bf_lily', `I don't think it was all council money – I read that a local company paid for part of it. And I think it gives the station square some character. It used to be so grey.`],
        ['bm_daniel', `Maybe, but nobody asked us. One day it just appeared. If they're spending public money on art, the people who live here should get a vote.`],
        ['bf_lily', `Actually, I agree with you there. Some cities let residents choose from a shortlist of designs. That would have avoided a lot of complaints.`],
        ['bm_daniel', `Exactly. And what about those murals they're painting on the flats in the east of town? To me they're just graffiti with permission.`],
        ['bf_lily', `Oh, I completely disagree. I walked through there last month. That area used to feel forgotten, but now people stop to take photos, the residents seem proud of it, and a couple of new cafés have opened.`],
        ['bm_daniel', `Well, I'll believe it when I see it. I just think art should be something pleasant to look at.`],
        ['bf_lily', `Not always. Good art can make you feel uncomfortable – it makes you ask questions. That's not a bad thing.`],
        ['bm_daniel', `Hmm. I prefer my questions in a book, thanks.`]
      ],
      items: [
        { q: 'The new sculpture was a waste of money.', a: 'M', ex: `Người nam: số tiền đó "could have repaired half the roads". Người nữ cho rằng một công ty đã trả một phần và bức tượng làm quảng trường đẹp hơn.` },
        { q: 'Murals can help to improve a neighbourhood.', a: 'W', ex: `Người nữ: khu phố trước bị lãng quên, giờ người dân tự hào, có quán mới mở. Người nam coi đó là "graffiti with permission".` },
        { q: 'Local people should help to choose public art.', a: 'B', ex: `Người nam: "should get a vote"; người nữ: "I agree with you there" – cho dân chọn từ danh sách thiết kế.` },
        { q: 'Art does not always have to be pleasant.', a: 'W', ex: `Người nữ: "Good art can make you feel uncomfortable". Người nam lại cho rằng nghệ thuật phải dễ chịu khi nhìn.` }
      ]
    },
    p4: [
      { title: 'Listen to a critic reviewing a new novel on a radio programme and answer the questions.',
        script: [['bf_isabella', `This week I've been reading The Salt House, the second novel by Clare Hutton, and it's one of the most rewarding books I've read this year. It's set in a small fishing village on the Welsh coast, where three sisters return after their mother's death to decide what to do with the family home. Now, if you're looking for a fast-moving plot, this isn't the book for you. Very little actually happens, and the family secret that's hinted at early on turns out to be fairly predictable. Hutton's descriptions of the sea are lovely, too, but that isn't what stayed with me. What makes the novel special is the sisters themselves. Each one feels completely real – their arguments, their jokes, the things they can't say to each other. By the end, I felt I knew them as well as my own family. My one real complaint is the middle of the book. There's a long section about the eldest sister's job in London that slows everything down and adds very little. Some readers have said the ending is too sudden, but personally I thought it was exactly right.`]],
        qs: [
          { q: 'What does the critic think is the best thing about the novel?', o: ['the surprising plot', 'the descriptions of the sea', 'the main characters'], a: 2,
            ex: `"What makes the novel special is the sisters themselves" → nhân vật. Cốt truyện chậm, bí mật dễ đoán; tả biển đẹp "but that isn't what stayed with me".` },
          { q: `What is the critic's main criticism of the book?`, o: ['The ending is too sudden.', 'Part of the story slows the book down.', 'The book is too short.'], a: 1,
            ex: `"My one real complaint" là đoạn giữa về công việc ở London "slows everything down". Kết thúc đột ngột là ý của người đọc khác, bà thấy "exactly right".` }
        ] },
      { title: 'Listen to a radio presenter talking about a new book about the life of a scientist and answer the questions.',
        script: [['bm_george', `Today I'd like to recommend a new biography of Marie Curie. Most of us know the headline facts: she was born in Warsaw in 1867, moved to Paris to study, and discovered two new elements, polonium and radium, with her husband Pierre. She was the first woman to win a Nobel Prize, and she's still the only person to have won Nobel Prizes in two different sciences, physics and chemistry. Earlier biographies have tended to concentrate on those prizes. What this book does differently is spend far more time on what she did during the First World War. Curie helped to set up mobile X-ray units – vehicles that could travel close to the battlefields so that doctors could find bullets and broken bones – and she even learnt to drive so she could take them there herself. Those chapters are the most gripping in the book. As for who should read it, I wouldn't give it to young children, as some parts are quite dark. And if you've studied chemistry, you may find the science explanations a little basic. But for a general reader with no scientific background, it's clear, moving and genuinely hard to put down.`]],
        qs: [
          { q: 'What makes this biography different from earlier ones?', o: ['It gives more attention to her work during the war.', 'It focuses mainly on her two Nobel Prizes.', 'It describes her early life in Warsaw in detail.'], a: 0,
            ex: `"What this book does differently is spend far more time on what she did during the First World War". Các giải Nobel là trọng tâm của những cuốn TRƯỚC.` },
          { q: 'Who does the speaker think the book is most suitable for?', o: ['people who have studied chemistry', 'readers without a science background', 'young children'], a: 1,
            ex: `"for a general reader with no scientific background, it's clear". Trẻ nhỏ: không nên; người học hoá: thấy giải thích quá cơ bản.` }
        ] }
    ]
  },

  /* ===== WRITING ===== */
  writing: {
    club: 'a book club',
    p1: { intro: 'You want to join a book club. You have 5 messages from a member of the club. Write short answers (1–5 words) to each message.',
          qs: ['What is your name?', 'What kind of books do you like?', 'How often do you read?', 'Where do you usually read?', 'Who is your favourite writer?'],
          samples: ['My name is Minh Anh.', 'Detective stories and novels.', 'Almost every evening.', 'In bed before sleeping.', 'Agatha Christie.'] },
    p2: { intro: 'You are a new member of the book club. Fill in the form. Write in sentences. Use 20–30 words.',
          q: 'Please tell us why you want to join the book club.',
          sample: `I read a lot, but I rarely have anyone to talk to about books. I want to join to share opinions, discover new writers and make friends.`,
          tips: 'Viết 2–3 câu: bạn đọc sách thế nào, rồi lý do tham gia (trao đổi ý kiến, biết thêm tác giả mới, kết bạn). Đếm chữ để trong khoảng 20–30 từ.' },
    p3: { intro: 'You are a member of the book club. You are talking to three other members in the club chat room. Talk to them using sentences. Use 30–40 words per answer.',
          qs: [
            { who: 'Sam', q: 'Hi! Welcome to the club. Tell us about a book you have enjoyed recently.' },
            { who: 'Ella', q: 'Do you prefer reading paper books or e-books? Why?' },
            { who: 'Ben', q: 'Some people say young people don’t read enough nowadays. What do you think?' }
          ],
          samples: [
            `Recently I really enjoyed "The Little Prince". It's a short story, but it has a lot of wisdom about friendship and growing up. I've read it three times, and each time I notice something new.`,
            `I prefer paper books, because I love the feel and smell of the pages and I can write notes in them. However, e-books are useful when I travel, since I can carry hundreds of books on one light device.`,
            `I partly agree. Young people spend a lot of time on their phones, so they read fewer novels. But they still read a lot online – news, blogs and comics. Schools could help by making reading more fun.`
          ] },
    p4: { intro: 'You are a member of the book club. You received this email from the club manager.',
          email: `Dear member,\nI am writing to tell you about some changes to the Book Club. Because the city library, where we usually meet, will be closed for repairs, our monthly meetings will take place online for the next six months. In addition, from now on the committee will choose the book for each month, instead of members voting. Finally, meetings will move from Thursday at 7.30 p.m. to Tuesday at 6 p.m.\nWe would welcome your views on these changes.\nBest wishes,\nHelen Price\nClub Manager`,
          informal: { task: 'Write an email to your friend. Write about your feelings and what you think the club should do. Write about 50 words.',
            sample: `Hi Lan,\nDid you read the club's email? I'm really unhappy that we'll only meet online – chatting about books over coffee is the best part! And I don't like the committee choosing every book. Maybe they could let us vote from a shortlist. What do you think?\nMinh Anh` },
          formal: { task: 'Write an email to the manager of the club. Write about your feelings and what you think the club should do. Write 120–150 words.',
            sample: `Dear Ms Price,\n\nThank you for your email about the changes to the Book Club. I would like to share my views.\n\nFirstly, I understand that the library will be closed, but I am disappointed that all our meetings will move online. Discussing a novel face to face is far more enjoyable, and some older members may find video calls difficult. Perhaps we could meet in a local café or community centre instead.\n\nSecondly, I am concerned about the committee choosing every book. Voting gives members a sense of ownership and introduces us to titles we might never have chosen ourselves. I would suggest that the committee prepares a shortlist and members vote from it.\n\nOn the other hand, the earlier start time is a sensible idea, as it will suit members with young children.\n\nI look forward to hearing from you.\n\nYours sincerely,\nTran Minh Anh` },
          tips: 'Thư cho bạn: mở "Hi ...", giọng thân mật, dùng từ viết tắt (I\'m, don\'t), khoảng 50 từ. Thư cho quản lý: "Dear Ms Price" – "Yours sincerely", không viết tắt, chia đoạn (Firstly, Secondly, On the other hand), nêu cảm xúc lịch sự và đề xuất cụ thể (Perhaps we could..., I would suggest...).' }
  },

  /* ===== SPEAKING ===== */
  speaking: {
    p1: { qs: ['Please tell me about your favourite way to relax.', 'What kind of music do you enjoy listening to?', 'Tell me about a place in your town that you like to visit.'],
          samples: [
            `My favourite way to relax is reading in a quiet café with a cup of coffee. I usually do this on Sunday mornings, when the streets are still calm. It helps me forget about work and feel ready for the new week.`,
            `I enjoy listening to many kinds of music, but my favourite is acoustic pop, because the songs are gentle and the lyrics are meaningful. I often listen to music on my way to work, and it really puts me in a good mood.`,
            `I love visiting the book street in the centre of my city. It's a pedestrian street full of small bookshops and cafés, so it's peaceful and pleasant. I often go there at weekends to look for new books and meet friends.`
          ] },
    p2: { img: { q: 'children reading books in school library', alt: 'Một cậu bé ngồi trên sàn đọc sách giữa các kệ sách' },
          qs: ['Describe this picture.', 'Did you read a lot when you were a child? Why or why not?', 'Why is it important for children to read books?'],
          samples: [
            `This picture shows a young boy sitting on the floor in a library or a bookshop. He's leaning against a shelf and reading a big colourful book, and there's a pile of books next to him. Behind him there are tall shelves full of books. They look calm and interested, so it seems like a happy, peaceful place.`,
            `Yes, I read quite a lot as a child, mainly comics and fairy tales. My grandmother often took me to a small bookshop near our house and let me choose one book every week. I think that habit made me love reading, and I still read most evenings now.`,
            `Reading is important for children because it improves their vocabulary and helps them do better at school. It also develops their imagination, since they have to picture the story in their heads. Moreover, books teach children about other people's feelings, which helps them become kinder and more understanding.`
          ] },
    p3: { imgs: [
            { q: 'people rock climbing outdoors cliff', alt: 'Một người đang leo vách đá ngoài trời, có dây an toàn' },
            { q: 'friends playing football in park', alt: 'Hai đội bóng thiếu niên đang thi đấu trên sân cỏ' }
          ],
          qs: ['Tell me what you see in the two pictures.', 'Which of these activities would you prefer to do? Why?', 'Why do you think extreme sports are becoming more popular?'],
          samples: [
            `In the first picture, a person is climbing a steep rock face, wearing a helmet and attached to a rope. It looks exciting but quite dangerous. In the second picture, two teams of teenagers are playing a football match on a pitch. They're running after the ball and look very energetic, so it looks more sociable and much safer.`,
            `I would prefer to play football with friends, because I enjoy team sports and it's easy to organise after work. Climbing looks thrilling, but I'm a bit afraid of heights, and you need special equipment and training. Maybe one day I'll try an indoor climbing wall first.`,
            `I think extreme sports are becoming more popular because many people have stressful, routine jobs, so they want excitement at weekends. Social media also plays a part, since people love sharing impressive photos and videos. Finally, equipment and training are easier to find now, so these sports feel more accessible than before.`
          ] },
    p4: { img: { q: 'people looking at paintings in art gallery', alt: 'Mọi người đang ngắm tranh trong một phòng trưng bày nghệ thuật' },
          qs: ['Tell me about a time when you visited an art gallery or museum.', 'How did you feel about it?', 'Why do you think some people are not interested in art?'],
          sample: `Last year, when I visited Hanoi with my cousin, we spent an afternoon at the Vietnam Fine Arts Museum. To be honest, I didn't expect much, because I had never been very interested in art. However, the museum was in a beautiful old building, and there was a huge variety of works, from ancient wooden statues to modern lacquer paintings. My favourite was a room full of silk paintings showing everyday life in the countryside. The colours were soft and the scenes reminded me of my grandparents' village. I remember standing in front of one painting for almost ten minutes. I felt surprisingly calm and moved, and I left the museum feeling inspired. Since then, I have visited two more galleries. I think some people are not interested in art because they believe it is difficult to understand or only for experts. Also, at school we usually focus on subjects like maths and English, so many young people never learn how to enjoy a painting. In my opinion, if galleries organised more free events and guided tours for families, more people would discover that art can be relaxing and meaningful.` }
  }
});
