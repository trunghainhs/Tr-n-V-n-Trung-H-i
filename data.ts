

import { Chapter, Exam, LeaderboardEntry, Milestone, Game } from './types';

export const TEXTBOOK_CONTENT: Chapter[] = [
  {
    id: 'intro',
    title: 'Mở đầu',
    lessons: [
      {
        id: 'lesson1',
        title: 'Bài 1: Phương pháp và kĩ năng học tập môn Khoa học tự nhiên',
        theory: [
          'Phương pháp tìm hiểu tự nhiên: Quan sát, đặt câu hỏi, giả thuyết, lập kế hoạch, thực hiện, kết luận, báo cáo.',
          'Kĩ năng học tập: Kĩ năng quan sát, phân loại, liên kết, đo, dự báo.',
          'Báo cáo thực hành: Gồm mục đích, chuẩn bị, cách tiến hành, kết quả, trả lời câu hỏi.'
        ],
        examples: [
            'Quan sát màu sắc của hoa bằng mắt thường.', 
            'Dùng kính lúp quan sát gân lá.', 
            'Phân loại rác thải trong trường học.', 
            'Đo thời gian viên bi rơi.'
        ],
        exercises: [
            { question: 'Kĩ năng quan sát là gì? Cho ví dụ.', answer: 'Kĩ năng quan sát là sử dụng các giác quan (thị giác, thính giác...) để thu thập thông tin về sự vật, hiện tượng. Ví dụ: Dùng mắt quan sát màu sắc của hoa.' },
            { question: 'Hãy nêu thứ tự các bước trong phương pháp tìm hiểu tự nhiên.', answer: '1. Quan sát và đặt câu hỏi -> 2. Hình thành giả thuyết -> 3. Lập kế hoạch kiểm tra giả thuyết -> 4. Thực hiện kế hoạch -> 5. Kết luận và báo cáo.' },
            { question: 'Để đo độ dài của một chiếc bút chì, em dùng dụng cụ gì và thực hiện như thế nào?', answer: 'Dùng thước kẻ có chia vạch (mm). Đặt bút chì dọc theo thước, một đầu ngang vạch số 0, đọc giá trị ở đầu kia.' },
            { question: 'Tại sao cần phải phân loại rác thải trong trường học?', answer: 'Phân loại rác giúp việc xử lý rác thải hiệu quả hơn, bảo vệ môi trường và tiết kiệm tài nguyên. Đây là vận dụng kĩ năng phân loại.' }
        ],
        quiz: [
          { id: 1, type: 'multiple-choice', question: 'Bước đầu tiên trong phương pháp tìm hiểu tự nhiên là gì?', options: ['Đặt câu hỏi', 'Quan sát', 'Hình thành giả thuyết', 'Rút ra kết luận'], correctAnswer: 1, explanation: 'Quan sát là bước đầu tiên.' },
          { id: 2, type: 'multiple-choice', question: 'Để đo thời gian chuyển động của một chiếc xe đồ chơi, ta dùng dụng cụ nào?', options: ['Thước kẻ', 'Cân đồng hồ', 'Đồng hồ bấm giây', 'Lực kế'], correctAnswer: 2, explanation: 'Đồng hồ bấm giây đo thời gian.' },
          { id: 3, type: 'multiple-choice', question: 'Kĩ năng phân loại giúp ích gì trong học tập?', options: ['Sắp xếp sự vật theo nhóm', 'Đo lường chính xác', 'Dự báo tương lai', 'Quan sát tốt hơn'], correctAnswer: 0, explanation: 'Sắp xếp dựa trên đặc điểm chung.' },
          { id: 4, type: 'multiple-choice', question: 'Khi làm báo cáo thực hành, phần nào trình bày số liệu thu được?', options: ['Mục đích', 'Chuẩn bị', 'Kết quả', 'Kết luận'], correctAnswer: 2, explanation: 'Số liệu ở phần Kết quả.' },
          { id: 5, type: 'multiple-choice', question: 'Kính lúp cầm tay dùng để quan sát vật nào?', options: ['Vi khuẩn', 'Tế bào', 'Gân lá cây', 'Ngôi sao'], correctAnswer: 2, explanation: 'Kính lúp cho vật nhỏ vừa phải.' },
          { id: 6, type: 'multiple-choice', question: 'Dự báo là gì?', options: ['Đo đạc chính xác', 'Suy đoán dựa trên quy luật', 'Phân chia nhóm', 'Ghi chép số liệu'], correctAnswer: 1, explanation: 'Suy đoán điều sẽ xảy ra.' },
          { id: 7, type: 'multiple-choice', question: 'Biển báo hình ngọn lửa cảnh báo điều gì?', options: ['Chất độc', 'Chất dễ cháy', 'Điện cao thế', 'Hóa chất ăn mòn'], correctAnswer: 1, explanation: 'Cảnh báo chất dễ cháy.' },
          { id: 8, type: 'multiple-choice', question: 'Dụng cụ nào đo thể tích chất lỏng?', options: ['Cốc đong', 'Thước kẹp', 'Nhiệt kế', 'Cân điện tử'], correctAnswer: 0, explanation: 'Cốc đong hoặc ống đong.' },
          { id: 9, type: 'multiple-choice', question: 'Khi sử dụng hóa chất xong cần làm gì?', options: ['Đổ ngay xuống cống', 'Xử lý theo quy định', 'Mang về nhà', 'Để nguyên trên bàn'], correctAnswer: 1, explanation: 'Xử lý an toàn theo quy định.' },
          { id: 10, type: 'multiple-choice', question: 'Kĩ năng liên kết liên quan đến việc gì?', options: ['Sử dụng công cụ đo', 'Kết nối dữ liệu để giải thích', 'Chia nhóm vật thể', 'Đưa ra dự đoán'], correctAnswer: 1, explanation: 'Liên kết dữ liệu.' },
          { id: 11, type: 'true-false', question: 'Có thể dùng tay trực tiếp cầm hóa chất.', correctAnswer: false, explanation: 'Nguy hiểm, phải dùng găng tay hoặc kẹp.' },
          { id: 12, type: 'true-false', question: 'Kính hiển vi quang học có thể quan sát tế bào.', correctAnswer: true, explanation: 'Đúng.' },
          { id: 13, type: 'short-answer', question: 'Dụng cụ dùng để đo chiều dài là gì?', correctAnswer: 'Thước', explanation: 'Thước.' },
          { id: 14, type: 'short-answer', question: 'Để đo nhiệt độ sôi của nước, ta dùng dụng cụ nào?', correctAnswer: 'Nhiệt kế', explanation: 'Nhiệt kế.' },
          { id: 15, type: 'essay', question: 'Tại sao việc ghi chép trung thực số liệu thí nghiệm lại quan trọng?', modelAnswer: 'Để phản ánh đúng thực tế khách quan, giúp rút ra kết luận chính xác. Gian dối số liệu dẫn đến kết quả sai lệch.', explanation: 'Tính trung thực trong khoa học.' },
          { id: 16, type: 'essay', question: 'Em hãy nêu ví dụ về việc sử dụng kĩ năng dự báo trong đời sống.', modelAnswer: 'Thấy mây đen dự báo trời mưa. Thấy cây héo dự báo cây thiếu nước.', explanation: 'Liên hệ thực tế.', youtubeLink: 'https://www.youtube.com/watch?v=dQw4w9WgXcQ' }
        ]
      }
    ]
  },
  {
    id: 'chap1',
    title: 'Chương I: Nguyên Tử - Sơ Lược Về Bảng Tuần Hoàn',
    lessons: [
      {
        id: 'lesson2',
        title: 'Bài 2: Nguyên tử',
        image: 'atom-model',
        theory: [
          'Nguyên tử gồm hạt nhân mang điện dương và vỏ electron mang điện âm.',
          'Hạt nhân chứa Proton ($p, +$) và Neutron ($n$, không mang điện).',
          'Vỏ chứa Electron ($e, -$).',
          'Khối lượng nguyên tử $\\approx$ khối lượng hạt nhân (amu).',
          'Trong nguyên tử: Số $p$ = Số $e$.'
        ],
        examples: ['Nguyên tử Hydrogen: 1p, 0n, 1e.', 'Nguyên tử Helium: 2p, 2n, 2e.', 'Nguyên tử Carbon: 6p, 6n, 6e.', 'Tính khối lượng nguyên tử Nitrogen.'],
        exercises: [
            { question: 'Nguyên tử trung hòa về điện vì sao?', answer: 'Vì tổng điện tích dương của proton bằng tổng điện tích âm của electron (Số p = Số e).' },
            { question: 'Mô tả thành phần cấu tạo của nguyên tử.', answer: 'Gồm hạt nhân (proton, neutron) và vỏ (electron).' },
            { question: 'Cho nguyên tử Oxygen (8p). Xác định số e.', answer: 'Số e = Số p = 8.' },
            { question: 'Tại sao khối lượng nguyên tử tập trung ở hạt nhân?', answer: 'Vì khối lượng electron rất nhỏ so với proton và neutron.' }
        ],
        quiz: [
          { id: 1, type: 'multiple-choice', question: 'Hạt nhân nguyên tử được cấu tạo bởi:', options: ['Proton và Electron', 'Proton và Neutron', 'Neutron và Electron', 'Chỉ có Proton'], correctAnswer: 1, image: 'atom-model', explanation: 'Hạt nhân ở tâm gồm p và n.' },
          { id: 2, type: 'multiple-choice', question: 'Điện tích của electron là:', options: ['Dương', 'Âm', 'Không mang điện', 'Lưỡng tính'], correctAnswer: 1, explanation: 'Electron mang điện âm.' },
          { id: 3, type: 'multiple-choice', question: 'Trong nguyên tử, hạt nào nhẹ nhất?', options: ['Proton', 'Neutron', 'Electron', 'Hạt nhân'], correctAnswer: 2, explanation: 'Electron có khối lượng không đáng kể.' },
          { id: 4, type: 'multiple-choice', question: 'Vì sao nguyên tử trung hòa về điện?', options: ['$p = n$', '$e = n$', '$p = e$', '$p + n = e$'], correctAnswer: 2, explanation: 'Số p (+) bằng số e (-).' },
          { id: 5, type: 'multiple-choice', question: 'Đơn vị khối lượng nguyên tử là:', options: ['kg', 'g', 'amu', 'lít'], correctAnswer: 2, explanation: 'amu.' },
          { id: 6, type: 'multiple-choice', question: 'Vùng xung quanh hạt nhân gọi là:', options: ['Lớp vỏ electron', 'Hạt nhân', 'Vùng tối', 'Tâm'], correctAnswer: 0, image: 'atom-model', explanation: 'Lớp vỏ chứa các e chuyển động.' },
          { id: 7, type: 'multiple-choice', question: 'Oxygen có 8 electron. Số proton là:', options: ['7', '8', '9', '16'], correctAnswer: 1, explanation: 'p = e = 8.' },
          { id: 8, type: 'multiple-choice', question: 'Hạt nào không mang điện?', options: ['Proton', 'Electron', 'Neutron', 'Cả 3'], correctAnswer: 2, explanation: 'Neutron.' },
          { id: 9, type: 'multiple-choice', question: 'Khối lượng 1 proton xấp xỉ:', options: ['1 amu', '0.0005 amu', '1 g', '1 kg'], correctAnswer: 0, explanation: 'Khoảng 1 amu.' },
          { id: 10, type: 'multiple-choice', question: 'Theo Rutherford-Bohr, electron chuyển động:', options: ['Hỗn loạn', 'Trên quỹ đạo tròn', 'Đứng yên', 'Thẳng hàng'], correctAnswer: 1, image: 'atom-model', explanation: 'Quỹ đạo tròn quanh hạt nhân.' },
          { id: 11, type: 'true-false', question: 'Hạt nhân mang điện tích dương.', correctAnswer: true, explanation: 'Đúng (do chứa proton).' },
          { id: 12, type: 'true-false', question: 'Số electron quyết định khối lượng nguyên tử.', correctAnswer: false, explanation: 'Sai, hạt nhân (p, n) quyết định.' },
          { id: 13, type: 'short-answer', question: 'Hạt mang điện tích dương tên là gì?', correctAnswer: 'Proton', explanation: 'Proton.' },
          { id: 14, type: 'short-answer', question: 'Kí hiệu hóa học của electron là gì?', correctAnswer: 'e', explanation: 'e.' },
          { id: 15, type: 'essay', question: 'Mô tả cấu tạo nguyên tử Nitrogen (7p, 7n).', modelAnswer: 'Hạt nhân có 7 proton, 7 neutron. Vỏ có 7 electron chia 2 lớp (lớp trong 2e, lớp ngoài 5e).', explanation: 'Nêu số lượng p, n, e và lớp vỏ.' },
          { id: 16, type: 'essay', question: 'Tại sao nói nguyên tử rỗng?', modelAnswer: 'Vì hạt nhân có kích thước rất nhỏ so với kích thước nguyên tử, phần lớn là khoảng trống.' }
        ]
      },
      // ... (Other lessons assumed to be here or simplified for brevity in updates)
    ]
  },
  // ... (Other chapters)
];

