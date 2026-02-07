import { CourseProgress, ModuleProgress } from "./types";

const STORAGE_KEY = "tt-course-progress";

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
