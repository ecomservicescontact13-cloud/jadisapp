import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { appStorage } from "./storage";
import {
  GardenTheme,
  LessonProgress,
  LESSONS,
  WORLD_UNLOCK_REQUIREMENTS,
  getLessonById,
  getLessonsInOrder,
  QUIZ_REQUIRES_PERFECT_SCORE,
} from "../data/lessons";

export type {
  GardenTheme,
  LessonCategory,
  QuizQuestion,
  Lesson,
  LessonBlock,
  LessonProgress,
} from "../data/lessons";

export {
  LESSONS,
  WORLD_UNLOCK_REQUIREMENTS,
  QUIZ_REQUIRES_PERFECT_SCORE,
  getLessonById,
  getLessonsByCategory,
  getLessonsInOrder,
} from "../data/lessons";

interface MiftahState {
  keysBalance: number;
  progress: Record<string, LessonProgress>;
  getLessonStatus: (lessonId: string) => "locked" | "available" | "read" | "completed";
  getLessonsInOrder: () => ReturnType<typeof getLessonsInOrder>;
  getCompletedLessonsCount: () => number;
  getUnlockedWorlds: () => GardenTheme[];
  getNextWorldRequirement: () => { theme: GardenTheme; remaining: number } | null;
  startLesson: (lessonId: string) => void;
  completeQuiz: (lessonId: string, score: number, maxScore: number) => number;
  spendKeys: (amount: number) => boolean;
  resetProgress: () => void;
}

export const useMiftahStore = create<MiftahState>()(
  persist(
    (set, get) => ({
      keysBalance: 0,
      progress: {},

      getLessonStatus: (lessonId) => {
        const progress = get().progress[lessonId];
        if (progress?.completedAt) return "completed";
        if (progress?.readAt) return "read";

        const lesson = getLessonById(lessonId);
        if (!lesson) return "locked";

        const ordered = getLessonsInOrder();
        const index = ordered.findIndex((l) => l.id === lessonId);
        if (index <= 0) return "available";

        const previous = ordered[index - 1];
        const previousProgress = get().progress[previous.id];
        
        if (!previousProgress?.completedAt) return "locked";
        
        // 1 leçon par jour max : On vérifie si la leçon précédente a été complétée aujourd'hui
        const today = new Date().toDateString();
        const previousCompletedDate = new Date(previousProgress.completedAt).toDateString();
        
        if (previousCompletedDate === today) {
          return "locked"; // Verrouillé jusqu'à demain car la précédente a été faite aujourd'hui
        }

        return "available";
      },

      getLessonsInOrder: () => getLessonsInOrder(),

      getCompletedLessonsCount: () =>
        Object.values(get().progress).filter((p) => p.completedAt).length,

      getUnlockedWorlds: () => {
        const completed = get().getCompletedLessonsCount();
        const themes: GardenTheme[] = ["desert"];
        if (completed >= WORLD_UNLOCK_REQUIREMENTS.oasis) themes.push("oasis");
        if (completed >= WORLD_UNLOCK_REQUIREMENTS.garden) themes.push("garden");
        return themes;
      },

      getNextWorldRequirement: () => {
        const completed = get().getCompletedLessonsCount();
        const worlds = get().getUnlockedWorlds();
        if (!worlds.includes("oasis")) {
          return {
            theme: "oasis",
            remaining: WORLD_UNLOCK_REQUIREMENTS.oasis - completed,
          };
        }
        if (!worlds.includes("garden")) {
          return {
            theme: "garden",
            remaining: WORLD_UNLOCK_REQUIREMENTS.garden - completed,
          };
        }
        return null;
      },

      startLesson: (lessonId) => {
        const progress = get().progress;
        if (!progress[lessonId]) {
          set({
            progress: {
              ...progress,
              [lessonId]: {
                lessonId,
                readAt: new Date().toISOString(),
                quizScore: 0,
                maxScore: 0,
                keysEarned: 0,
                completedAt: null,
              },
            },
          });
        }
      },

      completeQuiz: (lessonId, score, maxScore) => {
        const lesson = getLessonById(lessonId);
        if (!lesson) return 0;

        const passed = maxScore > 0 && score === maxScore;
        const previous = get().progress[lessonId];
        const alreadyEarned = previous?.keysEarned ?? 0;
        const keysEarned = passed && alreadyEarned === 0 ? lesson.keyReward : alreadyEarned;

        set({
          keysBalance: get().keysBalance + (keysEarned - alreadyEarned),
          progress: {
            ...get().progress,
            [lessonId]: {
              lessonId,
              readAt: previous?.readAt ?? new Date().toISOString(),
              quizScore: score,
              maxScore,
              keysEarned,
              completedAt: passed ? new Date().toISOString() : previous?.completedAt ?? null,
            },
          },
        });

        return keysEarned;
      },

      spendKeys: (amount) => {
        const current = get().keysBalance;
        if (current < amount) return false;
        set({ keysBalance: current - amount });
        return true;
      },

      resetProgress: () => {
        set({ keysBalance: 0, progress: {} });
      },
    }),
    {
      name: "jadis-miftah-v2",
      storage: createJSONStorage(() => appStorage),
    }
  )
);