// Independent Practice Exams Data
export const PRACTICE_EXAMS: Exam[] = [
  {
    id: 'midterm1',
    title: 'Đề thi giữa học kì 1',
    description: 'Tổng hợp kiến thức Mở đầu và Chương I, II. Thời gian 45 phút.',
    durationMinutes: 45,
    questions: [
      { 
        id: 101, 
        type: 'multiple-choice', 
        question: 'Dụng cụ nào sau đây dùng để đo thể tích chất lỏng?', 
        options: ['Thước kẻ', 'Cân đồng hồ', 'Bình chia độ', 'Nhiệt kế'], 
        correctAnswer: 2,
        explanation: 'Bình chia độ là dụng cụ đo thể tích chất lỏng.' 
      },
      { 
        id: 102, 
        type: 'multiple-choice', 
        question: 'Nguyên tử khối của Oxygen (O) là bao nhiêu?', 
        options: ['12', '14', '16', '32'], 
        correctAnswer: 2,
        explanation: 'O = 16 amu.' 
      },
      { 
        id: 103, 
        type: 'true-false', 
        question: 'Proton mang điện tích âm.', 
        correctAnswer: false, 
        explanation: 'Proton mang điện tích dương.' 
      },
      { 
        id: 104, 
        type: 'short-answer', 
        question: 'Kí hiệu hóa học của nguyên tố Sắt (Iron) là gì?', 
        correctAnswer: 'Fe', 
        explanation: 'Fe' 
      },
      { 
        id: 105, 
        type: 'essay', 
        question: 'Hãy vẽ sơ đồ cấu tạo nguyên tử Carbon (6p, 6n) hoặc viết mô tả. Bạn có thể vẽ ra giấy rồi chụp ảnh nộp bài.', 
        modelAnswer: 'Vẽ vòng tròn hạt nhân có 6p, 6n. Vẽ 2 lớp e: lớp 1 có 2e, lớp 2 có 4e.',
        youtubeLink: 'https://www.youtube.com/watch?v=RdDX3a9lPSc',
        explanation: 'Kiểm tra kỹ năng vẽ mô hình nguyên tử.'
      },
      {
        id: 106,
        type: 'essay',
        question: 'Giải thích tại sao khi đun nước, ta thấy có khói trắng bay lên? Đây là hiện tượng vật lý hay hóa học?',
        modelAnswer: 'Hiện tượng vật lý. Nước bay hơi ngưng tụ thành các hạt nước nhỏ li ti tạo thành sương mù (khói trắng). Không có chất mới sinh ra.',
        explanation: 'Phân biệt hiện tượng vật lý và hóa học.'
      }
    ]
  },
  {
    id: 'final_term1',
    title: 'Đề thi cuối học kì 1',
    description: 'Kiến thức toàn bộ học kì 1: Tốc độ, Âm thanh, Ánh sáng.',
    durationMinutes: 60,
    questions: [
      {
        id: 201,
        type: 'multiple-choice',
        question: 'Tốc độ của ô tô là 60 km/h, đổi ra m/s là bao nhiêu?',
        options: ['10 m/s', '16.67 m/s', '20 m/s', '15 m/s'],
        correctAnswer: 1,
        explanation: '60 / 3.6 ≈ 16.67'
      },
      {
        id: 202,
        type: 'essay',
        question: 'Một người đi xe đạp đi được 12km trong 40 phút. Tính tốc độ của người đó ra km/h. Hãy trình bày lời giải chi tiết (chụp ảnh).',
        modelAnswer: '40 phút = 2/3 giờ. Tốc độ v = s/t = 12 / (2/3) = 18 km/h.',
        solutionImage: 'https://example.com/solution-image-placeholder.jpg', // Placeholder for demo
        youtubeLink: 'https://www.youtube.com/watch?v=k5jG2_47l8k',
        explanation: 'Áp dụng công thức v = s/t.'
      }
    ]
  }
];

