# Định dạng dữ liệu một đề Aptis (tests/tN.js)

Mỗi đề là một file JS gọi `APTIS.add({...})`. Nội dung là đề tự soạn theo đúng format Aptis General
(British Council), KHÔNG chép đề thật / sách có bản quyền. Giải thích (`ex`) viết tiếng Việt, ngắn, dễ hiểu cho học viên trình độ A2–B1.
Chuỗi JS dùng nháy đơn hoặc backtick; nhớ escape dấu nháy đơn trong chuỗi (hoặc dùng ’).

```js
APTIS.add({
  id: 't1',                       // t1, t2, ...
  title: 'Practice Test 1',
  theme: 'Du lịch & công việc',    // mô tả ngắn tiếng Việt

  /* ===== CORE: GRAMMAR (25 câu, mỗi câu 3 lựa chọn) ===== */
  grammar: [
    { q: 'A: Where were you yesterday?  B: I ___ at home all day.', o: ['was', 'were', 'have been'], a: 0,
      ex: 'Có "yesterday" → quá khứ đơn; chủ ngữ I → was.' }
    // ... đủ 25 câu, độ khó tăng dần A1 → C1 (khoảng 5 câu mỗi bậc A1, A2, B1, B2, C1)
  ],

  /* ===== CORE: VOCABULARY (5 nhóm × 5 câu, mỗi nhóm 10 lựa chọn dùng chung) ===== */
  vocab: [
    { type: 'synonym',   // chọn từ gần nghĩa nhất với từ bên trái
      instr: 'Select a word from the list that has the most similar meaning to the word on the left.',
      prompts: ['big', 'quick', 'begin', 'shut', 'speak'],
      options: ['large', 'fast', 'start', 'close', 'talk', 'small', 'slow', 'open', 'listen', 'finish'],  // đúng 10
      a: [0, 1, 2, 3, 4],            // chỉ số trong options cho từng prompt
      ex: ['big = large (to)', '...', '...', '...', '...'] },
    { type: 'sentence',  // điền từ vào câu; prompt có đúng một "___"
      instr: 'Finish each sentence using a word from the drop-down list.', prompts: [...5], options: [...10], a: [...5], ex: [...5] },
    { type: 'definition', // chọn từ khớp định nghĩa; prompt là câu định nghĩa
      instr: 'Select a word from the list that matches the definition.', prompts: [...5], options: [...10], a: [...5], ex: [...5] },
    { type: 'sentence', instr: 'Complete each sentence using a word from the drop-down list.', ... },   // nhóm câu khó hơn
    { type: 'collocation', // từ hay đi với từ bên trái
      instr: 'Select a word from the list that is most often used with the word on the left.', prompts: ['make', ...], options: [...10], a: [...5], ex: [...5] }
  ],
  // Xếp đáp án đúng ở vị trí ngẫu nhiên trong options (không theo thứ tự prompts). 5 options thừa là nhiễu hợp lý.

  /* ===== READING (4 phần) ===== */
  reading: {
    p1: { // Sentence comprehension: một tin nhắn/email ngắn, 5 chỗ trống, mỗi chỗ 3 lựa chọn (A1–A2)
      title: 'Read the email from Anna to her friend. Choose one word from the list for each gap.',
      text: 'Dear Tom,\nI am writing from Paris. The weather is [1] today. ...',   // [1]..[5]
      gaps: [ { o: ['sunny', 'tired', 'hungry'], a: 0, ex: '...' } /* ×5 */ ]
    },
    p2: [ // Text cohesion: 2 bài, mỗi bài câu đầu cho sẵn + 5 câu theo ĐÚNG thứ tự (web tự xáo) (A2–B1)
      { title: 'The order of the sentences in the story has been mixed up. Put them in the right order.',
        topic: 'How to apply for a library card',
        first: 'Câu đầu tiên cho sẵn.',
        sents: ['Câu 2', 'Câu 3', 'Câu 4', 'Câu 5', 'Câu 6'],
        ex: 'Giải thích các dấu hiệu nối: then, after that, it, this ... (tiếng Việt)' },
      { ... }
    ],
    p3: { // Opinion matching: 4 người viết ý kiến (mỗi đoạn 80–110 từ), 7 câu hỏi "Who ...?" (B1)
      title: 'Four people respond in the comments section of an online magazine article about ...',
      people: [ { name: 'Person A', text: '...' }, { name: 'Person B', text: '...' }, { name: 'Person C', text: '...' }, { name: 'Person D', text: '...' } ],
      items: [ { q: 'Who thinks that ...?', a: 0, ex: '...' } /* ×7, mỗi người được chọn ít nhất 1 lần */ ]
    },
    p4: { // Long text comprehension: bài 7 đoạn (mỗi đoạn 70–110 từ), 8 tiêu đề (1 thừa) (B2)
      title: 'Read the passage quickly. Choose a heading for each numbered paragraph from the drop-down box. There is one more heading than you need.',
      topic: 'The history of coffee',
      paras: ['đoạn 1', ... 7],
      headings: ['8 tiêu đề, xếp lộn xộn'],
      a: [/* chỉ số heading cho từng đoạn, 7 số khác nhau */],
      ex: ['vì sao đoạn 1 ứng với tiêu đề đó', ... 7]
    }
  },

  /* ===== LISTENING (25 câu) =====
     Mọi lời thoại là mảng các lượt: [giọng, 'câu nói']. Giọng chọn trong:
       nữ Anh: bf_emma, bf_isabella, bf_alice, bf_lily   nam Anh: bm_george, bm_lewis, bm_daniel, bm_fable
       nữ Mỹ: af_heart, af_bella, af_sarah                nam Mỹ: am_michael, am_adam, am_eric
     Ưu tiên giọng Anh (Aptis của British Council). Câu ngắn, tự nhiên, không ghi tên người nói trong câu nói. */
  listening: {
    p1: [ // Information recognition: 13 câu, mỗi câu 1 đoạn ngắn (lời nhắn thoại / thông báo / hội thoại 2 người, 30–60 từ), 3 lựa chọn (A1→B1)
      { q: 'What time will the meeting start?', o: ['9.30', '10.00', '10.30'], a: 1,
        script: [['bf_emma', 'Hi Mark, it\'s Lucy. ...'], ['bm_george', '...']],
        ex: '...' }   // có bẫy: cả 3 phương án đều được nhắc đến trong bài
    ],
    p2: { // Information matching: 4 người nói về cùng chủ đề (mỗi người 50–80 từ), ghép với 6 câu (2 thừa) (B1)
      title: 'Four people are talking about ... Complete the sentences, then choose the answer from the list. Use each answer once only. There are more answers than you need.',
      options: ['6 câu mô tả'],
      speakers: [ { script: [['bm_lewis', '...']], a: 2, ex: '...' } /* ×4 */ ]
    },
    p3: { // Opinion matching: hội thoại nam–nữ (180–250 từ), 4 nhận định, mỗi nhận định của Man / Woman / Both (B2)
      title: 'Listen to two people discussing ... Read the opinions below and decide whose opinion matches the statements: the man, the woman, or both the man and the woman.',
      script: [['bf_isabella', '...'], ['bm_george', '...'], ...],
      items: [ { q: 'Working from home saves time.', a: 'W', ex: '...' } /* ×4, a là 'M' | 'W' | 'B' */ ]
    },
    p4: [ // Monologue: 2 bài nói (150–220 từ, bài giảng/radio), mỗi bài 2 câu hỏi 3 lựa chọn (B2–C1)
      { title: 'Listen to a radio interview / a lecture about ... and answer the questions.',
        script: [['bm_daniel', '...']],
        qs: [ { q: '...', o: ['...', '...', '...'], a: 2, ex: '...' }, { ... } ] },
      { ... }
    ]
  },

  /* ===== WRITING (4 phần, 50 phút) — cùng một bối cảnh câu lạc bộ ===== */
  writing: {
    club: 'a photography club',
    p1: { intro: 'You want to join a photography club. You have 5 messages from a member of the club. Write short answers (1–5 words) to each message.',
          qs: ['What is your name?', '...', '...', '...', '...'], samples: ['...', ...5] },
    p2: { intro: 'You are a new member of the photography club. Fill in the form. Write in sentences. Use 20–30 words.',
          q: 'Please tell us why you are interested in photography.', sample: '...', tips: 'Gợi ý tiếng Việt' },
    p3: { intro: 'You are a member of the photography club. You are talking to three other members in the club chat room. Talk to them using sentences. Use 30–40 words per answer.',
          qs: [ { who: 'Sam', q: '...?' }, { who: 'Ella', q: '...?' }, { who: 'Ben', q: '...?' } ], samples: ['...', '...', '...'] },
    p4: { intro: 'You are a member of the photography club. You received this email from the club manager.',
          email: 'Dear member,\n...',
          informal: { task: 'Write an email to your friend. Write about your feelings and what you think the club should do. Write about 50 words.', sample: '...' },
          formal: { task: 'Write an email to the manager of the club. Write about your feelings and what you think the club should do. Write 120–150 words.', sample: '...' },
          tips: 'Gợi ý tiếng Việt: khác nhau giữa thư thân mật và trang trọng' }
  },

  /* ===== SPEAKING (4 phần, ~12 phút) ===== */
  speaking: {
    p1: { qs: ['Please tell me about your family.', '...', '...'], samples: ['...', '...', '...'] },   // trả lời 30 giây mỗi câu
    p2: { img: { q: 'từ khoá tìm ảnh tiếng Anh, ví dụ "people shopping market"', alt: 'mô tả ảnh tiếng Việt' },
          qs: ['Describe this picture.', '...', '...'], samples: ['...', '...', '...'] },             // 45 giây mỗi câu
    p3: { imgs: [ { q: '...', alt: '...' }, { q: '...', alt: '...' } ],
          qs: ['Tell me what you see in the two pictures.', '...', '...'], samples: ['...', '...', '...'] }, // 45 giây
    p4: { img: { q: '...', alt: '...' },
          qs: ['Tell me about a time when ...', 'How did you feel ...?', 'Why do you think ...?'], sample: '...' } // 1 phút chuẩn bị, 2 phút nói
  }
});
```

Yêu cầu chất lượng
- Tiếng Anh chuẩn Anh-Anh (colour, centre, flat...), tự nhiên, không sai ngữ pháp; mỗi câu chỉ có MỘT đáp án đúng rõ ràng.
- Phương án nhiễu hợp lý (cùng loại từ, có xuất hiện trong bài nghe/đọc).
- Đáp án nằm rải đều (không dồn vào A).
- Bài mẫu Writing/Speaking ở mức B2, đúng số từ yêu cầu.
- `ex` tiếng Việt, 1–2 câu, chỉ ra chỗ có đáp án / bẫy.
