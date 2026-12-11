APTIS.add({
  id: 'w24',
  title: 'Food Club',
  theme: 'Câu lạc bộ ẩm thực — lớp nấu ăn chuyển sang nhà hàng với đầu bếp chuyên nghiệp, học phí tăng và giới hạn số người',
  writing: {
    club: 'a food club',
    p1: { intro: 'You want to join a food club. You have 5 messages from a member of the club. Write short answers (1–5 words) to each message.',
          qs: ['What is your name?', 'What is your favourite dish?', 'Who cooks in your family?', 'How often do you eat out?', 'What food do you dislike?'],
          samples: ['My name is Mai.', 'Grilled pork with noodles.', 'My mother, mostly.', 'Twice a week.', 'Very spicy food.'] },
    p2: { intro: 'You are a new member of the food club. Fill in the form. Write in sentences. Use 20–30 words.',
          q: 'Please tell us about your cooking skills.',
          sample: `I can cook some simple Vietnamese dishes, like fried rice and fish soup. However, I have never baked anything, so I would love to learn how to make bread.`,
          tips: 'Nói bạn nấu được gì (I can cook...), điều chưa làm được (I have never...) và điều muốn học (I would love to learn how to...).' },
    p3: { intro: 'You are a member of the food club. You are talking to three other members in the club chat room. Talk to them using sentences. Use 30–40 words per answer.',
          qs: [
            { who: 'Jessica', q: 'Hi! Tell us about a special meal that you will always remember.' },
            { who: 'Adam', q: 'Do you prefer eating at home or in restaurants? Why?' },
            { who: 'Fatima', q: 'Many people today eat too much fast food. How can we encourage healthier eating?' }
          ],
          samples: [
            `I'll always remember the dinner my whole family had on my grandfather's eightieth birthday. My aunts cooked for two days, and we ate spring rolls, steamed chicken and sticky rice together. Everyone was laughing and sharing stories.`,
            `I usually prefer eating at home, because it's healthier and cheaper, and I can cook exactly what I like. However, eating out is great for special occasions or when I want to try food from other countries.`,
            `Schools should teach children how to cook simple, healthy meals. The government could also put higher taxes on sugary drinks and fast food. Finally, restaurants could show the calories of each dish clearly on their menus.`
          ] },
    p4: { intro: 'You are a member of the food club. You received this email from the club manager.',
          email: `Dear member,\nI am pleased to announce that, from next month, our monthly cooking classes will be held at the Golden Spoon restaurant and taught by a professional chef. Because of this, the price of each class will rise from £10 to £25, and only twelve members will be able to attend each class. Places will be given to the first people who book. Our shared dinner evenings, where members bring home-made dishes, will continue but will take place every three months instead of every month.\nAll feedback is welcome.\nWarm wishes,\nSimon Hall\nClub Manager`,
          informal: { task: 'Write an email to your friend. Write about your feelings and what you think the club should do. Write about 50 words.',
            sample: `Hi Linh,\nDid you see the news? Learning from a real chef sounds amazing, but £25 a class is way too expensive for me! And only twelve places – we'll never get in. I'll really miss the monthly dinners too. Maybe the club could offer both kinds of class. What do you think?\nMai` },
          formal: { task: 'Write an email to the manager of the club. Write about your feelings and what you think the club should do. Write 120–150 words.',
            sample: `Dear Mr Hall,\n\nThank you for your email about the new cooking classes. I would like to share my thoughts on these changes.\n\nI think it is a great opportunity to learn from a professional chef, and I am sure the classes will be of high quality. However, I am worried about the price. Increasing the cost from £10 to £25 is a big change, and many members, especially students, will not be able to afford it. In addition, with only twelve places, it will be difficult to book a class.\n\nI would suggest keeping some of our usual classes in the community kitchen and holding the chef's classes every two months as a special event.\n\nFinally, I am sorry that the shared dinners will be less frequent, as they are a great way to make friends.\n\nYours sincerely,\nTran Thi Mai` },
          tips: 'Email lần này có cả tin tốt và tin xấu: thư thân mật thể hiện cảm xúc lẫn lộn (sounds amazing, but...). Thư trang trọng: khen điểm tốt trước (I think it is a great opportunity...), sau đó However... nêu lo ngại về giá và số chỗ, rồi đưa đề xuất dung hoà.' }
  }
});