export const MOCK_GAMES: Game[] = [
  {
    id: 'game_clicker',
    title: 'Thử thách nhanh tay',
    description: 'Click vào hình tròn màu đỏ càng nhanh càng tốt trong 10 giây.',
    thumbnail: '🔴',
    isOpen: true,
    htmlContent: `
      <div id="game-container">
        <h1>Điểm: <span id="score">0</span></h1>
        <p>Thời gian: <span id="time">10</span>s</p>
        <div id="target"></div>
        <button id="start-btn">Bắt đầu</button>
      </div>
    `,
    cssContent: `
      body { font-family: sans-serif; text-align: center; user-select: none; }
      #game-container { position: relative; height: 300px; border: 2px solid #ddd; background: #f9f9f9; overflow: hidden; border-radius: 10px; }
      #target { width: 40px; height: 40px; background: red; border-radius: 50%; position: absolute; display: none; cursor: pointer; transition: transform 0.1s; }
      #target:active { transform: scale(0.9); }
      #start-btn { margin-top: 130px; padding: 10px 20px; font-size: 16px; background: #00897b; color: white; border: none; border-radius: 5px; cursor: pointer; }
    `,
    jsContent: `
      let score = 0;
      let timeLeft = 10;
      let timer;
      const target = document.getElementById('target');
      const scoreEl = document.getElementById('score');
      const timeEl = document.getElementById('time');
      const startBtn = document.getElementById('start-btn');
      const container = document.getElementById('game-container');

      function moveTarget() {
        const x = Math.random() * (container.clientWidth - 40);
        const y = Math.random() * (container.clientHeight - 40);
        target.style.left = x + 'px';
        target.style.top = y + 'px';
      }

      target.onclick = function() {
        score += 50; // 50 points per click
        scoreEl.innerText = score;
        moveTarget();
      };

      startBtn.onclick = function() {
        startBtn.style.display = 'none';
        target.style.display = 'block';
        score = 0;
        timeLeft = 10;
        scoreEl.innerText = score;
        timeEl.innerText = timeLeft;
        moveTarget();

        timer = setInterval(() => {
          timeLeft--;
          timeEl.innerText = timeLeft;
          if (timeLeft <= 0) {
            clearInterval(timer);
            target.style.display = 'none';
            startBtn.style.display = 'inline-block';
            startBtn.innerText = 'Chơi lại';
            // Submit Score to Parent
            window.submitScore(score);
            alert('Hết giờ! Điểm của bạn: ' + score);
          }
        }, 1000);
      };
    `
  }
];

