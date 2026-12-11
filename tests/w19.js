APTIS.add({
  id: 'w19',
  title: 'Fitness Club',
  theme: 'Câu lạc bộ thể hình — rút ngắn giờ mở cửa, huỷ lớp sáng sớm, bắt buộc đặt chỗ qua ứng dụng',
  writing: {
    club: 'a fitness club',
    p1: { intro: 'You want to join a fitness club. You have 5 messages from a member of the club. Write short answers (1–5 words) to each message.',
          qs: ['What is your name?', 'What sport do you play?', 'How many hours do you sleep?', 'What do you usually eat for breakfast?', 'What time do you prefer to exercise?'],
          samples: ['My name is Duc.', 'Badminton.', 'About seven hours.', 'Bread and eggs.', 'Early in the morning.'] },
    p2: { intro: 'You are a new member of the fitness club. Fill in the form. Write in sentences. Use 20–30 words.',
          q: 'Please tell us about your fitness goals.',
          sample: `I sit at a desk all day, so I want to get fitter and stronger. My goal is to run five kilometres without stopping by the end of the year.`,
          tips: 'Nêu tình trạng hiện tại (I sit at a desk all day...) và một mục tiêu cụ thể có thời hạn (My goal is to... by...). Mục tiêu càng cụ thể càng tự nhiên.' },
    p3: { intro: 'You are a member of the fitness club. You are talking to three other members in the club chat room. Talk to them using sentences. Use 30–40 words per answer.',
          qs: [
            { who: 'Chloe', q: 'Hi! What do you do to keep fit, apart from coming to the gym?' },
            { who: 'Max', q: 'Do you prefer exercising alone or in a group class? Why?' },
            { who: 'Nadia', q: 'Many office workers say they are too busy to exercise. What advice would you give them?' }
          ],
          samples: [
            `Apart from the gym, I cycle to work three days a week, which takes about twenty minutes each way. At weekends I play badminton with my colleagues, and I always take the stairs instead of the lift.`,
            `I prefer group classes, because the instructor and other people keep me motivated. When I train alone, I often stop too early. However, running on my own is relaxing, because I can listen to music and think.`,
            `I would tell them to start with small changes, such as walking during the lunch break or doing short exercises at home. Even fifteen minutes a day makes a difference. They could also find a friend to exercise with.`
          ] },
    p4: { intro: 'You are a member of the fitness club. You received this email from the club manager.',
          email: `Dear member,\nDue to a shortage of staff, we have to make some changes to our opening hours. From next Monday, the gym will close at 8 p.m. instead of 10 p.m. on weekdays, and the 6 a.m. classes will be cancelled. In addition, all members will need to book a place in classes through our new mobile app, as numbers will be limited to fifteen people.\nThank you for your understanding. Please contact me if you have any concerns.\nKind regards,\nMark Wilson\nClub Manager`,
          informal: { task: 'Write an email to your friend. Write about your feelings and what you think the club should do. Write about 50 words.',
            sample: `Hi Tuan,\nHave you heard? The gym's closing at 8 p.m. now! I finish work at 7, so I'll hardly have time to train. Losing the early classes is annoying too. The app's a good idea, though. I think they should hire some students to work evenings. What about you?\nDuc` },
          formal: { task: 'Write an email to the manager of the club. Write about your feelings and what you think the club should do. Write 120–150 words.',
            sample: `Dear Mr Wilson,\n\nThank you for your email about the new opening hours. I am writing to share my concerns.\n\nAs I work until 7 p.m. every weekday, the gym closing at 8 p.m. means I will have less than an hour to exercise. I am sure many other members who work full-time will have the same problem. In addition, I am disappointed that the 6 a.m. classes will be cancelled, as they were always very popular.\n\nI would like to suggest some solutions. The club could employ part-time staff, such as university students, for the evening shifts. Alternatively, the gym could stay open late on two or three days a week.\n\nOn a positive note, I think the booking app is an excellent idea, because it will stop classes from becoming overcrowded.\n\nYours sincerely,\nHoang Minh Duc` },
          tips: 'Thư thân mật: dùng thì hiện tại tiếp diễn cho lịch sắp tới (The gym\'s closing...), có thể khen một điểm (The app\'s a good idea, though). Thư trang trọng: giải thích ảnh hưởng tới bản thân (As I work until...), đưa giải pháp (Alternatively...) và kết bằng nhận xét tích cực (On a positive note...).' }
  }
});
