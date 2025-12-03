

import React, { useState, useEffect, useMemo } from 'react';
import Sidebar from './components/Sidebar';
import LessonContent from './components/LessonContent';
import ExamRunner from './components/ExamRunner';
import Chatbot from './components/Chatbot';
import Login from './components/Login';
import AdminDashboard from './components/AdminDashboard';
import Leaderboard from './components/Leaderboard';
import GameCenter from './components/GameCenter';
import { TEXTBOOK_CONTENT, PRACTICE_EXAMS, MOCK_LEADERBOARD, MOCK_GAMES } from './data';
import { Lesson, UserProgress, Exam, LeaderboardEntry, Game } from './types';

type UserRole = 'guest' | 'user' | 'admin';

const App: React.FC = () => {
  // Auth State
  const [role, setRole] = useState<UserRole>('guest');
  
  // Content State
  const [mode, setMode] = useState<'learn' | 'exam' | 'leaderboard' | 'game'>('learn');
  const [activeLesson, setActiveLesson] = useState<Lesson>(TEXTBOOK_CONTENT[0].lessons[0]);
  const [activeExam, setActiveExam] = useState<Exam | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  
  // Dynamic Content (Lifted from data.ts to allow Admin updates)
  const [exams, setExams] = useState<Exam[]>(PRACTICE_EXAMS);
  const [games, setGames] = useState<Game[]>(MOCK_GAMES);
  
  // User Progress State
  const [progress, setProgress] = useState<UserProgress>({});

  // Load progress
  useEffect(() => {
    const saved = localStorage.getItem('khtn7_progress');
    let currentProgress: UserProgress = {};
    if (saved) {
      try { currentProgress = JSON.parse(saved); } catch (e) { console.error(e); }
    }
    // Force Unlock logic (Legacy)
    const forcedProgress: UserProgress = { ...currentProgress };
    for (let i = 1; i <= 11; i++) {
        const lessonId = `lesson${i}`;
        if (!forcedProgress[lessonId]?.completed) forcedProgress[lessonId] = { score: 100, completed: true };
    }
    if (!forcedProgress['lesson20']?.completed) forcedProgress['lesson20'] = { score: 100, completed: true };
    
    setProgress(forcedProgress);
    localStorage.setItem('khtn7_progress', JSON.stringify(forcedProgress));
  }, []);

  const handleLessonComplete = (score: number) => {
    // Only update if score is better or first time
    const currentBest = progress[activeLesson.id]?.score || 0;
    if (score > currentBest) {
      const newProgress = { ...progress, [activeLesson.id]: { score, completed: true } };
      setProgress(newProgress);
      localStorage.setItem('khtn7_progress', JSON.stringify(newProgress));
    }
  };

  const handleExamComplete = (score: number) => {
    if (activeExam) {
      // Only update if score is better
      const currentBest = progress[activeExam.id]?.score || 0;
      if (score > currentBest) {
        const newProgress = { ...progress, [activeExam.id]: { score, completed: true } };
        setProgress(newProgress);
        localStorage.setItem('khtn7_progress', JSON.stringify(newProgress));
      }
    }
  };

  const handleGameScore = (gameId: string, score: number) => {
    // Game score is additive in our simplified XP logic, OR we track High Score?
    // Let's track Cumulative XP for games to incentivize playing more.
    // However, `progress` map stores "best score".
    // For games, let's store a special key like `game_{id}_total` to accumulate XP?
    // OR simpler: Just add to a 'game_xp_accumulator' entry.
    // Let's stick to the prompt's conversion: 500 points = 20 XP.
    // We will store the *accumulated* XP from games in a special progress key: 'total_game_xp'.
    
    const xpEarned = Math.floor(score / 500) * 20;
    
    if (xpEarned > 0) {
      const currentGameXP = progress['total_game_xp']?.score || 0;
      const newTotalGameXP = currentGameXP + xpEarned;
      
      const newProgress = { 
        ...progress, 
        ['total_game_xp']: { score: newTotalGameXP, completed: true } 
      };
      
      setProgress(newProgress);
      localStorage.setItem('khtn7_progress', JSON.stringify(newProgress));
      alert(`Bạn đã ghi được ${score} điểm trong game và nhận được ${xpEarned} XP!`);
    } else {
       alert(`Điểm game: ${score}. Bạn cần ít nhất 500 điểm để đổi lấy 20 XP.`);
    }
  };

  // --- Gamification Logic ---
  const { totalXP, level, leaderboardData } = useMemo(() => {
    let xp = 0;
    // Calculate XP from Progress
    Object.keys(progress).forEach(key => {
      const item = progress[key];
      
      if (key === 'total_game_xp') {
        // Direct XP from games
        xp += item.score;
      } else if (key.startsWith('lesson')) {
        // Lessons: XP = 5 * %
        xp += Math.round(item.score * 5);
      } else if (!key.startsWith('game_')) { 
        // Exams (assuming IDs don't start with game_ or lesson): XP = 5 * %
        xp += Math.round(item.score * 5);
      }
    });

    // Level Calculation: 1 Level per 500 XP
    const lvl = Math.floor(xp / 500) + 1;

    // Current User Data for Leaderboard
    const currentUser: LeaderboardEntry = {
      id: 'current-user',
      name: 'Em',
      avatar: '🧑‍🎓',
      xp: xp,
      level: lvl,
      isCurrentUser: true
    };

    return {
      totalXP: xp,
      level: lvl,
      leaderboardData: [currentUser, ...MOCK_LEADERBOARD]
    };
  }, [progress]);


  // --- Auth Flow ---
  if (role === 'guest') {
    return <Login onLogin={(r) => setRole(r)} />;
  }

  // --- Admin View ---
  if (role === 'admin') {
    return (
      <AdminDashboard 
        exams={exams} 
        onUpdateExams={setExams} 
        games={games}
        onUpdateGames={setGames}
        onLogout={() => setRole('guest')} 
      />
    );
  }

  // --- User View ---
  const getHeaderTitle = () => {
    switch(mode) {
      case 'learn': return activeLesson.title;
      case 'exam': return activeExam?.title || 'Luyện Thi';
      case 'leaderboard': return 'Bảng Xếp Hạng';
      case 'game': return 'Game Center';
      default: return 'KHTN 7 Tutor';
    }
  };

  const contextForAI = mode === 'learn' 
    ? `Đang xem bài học: ${activeLesson.title}. Lý thuyết: ${activeLesson.theory.join(' ')}.`
    : mode === 'exam' 
      ? `Đang làm đề thi: ${activeExam?.title || 'Luyện tập'}. Yêu cầu học sinh tự giải bài, chỉ đưa gợi ý.`
      : mode === 'game' ? 'Đang chơi game giải trí.'
      : 'Đang xem bảng xếp hạng.';

  const extraContext = `Lưu ý: Nếu cần viết công thức toán học, hãy bọc trong dấu $ (ví dụ $x^2$) để hiển thị đẹp.`;

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden font-sans">
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-20 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <Sidebar 
        content={TEXTBOOK_CONTENT}
        exams={exams} // Pass dynamic exams
        currentId={mode === 'learn' ? activeLesson.id : (activeExam?.id || '')}
        onSelectLesson={(lesson) => { setMode('learn'); setActiveLesson(lesson); }}
        onSelectExam={(exam) => { setMode('exam'); setActiveExam(exam); }}
        mode={mode}
        setMode={setMode}
        isOpen={sidebarOpen}
        onCloseMobile={() => setSidebarOpen(false)}
        progress={progress}
        userXp={totalXP}
        userLevel={level}
      />

      <main className="flex-1 flex flex-col h-full relative w-full">
        {/* Mobile Header */}
        <div className="md:hidden bg-white p-4 shadow-sm flex items-center gap-3 z-10 border-b justify-between">
          <div className="flex items-center gap-3">
             <button onClick={() => setSidebarOpen(true)} className="text-gray-600 focus:outline-none">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
            </button>
            <span className="font-bold text-gray-800 truncate">
                {getHeaderTitle()}
            </span>
          </div>
          <button 
            onClick={() => setRole('guest')} 
            className="px-3 py-1.5 rounded-lg bg-red-50 text-red-600 border border-red-100 text-xs font-bold hover:bg-red-100 transition-colors"
          >
            Thoát
          </button>
        </div>
        
        {/* Desktop Logout (Absolute top right) */}
        <button 
          onClick={() => setRole('guest')} 
          className="hidden md:flex absolute top-4 right-6 z-20 items-center gap-2 px-4 py-2 bg-white text-red-600 text-xs font-bold rounded-full border border-red-200 shadow-sm hover:shadow hover:bg-red-50 transition-all"
        >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Đăng xuất
        </button>

        <div className="flex-1 overflow-y-auto bg-white md:bg-gray-50 scroll-smooth w-full">
          {mode === 'learn' ? (
            <LessonContent 
              lesson={activeLesson} 
              onComplete={handleLessonComplete}
              isCompleted={progress[activeLesson.id]?.completed}
            />
          ) : mode === 'leaderboard' ? (
            <Leaderboard users={leaderboardData} />
          ) : mode === 'game' ? (
            <GameCenter games={games} onGameScore={handleGameScore} />
          ) : (
             activeExam ? (
               <ExamRunner 
                  exam={activeExam}
                  onExit={() => setMode('learn')}
                  onComplete={handleExamComplete}
               />
             ) : (
               <div className="flex flex-col items-center justify-center h-full text-gray-500">
                  <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                     <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" /></svg>
                  </div>
                  <p className="text-lg">Chọn một đề thi từ danh sách bên trái để bắt đầu.</p>
               </div>
             )
          )}
        </div>

        <Chatbot context={contextForAI + ' ' + extraContext} />
      </main>
    </div>
  );
};

export default App;