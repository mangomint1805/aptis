APTIS.add({
  id: 'w12',
  title: 'Social Club',
  theme: 'Câu lạc bộ giao lưu, kết bạn; nhà câu lạc bộ đóng cửa sớm hơn và cấm sự kiện âm nhạc vì hàng xóm phàn nàn tiếng ồn',
  writing: {
    club: 'a social club',
    p1: { intro: 'You want to join a social club. You have 5 messages from a member of the club. Write short answers (1–5 words) to each message.',
          qs: ['What is your name?', 'What do you do in your free time?', 'Are you a morning or evening person?', 'What is your favourite food?', 'How did you find our club?'],
          samples: ['I\'m Long.', 'Playing badminton and cooking.', 'An evening person.', 'Grilled fish.', 'On social media.'] },
    p2: { intro: 'You are a new member of the social club. Fill in the form. Write in sentences. Use 20–30 words.',
          q: 'Please tell us why you want to join our social club.',
          sample: `I moved to this city for work six months ago, and I don't know many people here yet. I hope to make new friends and enjoy some fun activities.`,
          tips: 'Nêu hoàn cảnh (mới chuyển đến, muốn mở rộng quan hệ) và mong muốn (make new friends, try new activities). Dùng "I hope to..." hoặc "I would like to...". 20–30 từ.' },
    p3: { intro: 'You are a member of the social club. You are talking to three other members in the club chat room. Talk to them using sentences. Use 30–40 words per answer.',
          qs: [
            { who: 'Amy', q: 'Hi, welcome! What is your idea of a perfect weekend?' },
            { who: 'Josh', q: 'Is it easy to make new friends as an adult? Why or why not?' },
            { who: 'Kate', q: 'Do you think social media helps people feel less lonely? What do you think?' }
          ],
          samples: [
            `My perfect weekend starts with breakfast and badminton with friends. In the afternoon, I'd go to the cinema or try a new restaurant, and in the evening I'd just relax at home with a good film.`,
            `Not really. As adults, we spend most of our time at work or with family, so there are fewer chances to meet people. That's why clubs like this one are so helpful – everyone here wants to make friends.`,
            `Only partly. Social media helps us stay in touch with friends who live far away. However, chatting online is not the same as meeting in person, and seeing other people's perfect lives can actually make some people feel lonelier.`
          ] },
    p4: { intro: 'You are a member of the social club. You received this email from the club manager.',
          email: `Dear member,\nFollowing several complaints from neighbours about noise, the local council has asked us to make some changes. From 1st October, the clubhouse will close at 9 pm instead of 11 pm, and we will no longer be allowed to hold live music or karaoke evenings. Our board game nights, cooking evenings and weekend walks will continue as normal.\nWe know that these events are very popular, so we would like to hear your suggestions.\nBest wishes,\nSimon Clarke\nClub Manager`,
          informal: { task: 'Write an email to your friend. Write about your feelings and what you think the club should do. Write about 50 words.',
            sample: `Hi Hai,\nHave you seen the news? No more karaoke nights, and the clubhouse closes at nine! I'm really upset – karaoke was my favourite. I think the club should hire a room somewhere else for music evenings once a month. Let's suggest it at the next meeting!\nLong` },
          formal: { task: 'Write an email to the manager of the club. Write about your feelings and what you think the club should do. Write 120–150 words.',
            sample: `Dear Mr Clarke,\n\nThank you for your email about the new rules at the clubhouse. I am writing to give my views and to suggest some possible solutions.\n\nI completely understand that we must respect our neighbours. Nevertheless, I was disappointed to learn that live music and karaoke evenings will stop. These events attract the most members and are the best way for newcomers to make friends.\n\nFirstly, perhaps the club could improve the soundproofing of the main room, so that music could continue at a lower volume. Secondly, music evenings could be moved to a local restaurant or community hall once a month. Finally, closing at 9 pm is quite early for people who work until six, so I would suggest closing at 10 pm on Fridays and Saturdays.\n\nYours sincerely,\nNguyen Thanh Long` },
          tips: 'Thư cho bạn: ngắn, dùng câu cảm thán và "Let\'s..." để rủ bạn hành động. Thư cho quản lý: "I completely understand that... Nevertheless, ..." để vừa tôn trọng lý do vừa bày tỏ thất vọng; đưa đề xuất thực tế, cụ thể (giờ đóng cửa, địa điểm khác) bằng "perhaps the club could..." và "I would suggest + V-ing".' }
  }
});
