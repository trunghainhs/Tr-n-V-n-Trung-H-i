
import React, { useState } from 'react';
import { Exam, QuizQuestion } from '../types';
import MathText from './MathText';
import Illustration from './Illustration';
import { gradeEssay } from '../services/geminiService';

interface ExamRunnerProps {
  exam: Exam;
  onExit: () => void;
  onComplete: (score: number) => void;
}

const ExamRunner: React.FC<ExamRunnerProps> = ({ exam, onExit, onComplete }) => {
  const [answers, setAnswers] = useState<Record<number, any>>({});
  const [attachments, setAttachments] = useState<Record<number, string>>({}); // Base64 images
  const [feedback, setFeedback] = useState<Record<number, { isCorrect: boolean, text?: string, score?: number }>>({});
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isGrading, setIsGrading] = useState(false);
  const [score, setScore] = useState(0);

  // Helper to extract YouTube ID
  const getYoutubeEmbedUrl = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : null;
  };

  const handleAnswerChange = (qId: number, value: any) => {
    if (isSubmitted) return;
    setAnswers(prev => ({ ...prev, [qId]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, qId: number) => {
    if (isSubmitted) return;
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setAttachments(prev => ({ ...prev, [qId]: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removeAttachment = (qId: number) => {
    if (isSubmitted) return;
    const newAttachments = { ...attachments };
    delete newAttachments[qId];
    setAttachments(newAttachments);
  };

  const submitExam = async () => {
    if (!window.confirm("Bạn có chắc chắn muốn nộp bài không?")) return;
    
    setIsGrading(true);
    const newFeedback: typeof feedback = {};
    let earnedPoints = 0;
    let totalPoints = 0;

    const gradingPromises = exam.questions.map(async (q) => {
      totalPoints += 10;
      const ans = answers[q.id];
      const attach = attachments[q.id];

      if (q.type === 'essay') {
        if (!ans && !attach) {
          newFeedback[q.id] = { isCorrect: false, score: 0, text: "Không có câu trả lời." };
        } else {
          // AI Grading with multimodal support
          const result = await gradeEssay(q.question, ans || "", q.modelAnswer || "", attach);
          newFeedback[q.id] = {
            isCorrect: result.score >= 5,
            text: result.feedback,
            score: result.score
          };
          earnedPoints += result.score;
        }
      } else {
        // Standard Grading
        let isCorrect = false;
        if (q.type === 'short-answer') {
           isCorrect = String(ans || '').trim().toLowerCase() === String(q.correctAnswer).trim().toLowerCase();
        } else if (q.type === 'multiple-choice' || q.type === 'true-false') {
           isCorrect = ans === q.correctAnswer;
        }
        
        newFeedback[q.id] = { isCorrect, text: q.explanation };
        if (isCorrect) earnedPoints += 10;
      }
    });

    await Promise.all(gradingPromises);

    const finalPercent = totalPoints > 0 ? (earnedPoints / totalPoints) * 100 : 0;
    setScore(finalPercent);
    setFeedback(newFeedback);
    setIsSubmitted(true);
    setIsGrading(false);
    onComplete(finalPercent);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (isSubmitted) {
    return (
      <div className="max-w-4xl mx-auto p-6 animate-slideUp">
        <div className="bg-white rounded-2xl shadow-xl p-8 text-center border border-gray-100 mb-8">
           <div className="mb-4 inline-block p-4 rounded-full bg-blue-50">
              <span className="text-4xl">📊</span>
           </div>
           <h2 className="text-3xl font-bold text-gray-800 mb-2">Kết quả bài thi</h2>
           <p className="text-gray-500 mb-6">{exam.title}</p>
           
           <div className="flex justify-center items-end gap-2 mb-8">
             <span className="text-6xl font-extrabold text-primary">{score.toFixed(0)}</span>
             <span className="text-xl text-gray-400 mb-2">/ 100 điểm</span>
           </div>

           <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8 text-left">
             <div className="p-4 bg-green-50 rounded-xl border border-green-100">
               <h4 className="font-bold text-green-800 mb-1">Điểm mạnh</h4>
               <p className="text-sm text-green-700">Đã hoàn thành bài thi với nỗ lực tốt.</p>
             </div>
             <div className="p-4 bg-amber-50 rounded-xl border border-amber-100">
               <h4 className="font-bold text-amber-800 mb-1">Cần cải thiện</h4>
               <p className="text-sm text-amber-700">Xem lại chi tiết các câu sai bên dưới.</p>
             </div>
           </div>

           <div className="flex justify-center gap-4">
             <button onClick={onExit} className="bg-gray-100 text-gray-700 px-6 py-2 rounded-lg font-bold hover:bg-gray-200">Quay lại danh sách</button>
             <button onClick={() => window.location.reload()} className="bg-primary text-white px-6 py-2 rounded-lg font-bold hover:bg-primaryDark">Làm lại bài</button>
           </div>
        </div>

        <h3 className="text-xl font-bold text-gray-800 mb-4 px-2">Chi tiết bài làm</h3>
        <div className="space-y-6">
          {exam.questions.map((q, idx) => {
             const fb = feedback[q.id];
             return (
               <div key={q.id} className={`bg-white p-6 rounded-xl border-l-4 shadow-sm ${fb?.isCorrect ? 'border-green-500' : 'border-red-500'}`}>
                 <div className="flex justify-between items-start mb-2">
                    <span className="font-bold text-gray-500 text-sm">Câu {idx + 1}</span>
                    <span className={`px-2 py-1 rounded text-xs font-bold ${fb?.isCorrect ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                      {q.type === 'essay' ? `${fb?.score}/10 điểm` : (fb?.isCorrect ? 'Đúng' : 'Sai')}
                    </span>
                 </div>
                 <h4 className="text-lg font-medium mb-3"><MathText text={q.question} /></h4>
                 {q.image && <Illustration type={q.image} />}
                 
                 <div className="bg-gray-50 p-3 rounded mb-3 border border-gray-100">
                    <p className="text-sm text-gray-500 mb-1">Bài làm của bạn:</p>
                    {q.type === 'essay' && attachments[q.id] && (
                      <img src={attachments[q.id]} className="h-32 object-cover rounded mb-2 border border-gray-200" alt="Student work" />
                    )}
                    <div className="font-medium text-gray-800">
                      {q.type === 'multiple-choice' ? q.options?.[answers[q.id]] : 
                       q.type === 'true-false' ? (answers[q.id] ? 'Đúng' : 'Sai') : 
                       answers[q.id]}
                    </div>
                 </div>

                 {/* Explanation / Correction */}
                 <div className="mt-4 pt-4 border-t border-gray-100">
                    <div className="flex gap-2">
                       <span className="text-primary font-bold">Giải thích:</span>
                       <div className="text-gray-700"><MathText text={fb?.text || ''} /></div>
                    </div>
                    
                    {/* Media in Solution */}
                    <div className="mt-3 flex flex-col md:flex-row gap-4">
                      {q.youtubeLink && (
                        <div className="flex-1">
                          <p className="text-xs font-bold text-red-600 mb-1 flex items-center gap-1">
                            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
                            Video hướng dẫn
                          </p>
                          <div className="relative pt-[56.25%] w-full rounded bg-black">
                             <iframe 
                               className="absolute top-0 left-0 w-full h-full rounded"
                               src={getYoutubeEmbedUrl(q.youtubeLink) || q.youtubeLink}
                               title="Solution Video" 
                               frameBorder="0" allowFullScreen
                             ></iframe>
                          </div>
                        </div>
                      )}
                      {q.solutionImage && (
                        <div className="flex-1">
                           <p className="text-xs font-bold text-blue-600 mb-1">Ảnh minh họa</p>
                           <img src={q.solutionImage} className="w-full rounded border" alt="Solution" />
                        </div>
                      )}
                    </div>
                 </div>
               </div>
             );
          })}
        </div>
      </div>
    );
  }

  // Active Exam View
  return (
    <div className="max-w-4xl mx-auto p-4 md:p-8 pb-32">
       <div className="mb-6 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">{exam.title}</h1>
            <p className="text-gray-500 text-sm">Thời gian: {exam.durationMinutes} phút</p>
          </div>
          <button onClick={onExit} className="text-gray-400 hover:text-red-500 text-sm underline">Thoát bài thi</button>
       </div>

       <div className="space-y-6">
          {exam.questions.map((q, idx) => (
             <div key={q.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
               <div className="flex gap-4 mb-4">
                 <span className="w-8 h-8 rounded-full bg-blue-50 text-blue-600 font-bold flex items-center justify-center text-sm border border-blue-100 flex-shrink-0">
                    {idx + 1}
                 </span>
                 <div className="flex-1">
                   <h3 className="text-lg text-gray-800 leading-relaxed font-medium"><MathText text={q.question} /></h3>
                   {q.image && <Illustration type={q.image} />}
                 </div>
               </div>
               
               <div className="pl-0 md:pl-12">
                  {/* Option rendering based on type */}
                  {q.type === 'multiple-choice' && (
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {q.options?.map((opt, i) => (
                           <button 
                             key={i}
                             onClick={() => handleAnswerChange(q.id, i)}
                             className={`p-3 rounded-lg border text-left flex items-center gap-3 transition-all ${
                                answers[q.id] === i ? 'border-primary bg-teal-50 text-primaryDark ring-1 ring-primary' : 'border-gray-200 hover:bg-gray-50'
                             }`}
                           >
                              <div className={`w-6 h-6 rounded-full border flex items-center justify-center text-xs font-bold ${answers[q.id] === i ? 'bg-primary text-white border-primary' : 'bg-white text-gray-500'}`}>
                                 {String.fromCharCode(65+i)}
                              </div>
                              <MathText text={opt} />
                           </button>
                        ))}
                     </div>
                  )}

                  {q.type === 'true-false' && (
                     <div className="flex gap-4">
                        <button onClick={() => handleAnswerChange(q.id, true)} className={`flex-1 p-3 rounded-lg border text-center font-bold ${answers[q.id] === true ? 'bg-teal-50 border-primary text-primaryDark ring-1 ring-primary' : 'border-gray-200 hover:bg-gray-50'}`}>Đúng</button>
                        <button onClick={() => handleAnswerChange(q.id, false)} className={`flex-1 p-3 rounded-lg border text-center font-bold ${answers[q.id] === false ? 'bg-teal-50 border-primary text-primaryDark ring-1 ring-primary' : 'border-gray-200 hover:bg-gray-50'}`}>Sai</button>
                     </div>
                  )}

                  {q.type === 'short-answer' && (
                     <input 
                       type="text" 
                       placeholder="Nhập đáp án..."
                       className="w-full p-3 rounded-lg border border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
                       value={answers[q.id] || ''}
                       onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                     />
                  )}

                  {q.type === 'essay' && (
                     <div className="space-y-3">
                        <div className="flex items-center gap-2 mb-2">
                           <span className="text-[10px] bg-purple-100 text-purple-700 px-2 py-0.5 rounded-full font-bold border border-purple-200 flex items-center gap-1">
                               <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
                               AI Chấm điểm
                           </span>
                        </div>
                        <textarea 
                           rows={5}
                           placeholder="Nhập câu trả lời tự luận (AI sẽ chấm điểm)..."
                           className="w-full p-3 rounded-lg border border-yellow-300 bg-yellow-50 text-gray-900 focus:ring-2 focus:ring-yellow-200 outline-none resize-none font-medium placeholder-gray-500"
                           value={answers[q.id] || ''}
                           onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                        />
                        <div className="flex items-center gap-3">
                           <label className="cursor-pointer flex items-center gap-2 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded text-sm border border-gray-300 transition-colors">
                              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                              {attachments[q.id] ? 'Thay đổi ảnh' : 'Đính kèm ảnh bài làm'}
                              <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileChange(e, q.id)} />
                           </label>
                           {attachments[q.id] && (
                              <div className="flex items-center gap-2">
                                <span className="text-xs text-green-600 font-medium">Đã tải lên 1 ảnh</span>
                                <button onClick={() => removeAttachment(q.id)} className="text-xs text-red-500 hover:underline">Xóa</button>
                              </div>
                           )}
                        </div>
                        {attachments[q.id] && (
                           <img src={attachments[q.id]} className="h-24 rounded border border-gray-200" alt="Preview" />
                        )}
                     </div>
                  )}
               </div>
             </div>
          ))}

          <div className="flex justify-end pt-4">
             <button 
               onClick={submitExam}
               disabled={isGrading}
               className="bg-primary text-white px-8 py-3 rounded-lg font-bold hover:bg-primaryDark shadow-lg transform active:scale-95 transition-all flex items-center gap-2 disabled:opacity-70"
             >
                {isGrading ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                    Đang chấm bài bằng AI...
                  </>
                ) : 'Nộp bài thi'}
             </button>
          </div>
       </div>
    </div>
  );
};

export default ExamRunner;
