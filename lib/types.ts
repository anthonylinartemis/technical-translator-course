export interface Module {
  id: number;
  title: string;
  subtitle: string;
  estimatedTime: string;
  sections: Section[];
  quiz: QuizQuestion[];
}

export interface Section {
  id: string;
  title: string;
  content: string;
  personalExample?: CodeExample;
  artemisExample?: CodeExample;
  analogy?: Analogy;
  deepDive?: string;
  reflection?: string;
}

export interface CodeExample {
  repoName: string;
  filePath: string;
  language: string;
  codeSnippet: string;
  annotations?: Record<string, string>;
  explanation: string;
}

export interface Analogy {
  financeConcept: string;
  techConcept: string;
  explanation: string;
}

// Discriminated union for quiz questions
export interface MultipleChoiceQuestion {
  type: "multiple-choice";
  id: number;
  question: string;
  codeSnippet?: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  explanationsPerOption?: string[];
  difficulty: "easy" | "medium" | "hard";
  source?: "personal" | "artemis" | "conceptual";
}

export interface FreeResponseQuestion {
  type: "free-response";
  id: number;
  question: string;
  modelAnswer: string;
  hints?: string[];
  difficulty: "easy" | "medium" | "hard";
  source?: "personal" | "artemis" | "conceptual";
}

export type QuizQuestion = MultipleChoiceQuestion | FreeResponseQuestion;

// Quiz answer tracking
export interface QuizAnswer {
  questionId: number;
  type: "multiple-choice" | "free-response";
  selectedOption?: number;
  freeResponseText?: string;
  selfGraded?: boolean;
  correct: boolean;
}

export interface ModuleProgress {
  sectionsCompleted: string[];
  quizScore: number | null;
  quizCompleted: boolean;
  quizAnswers?: QuizAnswer[];
  lastAccessedSection?: number;
  lastAccessedAt?: string;
  previousQuizScores?: number[];
}

export interface CourseProgress {
  [moduleId: number]: ModuleProgress;
}

// Course-wide state for resume tracking
export interface CourseState {
  lastModuleId?: number;
  lastSectionIndex?: number;
  lastAccessedAt?: string;
}
