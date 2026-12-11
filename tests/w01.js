APTIS.add({
  id: 'w01',
  title: 'Art Club',
  theme: 'Câu lạc bộ mỹ thuật: vẽ, hội hoạ, triển lãm; phòng vẽ tạm đóng cửa để sửa chữa',
  writing: {
    club: 'an art club',
    p1: { intro: 'You want to join an art club. You have 5 messages from a member of the club. Write short answers (1–5 words) to each message.',
          qs: ['What is your name?', 'What kind of art do you like?', 'How often do you draw or paint?', 'Who is your favourite artist?', 'When are you free to come to the club?'],
          samples: ['My name is Hoa.', 'Watercolour landscapes.', 'Most weekends.', 'Vincent van Gogh.', 'On Saturday mornings.'] },
    p2: { intro: 'You are a new member of the art club. Fill in the form. Write in sentences. Use 20–30 words.',
          q: 'Please tell us why you want to join our art club.',
          sample: `I have loved drawing since I was a child, but I rarely have time now. The club will help me practise regularly and learn new techniques from other members.`,
          tips: 'Viết 2–3 câu: bạn thích vẽ từ khi nào / thích loại hình nào, rồi lý do tham gia (luyện tập đều đặn, học kỹ thuật mới, gặp người cùng sở thích). Kiểm tra số từ trong khoảng 20–30.' },
    p3: { intro: 'You are a member of the art club. You are talking to three other members in the club chat room. Talk to them using sentences. Use 30–40 words per answer.',
          qs: [
            { who: 'Sam', q: 'Hi and welcome! What kind of art do you enjoy making, and why?' },
            { who: 'Ella', q: 'Do you think children should spend more time on art at school? Why or why not?' },
            { who: 'Ben', q: 'Would you rather visit an art gallery in person or look at art online? Why?' }
          ],
          samples: [
            `I mostly enjoy painting with watercolours, especially landscapes and old streets in my city. It helps me relax after a busy week at work, and I love the way the colours mix together on the paper.`,
            `Yes, definitely. Art lessons help children become more creative and express their feelings. Nowadays schools focus mainly on exams, but I believe drawing and painting are just as important for a child's development as maths.`,
            `I prefer visiting galleries in person. When you stand in front of a real painting, you can see its size, the brushstrokes and the texture. Online images are convenient, but they never feel quite the same.`
          ] },
    p4: { intro: 'You are a member of the art club. You received this email from the club manager.',
          email: `Dear member,\nI am writing to inform you that our studio on King Street will be closed for repairs from 1st March for about three months. During this time, our weekly painting sessions will take place at Riverside Community Hall, on the other side of town. As the hall is smaller, each session will be limited to 12 people and must be booked online in advance. We will also no longer be able to provide paints and paper, so members will need to bring their own materials.\nWe would welcome your comments on these arrangements.\nKind regards,\nSarah Collins\nClub Manager`,
          informal: { task: 'Write an email to your friend. Write about your feelings and what you think the club should do. Write about 50 words.',
            sample: `Hi Nam,\nHave you read the club's email? I'm a bit upset because the new hall is miles from my house, and I'll have to buy all my own paints too! I think the club should at least lend us some basic materials. Shall we go there together on Saturdays?\nHoa` },
          formal: { task: 'Write an email to the manager of the club. Write about your feelings and what you think the club should do. Write 120–150 words.',
            sample: `Dear Ms Collins,\n\nThank you for your email about the temporary changes to our painting sessions. I am writing to share my views.\n\nFirstly, I understand that the studio needs repairs, but I am worried about the new location. Riverside Community Hall is a long way from the city centre, and many members rely on public transport. Perhaps the club could organise a shared minibus from King Street.\n\nSecondly, limiting sessions to twelve people means that members who work long hours may not get a place. I would suggest adding an extra session on Sunday afternoons.\n\nFinally, buying materials will be expensive for students. It would be helpful if the club could sell basic supplies at a discount.\n\nI look forward to hearing from you.\n\nYours sincerely,\nTran Thi Hoa` },
          tips: 'Thư cho bạn: mở "Hi ...", dùng dạng rút gọn (I\'m, I\'ll), giọng thân mật, khoảng 50 từ, có thể rủ bạn đi cùng. Thư cho quản lý: mở "Dear Ms Collins", kết "Yours sincerely", không viết tắt, chia đoạn (Firstly, Secondly, Finally); thể hiện sự thông cảm (I understand that...) trước khi nêu lo ngại và đề xuất cụ thể (Perhaps the club could..., I would suggest...).' }
  }
});
