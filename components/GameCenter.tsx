import React, { useState, useEffect, useRef } from 'react';
import { Game } from '../types';

interface GameCenterProps {
  games: Game[];
  onGameScore: (gameId: string, score: number) => void;
}

const GameCenter: React.FC<GameCenterProps> = ({ games, onGameScore }) => {
  const [activeGame, setActiveGame] = useState<Game | null>(null);
  const availableGames = games.filter(g => g.isOpen);

  // Handle messages from the iframe
  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      // Validate origin if needed, but since we use srcDoc or same origin, it's generally safe for this demo
      if (event.data && event.data.type === 'SUBMIT_SCORE' && activeGame) {
        onGameScore(activeGame.id, Number(event.data.score));
      }
    };

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [activeGame, onGameScore]);

  if (activeGame) {
    const fullHtml = `
      <!DOCTYPE html>
      <html>
        <head>
          <style>${activeGame.cssContent}</style>
        </head>
        <body>
          ${activeGame.htmlContent}
          <script>
            // Helper function for the game developer
            window.submitScore = function(score) {
              window.parent.postMessage({ type: 'SUBMIT_SCORE', score: score }, '*');
            };
            
            // Safe Error Handling
            window.onerror = function(msg, url, line) {
              console.error("Game Error: " + msg);
            };

            // Inject Game JS
            try {
              ${activeGame.jsContent}
            } catch(e) {
              console.error("Game Execution Error:", e);
            }
          </script>
        </body>
      </html>
    `;

    return (
      <div className="h-full flex flex-col bg-gray-900 animate-fadeIn">
        <div className="bg-gray-800 text-white p-4 flex justify-between items-center shadow-md">
          <div className="flex items-center gap-3">
             <button onClick={() => setActiveGame(null)} className="text-gray-400 hover:text-white">
               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
             </button>
             <h2 className="font-bold text-lg">{activeGame.title}</h2>
          </div>
          <div className="text-sm text-gray-400">
             Quy đổi: 500 điểm = 20 XP
          </div>
        </div>
        <div className="flex-1 overflow-hidden relative">
          <iframe 
            srcDoc={fullHtml}
            className="w-full h-full border-none bg-white"
            title="Game Frame"
            sandbox="allow-scripts allow-same-origin allow-popups"
          />
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6 md:p-8 animate-fadeIn">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-2 flex items-center gap-3">
          <span>🎮</span> Game Center
        </h1>
        <p className="text-gray-600">
          Vừa học vừa chơi, tích lũy điểm thưởng! (500 điểm game = 20 XP)
        </p>
      </div>

      {availableGames.length === 0 ? (
        <div className="text-center py-20 bg-gray-50 rounded-2xl border border-dashed border-gray-300">
          <p className="text-gray-500 text-lg">Chưa có trò chơi nào được mở. Hãy quay lại sau nhé!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {availableGames.map(game => (
            <div 
              key={game.id} 
              onClick={() => setActiveGame(game)}
              className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden cursor-pointer hover:shadow-xl hover:-translate-y-1 transition-all group"
            >
              <div className="h-40 bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-6xl relative overflow-hidden">
                 <div className="absolute inset-0 bg-white opacity-10 group-hover:opacity-0 transition-opacity"></div>
                 {game.thumbnail || '🕹️'}
              </div>
              <div className="p-6">
                <h3 className="font-bold text-xl text-gray-800 mb-2 group-hover:text-primary transition-colors">{game.title}</h3>
                <p className="text-gray-500 text-sm line-clamp-2">{game.description}</p>
                <div className="mt-4 flex items-center text-xs font-bold text-primary uppercase tracking-wide gap-1">
                   <span>Chơi ngay</span>
                   <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default GameCenter;