export const TEXTBOOK_CONTENT_FULL = TEXTBOOK_CONTENT;

export const XP_MILESTONES: Milestone[] = [
  // Stage 1
  { level: 1, xp: 500, title: 'Tập Sự (Apprentice)', stage: 'Giai đoạn I: Người Tập Sự' },
  { level: 2, xp: 1000, title: 'Người Mới (Beginner)', stage: 'Giai đoạn I: Người Tập Sự' },
  { level: 3, xp: 1500, title: 'Người Thuộc Lòng (Reciter)', stage: 'Giai đoạn I: Người Tập Sự' },
  { level: 4, xp: 2000, title: 'Người Học Việc (Trainee)', stage: 'Giai đoạn I: Người Tập Sự' },
  { level: 5, xp: 2500, title: 'Người Cơ Sở (Junior)', stage: 'Giai đoạn I: Người Tập Sự' },
  { level: 6, xp: 3000, title: 'Người Thực Hiện (Implementer)', stage: 'Giai đoạn I: Người Tập Sự' },
  { level: 7, xp: 3500, title: 'Người Hiểu Biết (Knowledgeable)', stage: 'Giai đoạn I: Người Tập Sự' },
  { level: 8, xp: 4000, title: 'Người Làm Chủ Công Cụ (Tool Master)', stage: 'Giai đoạn I: Người Tập Sự' },
  { level: 9, xp: 4500, title: 'Người Xây Dựng (Builder)', stage: 'Giai đoạn I: Người Tập Sự' },
  { level: 10, xp: 5000, title: 'Cấp Độ Nền Tảng (Foundation)', stage: 'Giai đoạn I: Người Tập Sự' },
  // Stage 2
  { level: 11, xp: 5500, title: 'Người Quan Sát (Observer)', stage: 'Giai đoạn II: Người Khám Phá' },
  { level: 12, xp: 6000, title: 'Người Theo Dõi (Follower)', stage: 'Giai đoạn II: Người Khám Phá' },
  { level: 13, xp: 6500, title: 'Người Phân Tích (Analyzer)', stage: 'Giai đoạn II: Người Khám Phá' },
  { level: 14, xp: 7000, title: 'Người Thực Hành (Practitioner)', stage: 'Giai đoạn II: Người Khám Phá' },
  { level: 15, xp: 7500, title: 'Người Kiểm Soát (Controller)', stage: 'Giai đoạn II: Người Khám Phá' },
  { level: 16, xp: 8000, title: 'Người Cải Tiến (Improver)', stage: 'Giai đoạn II: Người Khám Phá' },
  { level: 17, xp: 8500, title: 'Người Vượt Ngưỡng (Threshold Breaker)', stage: 'Giai đoạn II: Người Khám Phá' },
  { level: 18, xp: 9000, title: 'Người Định Hướng (Navigator)', stage: 'Giai đoạn II: Người Khám Phá' },
  { level: 19, xp: 9500, title: 'Người Đổi Mới (Innovator)', stage: 'Giai đoạn II: Người Khám Phá' },
  { level: 20, xp: 10000, title: 'Cấp Độ Phát Triển (Development)', stage: 'Giai đoạn II: Người Khám Phá' },
  // Stage 3
  { level: 21, xp: 10500, title: 'Người Sắp Xếp (Arranger)', stage: 'Giai đoạn III: Chuyên Viên' },
  { level: 22, xp: 11000, title: 'Người Tinh Thông (Proficient)', stage: 'Giai đoạn III: Chuyên Viên' },
  { level: 23, xp: 11500, title: 'Chuyên Viên Bạc (Silver Specialist)', stage: 'Giai đoạn III: Chuyên Viên' },
  { level: 24, xp: 12000, title: 'Người Tối Ưu Hóa (Optimizer)', stage: 'Giai đoạn III: Chuyên Viên' },
  { level: 25, xp: 12500, title: 'Người Phân Giải (Resolver)', stage: 'Giai đoạn III: Chuyên Viên' },
  { level: 26, xp: 13000, title: 'Người Đánh Giá Cao Cấp (Senior Assessor)', stage: 'Giai đoạn III: Chuyên Viên' },
  { level: 27, xp: 13500, title: 'Chuyên Viên Vàng (Gold Specialist)', stage: 'Giai đoạn III: Chuyên Viên' },
  { level: 28, xp: 14000, title: 'Người Đúc Kết (Synthesizer)', stage: 'Giai đoạn III: Chuyên Viên' },
  { level: 29, xp: 14500, title: 'Người Thiết Lập (Establisher)', stage: 'Giai đoạn III: Chuyên Viên' },
  { level: 30, xp: 15000, title: 'Cấp Độ Chuyên Gia (Expertise)', stage: 'Giai đoạn III: Chuyên Viên' },
  // Stage 4
  { level: 31, xp: 15500, title: 'Người Tư Duy Chiến Lược (Strategist)', stage: 'Giai đoạn IV: Bậc Thầy' },
  { level: 32, xp: 16000, title: 'Người Cố Vấn (Consultant)', stage: 'Giai đoạn IV: Bậc Thầy' },
  { level: 33, xp: 16500, title: 'Người Chịu Trách Nhiệm (Accountable)', stage: 'Giai đoạn IV: Bậc Thầy' },
  { level: 34, xp: 17000, title: 'Bậc Thầy Vàng (Gold Master)', stage: 'Giai đoạn IV: Bậc Thầy' },
  { level: 35, xp: 17500, title: 'Người Khai Phá (Pioneer)', stage: 'Giai đoạn IV: Bậc Thầy' },
  { level: 36, xp: 18000, title: 'Người Truyền Cảm Hứng (Inspirer)', stage: 'Giai đoạn IV: Bậc Thầy' },
  { level: 37, xp: 18500, title: 'Người Lãnh Đạo (Leader)', stage: 'Giai đoạn IV: Bậc Thầy' },
  { level: 38, xp: 19000, title: 'Người Thiết Kế Hệ Thống (System Designer)', stage: 'Giai đoạn IV: Bậc Thầy' },
  { level: 39, xp: 19500, title: 'Người Tạo Ra Giá Trị (Value Creator)', stage: 'Giai đoạn IV: Bậc Thầy' },
  { level: 40, xp: 20000, title: 'Cấp Độ Thượng Thừa (Mastery)', stage: 'Giai đoạn IV: Bậc Thầy' },
  // Stage 5
  { level: 41, xp: 20500, title: 'Người Tiên Phong (Vanguard)', stage: 'Giai đoạn V: Huyền Thoại' },
  { level: 42, xp: 21000, title: 'Người Kiểm Duyệt Tối Cao (Supreme Censor)', stage: 'Giai đoạn V: Huyền Thoại' },
  { level: 43, xp: 21500, title: 'Sứ Giả (Emissary)', stage: 'Giai đoạn V: Huyền Thoại' },
  { level: 44, xp: 22000, title: 'Chân Lý (Veritas)', stage: 'Giai đoạn V: Huyền Thoại' },
  { level: 45, xp: 22500, title: 'Người Duy Trì (Sustainer)', stage: 'Giai đoạn V: Huyền Thoại' },
  { level: 46, xp: 23000, title: 'Tinh Hoa (Eminence)', stage: 'Giai đoạn V: Huyền Thoại' },
  { level: 47, xp: 23500, title: 'Người Tạo Ra Kỷ Nguyên (Epoch Maker)', stage: 'Giai đoạn V: Huyền Thoại' },
  { level: 48, xp: 24000, title: 'Đại Huyền Thoại (Grand Legend)', stage: 'Giai đoạn V: Huyền Thoại' },
  { level: 49, xp: 24500, title: 'Vô Song (Peerless)', stage: 'Giai đoạn V: Huyền Thoại' },
  { level: 50, xp: 25000, title: 'ĐỈNH CAO TUYỆT ĐỐI (Absolute Apex)', stage: 'Giai đoạn V: Huyền Thoại' },
];

