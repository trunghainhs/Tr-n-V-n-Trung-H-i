

export interface Exercise {
  question: string; // Can contain LaTeX
  answer: string;   // Can contain LaTeX
}

export type QuestionType = 'multiple-choice' | 'true-false' | 'short-answer' | 'essay';

export interface QuizQuestion {
  id: number;
  type: QuestionType;
  question: string;
  image?: string; // Key for Illustration component (Question image)
  options?: string[]; // Only for 'multiple-choice'
  correctAnswer?: string | number | boolean; // index for MC, boolean for T/F, string for short answer
  explanation?: string; // Explanation for auto-graded questions
  modelAnswer?: string; // For Essay context for AI grading
  
  // New fields for rich media support
  solutionImage?: string; // URL or Base64 image for the solution
  youtubeLink?: string; // YouTube video ID or URL for explanation
}

export interface Lesson {
  id: string;
  title: string;
  image?: string; // Key for Illustration component (Theory Header)
  theory: string[]; // Can contain LaTeX
  examples: string[]; // New field for illustrative examples
  exercises: Exercise[]; // Manual exercises
  quiz: QuizQuestion[]; // Mixed type questions
}

export interface Chapter {
  id: string;
  title: string;
  lessons: Lesson[];
}

// New Interface for Independent Exams
export interface Exam {
  id: string;
  title: string;
  description: string;
  durationMinutes: number;
  questions: QuizQuestion[];
}

// New Interface for Games
export interface Game {
  id: string;
  title: string;
  description: string;
  thumbnail?: string; // Emoji or URL
  htmlContent: string;
  cssContent: string;
  jsContent: string;
  isOpen: boolean;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'model';
  text: string;
  isError?: boolean;
}

export interface UserProgress {
  [itemId: string]: {
    score: number; // Percentage 0-100 (or raw score for games)
    completed: boolean; // true if score >= 80
  };
}

// Gamification Types
export interface LeaderboardEntry {
  id: string;
  name: string;
  avatar: string; // Emoji or URL
  xp: number;
  level: number;
  isCurrentUser?: boolean;
  title?: string; // Rank title
}

export interface Milestone {
  level: number;
  xp: number;
  title: string;
  stage: string;
}