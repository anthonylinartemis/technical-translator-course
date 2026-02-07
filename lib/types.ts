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

export interface QuizQuestion {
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

export interface ModuleProgress {
  sectionsCompleted: string[];
  quizScore: number | null;
  quizCompleted: boolean;
}

export interface CourseProgress {
  [moduleId: number]: ModuleProgress;
}
