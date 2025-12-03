
import React, { useState, useEffect } from 'react';
import { Lesson, QuestionType, QuizQuestion } from '../types';
import MathText from './MathText';
import Illustration from './Illustration';
import { gradeEssay } from '../services/geminiService';

interface LessonContentProps {
  lesson: Lesson;
  onComplete: (score: number) => void;
  isCompleted: boolean;
}

const LessonContent: React.FC<LessonContentProps> = ({ lesson, onComplete, isCompleted }) => {
  const [activeTab, setActiveTab] = useState<'theory' | 'exercises' | 'quiz'>('theory');
  const [revealedAnswers, setRevealedAnswers] = useState<Set<number>>(new Set());
  
  // Quiz State
  const [currentSectionIdx, setCurrentSectionIdx] = useState(0); // 0: MC, 1: TF, 2: Short, 3: Essay
  const [quizAnswers, setQuizAnswers] = useState<Record<number, any>>({}); 
  const [quizAttachments, setQuizAttachments] = useState<Record<number, string>>({}); // Stores Base64 images
  const [quizFeedback, setQuizFeedback] = useState<Record<number, { isCorrect: boolean, text?: string, score?: number }>>({});
  const [sectionSubmitted, setSectionSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [quizFinished, setQuizFinished] = useState(false);
  const [totalScore, setTotalScore] = useState(0);

  // Sections definition
  const sections = [
    { type: 'multiple-choice', title: 'Phần 1: Trắc nghiệm khách quan', description: 'Chọn đáp án đúng nhất cho các câu hỏi sau.' },
    { type: 'true-false', title: 'Phần 2: Đúng / Sai', description: 'Xác định tính đúng sai của các mệnh đề.' },
    { type: 'short-answer', title: 'Phần 3: Trả lời ngắn', description: 'Điền từ hoặc số thích hợp vào ô trống.' },
    { type: 'essay', title: 'Phần 4: Tự luận', description: 'Viết câu trả lời chi tiết hoặc chụp ảnh bài làm (AI sẽ chấm điểm).' }
  ];

  // Reset state when lesson changes
  useEffect(() => {
    setActiveTab('theory');
    setRevealedAnswers(new Set());
    resetQuiz();
  }, [lesson.id]);

  const resetQuiz = () => {
    setCurrentSectionIdx(0);
    setQuizAnswers({});
    setQuizAttachments({});
    setQuizFeedback({});
    setSectionSubmitted(false);
    setQuizFinished(false);
    setTotalScore(0);
    setIsSubmitting(false);
  };

  const toggleAnswer = (index: number) => {
    const newRevealed = new Set(revealedAnswers);
    if (newRevealed.has(index)) {
      newRevealed.delete(index);
    } else {
      newRevealed.add(index);
    }
    setRevealedAnswers(newRevealed);
  };

  // Helper to extract YouTube ID
  const getYoutubeEmbedUrl = (url: string) => {
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return (match && match[2].length === 11) ? `https://www.youtube.com/embed/${match[2]}` : null;
  };

  // --- Quiz Logic ---

  const handleAnswerChange = (qId: number, value: any) => {
    if (sectionSubmitted) return;
    setQuizAnswers(prev => ({ ...prev, [qId]: value }));
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, qId: number) => {
    if (sectionSubmitted) return;
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setQuizAttachments(prev => ({ ...prev, [qId]: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const removeAttachment = (qId: number) => {
    if (sectionSubmitted) return;
    const newAttachments = { ...quizAttachments };
    delete newAttachments[qId];
    setQuizAttachments(newAttachments);
  };

  const submitSection = async () => {
    setIsSubmitting(true);
    const currentType = sections[currentSectionIdx].type;
    const currentQuestions = lesson.quiz.filter(q => q.type === currentType);
    const newFeedback = { ...quizFeedback };

    // Process Essay Questions (Async with AI)
    if (currentType === 'essay') {
      const essayPromises = currentQuestions.map(async (q) => {
        const answer = quizAnswers[q.id] || "";
        const attachment = quizAttachments[q.id];

        if (!answer.trim() && !attachment) {
          newFeedback[q.id] = { isCorrect: false, score: 0, text: "Chưa có câu trả lời." };
          return;
        }
        
        // Call AI Service with Image support
        const result = await gradeEssay(q.question, answer, q.modelAnswer || "", attachment);
        
        newFeedback[q.id] = { 
          isCorrect: result.score >= 5, 
          text: result.feedback,
          score: result.score 
        };
      });
      await Promise.all(essayPromises);
    } else {
      // Process Standard Questions (Instant)
      currentQuestions.forEach(q => {
        const answer = quizAnswers[q.id];
        let isCorrect = false;
        
        if (q.type === 'short-answer') {
           isCorrect = String(answer || '').trim().toLowerCase() === String(q.correctAnswer).trim().toLowerCase();
        } else {
           isCorrect = answer === q.correctAnswer;
        }
        
        newFeedback[q.id] = { isCorrect, text: q.explanation };
      });
    }

    setQuizFeedback(newFeedback);
    setSectionSubmitted(true);
    setIsSubmitting(false);
  };

  const goToNextSection = () => {
    if (currentSectionIdx < sections.length - 1) {
      setCurrentSectionIdx(prev => prev + 1);
      setSectionSubmitted(false);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      finishQuiz();
    }
  };

  const finishQuiz = () => {
    let earnedPoints = 0;
    let maxPoints = 0;

    lesson.quiz.forEach(q => {
      maxPoints += 10;
      const feedback = quizFeedback[q.id];
      if (q.type === 'essay') {
        earnedPoints += feedback?.score || 0;
      } else {
        if (feedback?.isCorrect) {
          earnedPoints += 10;
        }
      }
    });

    const finalPercent = maxPoints > 0 ? (earnedPoints / maxPoints) * 100 : 0;
    setTotalScore(finalPercent);
    setQuizFinished(true);

    if (finalPercent >= 80) {
      onComplete(finalPercent);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // --- Render Helpers ---

  const renderSectionContent = () => {
    const currentType = sections[currentSectionIdx].type;
    const questions = lesson.quiz.filter(q => q.type === currentType);

    if (questions.length === 0) {
      return (
        <div className="text-center py-10 text-gray-500">
          <p>Không có câu hỏi nào cho phần này.</p>
          <button onClick={goToNextSection} className="mt-4 text-primary hover:underline">Tiếp tục</button>
        </div>
      );
    }

    return (
      <div className="space-y-8">
        {questions.map((q, idx) => {
          const feedback = quizFeedback[q.id];
          const hasAttachment = !!quizAttachments[q.id];
          
          return (
            <div key={q.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:border-primary/20 transition-all">
              {/* Question Header */}
              <div className="flex gap-4 mb-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center text-sm border border-primary/20">
                  {idx + 1}
                </span>
                <div className="w-full">
                  <h3 className="text-lg font-medium text-gray-800 pt-1 leading-relaxed">
                    <MathText text={q.question} />
                  </h3>
                  {/* Render Question Image if exists */}
                  {q.image && <Illustration type={q.image} />}
                </div>
              </div>

              {/* Options / Input Area */}
              <div className="ml-0 md:ml-12 space-y-4">
                {q.type === 'multiple-choice' && (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {q.options?.map((opt, optIdx) => {
                      const isSelected = quizAnswers[q.id] === optIdx;
                      let stateClass = "border-gray-200 hover:bg-gray-50 hover:border-primary/50"; // default
                      
                      if (sectionSubmitted) {
                        if (optIdx === q.correctAnswer) stateClass = "border-green-500 bg-green-50 text-green-900 ring-1 ring-green-500"; // Correct answer
                        else if (isSelected) stateClass = "border-red-300 bg-red-50 text-red-900"; // Wrong selection
                        else stateClass = "border-gray-100 opacity-50"; // Irrelevant
                      } else if (isSelected) {
                        stateClass = "border-primary bg-teal-50 text-primaryDark ring-1 ring-primary shadow-sm";
                      }

                      return (
                        <button
                          key={optIdx}
                          onClick={() => handleAnswerChange(q.id, optIdx)}
                          disabled={sectionSubmitted}
                          className={`p-4 rounded-lg border text-left transition-all flex items-center gap-3 ${stateClass}`}
                        >
                          <div className={`w-6 h-6 rounded-full border flex items-center justify-center text-xs font-bold flex-shrink-0 transition-colors ${
                            sectionSubmitted && optIdx === q.correctAnswer ? 'bg-green-500 border-green-500 text-white' :
                            isSelected ? 'bg-primary border-primary text-white' : 'bg-white border-gray-300 text-gray-500'
                          }`}>
                            {String.fromCharCode(65 + optIdx)}
                          </div>
                          <span className="text-sm md:text-base"><MathText text={opt} /></span>
                        </button>
                      );
                    })}
                  </div>
                )}

                {q.type === 'true-false' && (
                  <div className="flex gap-4 max-w-md">
                    {[true, false].map((val) => {
                      const isSelected = quizAnswers[q.id] === val;
                      let stateClass = "border-gray-200 hover:bg-gray-50";

                      if (sectionSubmitted) {
                        if (val === q.correctAnswer) stateClass = "border-green-500 bg-green-50 text-green-800 ring-1 ring-green-500";
                        else if (isSelected) stateClass = "border-red-300 bg-red-50 text-red-800";
                        else stateClass = "border-gray-100 opacity-50";
                      } else if (isSelected) {
                        stateClass = "border-primary bg-teal-50 text-primaryDark ring-1 ring-primary";
                      }

                      return (
                        <button
                          key={val.toString()}
                          onClick={() => handleAnswerChange(q.id, val)}
                          disabled={sectionSubmitted}
                          className={`flex-1 p-3 rounded-lg border text-center font-medium transition-all ${stateClass}`}
                        >
                          {val ? 'Đúng' : 'Sai'}
                        </button>
                      );
                    })}
                  </div>
                )}

                {q.type === 'short-answer' && (
                  <div className="max-w-lg">
                    <input
                      type="text"
                      value={quizAnswers[q.id] || ''}
                      onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                      disabled={sectionSubmitted}
                      placeholder="Nhập đáp án..."
                      className={`w-full p-3 rounded-lg border outline-none transition-all font-medium text-gray-900 placeholder-gray-500 shadow-sm ${
                        sectionSubmitted 
                          ? (feedback?.isCorrect ? 'border-green-500 bg-green-50' : 'border-red-300 bg-red-50')
                          : 'bg-white border-gray-300 focus:border-primary focus:ring-2 focus:ring-primary/20'
                      }`}
                    />
                    {sectionSubmitted && !feedback?.isCorrect && (
                      <div className="mt-2 text-sm text-green-700 bg-green-50 p-2 rounded border border-green-200 inline-block">
                        Đáp án đúng: <span className="font-bold">{q.correctAnswer}</span>
                      </div>
                    )}
                  </div>
                )}

                {q.type === 'essay' && (
                  <div className="w-full space-y-3">
                    <textarea
                      rows={5}
                      value={quizAnswers[q.id] || ''}
                      onChange={(e) => handleAnswerChange(q.id, e.target.value)}
                      disabled={sectionSubmitted}
                      placeholder="Nhập câu trả lời tự luận..."
                      className={`w-full p-3 rounded-lg border outline-none resize-none transition-all font-medium shadow-sm ${
                        sectionSubmitted 
                          ? (feedback?.isCorrect ? 'border-green-500 bg-green-50 text-green-900' : 'border-red-300 bg-red-50 text-red-900')
                          : 'bg-yellow-50 border-yellow-300 text-gray-900 placeholder-gray-500 focus:border-yellow-500 focus:ring-2 focus:ring-yellow-200'
                      }`}
                    />
                    
                    {/* Student Image Upload */}
                    {!sectionSubmitted && (
                      <div className="flex items-center gap-3">
                        <label className="cursor-pointer flex items-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium transition-colors border border-gray-300">
                          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                          {hasAttachment ? 'Thay đổi ảnh bài làm' : 'Chụp/Tải ảnh bài làm'}
                          <input type="file" accept="image/*" className="hidden" onChange={(e) => handleFileChange(e, q.id)} />
                        </label>
                        {hasAttachment && (
                           <button onClick={() => removeAttachment(q.id)} className="text-red-500 text-sm hover:underline">Xóa ảnh</button>
                        )}
                      </div>
                    )}
                    
                    {/* Image Preview */}
                    {hasAttachment && (
                      <div className="mt-2 relative inline-block">
                        <img src={quizAttachments[q.id]} alt="Attachment" className="h-32 rounded-lg border border-gray-300 object-cover" />
                        {!sectionSubmitted && (
                          <div className="absolute top-1 right-1 bg-black/50 text-white text-xs px-1 rounded">Đã đính kèm</div>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Feedback & Solution Section */}
                {sectionSubmitted && feedback && (
                  <div className={`mt-6 rounded-xl overflow-hidden border ${feedback.isCorrect ? 'border-green-200' : 'border-red-200'}`}>
                    {/* Result Header */}
                    <div className={`p-3 px-4 flex items-center gap-2 ${feedback.isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      {feedback.isCorrect 
                        ? <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        : <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                      }
                      <span className="font-bold">
                        {q.type === 'essay' ? `AI Chấm điểm: ${feedback.score}/10` : (feedback.isCorrect ? 'Chính xác!' : 'Chưa chính xác')}
                      </span>
                    </div>
                    
                    {/* Explanation Body */}
                    <div className="p-4 bg-gray-50 text-sm md:text-base text-gray-700 space-y-4">
                      {feedback.text && (
                        <div>
                          <strong className="block text-gray-900 mb-1">Giải thích / Nhận xét:</strong>
                          <MathText text={feedback.text || ''} />
                        </div>
                      )}

                      {/* Solution Image */}
                      {q.solutionImage && (
                        <div>
                           <strong className="block text-gray-900 mb-2">Ảnh minh họa giải:</strong>
                           <img src={q.solutionImage} alt="Solution" className="max-w-full h-auto rounded border border-gray-300" />
                        </div>
                      )}

                      {/* YouTube Video Link */}
                      {q.youtubeLink && (
                        <div>
                           <strong className="block text-gray-900 mb-2">Video hướng dẫn:</strong>
                           <div className="relative pt-[56.25%] w-full rounded-lg overflow-hidden border border-gray-300 bg-black">
                             <iframe 
                               className="absolute top-0 left-0 w-full h-full"
                               src={getYoutubeEmbedUrl(q.youtubeLink) || q.youtubeLink}
                               title="YouTube video player" 
                               frameBorder="0" 
                               allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                               allowFullScreen
                             ></iframe>
                           </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {/* Section Footer Actions */}
        <div className="sticky bottom-4 bg-white/95 backdrop-blur-sm p-4 rounded-xl shadow-[0_-5px_20px_rgba(0,0,0,0.1)] border border-gray-200 flex justify-end items-center gap-4 z-20">
          {!sectionSubmitted ? (
            <button
              onClick={submitSection}
              disabled={isSubmitting}
              className="bg-primary text-white px-8 py-3 rounded-lg font-bold hover:bg-primaryDark transition-all shadow-lg hover:shadow-xl disabled:opacity-70 flex items-center gap-2 transform active:scale-95"
            >
              {isSubmitting ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  Đang chấm bài...
                </>
              ) : (
                <>Nộp bài & Xem kết quả</>
              )}
            </button>
          ) : (
            <button
              onClick={goToNextSection}
              className="bg-gray-800 text-white px-8 py-3 rounded-lg font-bold hover:bg-gray-900 transition-all shadow-lg flex items-center gap-2 transform active:scale-95"
            >
              {currentSectionIdx < sections.length - 1 ? 'Phần tiếp theo' : 'Hoàn thành bài học'}
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg>
            </button>
          )}
        </div>
      </div>
    );
  };

  // --- Main Render ---

  const TabButton = ({ id, label, icon }: { id: typeof activeTab, label: string, icon: React.ReactNode }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`
        flex items-center gap-2 px-4 md:px-6 py-3 font-medium text-sm rounded-t-lg transition-colors duration-200 border-b-2 flex-1 md:flex-none justify-center
        ${activeTab === id 
          ? 'border-primary text-primary bg-white shadow-[0_-1px_2px_rgba(0,0,0,0.05)]' 
          : 'border-transparent text-gray-500 hover:text-gray-700 hover:bg-gray-50'
        }
      `}
    >
      {icon}
      <span className="hidden md:inline">{label}</span>
      <span className="md:hidden">{label.split(' ')[0]}</span>
    </button>
  );

  return (
    <div className="max-w-5xl mx-auto p-4 md:p-8 pb-32">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 mb-3 leading-tight">
          <MathText text={lesson.title} />
        </h1>
        <div className="flex flex-wrap items-center gap-3">
          <span className="bg-teal-100 text-teal-800 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">
            Lý thuyết
          </span>
          {isCompleted ? (
            <span className="bg-green-100 text-green-700 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-sm border border-green-200">
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
              Đã hoàn thành
            </span>
          ) : (
            <span className="bg-gray-100 text-gray-600 text-xs font-bold px-3 py-1 rounded-full border border-gray-200">
              Chưa hoàn thành
            </span>
          )}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-6 overflow-x-auto">
        <TabButton 
          id="theory" 
          label="Lý thuyết trọng tâm" 
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>}
        />
        <TabButton 
          id="exercises" 
          label="Bài tập ví dụ" 
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" /></svg>}
        />
        <TabButton 
          id="quiz" 
          label="Làm bài kiểm tra" 
          icon={<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>}
        />
      </div>

      {/* Content Area */}
      <div className="animate-fadeIn">
        
        {/* THEORY TAB */}
        {activeTab === 'theory' && (
          <div className="space-y-8">
            {/* Highlighted Theory Block */}
            <div className="bg-teal-50 border-l-4 border-primary rounded-r-xl shadow-sm p-6 md:p-8">
              <h3 className="text-xl font-bold text-primaryDark mb-6 flex items-center gap-2 border-b border-teal-100 pb-3">
                <span className="bg-primary text-white p-1.5 rounded-lg">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                </span>
                Kiến thức trọng tâm
              </h3>
              
              {/* Lesson Main Image (Theory) */}
              {lesson.image && <Illustration type={lesson.image} className="mb-6" />}

              <ul className="space-y-4 text-gray-700 leading-relaxed text-base md:text-lg">
                {lesson.theory.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-3 group">
                    <span className="mt-2 w-2 h-2 bg-primary rounded-full flex-shrink-0 group-hover:scale-125 transition-transform"></span>
                    <div className="flex-1"><MathText text={point} /></div>
                  </li>
                ))}
              </ul>
            </div>

            {/* Examples Block */}
            {lesson.examples && lesson.examples.length > 0 && (
              <div className="bg-amber-50 border border-amber-100 rounded-xl p-6 md:p-8 shadow-sm">
                <h3 className="text-lg font-bold text-amber-800 mb-5 flex items-center gap-2">
                  <span className="bg-amber-500 text-white p-1.5 rounded-lg">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" /></svg>
                  </span>
                  Ví dụ minh họa
                </h3>
                <div className="grid gap-4">
                  {lesson.examples.map((ex, idx) => (
                    <div key={idx} className="bg-white p-5 rounded-lg border border-amber-200 shadow-sm hover:shadow-md transition-shadow">
                      <div className="flex gap-2">
                        <span className="font-bold text-amber-600 whitespace-nowrap">Ví dụ {idx + 1}:</span>
                        <div className="text-gray-800"><MathText text={ex} /></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* EXERCISES TAB */}
        {activeTab === 'exercises' && (
          <div className="space-y-6">
            {lesson.exercises.map((ex, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden group hover:border-primary/30 transition-colors">
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <span className="bg-blue-100 text-blue-700 text-xs font-bold px-2.5 py-1 rounded uppercase">Bài tập {index + 1}</span>
                  </div>
                  <div className="text-lg text-gray-800 mb-6 leading-relaxed font-medium">
                    <MathText text={ex.question} />
                  </div>
                  
                  <div className="mt-4 pt-4 border-t border-gray-100">
                    <button 
                      onClick={() => toggleAnswer(index)}
                      className="text-sm font-semibold text-primary hover:text-primaryDark focus:outline-none flex items-center gap-2 transition-colors bg-primary/5 px-4 py-2 rounded-lg hover:bg-primary/10 w-fit"
                    >
                      {revealedAnswers.has(index) ? 'Ẩn lời giải' : 'Xem hướng dẫn giải'}
                      <svg className={`w-4 h-4 transition-transform duration-200 ${revealedAnswers.has(index) ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                    </button>
                    
                    {revealedAnswers.has(index) && (
                      <div className="mt-4 p-5 bg-green-50 rounded-lg border border-green-100 text-gray-800 text-base animate-slideDown shadow-inner">
                        <div className="flex gap-2">
                          <svg className="w-5 h-5 text-green-600 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
                          <div>
                            <strong className="block text-green-800 mb-2 font-bold">Đáp án chi tiết:</strong>
                            <MathText text={ex.answer} />
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* QUIZ TAB - INTERACTIVE */}
        {activeTab === 'quiz' && (
          <div>
            {!quizFinished ? (
              <div className="max-w-3xl mx-auto">
                {/* Section Header */}
                <div className="mb-8 bg-gradient-to-r from-teal-50 to-white p-6 rounded-2xl border border-teal-100 shadow-sm">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-bold text-primary bg-white px-2 py-1 rounded border border-primary/20">
                      PHẦN {currentSectionIdx + 1} / {sections.length}
                    </span>
                    <div className="text-xs text-gray-500 font-medium bg-gray-100 px-2 py-1 rounded">
                      Cần đạt: 80%
                    </div>
                  </div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-1">{sections[currentSectionIdx].title}</h2>
                  <p className="text-gray-600 text-sm">{sections[currentSectionIdx].description}</p>
                </div>

                {renderSectionContent()}
              </div>
            ) : (
              /* Quiz Result Screen */
              <div className="max-w-2xl mx-auto bg-white p-8 rounded-2xl shadow-xl border border-gray-100 text-center animate-slideUp mt-10">
                <div className="mb-6 flex justify-center">
                  {totalScore >= 80 ? (
                    <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-green-500 animate-bounce-slow ring-4 ring-green-50">
                      <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                    </div>
                  ) : (
                    <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center text-red-500 ring-4 ring-red-50">
                      <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
                    </div>
                  )}
                </div>
                
                <h2 className="text-3xl font-bold text-gray-800 mb-2">
                  {totalScore >= 80 ? 'Xuất sắc! Bạn đã vượt qua.' : 'Cố gắng lên! Hãy thử lại.'}
                </h2>
                
                <p className="text-gray-600 mb-8">
                  Kết quả: <span className={`text-2xl font-bold ${totalScore >= 80 ? 'text-green-600' : 'text-red-600'}`}>{totalScore.toFixed(0)}%</span>
                  {totalScore >= 80 ? ' Bài học tiếp theo đã được mở khóa.' : ' Bạn cần đạt 80% để mở khóa bài tiếp theo.'}
                </p>

                <div className="flex justify-center gap-4">
                  <button
                    onClick={resetQuiz}
                    className="bg-white border border-gray-300 text-gray-700 px-6 py-3 rounded-xl font-bold hover:bg-gray-50 transition-colors"
                  >
                    Làm lại bài
                  </button>
                  {totalScore >= 80 && (
                    <button
                      className="bg-primary text-white px-6 py-3 rounded-xl font-bold hover:bg-primaryDark transition-colors shadow-lg shadow-primary/30"
                      onClick={() => {/* Logic could be handled by parent */}}
                    >
                      Bài tiếp theo
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

export default LessonContent;
