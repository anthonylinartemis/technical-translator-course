import { CourseProgress, CourseState, ModuleProgress, QuizAnswer } from "./types";

const STORAGE_KEY = "tt-course-progress";
const COURSE_STATE_KEY = "tt-course-state";

const defaultModuleProgress: ModuleProgress = {
  sectionsCompleted: [],
  quizScore: null,
  quizCompleted: false,
};

export function getProgress(): CourseProgress {
  if (typeof window === "undefined") return {};
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

export function getModuleProgress(moduleId: number): ModuleProgress {
  const progress = getProgress();
  return progress[moduleId] ?? { ...defaultModuleProgress };
}

export function markSectionComplete(moduleId: number, sectionId: string) {
  const progress = getProgress();
  const mod = progress[moduleId] ?? { ...defaultModuleProgress };
  if (!mod.sectionsCompleted.includes(sectionId)) {
    mod.sectionsCompleted = [...mod.sectionsCompleted, sectionId];
  }
  progress[moduleId] = mod;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function saveQuizScore(moduleId: number, score: number) {
  const progress = getProgress();
  const mod = progress[moduleId] ?? { ...defaultModuleProgress };
  mod.quizScore = score;
  mod.quizCompleted = true;
  progress[moduleId] = mod;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

// --- New functions for Coursera-style UX ---

export function setLastAccessed(moduleId: number, sectionIndex: number) {
  const state: CourseState = {
    lastModuleId: moduleId,
    lastSectionIndex: sectionIndex,
    lastAccessedAt: new Date().toISOString(),
  };
  localStorage.setItem(COURSE_STATE_KEY, JSON.stringify(state));

  // Also store on the module progress
  const progress = getProgress();
  const mod = progress[moduleId] ?? { ...defaultModuleProgress };
  mod.lastAccessedSection = sectionIndex;
  mod.lastAccessedAt = new Date().toISOString();
  progress[moduleId] = mod;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function getLastAccessed(): CourseState | null {
  if (typeof window === "undefined") return null;
  try {
    const stored = localStorage.getItem(COURSE_STATE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch {
    return null;
  }
}

export function saveQuizAnswers(moduleId: number, answers: QuizAnswer[]) {
  const progress = getProgress();
  const mod = progress[moduleId] ?? { ...defaultModuleProgress };
  mod.quizAnswers = answers;
  progress[moduleId] = mod;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function getQuizAnswers(moduleId: number): QuizAnswer[] | null {
  const mod = getModuleProgress(moduleId);
  return mod.quizAnswers ?? null;
}

export function saveQuizScoreWithHistory(moduleId: number, score: number) {
  const progress = getProgress();
  const mod = progress[moduleId] ?? { ...defaultModuleProgress };

  // Save previous score if retaking
  if (mod.quizCompleted && mod.quizScore !== null) {
    mod.previousQuizScores = [...(mod.previousQuizScores ?? []), mod.quizScore];
  }

  mod.quizScore = score;
  mod.quizCompleted = true;
  progress[moduleId] = mod;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function resetQuiz(moduleId: number) {
  const progress = getProgress();
  const mod = progress[moduleId] ?? { ...defaultModuleProgress };
  // Keep previousQuizScores and sectionsCompleted, reset quiz state
  if (mod.quizCompleted && mod.quizScore !== null) {
    mod.previousQuizScores = [...(mod.previousQuizScores ?? []), mod.quizScore];
  }
  mod.quizScore = null;
  mod.quizCompleted = false;
  mod.quizAnswers = undefined;
  progress[moduleId] = mod;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
}

export function isCourseComplete(totalModules: number): boolean {
  const progress = getProgress();
  for (let i = 1; i <= totalModules; i++) {
    if (!progress[i]?.quizCompleted) return false;
  }
  return true;
}

export function getOverallProgress(totalModules: number): {
  completedModules: number;
  totalSections: number;
  completedSections: number;
  averageQuizScore: number | null;
} {
  const progress = getProgress();
  let completedModules = 0;
  let totalCompleted = 0;
  let quizTotal = 0;
  let quizCount = 0;

  for (let i = 1; i <= totalModules; i++) {
    const mod = progress[i];
    if (mod) {
      totalCompleted += mod.sectionsCompleted.length;
      if (mod.quizCompleted) {
        completedModules++;
        quizTotal += mod.quizScore ?? 0;
        quizCount++;
      }
    }
  }

  return {
    completedModules,
    totalSections: 0, // caller fills in from module data
    completedSections: totalCompleted,
    averageQuizScore: quizCount > 0 ? quizTotal / quizCount : null,
  };
}
