
import React, { useState } from 'react';
import { LeaderboardEntry } from '../types';
import { XP_MILESTONES } from '../data';

interface LeaderboardProps {
  users: LeaderboardEntry[];
}

const Leaderboard: React.FC<LeaderboardProps> = ({ users }) => {
  // Sort users by XP descending
  const sortedUsers = [...users].sort((a, b) => b.xp - a.xp);
  const [showMilestones, setShowMilestones] = useState(false);

  // Get current user stats
  const currentUser = users.find(u => u.isCurrentUser);
  const userXP = currentUser?.xp || 0;

  // Filter unlocked milestones
  const unlockedMilestones = XP_MILESTONES.filter(m => userXP >= m.xp).sort((a, b) => b.xp - a.xp);

  // Group milestones by stage
  const milestonesByStage = XP_MILESTONES.reduce((acc, ms) => {
    if (!acc[ms.stage]) acc[ms.stage] = [];
    acc[ms.stage].push(ms);
    return acc;
  }, {} as Record<string, typeof XP_MILESTONES>);

  // Helper for badge colors based on stage
  const getStageColor = (stage: string) => {
    if (stage.includes('Giai đoạn I')) return 'bg-teal-100 text-teal-800 border-teal-200';
    if (stage.includes('Giai đoạn II')) return 'bg-blue-100 text-blue-800 border-blue-200';
    if (stage.includes('Giai đoạn III')) return 'bg-purple-100 text-purple-800 border-purple-200';
    if (stage.includes('Giai đoạn IV')) return 'bg-amber-100 text-amber-800 border-amber-200';
    return 'bg-red-100 text-red-800 border-red-200'; // Stage V
  };

  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 animate-fadeIn pb-32">
      <div className="bg-gradient-to-r from-yellow-500 to-amber-500 rounded-2xl p-8 mb-8 text-white shadow-xl relative overflow-hidden">
        <div className="relative z-10 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold mb-2 drop-shadow-sm">🏆 Bảng Xếp Hạng</h2>
          <p className="text-yellow-100 font-medium">Vinh danh những nhà khoa học tài năng</p>
        </div>
        {/* Decor */}
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-white opacity-10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-white opacity-10 rounded-full blur-3xl"></div>
      </div>

      {/* NEW SECTION: My Achievements Collection */}
      {currentUser && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
           <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                <span className="text-2xl">🎖️</span> Bộ sưu tập danh hiệu của tôi
              </h3>
              <span className="text-xs font-bold bg-gray-100 text-gray-500 px-2 py-1 rounded-full">
                Đã đạt: {unlockedMilestones.length} / {XP_MILESTONES.length}
              </span>
           </div>
           
           {unlockedMilestones.length > 0 ? (
             <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 max-h-60 overflow-y-auto custom-scrollbar pr-2">
               {unlockedMilestones.map((ms) => (
                 <div key={ms.level} className={`p-3 rounded-lg border flex flex-col items-center text-center shadow-sm ${getStageColor(ms.stage)}`}>
                    <div className="text-xs uppercase font-bold opacity-60 mb-1">Lv.{ms.level}</div>
                    <div className="font-bold text-sm leading-tight">{ms.title}</div>
                    <div className="text-[10px] mt-1 font-mono opacity-80">{ms.xp.toLocaleString()} XP</div>
                 </div>
               ))}
             </div>
           ) : (
             <div className="text-center py-8 text-gray-400 italic bg-gray-50 rounded-lg border border-dashed border-gray-200">
               Chưa có danh hiệu nào. Hãy tích lũy XP để mở khóa!
             </div>
           )}
        </div>
      )}

      {/* Leaderboard Table */}
      <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden mb-8">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 border-b border-gray-200">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Hạng</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-gray-500 uppercase tracking-wider">Học sinh</th>
                <th className="px-6 py-4 text-center text-xs font-bold text-gray-500 uppercase tracking-wider">Cấp độ</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-gray-500 uppercase tracking-wider">Kinh nghiệm (XP)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {sortedUsers.map((user, index) => {
                const rank = index + 1;
                let rankBadge;
                if (rank === 1) rankBadge = <span className="text-2xl">🥇</span>;
                else if (rank === 2) rankBadge = <span className="text-2xl">🥈</span>;
                else if (rank === 3) rankBadge = <span className="text-2xl">🥉</span>;
                else rankBadge = <span className="text-gray-500 font-bold w-8 text-center inline-block">{rank}</span>;

                return (
                  <tr 
                    key={user.id} 
                    className={`
                      transition-colors
                      ${user.isCurrentUser ? 'bg-yellow-50 hover:bg-yellow-100' : 'hover:bg-gray-50'}
                    `}
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center justify-center w-8 h-8">
                        {rankBadge}
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className={`flex-shrink-0 h-10 w-10 rounded-full flex items-center justify-center text-xl bg-gray-100 border ${user.isCurrentUser ? 'border-primary' : 'border-gray-200'}`}>
                          {user.avatar}
                        </div>
                        <div className="ml-4">
                          <div className={`text-sm font-bold ${user.isCurrentUser ? 'text-primaryDark' : 'text-gray-900'}`}>
                            {user.name} {user.isCurrentUser && '(Bạn)'}
                          </div>
                          {user.isCurrentUser && <span className="text-[10px] bg-primary text-white px-1.5 py-0.5 rounded ml-1">Tôi</span>}
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-center">
                      <span className="px-3 py-1 inline-flex text-xs leading-5 font-semibold rounded-full bg-blue-100 text-blue-800 border border-blue-200">
                        Level {user.level}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right font-mono font-bold text-gray-700">
                      {user.xp.toLocaleString()} XP
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Milestones Reference */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <button 
          onClick={() => setShowMilestones(!showMilestones)}
          className="w-full flex justify-between items-center p-4 bg-gray-50 hover:bg-gray-100 transition-colors text-left"
        >
          <div className="flex items-center gap-2">
            <span className="text-xl">📜</span>
            <span className="font-bold text-gray-700">Lộ trình thăng tiến & Danh hiệu</span>
          </div>
          <svg className={`w-5 h-5 text-gray-500 transition-transform ${showMilestones ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
        </button>
        
        {showMilestones && (
          <div className="p-6 bg-white animate-slideDown">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Object.entries(milestonesByStage).map(([stage, milestones]) => (
                <div key={stage} className="border border-gray-100 rounded-lg p-4 bg-gray-50/30">
                  <h3 className="font-bold text-primaryDark border-b border-gray-200 pb-2 mb-3 text-sm uppercase tracking-wide">{stage}</h3>
                  <ul className="space-y-2">
                    {milestones.map(ms => {
                      const isUnlocked = userXP >= ms.xp;
                      return (
                        <li key={ms.level} className={`flex justify-between items-center text-xs p-2 rounded ${isUnlocked ? 'bg-white shadow-sm border border-gray-100' : 'opacity-50 grayscale'}`}>
                          <div className="flex items-center gap-2">
                             {isUnlocked ? <span className="text-green-500">✅</span> : <span className="text-gray-300">🔒</span>}
                             <span className={`font-medium ${isUnlocked ? 'text-gray-800' : 'text-gray-500'}`}>Lv.{ms.level} - {ms.title}</span>
                          </div>
                          <span className="font-mono text-gray-400 font-bold">{ms.xp.toLocaleString()} XP</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Leaderboard;