export const getCurrentRank = (xp: number): Milestone => {
  // Find highest milestone where userXp >= milestone.xp
  const passed = XP_MILESTONES.filter(m => xp >= m.xp);
  if (passed.length > 0) {
    return passed[passed.length - 1];
  }
  // If less than 500, return generic
  return { level: 0, xp: 0, title: 'Người Mới Bắt Đầu', stage: 'Chưa xếp hạng' };
};

export const MOCK_LEADERBOARD: LeaderboardEntry[] = [
  { id: 'u1', name: 'Nguyễn Văn A', avatar: '👨‍🎓', xp: 2500, level: 5 },
  { id: 'u2', name: 'Trần Thị B', avatar: '👩‍🔬', xp: 2350, level: 5 },
  { id: 'u3', name: 'Lê Hoàng C', avatar: '🧑‍🚀', xp: 1800, level: 4 },
  { id: 'u4', name: 'Phạm Minh D', avatar: '👨‍🏫', xp: 1200, level: 3 },
  { id: 'u5', name: 'Đỗ Ngọc E', avatar: '👩‍🎓', xp: 950, level: 2 },
];

// Mock data for Admin Dashboard to see detailed progress
export const MOCK_STUDENT_PROGRESS_DETAIL = [
  {
    id: 'u1',
    name: 'Nguyễn Văn A',
    level: 5,
    xp: 2500,
    progress: {
      'lesson1': { score: 100, completed: true },
      'lesson2': { score: 80, completed: true },
      'midterm1': { score: 90, completed: true }
    }
  },
  {
    id: 'u2',
    name: 'Trần Thị B',
    level: 5,
    xp: 2350,
    progress: {
      'lesson1': { score: 90, completed: true },
      'lesson2': { score: 70, completed: false }, // Failed
      'midterm1': { score: 85, completed: true }
    }
  },
  {
    id: 'u3',
    name: 'Lê Hoàng C',
    level: 4,
    xp: 1800,
    progress: {
      'lesson1': { score: 85, completed: true },
    }
  }
];
