

import React from 'react';
import { Chapter, Lesson, UserProgress, Exam } from '../types';
import { getCurrentRank } from '../data';

interface SidebarProps {
  content: Chapter[];
  exams: Exam[]; 
  currentId: string; // can be lessonId or examId
  onSelectLesson?: (lesson: Lesson) => void;
  onSelectExam?: (exam: Exam) => void;
  mode: 'learn' | 'exam' | 'leaderboard' | 'game'; // Updated mode
  setMode: (mode: 'learn' | 'exam' | 'leaderboard' | 'game') => void;
  isOpen: boolean;
  onCloseMobile: () => void;
  progress: UserProgress;
  // User Gamification Props
  userXp: number;
  userLevel: number;
}

const Sidebar: React.FC<SidebarProps> = ({ 
  content, 
  exams,
  currentId, 
  onSelectLesson, 
  onSelectExam, 
  mode, 
  setMode,
  isOpen, 
  onCloseMobile, 
  progress,
  userXp,
  userLevel
}) => {
  
  // Flatten lessons to calculate unlocked state linearly
  const allLessons: Lesson[] = content.flatMap(c => c.lessons);

  const isLessonUnlocked = (lessonId: string) => {
    const index = allLessons.findIndex(l => l.id === lessonId);
    if (index === 0) return true; // First lesson always unlocked
    const prevLessonId = allLessons[index - 1].id;
    return progress[prevLessonId]?.completed;
  };

  // Calculate progress to next level (Assume 500 XP per level)
  const xpForNextLevel = 500;
  const currentLevelXp = userXp % xpForNextLevel;
  const levelProgress = (currentLevelXp / xpForNextLevel) * 100;
  
  // Get Rank Title
  const currentRank = getCurrentRank(userXp);

  // Helper for dynamic gradient based on level/stage
  const getRankGradient = (level: number) => {
    if (level <= 10) return 'from-emerald-500 to-teal-600 shadow-emerald-200'; // Stage 1
    if (level <= 20) return 'from-blue-500 to-indigo-600 shadow-blue-200';   // Stage 2
    if (level <= 30) return 'from-violet-500 to-fuchsia-600 shadow-violet-200'; // Stage 3
    if (level <= 40) return 'from-amber-400 to-orange-600 shadow-orange-200'; // Stage 4
    return 'from-rose-500 to-red-700 shadow-rose-200';                        // Stage 5
  };

  const getRankIcon = (level: number) => {
    if (level > 40) return '👑';
    if (level > 30) return '⚜️';
    if (level > 20) return '🥇';
    if (level > 10) return '🥈';
    return '🥉';
  };

  const rankGradient = getRankGradient(userLevel);

  const NavItem = ({ id, label, icon, colorClass }: { id: typeof mode, label: string, icon: string, colorClass: string }) => (
    <button
      onClick={() => {
        setMode(id);
        if(id === 'leaderboard' || id === 'game') onCloseMobile();
      }}
      className={`
        w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 font-bold text-sm relative overflow-hidden group
        ${mode === id 
          ? `bg-gray-100 text-gray-900 shadow-sm ring-1 ring-gray-200` 
          : 'text-gray-500 hover:bg-gray-50 hover:text-gray-900'
        }
      `}
    >
      <span className={`text-xl ${mode === id ? colorClass : 'grayscale group-hover:grayscale-0 transition-all'}`}>{icon}</span>
      <span>{label}</span>
      {mode === id && <div className={`absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 rounded-r-full ${colorClass.replace('text-', 'bg-')}`}></div>}
    </button>
  );

  return (
    <aside 
      className={`
        fixed inset-y-0 left-0 z-30 w-80 bg-white border-r border-gray-200 transform transition-transform duration-300 ease-in-out flex flex-col h-full shadow-2xl
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
        md:relative md:translate-x-0
      `}
    >
      {/* Header */}
      <div className="p-6 pb-4 bg-white shrink-0">
        <div className="flex justify-between items-center mb-6">
           <div className="flex items-center gap-2">
             <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-lg">K</div>
             <div>
                <h1 className="text-xl font-extrabold text-gray-900 tracking-tight leading-none">KHTN 7</h1>
                <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Tutor AI</p>
             </div>
           </div>
           <button onClick={onCloseMobile} className="md:hidden text-gray-400 hover:text-gray-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
           </button>
        </div>

        {/* Simplified User Profile */}
        <div className="flex items-center gap-3 p-3 rounded-2xl border border-gray-100 bg-gray-50/50 mb-4">
           <div className="w-12 h-12 rounded-full bg-white border-2 border-primary/20 flex items-center justify-center text-2xl shadow-sm shrink-0">
             🧑‍🎓
           </div>
           <div className="flex-1 min-w-0">
             <div className="flex justify-between items-center mb-1">
               <span className="font-bold text-gray-900 truncate">Học sinh</span>
               <span className="text-[10px] font-bold bg-yellow-400 text-yellow-900 px-1.5 py-0.5 rounded">Lv.{userLevel}</span>
             </div>
             <div className="w-full bg-gray-200 rounded-full h-1.5 overflow-hidden">
                <div className="bg-primary h-1.5 rounded-full" style={{ width: `${levelProgress}%` }}></div>
             </div>
             <div className="text-[10px] text-gray-400 mt-1 flex justify-between">
                <span>{userXp} XP</span>
                <span>{xpForNextLevel - Math.round(currentLevelXp)} XP to up</span>
             </div>
           </div>
        </div>

        {/* Highest Achievement Card Only */}
        <div className={`rounded-xl bg-gradient-to-r ${rankGradient} p-4 text-white shadow-lg relative overflow-hidden group`}>
            <div className="absolute right-0 bottom-0 opacity-20 transform translate-x-2 translate-y-2">
               <span className="text-6xl">{getRankIcon(userLevel)}</span>
            </div>
            <p className="text-[10px] uppercase font-bold text-white/80 mb-1 tracking-wider">Danh hiệu hiện tại</p>
            <div className="flex items-center gap-2">
               <span className="text-2xl drop-shadow-md">{getRankIcon(userLevel)}</span>
               <div>
                  <h3 className="font-bold text-sm leading-tight">{currentRank.title}</h3>
                  <p className="text-[10px] opacity-90">{currentRank.stage}</p>
               </div>
            </div>
        </div>
      </div>

      {/* Main Navigation Menu */}
      <div className="px-4 space-y-1 pb-4 border-b border-gray-100">
        <NavItem id="learn" label="Sách Giáo Khoa" icon="📖" colorClass="text-teal-600" />
        <NavItem id="exam" label="Luyện Thi" icon="📝" colorClass="text-blue-600" />
        <NavItem id="game" label="Game Center" icon="🎮" colorClass="text-purple-600" />
        <NavItem id="leaderboard" label="Bảng Xếp Hạng" icon="🏆" colorClass="text-yellow-600" />
      </div>
      
      {/* Scrollable Content Area (Chapters/Exams) */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4 custom-scrollbar">
        {mode === 'learn' && (
          <>
            <div className="flex items-center justify-between mb-2">
               <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider">Nội dung bài học</h2>
               <span className="text-[10px] bg-gray-100 text-gray-500 px-2 py-1 rounded-full">{allLessons.length} bài</span>
            </div>
            {content.map((chapter) => (
              <div key={chapter.id} className="mb-4">
                <h3 className="text-sm font-bold text-gray-800 mb-2 px-1">{chapter.title}</h3>
                <div className="space-y-1">
                  {chapter.lessons.map((lesson) => {
                    const isUnlocked = isLessonUnlocked(lesson.id);
                    const isCompleted = progress[lesson.id]?.completed;
                    const isActive = currentId === lesson.id;

                    return (
                      <button
                        key={lesson.id}
                        disabled={!isUnlocked}
                        onClick={() => {
                          if (isUnlocked && onSelectLesson) {
                            onSelectLesson(lesson);
                            onCloseMobile();
                          }
                        }}
                        className={`
                          w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 flex items-center justify-between group border
                          ${isActive 
                            ? 'bg-teal-50 border-teal-200 text-teal-800 shadow-sm' 
                            : isUnlocked 
                              ? 'bg-white border-transparent hover:bg-gray-50 hover:border-gray-200 text-gray-600' 
                              : 'bg-transparent border-transparent text-gray-300 cursor-not-allowed'
                          }
                        `}
                      >
                        <span className="truncate mr-2 line-clamp-1 flex-1">{lesson.title.split(':')[0]}</span>
                        <div className="shrink-0">
                          {isCompleted ? (
                            <svg className="w-4 h-4 text-green-500" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                          ) : !isUnlocked ? (
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" /></svg>
                          ) : (
                            <div className={`w-2 h-2 rounded-full ${isActive ? 'bg-teal-500 animate-pulse' : 'bg-gray-200'}`}></div>
                          )}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </>
        )}

        {mode === 'exam' && (
          <div className="space-y-3">
             <h2 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Danh sách đề thi</h2>
             {exams.length === 0 ? (
               <div className="text-center py-8 bg-gray-50 rounded border border-dashed border-gray-200 text-gray-400 text-sm">Chưa có đề thi</div>
             ) : (
               exams.map(exam => {
                 const isActive = currentId === exam.id;
                 const isDone = progress[exam.id]?.completed;
                 return (
                   <button
                     key={exam.id}
                     onClick={() => {
                       if(onSelectExam) {
                         onSelectExam(exam);
                         onCloseMobile();
                       }
                     }}
                     className={`
                       w-full text-left p-4 rounded-xl border transition-all relative overflow-hidden group
                       ${isActive 
                         ? 'bg-blue-50 border-blue-200 shadow-sm' 
                         : 'bg-white border-gray-100 hover:border-blue-200 hover:shadow-md'
                       }
                     `}
                   >
                     <div className="flex justify-between items-center mb-1">
                       <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide bg-gray-100 px-2 py-0.5 rounded">
                         {exam.durationMinutes} phút
                       </span>
                       {isDone && <span className="text-green-600 font-bold text-[10px] bg-green-50 px-2 py-0.5 rounded">Đã làm</span>}
                     </div>
                     <h3 className={`font-bold text-sm ${isActive ? 'text-blue-800' : 'text-gray-800'}`}>{exam.title}</h3>
                   </button>
                 )
               })
             )}
          </div>
        )}

        {(mode === 'game' || mode === 'leaderboard') && (
           <div className="flex flex-col items-center justify-center h-40 text-gray-400 text-sm">
              <span className="text-2xl mb-2">{mode === 'game' ? '🕹️' : '🏆'}</span>
              <p className="text-center px-4">Chọn nội dung ở màn hình chính để trải nghiệm.</p>
           </div>
        )}
      </div>

      {mode === 'learn' && (
        <div className="p-3 bg-gray-50 border-t border-gray-200 text-[10px] text-center text-gray-400 shrink-0">
          Hoàn thành bài học để mở khóa bài tiếp theo
        </div>
      )}
    </aside>
  );
};

export default Sidebar;
