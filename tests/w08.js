APTIS.add({
  id: 'w08',
  title: 'Reading Club',
  theme: 'Câu lạc bộ đọc (sách, báo, tạp chí); dịch vụ cho mượn sách miễn phí kết thúc, chuyển sang đặt cọc',
  writing: {
    club: 'a reading club',
    p1: { intro: 'You want to join a reading club. You have 5 messages from a member of the club. Write short answers (1–5 words) to each message.',
          qs: ['What is your name?', 'What do you usually read?', 'When do you read?', 'Paper books or e-books?', 'What are you reading now?'],
          samples: ['My name is Thu.', 'Novels and magazines.', 'Before I go to bed.', 'Paper books, definitely.', 'A detective story.'] },
    p2: { intro: 'You are a new member of the reading club. Fill in the form. Write in sentences. Use 20–30 words.',
          q: 'Please tell us about your reading habits.',
          sample: `I read for about thirty minutes every night before bed. I mainly enjoy detective stories and travel magazines, but I would like to try other kinds of books too.`,
          tips: 'Trả lời: đọc khi nào, bao lâu, đọc thể loại gì; thêm một câu về mong muốn (I would like to try...). Dùng thì hiện tại đơn cho thói quen. 20–30 từ.' },
    p3: { intro: 'You are a member of the reading club. You are talking to three other members in the club chat room. Talk to them using sentences. Use 30–40 words per answer.',
          qs: [
            { who: 'Alice', q: 'Hello and welcome! Who encouraged you to read when you were young?' },
            { who: 'George', q: 'Why do you think many young people read less than before?' },
            { who: 'Hannah', q: 'Do you prefer reading the news online or in a newspaper? Why?' }
          ],
          samples: [
            `My grandmother encouraged me the most. She was a teacher, and every evening she read me fairy tales and old Vietnamese stories. When I was eight, she gave me my first novel, and I have loved reading ever since.`,
            `I think the main reason is that phones and social media offer quick entertainment. Reading needs time and concentration, while a short video gives instant fun. Students also have lots of homework, so they are often too tired.`,
            `I usually read the news online, because it's free, it's updated all the time, and I can read it on the bus. However, I think newspapers are often more reliable and have longer, more detailed articles.`
          ] },
    p4: { intro: 'You are a member of the reading club. You received this email from the club manager.',
          email: `Dear member,\nI am sorry to announce that our free book-lending service will end on 31st August. Over the past year, more than 200 books have not been returned, and we can no longer afford to replace them. From September, members who wish to borrow books will pay a £2 deposit for each book, which will be returned when the book is brought back. Members may borrow a maximum of two books at a time.\nWe would be glad to hear your opinion.\nBest wishes,\nEmily Parker\nClub Manager`,
          informal: { task: 'Write an email to your friend. Write about your feelings and what you think the club should do. Write about 50 words.',
            sample: `Hi Huong,\nDid you hear about the new deposit for borrowing books? It's annoying, but honestly I'm not surprised – lots of people never brought books back! Still, only two books at a time isn't enough for me. I think they should allow at least four. How about you?\nThu` },
          formal: { task: 'Write an email to the manager of the club. Write about your feelings and what you think the club should do. Write 120–150 words.',
            sample: `Dear Ms Parker,\n\nThank you for explaining the changes to the book-lending service. I am writing to give my opinion.\n\nTo be honest, I was sad to hear that the free service will end, as it was one of the main reasons I joined the club. However, I understand that losing over 200 books is a serious problem, and I think a small deposit is a fair solution.\n\nMy main concern is the limit of two books at a time. Many members are fast readers, and some of us borrow books for our children as well. I would suggest allowing four books for members who have always returned books on time.\n\nIn addition, the club could send email reminders a few days before books are due, which might reduce the number of lost books.\n\nKind regards,\nBui Anh Thu` },
          tips: 'Đề không bắt buộc phải phản đối hoàn toàn: có thể đồng ý một phần (I think a small deposit is a fair solution) và góp ý phần còn lại (My main concern is...). Thư thân mật dùng "honestly", "Still,", câu hỏi cuối thư; thư trang trọng có thể kết "Kind regards" hoặc "Yours sincerely".' }
  }
});
