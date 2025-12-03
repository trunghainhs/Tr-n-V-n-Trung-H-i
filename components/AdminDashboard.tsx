

import React, { useState } from 'react';
import { Exam, QuizQuestion, QuestionType, Game } from '../types';
import { MOCK_STUDENT_PROGRESS_DETAIL, TEXTBOOK_CONTENT } from '../data';

interface AdminDashboardProps {
  exams: Exam[];
  onUpdateExams: (exams: Exam[]) => void;
  games: Game[];
  onUpdateGames: (games: Game[]) => void;
  onLogout: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ exams, onUpdateExams, games, onUpdateGames, onLogout }) => {
  const [tab, setTab] = useState<'stats' | 'exams' | 'games'>('stats');
  
  // Stats States
  const [selectedStudentId, setSelectedStudentId] = useState<string | null>(null);

  // Exam States
  const [view, setView] = useState<'list' | 'edit-exam'>('list');
  const [editingExam, setEditingExam] = useState<Exam | null>(null);
  const [isNewExam, setIsNewExam] = useState(false);

  // Game States
  const [gameView, setGameView] = useState<'list' | 'edit-game'>('list');
  const [editingGame, setEditingGame] = useState<Game | null>(null);
  const [isNewGame, setIsNewGame] = useState(false);

  // Form States for Question
  const [qType, setQType] = useState<QuestionType>('multiple-choice');
  const [qText, setQText] = useState('');
  const [qImage, setQImage] = useState('');
  const [qYoutube, setQYoutube] = useState('');
  const [qSolutionImg, setQSolutionImg] = useState('');
  const [qExplanation, setQExplanation] = useState('');
  const [qModelAnswer, setQModelAnswer] = useState('');
  
  // Options for MC
  const [mcOptions, setMcOptions] = useState<string[]>(['', '', '', '']);
  const [mcCorrectIdx, setMcCorrectIdx] = useState(0);
  
  // Boolean for TF
  const [tfCorrect, setTfCorrect] = useState(true);

  // Short Answer
  const [shortAns, setShortAns] = useState('');

  // --- STATS LOGIC ---
  const totalStudents = MOCK_STUDENT_PROGRESS_DETAIL.length;
  const totalXP = MOCK_STUDENT_PROGRESS_DETAIL.reduce((acc, curr) => acc + curr.xp, 0);
  const avgXP = Math.round(totalXP / totalStudents);

  const getStudentDetails = (id: string) => {
      return MOCK_STUDENT_PROGRESS_DETAIL.find(s => s.id === id);
  };

  // --- EXAM LOGIC ---
  const handleCreateExam = () => {
    const newExam: Exam = {
      id: `exam_${Date.now()}`,
      title: 'Đề thi mới',
      description: 'Mô tả đề thi...',
      durationMinutes: 45,
      questions: []
    };
    setEditingExam(newExam);
    setIsNewExam(true);
    setView('edit-exam');
  };

  const handleEditExam = (exam: Exam) => {
    setEditingExam({ ...exam });
    setIsNewExam(false);
    setView('edit-exam');
  };

  const handleDeleteExam = (id: string) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa đề thi này?')) {
      const updated = exams.filter(e => e.id !== id);
      onUpdateExams(updated);
    }
  };

  const saveExamDetails = () => {
    if (!editingExam) return;
    
    let updatedExams = [...exams];
    if (isNewExam) {
      updatedExams.push(editingExam);
    } else {
      updatedExams = updatedExams.map(e => e.id === editingExam.id ? editingExam : e);
    }
    
    onUpdateExams(updatedExams);
    alert('Đã lưu thông tin đề thi!');
    setIsNewExam(false); 
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>, setter: (val: string) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setter(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddQuestion = () => {
    if (!editingExam) return;

    let correctAnswer: any;
    if (qType === 'multiple-choice') correctAnswer = mcCorrectIdx;
    else if (qType === 'true-false') correctAnswer = tfCorrect;
    else if (qType === 'short-answer') correctAnswer = shortAns;
    else correctAnswer = null; // Essay doesn't have a rigid correct answer key usually

    const newQuestion: QuizQuestion = {
      id: Date.now(),
      type: qType,
      question: qText,
      explanation: qExplanation,
      image: qImage || undefined,
      solutionImage: qSolutionImg || undefined,
      youtubeLink: qYoutube || undefined,
      
      // Type specific
      options: qType === 'multiple-choice' ? [...mcOptions] : undefined,
      correctAnswer: correctAnswer,
      modelAnswer: qType === 'essay' ? qModelAnswer : undefined
    };

    const updatedExam = {
      ...editingExam,
      questions: [...editingExam.questions, newQuestion]
    };

    setEditingExam(updatedExam);
    
    // Reset Form
    setQText('');
    setQImage('');
    setQSolutionImg('');
    setQYoutube('');
    setQExplanation('');
    setQModelAnswer('');
    setMcOptions(['', '', '', '']);
    alert('Đã thêm câu hỏi vào đề thi này. Hãy nhớ lưu đề thi khi hoàn tất.');
  };

  const handleDeleteQuestion = (qId: number) => {
    if (!editingExam) return;
    const updatedExam = {
      ...editingExam,
      questions: editingExam.questions.filter(q => q.id !== qId)
    };
    setEditingExam(updatedExam);
  };

  // --- GAME LOGIC ---
  const handleCreateGame = () => {
    const newGame: Game = {
      id: `game_${Date.now()}`,
      title: 'Trò chơi mới',
      description: 'Mô tả trò chơi...',
      thumbnail: '🎮',
      isOpen: false,
      htmlContent: '<div id="game">Hello World</div>',
      cssContent: '#game { color: blue; }',
      jsContent: '// window.submitScore(100);'
    };
    setEditingGame(newGame);
    setIsNewGame(true);
    setGameView('edit-game');
  };

  const handleEditGame = (game: Game) => {
    setEditingGame({ ...game });
    setIsNewGame(false);
    setGameView('edit-game');
  };

  const handleToggleGame = (gameId: string) => {
    const updatedGames = games.map(g => g.id === gameId ? { ...g, isOpen: !g.isOpen } : g);
    onUpdateGames(updatedGames);
  };

  const handleDeleteGame = (id: string) => {
    if (window.confirm('Bạn có chắc chắn muốn xóa game này?')) {
      const updated = games.filter(g => g.id !== id);
      onUpdateGames(updated);
    }
  };

  const saveGame = () => {
    if (!editingGame) return;
    let updatedGames = [...games];
    if (isNewGame) {
      updatedGames.push(editingGame);
    } else {
      updatedGames = updatedGames.map(g => g.id === editingGame.id ? editingGame : g);
    }
    onUpdateGames(updatedGames);
    setGameView('list');
    setIsNewGame(false);
    alert('Đã lưu game!');
  };


  return (
    <div className="min-h-screen bg-gray-50 flex flex-col font-sans">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4 flex justify-between items-center sticky top-0 z-50">
        <div className="flex items-center gap-3">
            <div className="bg-primary text-white p-2 rounded-lg font-bold shadow-lg shadow-primary/30">ADMIN</div>
            <div>
                <h1 className="text-xl font-bold text-gray-800">Trang Quản Trị</h1>
                <p className="text-xs text-gray-400 font-medium">KHTN 7 Tutor</p>
            </div>
        </div>
        <div className="flex items-center gap-6">
          <nav className="flex gap-1 bg-gray-100 p-1 rounded-xl">
            <button 
              onClick={() => setTab('stats')} 
              className={`px-4 py-2 rounded-lg font-bold text-sm transition-all ${tab === 'stats' ? 'bg-white text-primary shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Thống kê & Quản lý
            </button>
            <button 
              onClick={() => setTab('exams')} 
              className={`px-4 py-2 rounded-lg font-bold text-sm transition-all ${tab === 'exams' ? 'bg-white text-primary shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Ngân hàng đề thi
            </button>
            <button 
              onClick={() => setTab('games')} 
              className={`px-4 py-2 rounded-lg font-bold text-sm transition-all ${tab === 'games' ? 'bg-white text-primary shadow-sm' : 'text-gray-500 hover:text-gray-700'}`}
            >
              Game Center
            </button>
          </nav>
          <button 
            onClick={onLogout} 
            className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg text-sm font-bold transition-all shadow-md hover:shadow-lg flex items-center gap-2"
          >
            Đăng xuất
          </button>
        </div>
      </header>

      <main className="flex-1 p-6 max-w-7xl mx-auto w-full">
        {tab === 'stats' ? (
            /* STATS TAB */
            <div className="space-y-8 animate-fadeIn">
                {/* Overview Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                        <div className="w-12 h-12 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-xl">👥</div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium">Tổng học sinh</p>
                            <h3 className="text-2xl font-bold text-gray-800">{totalStudents}</h3>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                        <div className="w-12 h-12 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-xl">⭐</div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium">Tổng XP tích lũy</p>
                            <h3 className="text-2xl font-bold text-gray-800">{totalXP.toLocaleString()}</h3>
                        </div>
                    </div>
                    <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
                         <div className="w-12 h-12 bg-purple-100 text-purple-600 rounded-full flex items-center justify-center text-xl">📈</div>
                        <div>
                            <p className="text-sm text-gray-500 font-medium">XP Trung bình</p>
                            <h3 className="text-2xl font-bold text-gray-800">{avgXP.toLocaleString()}</h3>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                    {/* Student List */}
                    <div className="lg:col-span-1 bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
                        <div className="p-4 border-b border-gray-100 bg-gray-50">
                            <h2 className="font-bold text-gray-800">Danh sách học sinh</h2>
                        </div>
                        <div className="divide-y divide-gray-100 max-h-[600px] overflow-y-auto">
                            {MOCK_STUDENT_PROGRESS_DETAIL.map(student => (
                                <button
                                    key={student.id}
                                    onClick={() => setSelectedStudentId(student.id)}
                                    className={`w-full p-4 flex items-center gap-3 hover:bg-gray-50 transition-colors text-left ${selectedStudentId === student.id ? 'bg-blue-50 ring-1 ring-blue-100' : ''}`}
                                >
                                    <div className="w-10 h-10 rounded-full bg-gray-200 flex items-center justify-center text-lg">🧑‍🎓</div>
                                    <div>
                                        <h4 className="font-bold text-gray-800 text-sm">{student.name}</h4>
                                        <p className="text-xs text-gray-500">Lv.{student.level} • {student.xp} XP</p>
                                    </div>
                                    <div className="ml-auto">
                                        <svg className="w-5 h-5 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                                    </div>
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Student Details */}
                    <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-gray-200 p-6">
                         {selectedStudentId ? (
                             (() => {
                                 const student = getStudentDetails(selectedStudentId);
                                 if (!student) return null;
                                 return (
                                     <div className="animate-fadeIn">
                                         <div className="flex items-center gap-4 mb-6 pb-6 border-b border-gray-100">
                                             <div className="w-16 h-16 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-3xl">🧑‍🎓</div>
                                             <div>
                                                 <h2 className="text-2xl font-bold text-gray-800">{student.name}</h2>
                                                 <div className="flex gap-3 text-sm mt-1">
                                                     <span className="bg-yellow-100 text-yellow-800 px-2 py-0.5 rounded font-bold">Cấp {student.level}</span>
                                                     <span className="text-gray-500">ID: {student.id}</span>
                                                 </div>
                                             </div>
                                         </div>

                                         <h3 className="font-bold text-gray-700 mb-4">Tiến độ chi tiết</h3>
                                         <div className="space-y-6">
                                             {TEXTBOOK_CONTENT.map(chapter => (
                                                 <div key={chapter.id}>
                                                     <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">{chapter.title}</h4>
                                                     <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                                         {chapter.lessons.map(lesson => {
                                                             const record = student.progress[lesson.id];
                                                             return (
                                                                 <div key={lesson.id} className="p-3 border rounded-lg flex justify-between items-center">
                                                                     <span className="text-sm font-medium text-gray-700 truncate mr-2" title={lesson.title}>{lesson.title}</span>
                                                                     {record ? (
                                                                         <div className={`text-xs px-2 py-1 rounded font-bold ${record.completed ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                                                             {record.score}%
                                                                         </div>
                                                                     ) : (
                                                                         <span className="text-xs text-gray-400 italic">Chưa học</span>
                                                                     )}
                                                                 </div>
                                                             )
                                                         })}
                                                     </div>
                                                 </div>
                                             ))}
                                         </div>
                                     </div>
                                 );
                             })()
                         ) : (
                             <div className="flex flex-col items-center justify-center h-full text-gray-400 py-20">
                                 <svg className="w-16 h-16 mb-4 text-gray-200" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" /></svg>
                                 <p>Chọn một học sinh từ danh sách để xem chi tiết</p>
                             </div>
                         )}
                    </div>
                </div>
            </div>
        ) : tab === 'exams' ? (
          // --- EXAM MANAGER ---
          view === 'list' ? (
          <div className="space-y-6 animate-fadeIn">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-gray-800">Danh sách đề thi</h2>
              <button 
                onClick={handleCreateExam}
                className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primaryDark flex items-center gap-2 font-bold shadow-lg shadow-primary/30 transition-all"
              >
                + Tạo đề thi mới
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {exams.map(exam => (
                <div key={exam.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-lg transition-all">
                  <div className="flex justify-between items-start mb-4">
                    <span className="bg-gray-100 text-gray-600 text-xs px-2 py-1 rounded font-bold uppercase">{exam.durationMinutes} phút</span>
                    <span className="text-xs text-gray-400 font-medium">{exam.questions.length} câu hỏi</span>
                  </div>
                  <h3 className="text-xl font-bold text-gray-800 mb-2 truncate">{exam.title}</h3>
                  <p className="text-gray-500 text-sm mb-6 line-clamp-2">{exam.description}</p>
                  
                  <div className="flex gap-2 border-t pt-4">
                    <button 
                      onClick={() => handleEditExam(exam)}
                      className="flex-1 bg-blue-50 text-blue-600 py-2 rounded-lg font-bold text-sm hover:bg-blue-100 transition-colors"
                    >
                      Chỉnh sửa
                    </button>
                    <button 
                      onClick={() => handleDeleteExam(exam.id)}
                      className="px-3 bg-red-50 text-red-600 rounded-lg font-bold text-sm hover:bg-red-100 transition-colors"
                    >
                      Xóa
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* EDIT EXAM MODE */
          editingExam && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 animate-fadeIn">
              {/* Left Column: Exam Details & Preview */}
              <div className="lg:col-span-2 space-y-8">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-gray-800">Thông tin chung</h2>
                    <button onClick={() => setView('list')} className="text-gray-500 hover:text-gray-800 font-medium text-sm flex items-center gap-1">
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                        Quay lại danh sách
                    </button>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">Tên đề thi</label>
                      <input 
                        className="w-full p-2 border border-yellow-300 rounded-lg bg-yellow-50 focus:ring-2 focus:ring-yellow-200 outline-none" 
                        value={editingExam.title} 
                        onChange={(e) => setEditingExam({...editingExam, title: e.target.value})} 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">Mô tả</label>
                      <textarea 
                        className="w-full p-2 border border-yellow-300 rounded-lg bg-yellow-50 focus:ring-2 focus:ring-yellow-200 outline-none" 
                        value={editingExam.description} 
                        onChange={(e) => setEditingExam({...editingExam, description: e.target.value})} 
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-bold text-gray-700 mb-1">Thời gian (phút)</label>
                      <input 
                        type="number" 
                        className="w-full p-2 border border-yellow-300 rounded-lg bg-yellow-50 focus:ring-2 focus:ring-yellow-200 outline-none" 
                        value={editingExam.durationMinutes} 
                        onChange={(e) => setEditingExam({...editingExam, durationMinutes: parseInt(e.target.value)})} 
                      />
                    </div>
                    <button onClick={saveExamDetails} className="bg-primary text-white px-6 py-2 rounded-lg font-bold hover:bg-primaryDark transition-all">Lưu thông tin đề</button>
                  </div>
                </div>
                
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                   <h2 className="text-xl font-bold text-gray-800 mb-6">Danh sách câu hỏi ({editingExam.questions.length})</h2>
                   <div className="space-y-4">
                     {editingExam.questions.map((q, idx) => (
                       <div key={q.id} className="p-4 border border-gray-100 rounded-lg bg-gray-50 relative group hover:bg-white hover:border-gray-300 transition-colors">
                         <div className="absolute top-2 right-2 hidden group-hover:block">
                            <button onClick={() => handleDeleteQuestion(q.id)} className="text-red-500 hover:text-red-700 bg-white px-3 py-1 rounded border shadow-sm text-xs font-bold">Xóa</button>
                         </div>
                         <div className="flex gap-2 mb-2">
                           <span className="font-bold text-gray-500 text-sm">Câu {idx + 1}</span>
                           <span className={`text-[10px] px-2 py-0.5 rounded font-bold uppercase ${
                             q.type === 'multiple-choice' ? 'bg-blue-100 text-blue-800' : 
                             q.type === 'essay' ? 'bg-purple-100 text-purple-800' : 'bg-gray-200 text-gray-800'
                           }`}>{q.type}</span>
                         </div>
                         <p className="font-medium text-gray-800 line-clamp-2 text-sm">{q.question}</p>
                         {q.image && <img src={q.image} alt="Q" className="h-12 mt-2 border rounded" />}
                       </div>
                     ))}
                   </div>
                </div>
              </div>

              {/* Right Column: Add Question Form */}
              <div className="lg:col-span-1">
                <div className="bg-white p-6 rounded-xl shadow-lg border border-primary/10 sticky top-24">
                  <h3 className="text-lg font-bold text-primary mb-4 flex items-center gap-2">
                    Thêm câu hỏi mới
                  </h3>
                   {/* ... Form inputs ... */}
                   <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2 custom-scrollbar">
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Loại câu hỏi</label>
                      <select className="w-full p-2 border border-yellow-300 rounded-lg bg-yellow-50 focus:outline-none focus:ring-1 focus:ring-yellow-400" value={qType} onChange={(e) => setQType(e.target.value as QuestionType)}>
                        <option value="multiple-choice">Trắc nghiệm</option>
                        <option value="true-false">Đúng / Sai</option>
                        <option value="essay">Tự luận (Chấm AI)</option>
                        <option value="short-answer">Trả lời ngắn</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Nội dung câu hỏi</label>
                      <textarea rows={3} className="w-full p-2 border border-yellow-300 rounded-lg bg-yellow-50 focus:outline-none focus:ring-1 focus:ring-yellow-400" value={qText} onChange={(e) => setQText(e.target.value)} />
                    </div>

                    {/* Question Image Upload */}
                    <div>
                      <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Ảnh câu hỏi (Tùy chọn)</label>
                      <div className="flex items-center gap-2">
                        <label className="cursor-pointer bg-gray-100 hover:bg-gray-200 text-gray-600 px-3 py-2 rounded text-xs font-bold border border-gray-300 flex items-center gap-1">
                          📷 Chọn ảnh
                          <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, setQImage)} />
                        </label>
                        {qImage && <span className="text-xs text-green-600 font-bold">Đã chọn</span>}
                      </div>
                      {qImage && (
                        <div className="mt-2 relative inline-block group">
                           <img src={qImage} alt="Preview" className="h-20 rounded border border-gray-200 object-cover" />
                           <button onClick={() => setQImage('')} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs shadow-sm">×</button>
                        </div>
                      )}
                    </div>
                    
                    {/* Add options based on type (Simplified logic for layout demo) */}
                    {qType === 'multiple-choice' && (
                       <div>
                         <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Đáp án</label>
                         <div className="space-y-2">
                            {mcOptions.map((opt, i) => (
                               <div key={i} className="flex gap-2">
                                  <input type="radio" name="correct" checked={mcCorrectIdx === i} onChange={() => setMcCorrectIdx(i)} />
                                  <input className="w-full p-1 border border-yellow-300 rounded text-sm bg-yellow-50" placeholder={`Lựa chọn ${i+1}`} value={opt} onChange={(e) => {
                                      const newOpts = [...mcOptions];
                                      newOpts[i] = e.target.value;
                                      setMcOptions(newOpts);
                                  }} />
                               </div>
                            ))}
                         </div>
                       </div>
                    )}

                    {qType === 'essay' && (
                       <div>
                        <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Gợi ý trả lời (Cho AI)</label>
                        <textarea rows={3} className="w-full p-2 border border-yellow-300 rounded-lg text-sm bg-yellow-50 focus:outline-none focus:ring-1 focus:ring-yellow-400" value={qModelAnswer} onChange={(e) => setQModelAnswer(e.target.value)} />
                        <p className="text-[10px] text-gray-400 mt-1">Để trống nếu muốn AI tự chấm dựa trên kiến thức chung.</p>
                      </div>
                    )}

                    {/* Explanation / Solution Section */}
                    <div className="border-t pt-4">
                       <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Giải thích / Lời giải chi tiết</label>
                       <textarea rows={2} className="w-full p-2 border border-yellow-300 rounded-lg text-sm bg-yellow-50 focus:outline-none focus:ring-1 focus:ring-yellow-400" value={qExplanation} onChange={(e) => setQExplanation(e.target.value)} placeholder="Giải thích tại sao đúng..." />
                       
                       <div className="mt-3">
                         <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Ảnh lời giải (Tùy chọn)</label>
                         <div className="flex items-center gap-2">
                            <label className="cursor-pointer bg-gray-100 hover:bg-gray-200 text-gray-600 px-3 py-2 rounded text-xs font-bold border border-gray-300 flex items-center gap-1">
                              🖼️ Chọn ảnh giải
                              <input type="file" accept="image/*" className="hidden" onChange={(e) => handleImageUpload(e, setQSolutionImg)} />
                            </label>
                            {qSolutionImg && <span className="text-xs text-green-600 font-bold">Đã chọn</span>}
                         </div>
                         {qSolutionImg && (
                            <div className="mt-2 relative inline-block group">
                               <img src={qSolutionImg} alt="Solution Preview" className="h-20 rounded border border-gray-200 object-cover" />
                               <button onClick={() => setQSolutionImg('')} className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs shadow-sm">×</button>
                            </div>
                         )}
                       </div>

                       <div className="mt-3">
                          <label className="block text-xs font-bold text-gray-500 uppercase mb-1">Link Video Youtube (Tùy chọn)</label>
                          <input className="w-full p-2 border border-yellow-300 rounded-lg text-sm bg-yellow-50 focus:ring-1 focus:ring-yellow-400 outline-none" value={qYoutube} onChange={(e) => setQYoutube(e.target.value)} placeholder="https://youtube.com/..." />
                       </div>
                    </div>
                    
                    <button onClick={handleAddQuestion} className="w-full bg-primary text-white py-3 rounded-lg font-bold shadow-md hover:bg-primaryDark transition-all mt-2">Thêm vào đề thi</button>
                  </div>
                </div>
              </div>
            </div>
          )
        ) : (
          // --- GAME MANAGER ---
          gameView === 'list' ? (
             <div className="space-y-6 animate-fadeIn">
               <div className="flex justify-between items-center">
                 <h2 className="text-2xl font-bold text-gray-800">Kho Game</h2>
                 <button onClick={handleCreateGame} className="bg-purple-600 text-white px-4 py-2 rounded-lg font-bold shadow-lg hover:bg-purple-700 transition-all">Tạo Game mới</button>
               </div>
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 {games.map(game => (
                   <div key={game.id} className="bg-white p-6 rounded-xl border shadow-sm hover:shadow-md transition-all">
                      <div className="flex justify-between mb-4">
                        <div className="text-4xl w-12 h-12 flex items-center justify-center bg-purple-50 rounded-lg">{game.thumbnail || '🎮'}</div>
                        <div className="flex items-start gap-2">
                          <button onClick={() => handleToggleGame(game.id)} className={`px-2 py-1 text-xs font-bold rounded ${game.isOpen ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                             {game.isOpen ? 'Đang mở' : 'Đã đóng'}
                          </button>
                        </div>
                      </div>
                      <h3 className="font-bold text-lg mb-1">{game.title}</h3>
                      <p className="text-gray-500 text-sm mb-4 line-clamp-2">{game.description}</p>
                      <div className="flex gap-2 border-t pt-4">
                        <button onClick={() => handleEditGame(game)} className="flex-1 bg-purple-50 text-purple-600 py-2 rounded font-bold text-sm">Code / Sửa</button>
                        <button onClick={() => handleDeleteGame(game.id)} className="px-3 bg-red-50 text-red-600 rounded font-bold text-sm">Xóa</button>
                      </div>
                   </div>
                 ))}
               </div>
             </div>
          ) : (
             /* EDIT GAME */
             editingGame && (
               <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 animate-fadeIn">
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-bold text-gray-800">Thiết lập Game</h2>
                    <button onClick={() => setGameView('list')} className="text-gray-500 hover:text-gray-800 font-bold text-sm">Hủy bỏ</button>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-6 mb-6">
                     <div>
                       <label className="block text-sm font-bold text-gray-700 mb-1">Tên trò chơi</label>
                       <input className="w-full p-2 border rounded-lg" value={editingGame.title} onChange={e => setEditingGame({...editingGame, title: e.target.value})} />
                     </div>
                     <div>
                       <label className="block text-sm font-bold text-gray-700 mb-1">Biểu tượng (Emoji)</label>
                       <input className="w-full p-2 border rounded-lg" value={editingGame.thumbnail} onChange={e => setEditingGame({...editingGame, thumbnail: e.target.value})} />
                     </div>
                     <div className="col-span-2">
                       <label className="block text-sm font-bold text-gray-700 mb-1">Mô tả</label>
                       <input className="w-full p-2 border rounded-lg" value={editingGame.description} onChange={e => setEditingGame({...editingGame, description: e.target.value})} />
                     </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 h-[500px]">
                     <div className="flex flex-col">
                        <label className="block text-xs font-bold bg-gray-100 p-2 border border-b-0 rounded-t text-gray-600">HTML Content</label>
                        <textarea className="flex-1 p-2 border font-mono text-xs resize-none bg-gray-50" value={editingGame.htmlContent} onChange={e => setEditingGame({...editingGame, htmlContent: e.target.value})} />
                     </div>
                     <div className="flex flex-col">
                        <label className="block text-xs font-bold bg-gray-100 p-2 border border-b-0 rounded-t text-gray-600">CSS Content</label>
                        <textarea className="flex-1 p-2 border font-mono text-xs resize-none bg-gray-50" value={editingGame.cssContent} onChange={e => setEditingGame({...editingGame, cssContent: e.target.value})} />
                     </div>
                     <div className="flex flex-col">
                        <label className="block text-xs font-bold bg-gray-100 p-2 border border-b-0 rounded-t text-gray-600">JS Content</label>
                        <textarea className="flex-1 p-2 border font-mono text-xs resize-none bg-gray-50" value={editingGame.jsContent} onChange={e => setEditingGame({...editingGame, jsContent: e.target.value})} />
                     </div>
                  </div>

                  <div className="mt-6 flex justify-end gap-3">
                     <button onClick={() => setGameView('list')} className="px-6 py-3 text-gray-600 font-bold">Hủy</button>
                     <button onClick={saveGame} className="bg-green-600 text-white px-6 py-3 rounded-lg font-bold hover:bg-green-700 shadow-lg">Lưu trò chơi</button>
                  </div>
               </div>
             )
          )
        )}
      </main>
    </div>
  );
};

export default AdminDashboard;
