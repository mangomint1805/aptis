APTIS.add({
  id: 't2',
  title: 'Practice Test 2',
  theme: 'Sức khỏe, mua sắm, công nghệ, môi trường & đời sống đô thị',

  /* ===== CORE: GRAMMAR ===== */
  grammar: [
    // A1
    { q: `My sister ___ a nurse at the city hospital.`, o: ['is', 'are', 'am'], a: 0,
      ex: 'Chủ ngữ số ít "My sister" → is.' },
    { q: `A: Do you like shopping?  B: Yes, I ___.`, o: ['like', 'do', 'am'], a: 1,
      ex: 'Câu hỏi với "Do" → trả lời ngắn "Yes, I do".' },
    { q: `There ___ two supermarkets near my flat.`, o: ['is', 'be', 'are'], a: 2,
      ex: '"two supermarkets" số nhiều → There are.' },
    { q: `A: Where is the chemist’s?  B: It’s ___ the bank and the café.`, o: ['among', 'between', 'next'], a: 1,
      ex: 'Giữa HAI vật (the bank and the café) → between; "among" dùng cho từ ba trở lên, "next" phải có "to".' },
    { q: `I ___ my bike to work every day.`, o: ['rides', 'riding', 'ride'], a: 2,
      ex: 'Thói quen (every day), chủ ngữ I → hiện tại đơn, động từ nguyên mẫu "ride".' },
    // A2
    { q: `Yesterday we ___ a new laptop for my brother.`, o: ['buy', 'bought', 'have bought'], a: 1,
      ex: '"Yesterday" → quá khứ đơn: bought. Hiện tại hoàn thành không đi với mốc thời gian quá khứ.' },
    { q: `This jacket is ___ than the blue one.`, o: ['cheap', 'cheapest', 'cheaper'], a: 2,
      ex: 'Có "than" → so sánh hơn: cheaper.' },
    { q: `A: Have you ever ___ to a recycling centre?  B: No, never.`, o: ['been', 'went', 'go'], a: 0,
      ex: '"Have you ever" + V3 → been (have been to = đã từng đến).' },
    { q: `I was cooking dinner when the lights suddenly ___ out.`, o: ['were going', 'went', 'go'], a: 1,
      ex: 'Hành động đang xảy ra (was cooking) bị một hành động ngắn xen vào → quá khứ đơn "went".' },
    { q: `You ___ wear a helmet when you cycle in the city. It’s much safer.`, o: ['should', 'must to', 'ought'], a: 0,
      ex: 'Lời khuyên → should + V. "must to" sai, "ought" phải có "to".' },
    // B1
    { q: `If it rains tomorrow, we ___ the bus instead of walking.`, o: ['would take', 'took', 'will take'], a: 2,
      ex: 'Câu điều kiện loại 1: If + hiện tại đơn, will + V.' },
    { q: `The new shopping centre ___ next to the station last year.`, o: ['was built', 'built', 'has been built'], a: 0,
      ex: 'Trung tâm thương mại "được xây" → bị động; "last year" → quá khứ: was built.' },
    { q: `I’m not used to ___ up so early.`, o: ['get', 'getting', 'got'], a: 1,
      ex: '"be used to" (quen với) + V-ing → getting.' },
    { q: `My doctor told me ___ less sugar.`, o: ['eat', 'eating', 'to eat'], a: 2,
      ex: 'tell somebody + to V → told me to eat.' },
    { q: `This is the app ___ helps you find cheap parking.`, o: ['which', 'who', 'what'], a: 0,
      ex: 'Đại từ quan hệ thay cho vật (the app) → which; "who" chỉ người, "what" không dùng sau danh từ.' },
    // B2
    { q: `By the time we arrived at the market, most of the stalls ___.`, o: ['had closed', 'have closed', 'are closing'], a: 0,
      ex: '"By the time + quá khứ đơn" → hành động xảy ra trước dùng quá khứ hoàn thành: had closed.' },
    { q: `I wish I ___ more time to exercise during the week.`, o: ['have', 'had', 'will have'], a: 1,
      ex: 'Ước điều trái với hiện tại: wish + quá khứ đơn → had.' },
    { q: `If the council had planted more trees, the city ___ so hot last summer.`, o: ['wouldn’t be', 'won’t have been', 'wouldn’t have been'], a: 2,
      ex: 'Điều kiện loại 3 (nói về "last summer"): If + had V3, would have V3 → wouldn’t have been.' },
    { q: `The new phone is said ___ the best battery on the market.`, o: ['to have', 'having', 'that it has'], a: 0,
      ex: 'Cấu trúc bị động tường thuật: S + is said + to V → is said to have.' },
    { q: `She suggested ___ the stairs instead of the lift.`, o: ['to take', 'taking', 'us take'], a: 1,
      ex: 'suggest + V-ing → suggested taking. Không dùng "suggest to V" hay "suggest us V".' },
    // C1
    { q: `___ had I left the house than it started to pour with rain.`, o: ['No sooner', 'Hardly', 'Scarcely'], a: 0,
      ex: 'Đảo ngữ "No sooner ... than". "Hardly / Scarcely" phải đi với "when", không đi với "than".' },
    { q: `Not until the results were published ___ how serious the pollution was.`, o: ['we realised', 'did we realise', 'we did realise'], a: 1,
      ex: '"Not until ..." đứng đầu câu → mệnh đề chính đảo ngữ: did we realise.' },
    { q: `The scheme, ___ aim is to reduce plastic waste, has been widely praised.`, o: ['which', 'that', 'whose'], a: 2,
      ex: '"aim" thuộc về "the scheme" → đại từ sở hữu quan hệ whose (whose aim = mục tiêu của nó).' },
    { q: `Had I known about the sale, I ___ waited to buy the sofa.`, o: ['would have', 'will have', 'would'], a: 0,
      ex: 'Đảo ngữ điều kiện loại 3 (Had I known = If I had known) → would have + V3.' },
    { q: `It’s high time the government ___ something about air pollution.`, o: ['does', 'did', 'will do'], a: 1,
      ex: '"It’s high time + S + quá khứ đơn" (đã đến lúc phải làm) → did.' }
  ],

  /* ===== CORE: VOCABULARY ===== */
  vocab: [
    { type: 'synonym',
      instr: 'Select a word from the list that has the most similar meaning to the word on the left.',
      prompts: ['buy', 'ill', 'fix', 'huge', 'quiet'],
      options: ['repair', 'noisy', 'sick', 'sell', 'enormous', 'purchase', 'tiny', 'silent', 'healthy', 'break'],
      a: [5, 2, 0, 4, 7],
      ex: ['buy = purchase (mua)', 'ill = sick (ốm)', 'fix = repair (sửa)', 'huge = enormous (rất to)', 'quiet = silent (yên lặng)'] },
    { type: 'sentence',
      instr: 'Finish each sentence using a word from the drop-down list.',
      prompts: [
        'I always pay by ___ because I never carry cash.',
        'Please turn off the ___ when you leave the room.',
        'We put old bottles in the green ___ for recycling.',
        'Can you send me a ___ when you get home?',
        'My grandmother takes her ___ every morning with breakfast.'
      ],
      options: ['queue', 'bin', 'medicine', 'coin', 'card', 'receipt', 'light', 'plug', 'message', 'ticket'],
      a: [4, 6, 1, 8, 2],
      ex: ['pay by card = trả bằng thẻ (không mang tiền mặt).', 'turn off the light = tắt đèn.', 'the green bin = thùng rác (xanh) để tái chế.', 'send a message = gửi tin nhắn.', 'take medicine = uống thuốc.'] },
    { type: 'definition',
      instr: 'Select a word from the list that matches the definition.',
      prompts: [
        'a shop where you can buy medicine',
        'to treat waste so that it can be used again',
        'a line of people waiting for something',
        'money that you get back when you return something to a shop',
        'a piece of paper that shows what you have paid for'
      ],
      options: ['discount', 'refund', 'pharmacy', 'password', 'queue', 'pollution', 'receipt', 'traffic', 'recycle', 'download'],
      a: [2, 8, 4, 1, 6],
      ex: ['pharmacy = hiệu thuốc.', 'recycle = tái chế rác để dùng lại.', 'queue = hàng người xếp chờ.', 'refund = tiền hoàn lại khi trả hàng (discount chỉ là giảm giá).', 'receipt = hoá đơn / biên lai.'] },
    { type: 'sentence',
      instr: 'Complete each sentence using a word from the drop-down list.',
      prompts: [
        'The doctor gave me a ___ for some stronger painkillers.',
        'Many people are trying to reduce their carbon ___ by flying less.',
        'The city council plans to ___ cars from the centre at weekends.',
        'This software update should ___ the battery life of your phone.',
        'Online shoppers often leave ___ to help others choose the right product.'
      ],
      options: ['commute', 'footprint', 'reviews', 'charge', 'prescription', 'install', 'ban', 'symptom', 'extend', 'label'],
      a: [4, 1, 6, 8, 2],
      ex: ['prescription = đơn thuốc bác sĩ kê.', 'carbon footprint = lượng khí thải carbon của một người.', 'ban something from somewhere = cấm cái gì ở đâu.', 'extend the battery life = kéo dài thời lượng pin.', 'leave reviews = để lại đánh giá (dạng số nhiều khớp câu).'] },
    { type: 'collocation',
      instr: 'Select a word from the list that is most often used with the word on the left.',
      prompts: ['catch', 'do', 'make', 'save', 'take'],
      options: ['weather', 'energy', 'a queue', 'a complaint', 'loud', 'a cold', 'pollution', 'the shopping', 'a break', 'discount'],
      a: [5, 7, 3, 1, 8],
      ex: ['catch a cold = bị cảm.', 'do the shopping = đi mua sắm (đồ dùng hằng ngày).', 'make a complaint = khiếu nại.', 'save energy = tiết kiệm năng lượng.', 'take a break = nghỉ giải lao.'] }
  ],

  /* ===== READING ===== */
  reading: {
    p1: {
      title: 'Read the email from Jess to her friend. Choose one word from the list for each gap.',
      text: 'Hi Mia,\nThanks for your message. I’m sorry I didn’t answer [1]. My new phone arrived on Monday, but I couldn’t turn it on. I took it back to the [2] and they gave me a new one. Now it works [3]! On Saturday I want to go to the [4] market in the town centre. They sell fresh fruit and vegetables there. Would you like to come [5] me? We can have lunch after.\nLove,\nJess',
      gaps: [
        { o: ['before', 'after', 'ago'], a: 0, ex: '"I didn’t answer before" = trước đó em chưa trả lời. "ago" phải có khoảng thời gian đứng trước.' },
        { o: ['park', 'shop', 'station'], a: 1, ex: 'Mang điện thoại hỏng trả lại → cửa hàng (shop) đổi cái mới.' },
        { o: ['good', 'nice', 'well'], a: 2, ex: 'Bổ nghĩa cho động từ "works" cần trạng từ → well.' },
        { o: ['food', 'book', 'car'], a: 0, ex: 'Câu sau nói chợ bán rau quả tươi → food market.' },
        { o: ['to', 'with', 'for'], a: 1, ex: 'come with me = đi cùng tôi.' }
      ]
    },
    p2: [
      { title: 'The order of the sentences in the story has been mixed up. Put them in the right order.',
        topic: 'How to return an item you bought online',
        first: 'If you are not happy with something you bought from our website, you can return it within thirty days.',
        sents: [
          'First, log in to your account and find the order in the list of your recent purchases.',
          'Next to it, you will see a button that says “Return item”. Click it and choose a reason from the menu.',
          'After that, the website will create a return label for you, which you should print and stick on the parcel.',
          'Once the parcel is ready, take it to any post office. You don’t need to pay for this.',
          'When we receive your parcel, we will check the item and send your money back within five working days.'
        ],
        ex: '"First" mở đầu các bước; "Next to it" (it = the order) phải đứng sau câu nhắc đến đơn hàng; "After that" → tạo nhãn dán lên gói hàng; "Once the parcel is ready" cần câu dán nhãn trước; "When we receive your parcel" là bước cuối (nhận hàng và hoàn tiền).' },
      { title: 'The order of the sentences in the story has been mixed up. Put them in the right order.',
        topic: 'A bike-sharing scheme in the city',
        first: 'Last spring, our city council started a bike-sharing scheme to reduce traffic in the centre.',
        sents: [
          'At the beginning, only twenty bikes were available, and they were all kept at the main railway station.',
          'These bikes were so popular that they were often all taken before eight o’clock in the morning.',
          'Because of this, the council decided to buy two hundred more and put them in stations across the city.',
          'Now anyone can unlock a bike with a phone app and leave it at any of these stations.',
          'The council says that, as a result, there are nearly fifteen per cent fewer cars in the city centre than a year ago.'
        ],
        ex: '"At the beginning" nói lúc mới bắt đầu (20 xe); "These bikes" chỉ 20 xe đó; "Because of this" = vì xe hết quá sớm → mua thêm và đặt trạm khắp thành phố; "these stations" chỉ các trạm vừa nhắc; "as a result" nêu kết quả cuối cùng.' }
    ],
    p3: {
      title: 'Four people respond in the comments section of an online magazine article about online shopping. Read their comments and answer the questions below.',
      people: [
        { name: 'Hannah', text: 'I work full-time and I have two young children, so for me online shopping is a lifesaver. I can order the weekly groceries at eleven at night when the kids are asleep, and everything arrives the next morning. I know people say it’s bad for local businesses, and I do feel a bit guilty about that. What really bothered me at first was the amount of cardboard and plastic that came with every order. Now I keep all the boxes and use them again when I send presents to relatives, and I always choose the option for minimal packaging.' },
        { name: 'Marcus', text: 'I run a small bakery, so maybe I’m not neutral, but I think we lose something important when we only shop online. When you walk into a proper shop, the person behind the counter can tell you which cheese goes with which wine, or which paint is best for a damp bathroom. You simply can’t get that kind of help from a website. What worries me most is my own high street. In the last two years, six shops have shut down, and their windows are still covered in paper. A town centre like that feels dead, even on a Saturday.' },
        { name: 'Priya', text: 'I don’t think it has to be one or the other. For things like headphones or a new kettle, I always buy online. The prices are usually lower, and I find the comments left by other buyers really helpful, because they tell you whether something actually lasts. Clothes are a different story, though. Sizes are different in every brand, so half of what I order doesn’t fit. Then I have to print labels, queue at the post office and wait weeks for my money. These days I try clothes on in a real shop first.' },
        { name: 'Tom', text: 'Since I retired, going to the shops has become an important part of my day. I walk about two miles into town and back, and my doctor says it’s the main reason my blood pressure has improved. I also think we underestimate the cost of all these deliveries. My street used to be quiet, but now there are vans parked outside every other house from morning till night, with their engines running. People say ordering online is convenient, but convenient for whom? Not for those of us who have to breathe the air.' }
      ],
      items: [
        { q: 'Who says that shopping in person helps them stay healthy?', a: 3, ex: 'Tom đi bộ ra phố mua sắm và bác sĩ nói huyết áp ông tốt lên nhờ vậy.' },
        { q: 'Who finds other customers’ opinions useful?', a: 2, ex: 'Priya: "the comments left by other buyers really helpful".' },
        { q: 'Who mentions the difficulties of sending things back?', a: 2, ex: 'Priya phải in nhãn, xếp hàng ở bưu điện, chờ hàng tuần mới được hoàn tiền.' },
        { q: 'Who is worried about shops closing in their area?', a: 1, ex: 'Marcus: sáu cửa hàng trên phố đã đóng cửa. (Hannah chỉ nói "bad for local businesses" chung chung.)' },
        { q: 'Who says their family situation affects how they shop?', a: 0, ex: 'Hannah đi làm cả ngày, có hai con nhỏ nên mua online lúc con ngủ.' },
        { q: 'Who values the advice of shop staff?', a: 1, ex: 'Marcus: người bán hàng có thể tư vấn loại phô mai, loại sơn — website không làm được.' },
        { q: 'Who has found a way to reduce the waste from online orders?', a: 0, ex: 'Hannah giữ hộp để dùng lại và chọn đóng gói tối giản. (Tom chỉ phàn nàn về xe giao hàng.)' }
      ]
    },
    p4: {
      title: 'Read the passage quickly. Choose a heading for each numbered paragraph from the drop-down box. There is one more heading than you need.',
      topic: 'Farming in the city',
      paras: [
        'Growing food in towns and cities is often presented as a modern trend, but it has a long history. During the Second World War, for example, the British government encouraged people to turn parks, school playing fields and even land beside railway lines into vegetable plots. Millions of families grew their own potatoes, carrots and cabbages, and by the end of the war these small gardens were producing a significant share of the country’s vegetables. When food became easier to buy again, however, most of these plots slowly disappeared.',
        'In the past twenty years, interest in city farming has returned, and there are several reasons for this. More than half of the world’s population now lives in urban areas, and that figure is expected to rise. At the same time, much of the food we eat travels thousands of miles before it reaches our plates, which uses a great deal of fuel. Extreme weather has also damaged harvests in many regions, so planners have started to ask whether cities could produce at least some of their own food.',
        'Since land in cities is expensive, urban farmers have had to be creative. In some cities, salad leaves are grown in old tunnels deep underground, using LED lights instead of the sun. Elsewhere, car parks, the walls of office blocks and the flat roofs of supermarkets have been covered with soil or water-based growing systems. Some of the most productive farms are found in empty warehouses, where plants are stacked on shelves ten levels high.',
        'Supporters argue that these projects bring clear benefits for the natural world. Plants on roofs absorb heat, which helps to keep buildings cool in summer and reduces the need for air conditioning. Gardens provide food and shelter for bees and birds, whose numbers have fallen sharply in recent decades. And because the vegetables are sold close to where they are grown, there are fewer lorries on the roads and less fuel is burnt transporting them.',
        'The advantages are not only practical, though. Many urban farms are run by volunteers, and they have become places where people of different ages and backgrounds meet regularly. Residents who had lived on the same street for years without speaking have become friends while weeding or watering the beds. Several studies suggest that taking part in a community garden can reduce feelings of loneliness, particularly among older people who live on their own.',
        'Nevertheless, urban farming faces serious challenges. Indoor farms need huge amounts of electricity for lighting and heating, so their food is often more expensive than produce from the countryside. The soil on some city sites is polluted by old industry and must be replaced before anything can be planted. Most experts agree that, even in the best conditions, cities will only ever grow a small proportion of what they consume, and that traditional farms will remain essential.',
        'Even so, many believe the movement will continue to grow. Architects are now designing apartment blocks with greenhouses built into the roof from the start, rather than adding them later. Some local councils have changed planning rules to make it easier to set up a farm on unused land, and cheaper, more efficient lighting is reducing the cost of indoor growing. In the coming decades, buying lettuce that was picked on the next street may become perfectly normal.'
      ],
      headings: [
        'Limits and difficulties',
        'Not such a new idea',
        'A threat to traditional farmers',
        'Bringing neighbours together',
        'Making use of unexpected spaces',
        'What lies ahead',
        'Benefits for the environment',
        'Why interest has grown again'
      ],
      a: [1, 7, 4, 6, 3, 0, 5],
      ex: [
        'Đoạn 1: trồng rau trong thành phố đã có từ Thế chiến II → ý tưởng không mới.',
        'Đoạn 2: liệt kê lý do (dân số đô thị tăng, thực phẩm vận chuyển xa, thời tiết cực đoan) khiến người ta quan tâm trở lại.',
        'Đoạn 3: trồng trong đường hầm, trên mái, tường, nhà kho bỏ trống → tận dụng những nơi bất ngờ.',
        'Đoạn 4: làm mát toà nhà, nơi ở cho ong và chim, ít xe tải → lợi ích môi trường.',
        'Đoạn 5: hàng xóm quen nhau, bớt cô đơn → gắn kết cộng đồng.',
        'Đoạn 6: tốn điện, đất ô nhiễm, chỉ trồng được một phần nhỏ → khó khăn và giới hạn. Bẫy: đoạn này nói nông trại truyền thống vẫn cần thiết, KHÔNG phải bị đe doạ.',
        'Đoạn 7: kiến trúc sư thiết kế nhà kính trên mái, chính quyền đổi luật, "in the coming decades" → tương lai.'
      ]
    }
  },

  /* ===== LISTENING ===== */
  listening: {
    p1: [
      { q: 'What does the woman want the man to buy?', o: ['bread', 'milk', 'eggs'], a: 1,
        script: [['bf_emma', 'Hi Dan, it’s Kate. Can you stop at the shop on your way home? We’ve got plenty of bread, and there are still six eggs in the fridge, but there’s no milk left for breakfast. Just one big bottle, please. Thanks, see you later!']],
        ex: 'Bánh mì và trứng vẫn còn; chỉ hết sữa → milk.' },
      { q: 'What time is the man’s appointment?', o: ['quarter past two', 'half past two', 'quarter to three'], a: 2,
        script: [
          ['bm_lewis', 'Hello, I’d like to book a check-up with the dentist for Friday afternoon, please.'],
          ['bf_alice', 'Let me have a look. We’ve got quarter past two or quarter to three.'],
          ['bm_lewis', 'I don’t finish work until half past two, so the later one, please.'],
          ['bf_alice', 'Lovely. That’s booked for you on Friday.']
        ],
        ex: 'Anh ấy tan làm lúc 2:30 nên chọn giờ muộn hơn → quarter to three (2:45).' },
      { q: 'How will the woman get to work today?', o: ['by bus', 'by bike', 'by car'], a: 0,
        script: [
          ['bf_lily', 'Morning! Are you cycling in today?'],
          ['bm_george', 'Not in this rain. Are you driving?'],
          ['bf_lily', 'I can’t, my car’s at the garage. I’m getting the bus. Do you want to come with me?'],
          ['bm_george', 'Good idea. Give me two minutes.']
        ],
        ex: 'Xe ô tô đang ở gara, trời mưa không đạp xe → đi xe buýt.' },
      { q: 'Which room is the meeting in?', o: ['Room 12', 'Room 20', 'Room 21'], a: 2,
        script: [['bm_daniel', 'Hi Sarah, it’s Paul. Just a quick message about this afternoon’s meeting. It isn’t in Room twelve any more, because the projector there is broken. We’ve moved to Room twenty-one, on the second floor, right next to Room twenty. See you at three.']],
        ex: 'Phòng 12 hỏng máy chiếu, chuyển sang phòng 21; phòng 20 chỉ là phòng bên cạnh.' },
      { q: 'What will the weather be like tomorrow?', o: ['sunny', 'windy', 'rainy'], a: 1,
        script: [['bf_isabella', 'And now the weather. After a wet start to the week, today has been dry and sunny. Tomorrow, though, the sunshine won’t last. Strong winds are coming in from the west, but it should stay dry until Friday, when heavy rain is expected.']],
        ex: 'Nắng là hôm nay, mưa là thứ Sáu; ngày mai có gió mạnh → windy.' },
      { q: 'What does the man buy?', o: ['headphones', 'a phone case', 'a charger'], a: 0,
        script: [
          ['bm_fable', 'Hi, I need a new charger for this phone, please.'],
          ['bf_emma', 'Sorry, we’ve sold out of that one. We’ve got phone cases and headphones on offer, though.'],
          ['bm_fable', 'I’ve already got a case. Actually, my headphones broke last week, so I’ll take a pair of those. I’ll order the charger online.']
        ],
        ex: 'Sạc đã hết hàng, ốp đã có → anh ấy mua tai nghe.' },
      { q: 'Where are the speakers going to eat tonight?', o: ['at a friend’s flat', 'at home', 'at a restaurant'], a: 0,
        script: [
          ['bf_lily', 'Shall we try that new Thai restaurant tonight?'],
          ['bm_lewis', 'I’d love to, but I’ve spent too much this month. Why don’t we just eat at home?'],
          ['bf_lily', 'Well, Anna’s invited us round to her flat for dinner. That won’t cost anything!'],
          ['bm_lewis', 'Perfect. Let’s text her and say yes.']
        ],
        ex: 'Không đi nhà hàng vì hết tiền; cuối cùng đồng ý đến căn hộ của Anna → nhà bạn.' },
      { q: 'How much does the woman pay?', o: ['£8.50', '£10', '£12'], a: 1,
        script: [
          ['bf_alice', 'Excuse me, how much is this plant?'],
          ['bm_george', 'That one’s ten pounds. The smaller ones over there are eight pounds fifty.'],
          ['bf_alice', 'No, I’d like the big one. Does it come with the pot?'],
          ['bm_george', 'The pot’s extra, I’m afraid. That would be twelve pounds altogether.'],
          ['bf_alice', 'Oh, I’ve got pots at home. Just the plant, then.']
        ],
        ex: 'Cô ấy chỉ mua cây lớn, không lấy chậu → £10. £12 là giá kèm chậu.' },
      { q: 'Why is the man calling?', o: ['to cancel an order', 'to change a delivery address', 'to complain about a product'], a: 1,
        script: [['bm_daniel', 'Hello, this is Chris Walker, order number four five seven two. I ordered a coffee table from you last week. I don’t want to cancel it, and there’s nothing wrong with your service, but I’m moving flat on Saturday, so I need it delivered to my new address instead. Could someone ring me back today, please?']],
        ex: 'Không huỷ, không phàn nàn; anh ấy chuyển nhà nên cần đổi địa chỉ giao hàng.' },
      { q: 'What does the doctor advise the man to do?', o: ['take more exercise', 'get more sleep', 'eat less salt'], a: 2,
        script: [
          ['bf_isabella', 'Your blood pressure is a little high, Mr Hughes. Are you sleeping well?'],
          ['bm_fable', 'Yes, about eight hours a night. And I walk to work every day.'],
          ['bf_isabella', 'Good, keep that up. The main thing is your diet. Try to cut down on salty food, like crisps and ready meals.']
        ],
        ex: 'Ông ấy ngủ đủ và đi bộ hằng ngày (bác sĩ bảo giữ nguyên); lời khuyên chính là bớt đồ ăn mặn.' },
      { q: 'What is the main purpose of the announcement?', o: ['to warn about a closed entrance', 'to explain a change to the timetable', 'to advertise a new ticket'], a: 0,
        script: [['bm_lewis', 'Attention, please. Because of engineering work, the main entrance on Station Road will be closed all weekend. Passengers should use the side entrance on King Street instead. Trains are running to the normal timetable, and the new weekend travel card is still available from the ticket machines.']],
        ex: 'Thông báo chủ yếu nói cổng chính đóng cửa; lịch tàu vẫn bình thường, vé mới chỉ được nhắc thêm.' },
      { q: 'What does the woman think about the new recycling rules?', o: ['They are too complicated.', 'They will save money.', 'They are unfair to families.'], a: 0,
        script: [
          ['bm_george', 'Have you seen the council’s new recycling rules? Seven different bins!'],
          ['bf_emma', 'I know. I’m all for protecting the environment, and the council says it’ll save money in the long run, but I just can’t remember what goes where.'],
          ['bm_george', 'My neighbour thinks it’s unfair on big families with small kitchens.'],
          ['bf_emma', 'Maybe, but my problem is just understanding them.']
        ],
        ex: '"Tiết kiệm tiền" là ý của hội đồng, "không công bằng" là ý của hàng xóm; cô ấy thấy khó nhớ → quá phức tạp.' },
      { q: 'Why did the man stop using the fitness app?', o: ['It cost too much.', 'It used too much battery.', 'It wasn’t accurate.'], a: 2,
        script: [
          ['bf_lily', 'Are you still using that app that counts your steps?'],
          ['bm_daniel', 'No, I deleted it last month. It wasn’t the price, because the basic version’s free, and I didn’t really mind that it drained my battery. But it kept counting steps while I was sitting on the bus, so the numbers were completely wrong.']
        ],
        ex: 'Miễn phí, hao pin cũng không sao; lý do là đếm bước sai khi ngồi xe buýt → không chính xác.' }
    ],
    p2: {
      title: 'Four people are talking about how they use technology in their free time. Complete the sentences, then choose the answer from the list. Use each answer once only. There are more answers than you need.',
      options: [
        'has cut down on social media.',
        'uses an app to keep track of money.',
        'prefers printed books to screens.',
        'uses technology to stay close to relatives.',
        'enjoys playing games online with friends.',
        'has learnt practical skills online.'
      ],
      speakers: [
        { script: [['bf_emma', 'My son lives in Australia now, so my tablet has become really important to me. I’m not very good with gadgets, and I still read the newspaper on paper every morning. But every Sunday evening we have a video call, and I get to watch my grandchildren growing up. Without that, I’d feel so far away from them.']], a: 3,
          ex: 'Gọi video với con và cháu ở Úc → giữ liên lạc với người thân. Bẫy: đọc báo giấy, không phải sách.' },
        { script: [['bm_lewis', 'Last year I realised I was spending about four hours a day scrolling through photos and comments. It was making me feel worse, not better. So I deleted the apps from my phone, and now I only check social media on my laptop, once in the evening. I used to play games online with my mates as well, but I’ve stopped that too.']], a: 0,
          ex: 'Xoá ứng dụng, chỉ xem mạng xã hội một lần mỗi tối → đã giảm. Bẫy: chơi game online là chuyện trước đây.' },
        { script: [['bf_alice', 'I’d always wanted to fix things around the house, but I never had anyone to teach me. Then I discovered these short videos online. I started with simple jobs, like changing a tap, and now I’ve even put up shelves in the kitchen. My friends keep sending me links to games and apps, but honestly, I’d rather learn something useful.']], a: 5,
          ex: 'Học sửa vòi nước, lắp kệ qua video → học kỹ năng thực tế trên mạng.' },
        { script: [['bm_george', 'I work with computers all day, so in my free time I try to get away from screens completely. My wife reads everything on her e-reader, but I much prefer the feel of a real book, and I always have one or two from the library by my bed. She keeps telling me to download a banking app to keep track of our money, but I haven’t got round to it.']], a: 2,
          ex: 'Thích cảm giác cầm sách thật hơn máy đọc sách → sách in. Bẫy: anh ấy CHƯA tải app ngân hàng.' }
      ]
    },
    p3: {
      title: 'Listen to two people discussing a plan to close their city centre to cars. Read the opinions below and decide whose opinion matches the statements: the man, the woman, or both the man and the woman.',
      script: [
        ['bf_isabella', 'Did you read about the council’s plan to close the city centre to cars from next year?'],
        ['bm_george', 'I did. To be honest, I think it’s long overdue. The air on the high street is terrible during rush hour, and you can hardly cross the road safely.'],
        ['bf_isabella', 'I agree the pollution’s a real problem. I cycle in every day, and some mornings I can actually taste the exhaust fumes. But I’m worried about the shops. Lots of people drive in from the villages to do their shopping, and if they can’t park, they’ll just go to the shopping centre outside town instead.'],
        ['bm_george', 'I’m not so sure. When other cities did something similar, the number of shoppers actually went up after a year or so. People enjoy wandering around when it’s quiet and they don’t have to dodge traffic.'],
        ['bf_isabella', 'Maybe. But what about older people, or anyone who can’t walk far? My mum couldn’t manage without her car.'],
        ['bm_george', 'That’s a fair point. They could run a free minibus from the car parks on the edge of town.'],
        ['bf_isabella', 'That would help. And honestly, the buses we’ve got now just aren’t good enough. They’re always late, and they’re far too expensive.'],
        ['bm_george', 'Oh, absolutely. If the council wants people to leave their cars at home, it’ll have to sort the buses out first.']
      ],
      items: [
        { q: 'Air pollution in the city centre is a serious problem.', a: 'B', ex: 'Người nam: "The air ... is terrible"; người nữ: "I agree the pollution’s a real problem".' },
        { q: 'Closing the centre to cars will harm local shops.', a: 'W', ex: 'Người nữ lo khách sẽ ra trung tâm thương mại ngoài thị trấn; người nam phản đối ("I’m not so sure").' },
        { q: 'People will enjoy shopping more without traffic.', a: 'M', ex: 'Người nam: số người mua sắm tăng, người ta thích dạo khi yên tĩnh; người nữ chỉ đáp "Maybe".' },
        { q: 'The bus service must improve before the plan can work.', a: 'B', ex: 'Người nữ chê xe buýt trễ và đắt; người nam: "absolutely ... sort the buses out first".' }
      ]
    },
    p4: [
      { title: 'Listen to a sleep researcher talking on a radio programme and answer the questions.',
        script: [['bm_daniel', 'Many people blame their phones for poor sleep, and the usual explanation is the blue light from the screen, which is said to stop the body producing the hormone that makes us feel sleepy. In our research, however, we found that the light itself plays a fairly small role. When we asked volunteers to read the same news stories on a phone and on paper before bed, there was very little difference in how quickly they fell asleep. What did make a difference was the content. People who answered work emails or checked social media lay awake for an average of twenty minutes longer, because their minds were still busy and, in some cases, they felt anxious. So, rather than buying special glasses or switching on night mode, I’d suggest a simpler rule. Decide on a time, perhaps an hour before bed, after which you don’t deal with anything that might cause you stress. Reading a novel on your phone is probably fine. Replying to your boss is not.']],
        qs: [
          { q: 'What did the research find about blue light from screens?', o: ['It is the main cause of poor sleep.', 'It has less effect than many people believe.', 'It mainly affects people who read the news.'], a: 1,
            ex: '"the light itself plays a fairly small role" và đọc trên điện thoại hay giấy gần như không khác → ít ảnh hưởng hơn người ta nghĩ.' },
          { q: 'What does the speaker recommend?', o: ['wearing glasses that block blue light', 'reading on paper instead of a screen', 'avoiding stressful activities before bed'], a: 2,
            ex: 'Ông không khuyên mua kính đặc biệt; đọc tiểu thuyết trên điện thoại vẫn ổn; lời khuyên là tránh việc gây căng thẳng trước khi ngủ.' }
        ] },
      { title: 'Listen to part of a lecture about the environmental impact of clothes and answer the questions.',
        script: [['bf_emma', 'Over the last two decades, the number of clothes bought in the UK has roughly doubled, while the average number of times each item is worn has fallen sharply. The fashion industry is now responsible for a significant share of global carbon emissions, as well as enormous amounts of water use. A popular response has been to encourage people to buy second-hand, and online resale apps have certainly made this easier. However, the picture is more complicated than it first appears. Several studies suggest that many people who sell their old clothes online simply use the money to buy more new ones, so overall consumption doesn’t actually fall. Recycling is often presented as another solution, but in reality less than one per cent of the material in old clothing is turned into new garments, largely because most fabrics today are blends that are very difficult to separate. In my view, the most effective change is also the least exciting one: buying fewer items of better quality, and keeping them for longer. That’s not a message the industry wants to hear, of course, because its profits depend on us constantly replacing what we own.']],
        qs: [
          { q: 'What is the speaker’s view of second-hand resale apps?', o: ['They may not reduce the total amount people buy.', 'They have made people buy fewer new clothes.', 'They are too difficult for most people to use.'], a: 0,
            ex: 'Người bán đồ cũ lấy tiền mua thêm đồ mới → "overall consumption doesn’t actually fall". Ứng dụng được nói là "made this easier", không khó dùng.' },
          { q: 'According to the speaker, why is clothing recycling so limited?', o: ['People rarely take their clothes to be recycled.', 'Most modern fabrics are made from mixed materials.', 'The process uses too much water.'], a: 1,
            ex: '"most fabrics today are blends that are very difficult to separate" → vải pha nhiều chất liệu. Nước được nhắc ở phần ngành thời trang nói chung.' }
        ] }
    ]
  },

  /* ===== WRITING ===== */
  writing: {
    club: 'a cooking club',
    p1: {
      intro: 'You want to join a cooking club. You have 5 messages from a member of the club. Write short answers (1–5 words) to each message.',
      qs: ['What is your favourite food?', 'How often do you cook?', 'Who taught you to cook?', 'What do you usually have for breakfast?', 'Where do you buy your food?'],
      samples: ['Spaghetti with tomato sauce.', 'Three or four times a week.', 'My grandmother did.', 'Toast and a cup of tea.', 'At the local market.']
    },
    p2: {
      intro: 'You are a new member of the cooking club. Fill in the form. Write in sentences. Use 20–30 words.',
      q: 'Please tell us why you want to join the cooking club.',
      sample: 'I want to join because I’d like to learn to cook healthy meals instead of buying ready meals. I also hope to meet new people who love food.',
      tips: 'Viết 2–3 câu hoàn chỉnh, đủ 20–30 từ: nêu lý do chính (học nấu món lành mạnh) + một lý do phụ (gặp gỡ bạn mới). Dùng "because", "I’d like to", "I also hope to" để câu tự nhiên; đừng viết gạch đầu dòng.'
    },
    p3: {
      intro: 'You are a member of the cooking club. You are talking to three other members in the club chat room. Talk to them using sentences. Use 30–40 words per answer.',
      qs: [
        { who: 'Sam', q: 'Hi! Welcome to the club. What dish from your country would you recommend to a beginner, and why?' },
        { who: 'Ella', q: 'I want to eat more healthily, but I don’t have much time to cook after work. Have you got any advice?' },
        { who: 'Ben', q: 'Do you prefer cooking on your own or with other people? Why?' }
      ],
      samples: [
        'I’d recommend spring rolls. They look difficult, but you only need rice paper, some fresh vegetables, herbs and prawns. You don’t even need to cook them, so it’s hard to go wrong. They’re healthy and delicious too!',
        'I know how you feel! I usually cook a big pot of soup or curry on Sunday and keep it in the fridge. Then I just add some fresh salad during the week. It saves a lot of time.',
        'I definitely prefer cooking with other people. It’s more fun to chat while you chop vegetables, and you can learn new tricks from each other. Also, there’s always someone to help with the washing-up afterwards!'
      ]
    },
    p4: {
      intro: 'You are a member of the cooking club. You received this email from the club manager.',
      email: 'Dear member,\nWe are sorry to tell you that the community centre kitchen we use for our Thursday evening classes will be closed for repairs for the next three months. We are considering two options: moving the classes to a restaurant kitchen in the city centre, which would increase the monthly fee by £10, or holding online classes where members cook at home while watching a chef on video. We would like to hear your opinion before we make a decision.\nBest wishes,\nLaura Bennett\nClub Manager',
      informal: {
        task: 'Write an email to your friend. Write about your feelings and what you think the club should do. Write about 50 words.',
        sample: 'Hi Mai,\nDid you get the email from the club? Our kitchen is closing for three months! I’m really disappointed, because Thursday classes are the best part of my week. Online classes sound boring to me – half the fun is cooking together. I’d rather pay a bit more for the restaurant. What about you?\nLinh'
      },
      formal: {
        task: 'Write an email to the manager of the club. Write about your feelings and what you think the club should do. Write 120–150 words.',
        sample: 'Dear Ms Bennett,\nThank you for your email about the temporary closure of the community centre kitchen. I must say I was disappointed to hear the news, as the Thursday evening classes are something I look forward to every week.\nHaving considered both options, I would prefer to move the classes to the restaurant kitchen. In my opinion, one of the main benefits of the club is learning from a chef in person and cooking alongside other members, which would be difficult to achieve online. In addition, not all members have the equipment or space at home to follow a video lesson.\nHowever, I am concerned that an extra £10 a month may be too much for some people, especially students. Perhaps the club could offer a reduced fee for those on a low income.\nI look forward to hearing your decision.\nYours sincerely,\nLinh Nguyen'
      },
      tips: 'Thư cho bạn (thân mật): mở "Hi + tên", dùng từ rút gọn (I’m, I’d), câu cảm thán, hỏi lại ý bạn, khoảng 50 từ. Thư cho quản lý (trang trọng): "Dear Ms Bennett", không rút gọn, cảm ơn → nêu cảm xúc → chọn phương án kèm lý do (In my opinion, In addition) → nêu lo ngại và đề xuất (However, Perhaps the club could...) → kết "I look forward to... / Yours sincerely", 120–150 từ.'
    }
  },

  /* ===== SPEAKING ===== */
  speaking: {
    p1: {
      qs: ['Please tell me about your hometown.', 'What do you usually do to relax at the weekend?', 'How do you usually get to school or work?'],
      samples: [
        'I come from Da Nang, a coastal city in central Vietnam. It’s quite modern but not too crowded, and it has beautiful beaches and bridges. I love it because the people are friendly and the seafood is amazing.',
        'At the weekend I usually sleep a bit later and then meet my friends for coffee. On Sunday afternoons I often cook a big meal for my family, and in the evening I watch a film to get ready for the week.',
        'I usually ride my motorbike to work because it only takes about fifteen minutes. When it rains heavily, though, I sometimes book a car through an app, even though it’s more expensive and the traffic is often terrible.'
      ]
    },
    p2: {
      img: { q: 'people buying fresh vegetables at market stall', alt: 'Mọi người đang mua rau củ tươi ở một quầy hàng ngoài chợ' },
      qs: ['Describe this picture.', 'Do you prefer shopping at markets or in supermarkets? Why?', 'How has the way people shop changed in your country in recent years?'],
      samples: [
        'This picture shows an outdoor market, probably on a weekend morning. In the middle there is a stall full of colourful fruit and vegetables, such as tomatoes, peppers and leafy greens. A seller is handing a bag to a woman, and a few other customers are waiting behind her. Everyone looks relaxed, and the weather seems quite sunny.',
        'I prefer shopping at markets, mainly because the food is fresher and often cheaper. I also like chatting with the sellers, who sometimes give me tips on how to cook things. However, supermarkets are more convenient when I’m in a hurry, because everything is in one place and I can pay by card.',
        'Shopping has changed a lot in Vietnam. Ten years ago most people went to traditional markets, but now many young people order almost everything on their phones, from clothes to groceries. Deliveries are very fast and cheap. On the other hand, I think older people still prefer markets because they like to see and touch what they buy.'
      ]
    },
    p3: {
      imgs: [
        { q: 'busy city street traffic jam motorbikes', alt: 'Con phố đông đúc, xe cộ kẹt cứng giờ cao điểm' },
        { q: 'people cycling in a quiet green city park', alt: 'Người dân đạp xe trong một công viên xanh, yên tĩnh giữa thành phố' }
      ],
      qs: ['Tell me what you see in the two pictures.', 'Which of these places would you prefer to spend time in? Why?', 'What could cities do to make life healthier for the people who live in them?'],
      samples: [
        'The first picture shows a very busy street in a big city, full of cars and motorbikes stuck in traffic. It looks noisy and polluted. In contrast, the second picture shows a green park where people are cycling and relaxing under the trees. Both are in cities, but the atmosphere is completely different.',
        'I would definitely prefer to spend time in the park. After a long day at work, I need somewhere calm where I can breathe fresh air and do some exercise. The street in the first picture would make me feel stressed, and the fumes would probably give me a headache.',
        'I think cities should create more parks and plant more trees, because they cool the air and give people space to exercise. They could also improve public transport and build safe cycle lanes so that fewer people need to drive. Finally, limiting traffic in the centre at weekends would reduce pollution and noise.'
      ]
    },
    p4: {
      img: { q: 'person using smartphone app map in city', alt: 'Một người dùng ứng dụng bản đồ trên điện thoại giữa phố' },
      qs: ['Tell me about a time when a piece of technology helped you solve a problem.', 'How did you feel when it happened?', 'Why do you think some people find it difficult to live without their phones?'],
      sample: 'I remember a time last year when my phone really saved me. I was visiting Hanoi for a job interview, and I didn’t know the city at all. On the morning of the interview, my taxi got stuck in a huge traffic jam, and I realised I was going to be late. I opened a map app, which showed me that the office was only about a kilometre away, so I got out and followed the directions on foot through some small streets. I also used a messaging app to tell the company I might be a few minutes late. In the end I arrived just on time.\nAt first I felt really panicked, because I thought I would lose the chance of getting the job. But when I saw on the map that I could walk there, I felt a huge sense of relief, and I was quite proud of myself for staying calm.\nI think many people find it hard to live without their phones because they use them for almost everything: work, banking, shopping, news and keeping in touch with friends. Phones are also designed to keep our attention, with constant notifications. So when people don’t have their phone, they feel anxious that they might miss something important. Personally, I think it’s healthy to put the phone away sometimes, but I have to admit it can be extremely useful.'
    }
  }
});
