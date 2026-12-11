APTIS.add({
  id: 'w17',
  title: 'Museum Club',
  theme: 'Câu lạc bộ bảo tàng — bảo tàng thu phí hướng dẫn đoàn, câu lạc bộ thu thêm tiền và giảm số buổi tham quan',
  writing: {
    club: 'a museum club',
    p1: { intro: 'You want to join a museum club. You have 5 messages from a member of the club. Write short answers (1–5 words) to each message.',
          qs: ['What is your name?', 'Which museum have you visited recently?', 'What kind of exhibitions do you like?', 'How long do you usually stay in a museum?', 'Who do you go with?'],
          samples: ['My name is Thanh.', 'The Fine Arts Museum.', 'History and photography.', 'About two hours.', 'Usually with my cousin.'] },
    p2: { intro: 'You are a new member of the museum club. Fill in the form. Write in sentences. Use 20–30 words.',
          q: 'Please tell us why you are interested in museums.',
          sample: `I find history fascinating, and museums help me understand how people lived in the past. I also enjoy looking at art and learning from expert guides.`,
          tips: 'Nêu lý do bạn thích bảo tàng (lịch sử, nghệ thuật, học hỏi) bằng 2 câu hoàn chỉnh; tránh chỉ liệt kê từ.' },
    p3: { intro: 'You are a member of the museum club. You are talking to three other members in the club chat room. Talk to them using sentences. Use 30–40 words per answer.',
          qs: [
            { who: 'Charlotte', q: 'Hi! Tell us about the most interesting object you have ever seen in a museum.' },
            { who: 'Harry', q: 'Do you prefer visiting museums with a guide or on your own? Why?' },
            { who: 'Mei', q: 'Should museums be free for everyone? What do you think?' }
          ],
          samples: [
            `The most interesting object I've seen is an old bronze drum at the National History Museum in Hanoi. It's more than two thousand years old, and it's covered in tiny pictures of birds, boats and people dancing.`,
            `I usually prefer having a guide, because they tell stories that you can't find on the information boards. However, in art galleries I like walking around alone so I can spend longer on each painting.`,
            `I believe museums should be free, or at least very cheap, for students and children. Museums are an important part of education. On the other hand, they need money for staff and repairs, so adults could pay a small fee.`
          ] },
    p4: { intro: 'You are a member of the museum club. You received this email from the club manager.',
          email: `Dear member,\nI am writing to let you know that the City Museum has decided to stop offering free guided tours to groups. From January, each tour will cost £120. To cover this cost, the club will charge members £8 for each visit, and we will visit museums once every two months instead of every month. Visits to smaller galleries, which are still free, will continue as usual.\nPlease let me know your thoughts.\nYours,\nMichael Grant\nClub Manager`,
          informal: { task: 'Write an email to your friend. Write about your feelings and what you think the club should do. Write about 50 words.',
            sample: `Hi Vy,\nDid you see the news about the museum visits? I don't mind paying a bit, but £8 every time is too much for me. And only one visit every two months is a real shame! Perhaps we could visit without a guide sometimes. What do you think?\nThanh` },
          formal: { task: 'Write an email to the manager of the club. Write about your feelings and what you think the club should do. Write 120–150 words.',
            sample: `Dear Mr Grant,\n\nThank you for your email about the changes to our museum visits. I would like to share some thoughts.\n\nI understand that the club cannot pay £120 for each tour without asking members to contribute. However, I was disappointed to learn that we will only visit the City Museum once every two months. The monthly visits are the main reason I joined the club, and I am worried that members will lose interest.\n\nI would like to make a few suggestions. Firstly, the club could ask the museum for a discount for regular groups. Secondly, experienced members could prepare short talks themselves, so that we do not always need an official guide. Finally, we could visit the free galleries more often.\n\nI hope these ideas are useful.\n\nYours sincerely,\nVu Duc Thanh` },
          tips: 'Thư cho bạn: "Did you see...?", viết tắt, nêu một gợi ý đơn giản. Thư cho quản lý: tỏ ra thông cảm (I understand that...), nói rõ lý do thất vọng, rồi đưa 2–3 đề xuất với Firstly / Secondly / Finally.' }
  }
});
